import React, { useState, useEffect } from 'react';
import './App.css';

// Import components
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import LoginModal from './components/LoginModal';

// Import pages
import PredictorPage from './pages/PredictorPage';
import SummarizerPage from './pages/SummarizerPage';
import ChatbotPage from './pages/ChatbotPage';
import CourtroomPrep from './pages/CourtroomPrep';
import ConverterPage from './pages/ConverterPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';


function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [showLogin, setShowLogin] = useState(false);
    const [currentPage, setCurrentPage] = useState('home');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('App mounted, checking for stored user...');
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setCurrentUser(JSON.parse(storedUser));
                console.log('User found in localStorage');
            } catch (e) {
                console.error('Error parsing user:', e);
            }
        }
        setLoading(false);
    }, []);

    const handleLogin = (userData) => {
        console.log('Login successful:', userData);
        setCurrentUser(userData);
        setShowLogin(false);
        setCurrentPage('dashboard');
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setCurrentUser(null);
        setCurrentPage('home');
    };

    const showPage = (page) => {
        console.log('Navigating to page:', page);
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (loading) {
        return (
            <div style={{ 
                minHeight: '100vh', 
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
            }}>
                <div className="loading-spinner"></div>
                <p style={{ marginLeft: '1rem' }}>Loading NyaySarthi...</p>
            </div>
        );
    }

    // Render different pages based on currentPage
    const renderPage = () => {
        console.log('Rendering page:', currentPage);
        
        switch(currentPage) {
            case 'home':
                return (
                    <>
                        <Hero onGetStarted={() => setShowLogin(true)} />
                        <Features onFeatureClick={showPage} />
                        <Stats />
                    </>
                );
            case 'features':
                return <FeaturesPage onFeatureClick={showPage} />;
            case 'pricing':
                return <PricingPage onLoginClick={() => setShowLogin(true)} />;
            case 'contact':
                return <ContactPage />;
            case 'predictor':
                return <PredictorPage onBack={() => showPage('home')} />;
            case 'summarizer':
                return <SummarizerPage onBack={() => showPage('home')} />;
            case 'chatbot':
                return <ChatbotPage onBack={() => showPage('home')} />;
            case 'courtroom':
                return <CourtroomPrep onBack={() => showPage('home')} />;
            case 'converter':
                return <ConverterPage onBack={() => showPage('home')} />;
            case 'dashboard':
                // Simple dashboard if user is logged in
                if (currentUser) {
                    return (
                        <div className="dashboard-container">
                            <div className="dashboard-header">
                                <div>
                                    <h1 className="welcome-title">Welcome back, {currentUser?.name}!</h1>
                                    <p className="user-email">
                                        <i className="fas fa-envelope"></i> {currentUser?.email}
                                    </p>
                                </div>
                                <button className="btn-logout" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt"></i> Logout
                                </button>
                            </div>
                            <Features onFeatureClick={showPage} />
                            <Stats />
                        </div>
                    );
                }
                return <Hero onGetStarted={() => setShowLogin(true)} />;
            default:
                return (
                    <>
                        <Hero onGetStarted={() => setShowLogin(true)} />
                        <Features onFeatureClick={showPage} />
                        <Stats />
                    </>
                );
        }
    };

    return (
        <div className="app-container">
            <Header 
                currentUser={currentUser} 
                onLoginClick={() => setShowLogin(true)} 
                onLogout={handleLogout}
                onNavigate={showPage}
                currentPage={currentPage}
            />
            
            <main className="main-content">
                {renderPage()}
            </main>
            
            <Footer onNavigate={showPage} />
            
            <LoginModal 
                isOpen={showLogin} 
                onClose={() => setShowLogin(false)} 
                onLogin={handleLogin}
            />
        </div>
    );
}

export default App;