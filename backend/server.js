require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const PDFParser = require('pdf2json');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'my-secret-key-2025';
const PYTHON_API_URL = 'http://localhost:5001';

// Increase payload limit for large case documents
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// In-memory user storage (for demo purposes)
const users = [];

// In-memory storage for trained model and data (kept for compatibility)
let trainingData = null;
let isModelTrained = false;

// Create test user on startup
async function createTestUser() {
    const existingUser = users.find(u => u.email === 'demo@lawyer.com');
    if (!existingUser) {
        const hashedPassword = await bcrypt.hash('demolawyer123', 10);
        users.push({
            id: '1',
            name: 'Demo Lawyer',
            email: 'demo@lawyer.com',
            password: hashedPassword,
            barCouncilNumber: 'DEMO/1234/2020',
            phoneNumber: '+91 98765 43210',
            role: 'lawyer'
        });
        console.log('✅ Test user created: demo@lawyer.com / demolawyer123');
    }
}
createTestUser();

// Test endpoint
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is running!', timestamp: new Date().toISOString() });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    
    const user = users.find(u => u.email === email);
    
    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    
    if (!isValid) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
        success: true,
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            barCouncilNumber: user.barCouncilNumber,
            role: user.role
        }
    });
});

// Register endpoint
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password, barCouncilNumber, phoneNumber } = req.body;
    
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: String(users.length + 1),
        name,
        email,
        password: hashedPassword,
        barCouncilNumber,
        phoneNumber,
        role: 'lawyer'
    };
    
    users.push(newUser);
    const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
        success: true,
        token,
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            barCouncilNumber: newUser.barCouncilNumber,
            role: newUser.role
        }
    });
});

// Chatbot endpoint with Groq
app.post('/api/chatbot', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const groqApiKey = process.env.GROQ_API_KEY;
        
        if (!groqApiKey) {
            const fallbackResponse = getFallbackResponse(message);
            return res.json({ response: fallbackResponse });
        }

        try {
            const Groq = require('groq-sdk');
            const groq = new Groq({ apiKey: groqApiKey });

            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are NyaySarthi, an AI legal assistant for Indian lawyers and law students. Explain Indian laws (IPC, CrPC, IEA, BNS, BNSS, BSA) clearly, accurately, and briefly. Provide relevant section numbers and practical examples. Be helpful and professional."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                model: "llama-3.1-8b-instant",
                temperature: 0.7,
                max_tokens: 1000,
            });

            const response = chatCompletion.choices[0].message.content;
            res.json({ response });
        } catch (groqError) {
            console.error('Groq API error:', groqError);
            const fallbackResponse = getFallbackResponse(message);
            res.json({ response: fallbackResponse });
        }
    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({ 
            error: 'Failed to get response from AI',
            response: "I'm sorry, I encountered an error. Please try again later."
        });
    }
});

// Fallback responses
function getFallbackResponse(message) {
    const msg = message.toLowerCase();
    if (msg.includes('302') || msg.includes('murder')) {
        return "IPC Section 302 (Murder) - Punishment: Death or life imprisonment, and fine. Under BNS 2023, this corresponds to Section 101.";
    } else if (msg.includes('376') || msg.includes('rape')) {
        return "IPC Section 376 (Rape) - Punishment: Rigorous imprisonment of not less than 10 years. Under BNS 2023, this corresponds to Section 63.";
    } else if (msg.includes('420') || msg.includes('cheating')) {
        return "IPC Section 420 (Cheating) - Punishment: Imprisonment up to 7 years and fine. Under BNS 2023, this corresponds to Section 316.";
    } else if (msg.includes('bail')) {
        return "Under BNSS 2023, bail provisions are in Sections 478-495. Bail is the rule, jail is exception.";
    } else {
        return "Thank you for your legal query. Please ask specific questions about Indian laws (IPC, CrPC, IEA, BNS, BNSS, BSA) for detailed answers.";
    }
}

// Summarization endpoint
app.post('/api/summarize', async (req, res) => {
    try {
        const { caseText } = req.body;
        
        if (!caseText || caseText.trim().length < 100) {
            return res.status(400).json({ 
                success: false, 
                error: 'Please provide at least 100 characters of case text.' 
            });
        }

        console.log(`📋 Received case text: ${caseText.length} characters`);
        
        let processedText = caseText;
        if (caseText.length > 50000) {
            console.log('⚠️ Text too large, truncating to 50000 characters...');
            processedText = caseText.substring(0, 50000);
        }

        const summary = generateSummary(processedText);
        
        res.json({ 
            success: true, 
            summary: summary 
        });
    } catch (error) {
        console.error('Summarization error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to generate summary: ' + error.message 
        });
    }
});

