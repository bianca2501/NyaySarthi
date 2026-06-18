import React from 'react';

const Footer = ({ onNavigate }) => {
    return (
        <footer>
            <div className="footer-content">
                <div className="footer-column">
                    <h4>NyaySarthi AI</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        Advanced AI platform designed specifically for Indian legal professionals to enhance practice efficiency and client outcomes.
                    </p>
                </div>
                
                <div className="footer-column">
                    <h4>Features</h4>
                    <ul className="footer-links">
                        <li><button className="nav-link" onClick={() => onNavigate('chatbot')}>AI Legal Chatbot</button></li>
                        <li><button className="nav-link" onClick={() => onNavigate('predictor')}>Case Outcome Predictor</button></li>
                        <li><button className="nav-link" onClick={() => onNavigate('courtroom')}>Courtroom Prep</button></li>
                        <li><button className="nav-link" onClick={() => onNavigate('summarizer')}>Case Summaries</button></li>
                        <li><button className="nav-link" onClick={() => onNavigate('converter')}>Law Converter</button></li>
                    </ul>
                </div>
                
                <div className="footer-column">
                    <h4>Resources</h4>
                    <ul className="footer-links">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Documentation coming soon!'); }}>Documentation</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Video tutorials coming soon!'); }}>Video Tutorials</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Case studies coming soon!'); }}>Case Studies</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('API access coming soon!'); }}>API Access</a></li>
                    </ul>
                </div>
                
                <div className="footer-column">
                    <h4>Legal</h4>
                    <ul className="footer-links">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy policy coming soon!'); }}>Privacy Policy</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of service coming soon!'); }}>Terms of Service</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Bar Council compliance info coming soon!'); }}>Bar Council Compliance</a></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Data security info coming soon!'); }}>Data Security</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="copyright">
                <p>&copy; 2025 NyaySarthi AI. All rights reserved. Designed for legal professionals in India.</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                    <i className="fas fa-shield-alt" style={{ color: 'var(--success)', marginRight: '0.5rem' }}></i>
                    256-bit SSL Encryption • Client Confidentiality Maintained • Bar Council Compliant
                </p>
            </div>
        </footer>
    );
};

export default Footer;