import React, { useState } from 'react';
import * as pdfParse from 'pdf-parse';

const SummarizerPage = ({ onBack }) => {
    const [inputMethod, setInputMethod] = useState('text');
    const [caseText, setCaseText] = useState('');
    const [fileName, setFileName] = useState('');
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');
    const [targetLanguage, setTargetLanguage] = useState('en-IN');
    const [translating, setTranslating] = useState(false);
    const [translatedSummary, setTranslatedSummary] = useState(null);
    const [showTranslation, setShowTranslation] = useState(false);

    // Language options for Sarvam AI
    const languages = [
        { code: 'en-IN', name: 'English (India)', nativeName: 'English' },
        { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी' },
        { code: 'bn-IN', name: 'Bengali', nativeName: 'বাংলা' },
        { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்' },
        { code: 'te-IN', name: 'Telugu', nativeName: 'తెలుగు' },
        { code: 'mr-IN', name: 'Marathi', nativeName: 'मराठी' },
        { code: 'gu-IN', name: 'Gujarati', nativeName: 'ગુજરાતી' },
        { code: 'kn-IN', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
        { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം' },
        { code: 'pa-IN', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
        { code: 'or-IN', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
        { code: 'as-IN', name: 'Assamese', nativeName: 'অসমীয়া' },
        { code: 'ur-IN', name: 'Urdu', nativeName: 'اردو' }
    ];

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        setFileName(file.name);
        setError('');
        setLoading(true);
        
        try {
            if (file.type === 'application/pdf') {
                const arrayBuffer = await file.arrayBuffer();
                const pdfData = await pdfParse(arrayBuffer);
                const extractedText = pdfData.text;
                
                if (!extractedText || extractedText.trim().length < 100) {
                    setError('PDF text extraction failed. Please ensure the PDF contains readable text.');
                } else {
                    setCaseText(extractedText);
                }
            } else if (file.type === 'text/plain') {
                const reader = new FileReader();
                reader.onload = (event) => {
                    setCaseText(event.target.result);
                    setLoading(false);
                };
                reader.onerror = () => {
                    setError('Error reading file. Please try again.');
                    setLoading(false);
                };
                reader.readAsText(file);
                return;
            } else {
                setError('Please upload PDF or TXT files only.');
            }
        } catch (error) {
            console.error('File upload error:', error);
            setError('Failed to parse PDF. Please ensure it\'s a valid PDF file with selectable text.');
        }
        setLoading(false);
    };

    const generateSummary = async () => {
        if (!caseText.trim()) {
            setError('Please enter case text or upload a file.');
            return;
        }
        
        if (caseText.includes('%PDF') || caseText.includes('endstream') || caseText.includes('endobj')) {
            setError('The uploaded file appears to be a PDF in binary format. Please use the file upload button to properly parse PDF files.');
            return;
        }
        
        setLoading(true);
        setError('');
        setShowTranslation(false);
        setTranslatedSummary(null);
        
        try {
            const response = await fetch('http://localhost:5000/api/summarize', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    caseText: caseText,
                    style: 'lawyer'
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setSummary(data.summary);
            } else {
                setError(data.error || 'API failed, using RAG local summarization...');
                const ragSummary = generateRAGLawyerSummary(caseText);
                setSummary(ragSummary);
            }
        } catch (error) {
            console.error('API error:', error);
            setError('Using RAG local summarization...');
            const ragSummary = generateRAGLawyerSummary(caseText);
            setSummary(ragSummary);
        } finally {
            setLoading(false);
        }
    };

    const translateSummary = async () => {
        if (!summary) {
            setError('Please generate a summary first.');
            return;
        }
        
        setTranslating(true);
        setError('');
        
        try {
            const response = await fetch('http://localhost:5000/api/translate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: summary,
                    source_language: 'en-IN',
                    target_language: targetLanguage
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setTranslatedSummary(data.translatedText);
                setShowTranslation(true);
            } else {
                setError(data.error || 'Translation failed. Please try again.');
            }
        } catch (error) {
            console.error('Translation error:', error);
            setError('Failed to connect to translation service. Please try again.');
        } finally {
            setTranslating(false);
        }
    };

    const getSelectedLanguageName = () => {
        const lang = languages.find(l => l.code === targetLanguage);
        return lang ? lang.name : 'English';
    };

    // ============================================================
    // RAG-BASED LAWYER SUMMARY GENERATION
    // ============================================================
    const generateRAGLawyerSummary = (text) => {
        const retrievedData = retrieveAllLegalInformation(text);
        const brief = generateFullCaseBrief(retrievedData, text);
        return brief;
    };

    const retrieveAllLegalInformation = (text) => {
        return {
            caseName: extractCaseName(text),
            court: extractCourt(text),
            judges: extractJudges(text),
            date: extractDate(text),
            citation: extractCitation(text),
            caseNumber: extractCaseNumber(text),
            legalProvisions: extractAllLegalProvisions(text),
            evidence: extractAllEvidence(text),
            materialFacts: extractMaterialFacts(text),
            proceduralHistory: extractProceduralHistory(text),
            legalIssues: extractLegalIssues(text),
            petitionerArgs: extractPetitionerArguments(text),
            respondentArgs: extractRespondentArguments(text),
            legalTest: extractLegalTest(text),
            reasoning: extractReasoning(text),
            ratioDecidendi: extractRatioDecidendi(text),
            obiterDicta: extractObiterDicta(text),
            holding: extractHolding(text),
            penalties: extractPenalties(text),
            significance: extractSignificance(text)
        };
    };

    const generateFullCaseBrief = (data, originalText) => {
        let brief = '';
        
        brief += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        brief += `                    CASE BRIEF\n`;
        brief += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
        
        brief += `📌 CASE IDENTIFICATION\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `Case Name: ${data.caseName || 'Not specified'}\n`;
        brief += `Court: ${data.court || 'Not specified'}\n`;
        brief += `Bench: ${data.judges || 'Not specified'}\n`;
        brief += `Date of Judgment: ${data.date || 'Not specified'}\n`;
        brief += `Citation: ${data.citation || 'Not available'}\n`;
        brief += `Case Number: ${data.caseNumber || 'Not available'}\n\n`;
        
        brief += `📜 LEGAL PROVISIONS INVOLVED\n`;
        brief += `${'─'.repeat(50)}\n`;
        const provisions = data.legalProvisions;
        if (provisions.ipc && provisions.ipc.length > 0) brief += `Indian Penal Code (IPC): ${provisions.ipc.join(', ')}\n`;
        if (provisions.bns && provisions.bns.length > 0) brief += `Bharatiya Nyaya Sanhita (BNS): ${provisions.bns.join(', ')}\n`;
        if (provisions.crpc && provisions.crpc.length > 0) brief += `Code of Criminal Procedure (CrPC): ${provisions.crpc.join(', ')}\n`;
        if (provisions.bnss && provisions.bnss.length > 0) brief += `Bharatiya Nagarik Suraksha Sanhita (BNSS): ${provisions.bnss.join(', ')}\n`;
        if (provisions.evidence && provisions.evidence.length > 0) brief += `Indian Evidence Act (IEA): ${provisions.evidence.join(', ')}\n`;
        brief += `\n`;
        
        brief += `🔍 EVIDENCE PRESENTED\n`;
        brief += `${'─'.repeat(50)}\n`;
        const evidence = data.evidence;
        if (evidence.eyewitness && evidence.eyewitness.length > 0) brief += `Eyewitness Testimony: ${evidence.eyewitness.slice(0, 2).join('; ')}\n`;
        if (evidence.medical && evidence.medical.length > 0) brief += `Medical Evidence: ${evidence.medical.slice(0, 2).join('; ')}\n`;
        if (evidence.forensic && evidence.forensic.length > 0) brief += `Forensic Evidence: ${evidence.forensic.slice(0, 2).join('; ')}\n`;
        brief += `\n`;
        
        brief += `📋 MATERIAL FACTS\n`;
        brief += `${'─'.repeat(50)}\n`;
        if (data.materialFacts && data.materialFacts.length > 0) {
            data.materialFacts.forEach((fact, idx) => {
                brief += `${idx + 1}. ${fact}\n`;
            });
        } else {
            brief += `• [Extract key facts from the judgment]\n`;
        }
        brief += `\n`;
        
        brief += `📁 PROCEDURAL HISTORY\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `${data.proceduralHistory || '• Direct appeal before this court.'}\n\n`;
        
        brief += `⚖️ LEGAL ISSUES / QUESTIONS OF LAW\n`;
        brief += `${'─'.repeat(50)}\n`;
        if (data.legalIssues && data.legalIssues.length > 0) {
            data.legalIssues.forEach((issue, idx) => {
                brief += `${idx + 1}. ${issue}\n`;
            });
        } else {
            brief += `1. Whether the act in question constitutes the alleged offense?\n`;
            brief += `2. Whether the prosecution has proved its case beyond reasonable doubt?\n`;
        }
        brief += `\n`;
        
        brief += `🎯 ARGUMENTS\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `Appellant / Petitioner:\n`;
        if (data.petitionerArgs && data.petitionerArgs.length > 0) {
            data.petitionerArgs.forEach(arg => brief += `  • ${arg}\n`);
        } else {
            brief += `  • [Arguments by the appellant/petitioner]\n`;
        }
        brief += `\nRespondent / State:\n`;
        if (data.respondentArgs && data.respondentArgs.length > 0) {
            data.respondentArgs.forEach(arg => brief += `  • ${arg}\n`);
        } else {
            brief += `  • [Counter-arguments by the respondent]\n`;
        }
        brief += `\n`;
        
        brief += `📚 APPLICABLE LEGAL TEST / RULE\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `${data.legalTest || 'The court applied the relevant legal provisions to the facts of the case.'}\n\n`;
        
        brief += `🔍 COURT'S REASONING & ANALYSIS\n`;
        brief += `${'─'.repeat(50)}\n`;
        if (data.reasoning && data.reasoning.length > 0) {
            data.reasoning.forEach((reason, idx) => {
                brief += `${idx + 1}. ${reason}\n\n`;
            });
        } else {
            brief += `• The court analyzed the evidence and applied the legal principles.\n\n`;
        }
        
        brief += `⭐ RATIO DECIDENDI\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `${data.ratioDecidendi || 'The binding legal principle established by this judgment.'}\n\n`;
        
        brief += `✅ JUDGMENT / HOLDING\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `${data.holding || 'The court delivered its final judgment based on the evidence and legal analysis.'}\n\n`;
        
        brief += `⚖️ SENTENCE / PENALTIES\n`;
        brief += `${'─'.repeat(50)}\n`;
        const penalties = data.penalties;
        if (penalties && penalties.imprisonment && penalties.imprisonment.length > 0) brief += `Imprisonment: ${penalties.imprisonment.join(', ')}\n`;
        if (penalties && penalties.fine && penalties.fine.length > 0) brief += `Fine: ${penalties.fine.join(', ')}\n`;
        brief += `\n`;
        
        if (data.obiterDicta && data.obiterDicta !== "None" && data.obiterDicta.length > 20) {
            brief += `💬 OBITER DICTA\n`;
            brief += `${'─'.repeat(50)}\n`;
            brief += `${data.obiterDicta}\n\n`;
        }
        
        brief += `🎯 SIGNIFICANCE & PRECEDENTIAL VALUE\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `${data.significance || 'This case provides guidance on the interpretation of relevant legal provisions.'}\n\n`;
        
        brief += `🔑 KEY TAKEAWAYS FOR LEGAL PRACTICE\n`;
        brief += `${'─'.repeat(50)}\n`;
        brief += `• ${(data.ratioDecidendi || 'The ratio decidendi from this case should be applied in similar fact situations').substring(0, 150)}...\n`;
        if (data.legalProvisions?.ipc?.length > 0) brief += `• Key sections to cite: IPC ${data.legalProvisions.ipc.join(', ')}\n`;
        brief += `• Can be cited in matters involving analogous legal questions\n`;
        
        return brief;
    };

    // ============================================================
    // EXTRACTION FUNCTIONS
    // ============================================================
    
    const extractCaseName = (text) => {
        const lines = text.split('\n');
        for (let line of lines.slice(0, 10)) {
            const trimmed = line.trim();
            if ((trimmed.includes('vs') || trimmed.includes('versus')) && trimmed.length < 150 && trimmed.length > 10) {
                return trimmed.replace(/[<>]/g, '');
            }
        }
        const match = text.match(/([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+vs\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
        if (match) return match[0];
        return "Case name not found";
    };

    const extractCourt = (text) => {
        if (text.includes('SUPREME COURT')) return 'Supreme Court of India';
        if (text.includes('HIGH COURT')) return 'High Court';
        return "Court not specified";
    };

    const extractJudges = (text) => {
        const match = text.match(/J\.\s*\(([^)]+)\)/);
        if (match) return match[1];
        return "Justice not specified";
    };

    const extractDate = (text) => {
        const match = text.match(/(\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4})/i);
        if (match) return match[1];
        return "Date not specified";
    };

    const extractCitation = (text) => {
        const match = text.match(/(\d{4}\s+INSC\s+\d+)/i);
        if (match) return match[0];
        return null;
    };

    const extractCaseNumber = (text) => {
        const match = text.match(/(?:Criminal|Civil)\s+Appeal No\.?\s*(\d+)/i);
        if (match) return match[0];
        return null;
    };

    const extractAllLegalProvisions = (text) => {
        const provisions = { ipc: [], bns: [], crpc: [], bnss: [], evidence: [], bsa: [], other: [] };
        
        const ipcMatches = text.matchAll(/Section\s+(\d+[A-Z]*)\s+of\s+(?:the\s+)?(?:Indian\s+Penal\s+Code|IPC)/gi);
        for (const match of ipcMatches) {
            if (!provisions.ipc.includes(match[1])) provisions.ipc.push(match[1]);
        }
        
        return provisions;
    };

    const extractAllEvidence = (text) => {
        const evidence = { eyewitness: [], medical: [], forensic: [], documentary: [] };
        const sentences = text.split(/[.!?]+/);
        
        for (let sentence of sentences) {
            const s = sentence.toLowerCase();
            if ((s.includes('eyewitness') || s.includes('witness testified')) && s.length < 300) {
                evidence.eyewitness.push(sentence.trim() + '.');
            }
            if ((s.includes('medical') || s.includes('post-mortem')) && s.length < 300) {
                evidence.medical.push(sentence.trim() + '.');
            }
            if ((s.includes('forensic') || s.includes('dna')) && s.length < 300) {
                evidence.forensic.push(sentence.trim() + '.');
            }
        }
        
        return evidence;
    };

    const extractMaterialFacts = (text) => {
        const facts = [];
        const sentences = text.split(/[.!?]+/);
        const factKeywords = ['inflicted', 'suffered', 'caused', 'incident', 'occurred', 'injury', 'deceased', 'accused'];
        
        for (let sentence of sentences) {
            const s = sentence.trim();
            if (s.length > 40 && s.length < 250) {
                const lowerS = s.toLowerCase();
                const hasFactKeyword = factKeywords.some(kw => lowerS.includes(kw));
                const isLegal = lowerS.includes('section') || lowerS.includes('court') || lowerS.includes('appeal');
                
                if (hasFactKeyword && !isLegal && facts.length < 8) {
                    facts.push(s + ".");
                }
            }
        }
        
        return facts.slice(0, 6);
    };

    const extractProceduralHistory = (text) => {
        const match = text.match(/This (?:appeal|criminal appeal) (?:challenges?|arises from)[^.]*\./i);
        if (match) return match[0];
        return "Direct appeal before this court.";
    };

    const extractLegalIssues = (text) => {
        const issues = [];
        const whetherMatches = text.matchAll(/Whether[^?]+\?/gi);
        for (const match of whetherMatches) {
            if (match[0].length < 200) issues.push(match[0]);
        }
        return issues;
    };

    const extractPetitionerArguments = (text) => {
        const args = [];
        const match = text.match(/(?:appellant|petitioner) (?:contended|argued|submitted)[^.]*\./gi);
        if (match) match.slice(0, 4).forEach(m => args.push(m.trim()));
        return args;
    };

    const extractRespondentArguments = (text) => {
        const args = [];
        const match = text.match(/(?:respondent|state) (?:contended|argued|submitted)[^.]*\./gi);
        if (match) match.slice(0, 4).forEach(m => args.push(m.trim()));
        return args;
    };

    const extractLegalTest = (text) => {
        const match = text.match(/The (?:court|test) (?:clarified|established|laid down)[^.]*\./i);
        if (match) return match[0];
        return "The court applied the relevant legal provisions to determine the offense.";
    };

    const extractReasoning = (text) => {
        const reasoning = [];
        const matches = text.match(/(?:The Court|We|This Court) (?:holds|finds|observes)[^.]*\./gi);
        if (matches) {
            matches.slice(0, 6).forEach(m => {
                if (m.length > 40 && m.length < 350) reasoning.push(m.trim());
            });
        }
        return reasoning;
    };

    const extractRatioDecidendi = (text) => {
        const match = text.match(/(?:Hence|Therefore),? (?:it is held that)[^.]*\./i);
        if (match) return match[0];
        return "The ratio decidendi needs to be derived from the court's core legal holding.";
    };

    const extractObiterDicta = (text) => {
        const match = text.match(/(?:However|Nevertheless),? (?:we may observe)[^.]*\./i);
        if (match) return match[0];
        return "None";
    };

    const extractHolding = (text) => {
        const match = text.match(/Appeal (?:is|was) (?:allowed|dismissed|partially allowed)[^.]*\./i);
        if (match) return match[0];
        return "Final judgment/holding not clearly specified.";
    };

    const extractPenalties = (text) => {
        const penalties = { imprisonment: [], fine: [], compensation: [] };
        
        const imprisonMatch = text.match(/(?:rigorous|simple)\s+imprisonment\s+(?:for|of)\s+\d+\s*(?:years?|months?)/i);
        if (imprisonMatch) penalties.imprisonment.push(imprisonMatch[0]);
        
        const fineMatch = text.match(/fine\s+(?:of|amounting to)\s+(?:Rs\.?|INR)\s*\d+(?:,\d+)*/i);
        if (fineMatch) penalties.fine.push(fineMatch[0]);
        
        return penalties;
    };

    const extractSignificance = (text) => {
        const match = text.match(/This judgment (?:is a cornerstone|established|clarified)[^.]*\./gi);
        if (match) return match[0];
        return "This case provides guidance on the interpretation of relevant legal provisions.";
    };

    const copySummary = () => {
        const textToCopy = showTranslation && translatedSummary ? translatedSummary : summary;
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy);
            alert('Case brief copied to clipboard!');
        }
    };

    const clearAll = () => {
        setCaseText('');
        setFileName('');
        setSummary(null);
        setError('');
        setTranslatedSummary(null);
        setShowTranslation(false);
    };

    return (
        <div className="page-container">
            <div className="tool-header">
                <h2><i className="fas fa-compress-alt"></i> RAG Legal Case Summarizer</h2>
                <button className="back-btn" onClick={onBack}>
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>
            </div>
            
            <div className="tool-container">
                
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                    <button 
                        className={inputMethod === 'text' ? 'btn-primary' : 'btn-secondary'}
                        style={{ padding: '0.5rem 1.5rem' }}
                        onClick={() => setInputMethod('text')}
                    >
                        <i className="fas fa-keyboard"></i> Enter Text
                    </button>
                    <button 
                        className={inputMethod === 'file' ? 'btn-primary' : 'btn-secondary'}
                        style={{ padding: '0.5rem 1.5rem' }}
                        onClick={() => setInputMethod('file')}
                    >
                        <i className="fas fa-file-upload"></i> Upload File
                    </button>
                </div>
                
                {inputMethod === 'file' && (
                    <div className="input-group">
                        <label>Upload Legal Case Document (PDF or TXT)</label>
                        <input 
                            type="file" 
                            accept=".txt,.pdf"
                            onChange={handleFileUpload}
                            style={{ 
                                padding: '0.75rem', 
                                background: 'var(--primary-medium)', 
                                border: '1px solid var(--border)', 
                                borderRadius: '8px', 
                                color: 'var(--text-primary)' 
                            }}
                        />
                        {fileName && <p style={{ marginTop: '0.5rem', color: 'var(--success)' }}>✓ Loaded: {fileName}</p>}
                    </div>
                )}
                
                {inputMethod === 'text' && (
                    <div className="input-group">
                        <label>Paste Legal Case Text</label>
                        <textarea 
                            value={caseText}
                            onChange={(e) => setCaseText(e.target.value)}
                            placeholder="Paste your legal case document here (judgment text, case law, court order)..."
                            rows="10"
                            style={{ fontFamily: 'monospace' }}
                        />
                    </div>
                )}
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button 
                        className="btn-primary" 
                        style={{ flex: 2 }}
                        onClick={generateSummary}
                        disabled={loading}
                    >
                        {loading ? (
                            <><i className="fas fa-spinner fa-spin"></i> RAG Processing...</>
                        ) : (
                            <><i className="fas fa-brain"></i> Generate RAG Legal Brief</>
                        )}
                    </button>
                    <button 
                        className="btn-secondary" 
                        style={{ flex: 1 }}
                        onClick={clearAll}
                    >
                        <i className="fas fa-trash"></i> Clear
                    </button>
                </div>
                
                {error && (
                    <div style={{ 
                        marginTop: '1rem', 
                        padding: '1rem', 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        border: '1px solid var(--error)', 
                        borderRadius: '8px', 
                        color: 'var(--error)' 
                    }}>
                        <i className="fas fa-exclamation-triangle"></i> {error}
                    </div>
                )}
                
                {/* Summary Output */}
                {summary && (
                    <div className="results-area" style={{ marginTop: '2rem' }}>
                        <div className="results-header">
                            <span className="results-title">
                                <i className="fas fa-gavel"></i> {showTranslation && translatedSummary ? 'Translated Legal Brief' : 'RAG-Generated Legal Brief'}
                            </span>
                            <div>
                                <i className="fas fa-copy" style={{ color: 'var(--accent)', cursor: 'pointer', marginRight: '1rem' }} onClick={copySummary}></i>
                                <i className="fas fa-download" style={{ color: 'var(--accent)', cursor: 'pointer' }} onClick={() => {
                                    const textToDownload = showTranslation && translatedSummary ? translatedSummary : summary;
                                    const blob = new Blob([textToDownload], { type: 'text/plain' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = showTranslation ? `legal_case_brief_${targetLanguage}.txt` : 'legal_case_brief.txt';
                                    a.click();
                                    URL.revokeObjectURL(url);
                                }}></i>
                            </div>
                        </div>
                        
                        {/* Language Selection and Translation Controls */}
                        <div style={{ 
                            display: 'flex', 
                            gap: '1rem', 
                            alignItems: 'center', 
                            marginBottom: '1rem',
                            padding: '1rem',
                            background: 'rgba(99, 102, 241, 0.05)',
                            borderRadius: '8px',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-language" style={{ color: 'var(--accent)' }}></i>
                                <span style={{ color: 'var(--text-secondary)' }}>Translate to:</span>
                            </div>
                            <select 
                                value={targetLanguage}
                                onChange={(e) => setTargetLanguage(e.target.value)}
                                style={{
                                    padding: '0.5rem',
                                    background: 'var(--primary-medium)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer'
                                }}
                            >
                                {languages.map(lang => (
                                    <option key={lang.code} value={lang.code}>
                                        {lang.nativeName} ({lang.name})
                                    </option>
                                ))}
                            </select>
                            <button 
                                className="btn-secondary"
                                onClick={translateSummary}
                                disabled={translating}
                                style={{ padding: '0.5rem 1rem' }}
                            >
                                {translating ? (
                                    <><i className="fas fa-spinner fa-spin"></i> Translating...</>
                                ) : (
                                    <><i className="fas fa-language"></i> Translate</>
                                )}
                            </button>
                            {!showTranslation && (
                                <button 
                                    className="btn-secondary"
                                    onClick={() => setShowTranslation(false)}
                                    style={{ padding: '0.5rem 1rem', background: 'var(--accent)', color: 'white' }}
                                >
                                    <i className="fas fa-file-alt"></i> Show Original
                                </button>
                            )}
                            {showTranslation && (
                                <>
                                    <button 
                                        className="btn-secondary"
                                        onClick={() => setShowTranslation(false)}
                                        style={{ padding: '0.5rem 1rem' }}
                                    >
                                        <i className="fas fa-file-alt"></i> Show Original
                                    </button>
                                    <span style={{ color: 'var(--success)', fontSize: '0.85rem' }}>
                                        <i className="fas fa-check-circle"></i> Translated to {getSelectedLanguageName()}
                                    </span>
                                </>
                            )}
                        </div>
                        
                        <div className="document-preview" style={{ 
                            whiteSpace: 'pre-wrap', 
                            fontFamily: 'system-ui, -apple-system, sans-serif', 
                            fontSize: '0.9rem', 
                            lineHeight: '1.5',
                            maxHeight: '600px',
                            overflowY: 'auto'
                        }}>
                            {showTranslation && translatedSummary ? translatedSummary : summary}
                        </div>
                    </div>
                )}
                
                
            </div>
        </div>
    );
};

export default SummarizerPage;