// Helper functions for summarization
function extractMetadata(text) {
    const metadata = {
        caseName: '',
        court: '',
        judges: '',
        date: '',
        sections: []
    };
    
    const lines = text.split('\n');
    for (let line of lines.slice(0, 10)) {
        if (line.toLowerCase().includes('vs') || line.toLowerCase().includes('versus')) {
            metadata.caseName = line.trim();
            break;
        }
    }
    
    if (text.includes('SUPREME COURT')) metadata.court = 'Supreme Court of India';
    else if (text.includes('HIGH COURT')) metadata.court = 'High Court';
    
    const judgeMatch = text.match(/J\.\s*\(([^)]+)\)/);
    if (judgeMatch) metadata.judges = judgeMatch[1];
    
    const dateMatch = text.match(/(\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4})/i);
    if (dateMatch) metadata.date = dateMatch[1];
    
    const sectionMatches = text.matchAll(/Section\s+(\d+[A-Z]*)/gi);
    for (const match of sectionMatches) {
        if (!metadata.sections.includes(match[1])) {
            metadata.sections.push(match[1]);
        }
    }
    
    return metadata;
}

function extractKeyFindings(text) {
    const findings = [];
    const patterns = [
        /(?:We|The Court|This Court)\s+(?:find|hold|are of the view|conclude|observed)[^.]*\./gi,
        /Therefore[^.]*\./gi,
        /The appeal[^.]*\./gi,
        /The conviction[^.]*\./gi,
        /The sentence[^.]*\./gi
    ];
    
    for (const pattern of patterns) {
        const matches = text.match(pattern);
        if (matches) {
            matches.forEach(match => {
                const clean = match.trim();
                if (clean.length > 20 && clean.length < 300 && !findings.includes(clean)) {
                    findings.push(clean);
                }
            });
        }
    }
    
    return findings.slice(0, 5);
}

function extractVerdict(text) {
    const verdictPatterns = [
        /The appeal (?:is|was) (?:partly)?\s*(?:allowed|dismissed)[^.]*\./i,
        /The conviction[^.]*(?:altered|modified|set aside|upheld)[^.]*\./i,
        /The appellant[^.]*(?:released|acquitted|convicted)[^.]*\./i
    ];
    
    for (const pattern of verdictPatterns) {
        const match = text.match(pattern);
        if (match) return match[0];
    }
    return null;
}

