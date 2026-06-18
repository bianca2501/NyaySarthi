import React from 'react';

const Header = ({ currentUser, onLoginClick, onLogout, onNavigate, currentPage }) => {
    return (
        <header className="header">
            <nav className="nav-container">
                <div className="logo" onClick={() => onNavigate('home')}>
                    <div className="logo-icon">
                        <i className="fas fa-balance-scale-right"></i>
                    </div>
                    <div className="logo-text">
                        <h1>NyaySarthi</h1>
                        <span className="tagline">AI Legal Assistant</span>
                    </div>
                </div>
                
                <div className="nav-links">
                    <button className="nav-link" onClick={() => onNavigate('home')}>Home</button>
                    <button className="nav-link" onClick={() => onNavigate('features')}>Features</button>
                    <button className="nav-link" onClick={() => onNavigate('contact')}>Contact</button>
                    
                    {currentUser ? (
                        <button className="btn-logout" onClick={onLogout}>
                            <i className="fas fa-sign-out-alt"></i>
                            <span>Logout</span>
                        </button>
                    ) : (
                        <button className="btn-login" onClick={onLoginClick}>
                            <i className="fas fa-sign-in-alt"></i>
                            <span>Login</span>
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;