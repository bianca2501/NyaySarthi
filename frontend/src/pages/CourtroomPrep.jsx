import React, { useState } from 'react';

const CourtroomPrep = ({ onBack }) => {
    const [caseFacts, setCaseFacts] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const generateArguments = async () => {
        if (!caseFacts.trim() || caseFacts.trim().length < 50) {
            setError('Please provide detailed case facts (minimum 50 characters)');
            return;
        }
        
        setLoading(true);
        setError('');
        
        try {
            const response = await fetch('http://localhost:5000/api/arguments/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ caseFacts: caseFacts })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setResult(data);
            } else {
                setError(data.error || 'Failed to generate arguments');
            }
        } catch (err) {
            console.error('Generation error:', err);
            setError('Failed to connect to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className="page-container">
            <div className="tool-header">
                <h2><i className="fas fa-gavel"></i> Legal Arguments Generator</h2>
                <button className="back-btn" onClick={onBack}>
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>
            </div>

            <div className="tool-container">
                <div className="input-group">
                    <label>Case Facts & Description</label>
                    <textarea 
                        value={caseFacts}
                        onChange={(e) => setCaseFacts(e.target.value)}
                        placeholder="Describe the case in detail. Include:
• What happened (facts of the case)
• Who are the parties involved
• Any relevant legal sections or laws
• Evidence available
• Desired outcome

Example: 'The accused was charged with murder under Section 302 IPC. The prosecution presented eyewitness testimony and forensic evidence. The defense argued lack of intent and alibi...'"
                        rows="10"
                        style={{ fontFamily: 'monospace' }}
                    />
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <i className="fas fa-info-circle"></i> Minimum 50 characters. More details = better arguments!
                    </p>
                </div>
                
                <button 
                    className="btn-primary" 
                    onClick={generateArguments} 
                    disabled={loading}
                    style={{ width: '100%', marginTop: '1rem' }}
                >
                    {loading ? (
                        <><i className="fas fa-spinner fa-spin"></i> Generating Arguments...</>
                    ) : (
                        <><i className="fas fa-brain"></i> Generate Legal Arguments</>
                    )}
                </button>
                
                {error && (
                    <div style={{ 
                        marginTop: '1rem', 
                        padding: '1rem', 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        border: '1px solid #ef4444', 
                        borderRadius: '8px', 
                        color: '#ef4444' 
                    }}>
                        <i className="fas fa-exclamation-triangle"></i> {error}
                    </div>
                )}
            </div>

            {result && (
                <>
                    {/* Case Type Header */}
                    <div className="tool-container" style={{ marginTop: '2rem', background: 'var(--gradient)' }}>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'white' }}>{result.case_type}</h3>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                                <span><strong>Petitioner:</strong> {result.petitioner_role}</span>
                                <span><strong>Respondent:</strong> {result.respondent_role}</span>
                                <span><strong>Focus:</strong> {result.petitioner_focus} / {result.respondent_focus}</span>
                            </div>
                        </div>
                    </div>

                    {/* Success Probability Gauge */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <h3 style={{ color: 'var(--accent)' }}>Success Probability</h3>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto' }}>
                                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#334155" strokeWidth="3"/>
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray={`${result.success_probability}, 100`} strokeLinecap="round"/>
                                </svg>
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6366f1' }}>{result.success_probability}%</span>
                                </div>
                            </div>
                            <p>Similar precedents found: {result.similar_cases_count}</p>
                        </div>
                    </div>

                    {/* Legal Issues */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <h3 style={{ color: 'var(--accent)' }}>
                            <i className="fas fa-question-circle"></i> Key Legal Issues
                        </h3>
                        <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
                            {result.key_questions.map((question, idx) => (
                                <li key={idx} style={{ marginBottom: '0.75rem', padding: '0.5rem', background: 'var(--primary-dark)', borderRadius: '8px' }}>
                                    <i className="fas fa-gavel" style={{ color: 'var(--accent)', marginRight: '0.5rem' }}></i>
                                    {question}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Petitioner Arguments */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ color: '#10b981' }}>
                                <i className="fas fa-user-graduate"></i> {result.petitioner_role} Arguments
                            </h3>
                            <button className="btn-secondary" onClick={() => copyToClipboard(result.petitioner_arguments.join('\n'))} style={{ padding: '0.25rem 0.75rem' }}>
                                <i className="fas fa-copy"></i> Copy
                            </button>
                        </div>
                        <div style={{ background: 'var(--primary-dark)', borderRadius: '12px', padding: '1.5rem', whiteSpace: 'pre-wrap' }}>
                            {result.petitioner_arguments.map((line, idx) => (
                                <div key={idx} style={{ marginBottom: line.startsWith('Argument') ? '0.5rem' : '0.25rem' }}>
                                    {line}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Respondent Arguments */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ color: '#f59e0b' }}>
                                <i className="fas fa-user-shield"></i> {result.respondent_role} Arguments
                            </h3>
                            <button className="btn-secondary" onClick={() => copyToClipboard(result.respondent_arguments.join('\n'))} style={{ padding: '0.25rem 0.75rem' }}>
                                <i className="fas fa-copy"></i> Copy
                            </button>
                        </div>
                        <div style={{ background: 'var(--primary-dark)', borderRadius: '12px', padding: '1.5rem', whiteSpace: 'pre-wrap' }}>
                            {result.respondent_arguments.map((line, idx) => (
                                <div key={idx} style={{ marginBottom: line.startsWith('Argument') ? '0.5rem' : '0.25rem' }}>
                                    {line}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Strategies */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <h3 style={{ color: 'var(--accent)' }}>
                            <i className="fas fa-lightbulb"></i> Recommended Legal Strategies
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
                            <div style={{ background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', padding: '1rem' }}>
                                <h4 style={{ color: '#10b981' }}>For {result.petitioner_role}</h4>
                                <ul style={{ marginTop: '0.5rem', listStyle: 'none' }}>
                                    {result.petitioner_strategy.map((strat, idx) => (
                                        <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                            <i className="fas fa-check-circle" style={{ color: '#10b981', marginRight: '0.5rem' }}></i>
                                            {strat}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div style={{ background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', padding: '1rem' }}>
                                <h4 style={{ color: '#f59e0b' }}>For {result.respondent_role}</h4>
                                <ul style={{ marginTop: '0.5rem', listStyle: 'none' }}>
                                    {result.respondent_strategy.map((strat, idx) => (
                                        <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                            <i className="fas fa-check-circle" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i>
                                            {strat}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </>
            )}

            
        </div>
    );
};

export default CourtroomPrep;