function generateSummary(text) {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    
    if (sentences.length === 0) {
        return "Unable to generate summary. Please provide more detailed case text.";
    }
    
    const keywords = ['held', 'observed', 'judgment', 'conviction', 'appeal', 'section', 'court', 'evidence', 'witness', 'guilty', 'sentence', 'verdict', 'finding', 'ruled', 'decided'];
    
    const scoredSentences = sentences.map(sentence => {
        let score = 0;
        const lowerSentence = sentence.toLowerCase();
        keywords.forEach(keyword => {
            if (lowerSentence.includes(keyword)) {
                score += 2;
            }
        });
        score += Math.min(sentence.length / 200, 3);
        return { sentence, score };
    });
    
    const topSentences = scoredSentences.sort((a, b) => b.score - a.score).slice(0, Math.min(12, sentences.length));
    topSentences.sort((a, b) => sentences.indexOf(a.sentence) - sentences.indexOf(b.sentence));
    
    const metadata = extractMetadata(text);
    
    let summaryText = '';
    
    summaryText += `📋 CASE METADATA\n`;
    summaryText += `══════════════════════════════════════\n\n`;
    if (metadata.caseName) summaryText += `Case: ${metadata.caseName}\n`;
    if (metadata.court) summaryText += `Court: ${metadata.court}\n`;
    if (metadata.judges) summaryText += `Judges: ${metadata.judges}\n`;
    if (metadata.date) summaryText += `Date: ${metadata.date}\n`;
    if (metadata.sections.length) summaryText += `Sections: ${metadata.sections.join(', ')}\n`;
    
    summaryText += `\n⚖️ EXECUTIVE SUMMARY\n`;
    summaryText += `══════════════════════════════════════\n\n`;
    
    topSentences.forEach((item, idx) => {
        summaryText += `${idx + 1}. ${item.sentence.trim()}. \n\n`;
    });
    
    const findings = extractKeyFindings(text);
    if (findings.length > 0) {
        summaryText += `\n🔑 KEY FINDINGS\n`;
        summaryText += `══════════════════════════════════════\n\n`;
        findings.forEach((finding, idx) => {
            summaryText += `${idx + 1}. ${finding}\n\n`;
        });
    }
    
    const verdict = extractVerdict(text);
    if (verdict) {
        summaryText += `\n🎯 FINAL VERDICT\n`;
        summaryText += `══════════════════════════════════════\n\n`;
        summaryText += `${verdict}\n\n`;
    }
    
    summaryText += `\n📊 CASE STATISTICS\n`;
    summaryText += `══════════════════════════════════════\n\n`;
    summaryText += `• Original Length: ${text.length.toLocaleString()} characters\n`;
    summaryText += `• Total Sentences: ${sentences.length}\n`;
    summaryText += `• Summary Sentences: ${topSentences.length}\n`;
    summaryText += `• Compression Ratio: ${((topSentences.length / sentences.length) * 100).toFixed(1)}%\n`;
    
    return summaryText;
}
// Translation endpoint using Sarvam AI
app.post('/api/translate', async (req, res) => {
    const startTime = Date.now();
    try {
        const { text, source_language, target_language } = req.body;
        
        console.log('\n🌐 ========== TRANSLATION REQUEST ==========');
        console.log(`📝 Target language: ${target_language}`);
        console.log(`📝 Text length: ${text?.length || 0} characters`);
        
        if (!text || !target_language) {
            return res.status(400).json({ success: false, error: 'Text and target language required' });
        }

        const SARVAM_API_KEY = process.env.SARVAM_API_KEY;
        
        console.log(`🔑 API Key: ${SARVAM_API_KEY ? '✅ Present' : '❌ Missing'}`);
        
        if (!SARVAM_API_KEY) {
            return res.json({ 
                success: true, 
                translatedText: `⚠️ Translation requires Sarvam API key.\n\nOriginal Text:\n${text}` 
            });
        }

        // For same language, return original
        if (target_language === 'en-IN' || target_language === 'en') {
            console.log('📝 Same language, returning original');
            return res.json({ success: true, translatedText: text });
        }

        // Split into chunks (Sarvam has limit)
        const MAX_CHARS = 900;
        const chunks = [];
        let currentChunk = "";
        const paragraphs = text.split('\n');
        
        for (let paragraph of paragraphs) {
            if (paragraph.length === 0) continue;
            
            if (currentChunk.length + paragraph.length + 1 <= MAX_CHARS) {
                if (currentChunk) {
                    currentChunk += "\n" + paragraph;
                } else {
                    currentChunk = paragraph;
                }
            } else {
                if (currentChunk) chunks.push(currentChunk);
                if (paragraph.length > MAX_CHARS) {
                    for (let i = 0; i < paragraph.length; i += MAX_CHARS) {
                        chunks.push(paragraph.substring(i, i + MAX_CHARS));
                    }
                } else {
                    currentChunk = paragraph;
                }
            }
        }
        if (currentChunk) chunks.push(currentChunk);

        console.log(`📦 Split into ${chunks.length} chunk(s)`);

        const translatedChunks = [];
        
        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];
            console.log(`🔄 Translating chunk ${i + 1}/${chunks.length} (${chunk.length} chars)...`);
            
            try {
                // CORRECT SARVAM AI API ENDPOINT (from your curl command)
                const response = await fetch('https://api.sarvam.ai/translate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'api-subscription-key': SARVAM_API_KEY
                    },
                    body: JSON.stringify({
                        input: chunk,
                        source_language_code: source_language || 'en-IN',
                        target_language_code: target_language,
                        model: "sarvam-translate:v1"
                    })
                });
                
                const data = await response.json();
                
                if (data.output) {
                    translatedChunks.push(data.output);
                    console.log(`   ✅ Chunk ${i + 1} translated successfully`);
                } else if (data.translated_text) {
                    translatedChunks.push(data.translated_text);
                    console.log(`   ✅ Chunk ${i + 1} translated successfully`);
                } else {
                    console.log(`   ❌ Chunk ${i + 1} failed:`, data);
                    translatedChunks.push(chunk);
                }
            } catch (chunkError) {
                console.error(`   ❌ Error on chunk ${i + 1}:`, chunkError.message);
                translatedChunks.push(chunk);
            }
            
            // Delay between chunks to avoid rate limiting
            if (i < chunks.length - 1) await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        const fullTranslation = translatedChunks.join("\n");
        const duration = Date.now() - startTime;
        
        console.log(`✅ Translation completed in ${duration}ms`);
        console.log('==========================================\n');
        
        res.json({ success: true, translatedText: fullTranslation });
        
    } catch (error) {
        console.error('❌ Translation error:', error);
        console.error('Stack:', error.stack);
        res.status(500).json({ 
            success: false, 
            error: 'Translation failed: ' + error.message,
            translatedText: req.body?.text || ''
        });
    }
});

