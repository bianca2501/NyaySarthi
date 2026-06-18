import React, { useState, useRef, useEffect } from 'react';

const ChatbotPage = ({ onBack }) => {
    const [messages, setMessages] = useState([
        { type: 'bot', content: 'Namaste! I\'m NyaySarthi, your AI legal assistant powered by Groq. How can I help with your legal research or case strategy today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getBotResponse = async (userMessage) => {
        try {
            const response = await fetch('http://localhost:5000/api/chatbot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userMessage })
            });
            
            const data = await response.json();
            return data.response || "I'm sorry, I couldn't process that request. Please try again.";
        } catch (error) {
            console.error('Error calling chatbot API:', error);
            return "I'm having trouble connecting to the AI service. Please make sure the backend server is running.";
        }
    };

    const sendMessage = async () => {
        if (!input.trim()) return;
        
        const userMessage = input;
        setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
        setInput('');
        setIsTyping(true);
        
        const response = await getBotResponse(userMessage);
        
        setMessages(prev => [...prev, { type: 'bot', content: response }]);
        setIsTyping(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    const suggestQuestion = (question) => {
        setInput(question);
    };

    return (
        <div className="page-container">
            <div className="tool-header">
                <h2><i className="fas fa-robot"></i> AI Legal Chatbot</h2>
                <button className="back-btn" onClick={onBack}>
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>
            </div>
            
            <div className="tool-container">
                <div className="chat-container">
                    <div className="chat-messages">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message ${msg.type}`}>
                                <div className="message-content">
                                    {msg.type === 'bot' && <i className="fas fa-balance-scale" style={{ marginRight: '0.5rem' }}></i>}
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message bot">
                                <div className="message-content">
                                    <i className="fas fa-balance-scale" style={{ marginRight: '0.5rem' }}></i>
                                    <span className="loading-spinner" style={{ width: '16px', height: '16px', marginRight: '0.5rem' }}></span>
                                    Thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="chat-input-area">
                        <input 
                            type="text" 
                            className="chat-input" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask a legal question..." 
                        />
                        <button className="chat-send" onClick={sendMessage}>
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                
                <div style={{ marginTop: '2rem' }}>
                    <h4 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>Suggested Questions:</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => suggestQuestion('What is Section 302 IPC under the new BNS?')}>
                            What is Section 302 IPC under new BNS?
                        </button>
                        <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => suggestQuestion('Difference between murder and culpable homicide')}>
                            Murder vs Culpable Homicide
                        </button>
                        <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => suggestQuestion('What are the bail provisions under BNSS?')}>
                            Bail provisions under BNSS
                        </button>
                        <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => suggestQuestion('Explain Section 375 IPC (Rape) in simple words')}>
                            Explain Section 375 IPC
                        </button>
                        <button className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => suggestQuestion('What is the punishment for theft under BNS?')}>
                            Punishment for theft under BNS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatbotPage;