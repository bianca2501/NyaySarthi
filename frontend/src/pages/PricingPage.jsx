import React from 'react';

const PricingPage = ({ onLoginClick }) => {
    return (
        <div className="page-container">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Simple, Transparent Pricing</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Choose the plan that fits your practice</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                {/* Basic Plan */}
                <div className="feature-card" style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Basic</h4>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '1rem' }}>₹2,499<span style={{ fontSize: '1rem' }}>/month</span></div>
                    <ul style={{ listStyle: 'none', margin: '2rem 0', textAlign: 'left' }}>
                        <li>✓ AI Chatbot Assistant</li>
                        <li>✓ Case Summaries (20/month)</li>
                        <li>✓ Basic Case Research</li>
                        <li>✓ Email Support</li>
                        <li>✗ Case Predictor</li>
                        <li>✗ Courtroom Prep</li>
                        <li>✗ Law Converter</li>
                    </ul>
                    <button className="btn-primary" style={{ width: '100%' }} onClick={onLoginClick}>Start Free Trial</button>
                </div>
                
                {/* Professional Plan */}
                <div className="feature-card" style={{ textAlign: 'center', borderColor: 'var(--accent)', transform: 'scale(1.05)' }}>
                    <div style={{ background: 'var(--gradient)', color: 'white', padding: '0.5rem', borderRadius: '20px', width: 'fit-content', margin: '-2rem auto 1rem' }}>MOST POPULAR</div>
                    <h4 style={{ fontSize: '1.5rem' }}>Professional</h4>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '1rem' }}>₹4,999<span style={{ fontSize: '1rem' }}>/month</span></div>
                    <ul style={{ listStyle: 'none', margin: '2rem 0', textAlign: 'left' }}>
                        <li>✓ Everything in Basic</li>
                        <li>✓ Case Outcome Predictor</li>
                        <li>✓ Courtroom Prep</li>
                        <li>✓ Law Converter (All Laws)</li>
                        <li>✓ Unlimited Summaries</li>
                        <li>✓ Priority Support</li>
                        <li>✓ API Access</li>
                    </ul>
                    <button className="btn-primary" style={{ width: '100%' }} onClick={onLoginClick}>Start Free Trial</button>
                </div>
                
                {/* Enterprise Plan */}
                <div className="feature-card" style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: '1.5rem' }}>Enterprise</h4>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '1rem' }}>Custom</div>
                    <ul style={{ listStyle: 'none', margin: '2rem 0', textAlign: 'left' }}>
                        <li>✓ Everything in Professional</li>
                        <li>✓ Custom Model Training</li>
                        <li>✓ Dedicated Account Manager</li>
                        <li>✓ On-premise Deployment</li>
                        <li>✓ 24/7 Phone Support</li>
                        <li>✓ SLA Guarantee</li>
                    </ul>
                    <button className="btn-primary" style={{ width: '100%' }} onClick={() => alert('Contact sales: sales@nyaysarthi.com')}>Contact Sales</button>
                </div>
            </div>
        </div>
    );
};

export default PricingPage;