// ========== CASE PREDICTOR ENDPOINTS (Proxy to Python) ==========
// Note: The local PDF parsing functions are kept for reference but not used
// All predictor functionality now forwards to Python API

// Endpoint to train model with dataset (calls Python API)
app.post('/api/predictor/train', async (req, res) => {
    try {
        console.log('🔄 Forwarding training request to Python API...');
        const response = await fetch(`${PYTHON_API_URL}/api/predictor/train`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        console.log('✅ Training completed:', data);
        res.json(data);
    } catch (error) {
        console.error('❌ Error calling Python API:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Python backend not running. Please start python_api.py with: python python_api.py' 
        });
    }
});

// Endpoint to get training status (calls Python API)
app.get('/api/predictor/status', async (req, res) => {
    try {
        console.log('🔄 Checking training status from Python API...');
        const response = await fetch(`${PYTHON_API_URL}/api/predictor/status`);
        const data = await response.json();
        console.log('✅ Status retrieved:', data);
        res.json(data);
    } catch (error) {
        console.error('❌ Error checking status:', error.message);
        res.status(500).json({ 
            isTrained: false, 
            caseCount: 0,
            error: 'Python backend not running. Please start python_api.py with: python python_api.py' 
        });
    }
});

// Endpoint to predict a new case (calls Python API)
app.post('/api/predictor/predict', async (req, res) => {
    try {
        console.log('🔄 Forwarding prediction request to Python API...');
        const response = await fetch(`${PYTHON_API_URL}/api/predictor/predict`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        console.log('✅ Prediction completed');
        res.json(data);
    } catch (error) {
        console.error('❌ Error calling Python API:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Python backend not running. Please start python_api.py with: python python_api.py' 
        });
    }
});

// ========== ARGUMENTS GENERATOR ENDPOINT (Proxy to Python) ==========

// Endpoint to generate legal arguments (calls Python API)
app.post('/api/arguments/generate', async (req, res) => {
    try {
        console.log('🔄 Forwarding arguments request to Python API...');
        console.log('Request body:', req.body);
        
        const response = await fetch(`${PYTHON_API_URL}/api/arguments/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        
        const data = await response.json();
        console.log('✅ Arguments generated successfully');
        res.json(data);
    } catch (error) {
        console.error('❌ Error calling Python API:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Python backend not running. Please start python_api.py with: python python_api.py' 
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Backend running on http://localhost:${PORT}`);
    console.log(`📝 Test: http://localhost:${PORT}/api/test`);
    console.log(`🔑 Login: http://localhost:${PORT}/api/auth/login`);
    console.log(`🤖 Chatbot: http://localhost:${PORT}/api/chatbot`);
    console.log(`📋 Summarize: http://localhost:${PORT}/api/summarize`);
    console.log(`🌐 Translate: http://localhost:${PORT}/api/translate`);
    console.log(`📊 Predictor Train: http://localhost:${PORT}/api/predictor/train (→ Python)`);
    console.log(`📊 Predictor Status: http://localhost:${PORT}/api/predictor/status (→ Python)`);
    console.log(`📊 Predictor Predict: http://localhost:${PORT}/api/predictor/predict (→ Python)`);
    console.log(`📝 Arguments Generator: http://localhost:${PORT}/api/arguments/generate (→ Python)`);
    console.log(`\n✅ All endpoints are ready!\n`);
});