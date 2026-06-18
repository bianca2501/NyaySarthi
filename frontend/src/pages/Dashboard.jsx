import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    console.log('Dashboard rendering, user:', user);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const features = [
        { title: 'AI Chatbot', path: '/chatbot', icon: 'fa-robot', color: '#6366f1', description: '24/7 AI legal assistant' },
        { title: 'Case Predictor', path: '/case-predictor', icon: 'fa-chart-line', color: '#10b981', description: 'Predict case outcomes with AI' },
        { title: 'Document Generator', path: '/document-generator', icon: 'fa-file-contract', color: '#f59e0b', description: 'Auto-generate legal documents' },
        { title: 'Courtroom Prep', path: '/courtroom-prep', icon: 'fa-gavel', color: '#8b5cf6', description: 'Prepare for hearings' }
    ];

    if (!user) {
        return (
            <div style={{ padding: '2rem', marginTop: '80px', textAlign: 'center' }}>
                <p>Loading dashboard... Please wait.</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem', marginTop: '80px', maxWidth: '1200px', margin: '80px auto 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ color: '#6366f1' }}>Welcome back, {user?.name}!</h1>
                    <p style={{ color: '#94a3b8' }}>Logged in as: {user?.email}</p>
                </div>
                <button 
                    onClick={handleLogout} 
                    style={{ 
                        background: '#ef4444', 
                        color: 'white', 
                        border: 'none', 
                        padding: '0.75rem 1.5rem', 
                        borderRadius: '8px', 
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    <i className="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {features.map((feature) => (
                    <div 
                        key={feature.title} 
                        onClick={() => navigate(feature.path)} 
                        style={{
                            background: '#1e293b', 
                            border: `2px solid ${feature.color}`, 
                            borderRadius: '16px', 
                            padding: '2rem',
                            cursor: 'pointer', 
                            transition: 'all 0.3s ease', 
                            textAlign: 'center'
                        }} 
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{ 
                            width: '70px', 
                            height: '70px', 
                            borderRadius: '50%', 
                            background: `${feature.color}20`, 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            margin: '0 auto 1rem' 
                        }}>
                            <i className={`fas ${feature.icon}`} style={{ fontSize: '2rem', color: feature.color }}></i>
                        </div>
                        <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>{feature.title}</h3>
                        <p style={{ color: '#94a3b8' }}>{feature.description}</p>
                        <button style={{ 
                            marginTop: '1rem', 
                            background: feature.color, 
                            color: 'white', 
                            border: 'none', 
                            padding: '0.75rem 1.5rem', 
                            borderRadius: '8px', 
                            cursor: 'pointer', 
                            width: '100%',
                            fontWeight: 'bold'
                        }}>
                            Launch {feature.title}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;