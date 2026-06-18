// backend/routes/chatbotRoutes.js
const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

// Initialize Groq client with your API key
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY || 
});

router.post('/chatbot', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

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
    } catch (error) {
        console.error('Groq API error:', error);
        res.status(500).json({ 
            error: 'Failed to get response from AI',
            response: "I'm sorry, I encountered an error. Please try again later."
        });
    }
});

module.exports = router;