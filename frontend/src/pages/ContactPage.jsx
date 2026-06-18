import React, { useState } from 'react';

const ContactPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you for contacting us, ${name}! We'll get back to you soon.`);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
    };

    return (
        <div className="page-container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', padding: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Get in Touch</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Have questions? Our team is here to help.</p>
                    
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '50px', height: '50px', background: 'rgba(99,102,241,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="fas fa-phone" style={{ color: 'var(--accent)' }}></i>
                        </div>
                        <div>
                            <div style={{ color: 'var(--text-muted)' }}>Phone</div>
                            <div>+91 98765 43210</div>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '50px', height: '50px', background: 'rgba(99,102,241,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="fas fa-envelope" style={{ color: 'var(--accent)' }}></i>
                        </div>
                        <div>
                            <div style={{ color: 'var(--text-muted)' }}>Email</div>
                            <div>contact@nyaysarthi.com</div>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ width: '50px', height: '50px', background: 'rgba(99,102,241,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="fas fa-map-marker-alt" style={{ color: 'var(--accent)' }}></i>
                        </div>
                        <div>
                            <div style={{ color: 'var(--text-muted)' }}>Address</div>
                            <div>123 Legal District, New Delhi - 110001</div>
                        </div>
                    </div>
                </div>
                
                <div className="tool-container">
                    <h3>Send us a Message</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label>Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label>Subject</label>
                            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label>Message</label>
                            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                            <i className="fas fa-paper-plane"></i> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;