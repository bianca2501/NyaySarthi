import React from 'react';

const FeaturesPage = ({ onFeatureClick }) => {
    const features = [
        { icon: 'fa-exchange-alt', title: 'Law Converter', description: 'IPC→BNS, CrPC→BNSS, IEA→BSA with comparative analysis.', tags: ['IPC to BNS', 'CrPC to BNSS', 'IEA to BSA'], page: 'converter' },
        { icon: 'fa-robot', title: 'AI Legal Chatbot', description: '24/7 AI assistant for legal research and strategy.', tags: ['Legal Research', 'Case Strategy'], page: 'chatbot' },
        { icon: 'fa-gavel', title: 'Courtroom Prep', description: 'AI-powered argument writing for effective case presentation.', tags: ['Argument Builder', 'Strategy'], page: 'courtroom' },
        { icon: 'fa-compress-alt', title: 'Case Summaries', description: 'AI-generated summaries of landmark judgments.', tags: ['Landmark Cases', 'Key Takeaways'], page: 'summarizer' },
        { icon: 'fa-chart-line', title: 'Case Outcome Predictor', description: '85% accurate prediction using AI analysis.', tags: ['85% Accuracy', 'Risk Assessment'], page: 'predictor' }
    ];

    return (
        <div className="page-container">
            <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Complete Legal AI Platform</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Every tool you need to enhance your legal practice</p>
            </div>
            
            <div className="features-grid">
                {features.map((feature, index) => (
                    <div key={index} className="feature-card" onClick={() => onFeatureClick(feature.page)}>
                        <div className="feature-icon">
                            <i className={`fas ${feature.icon}`}></i>
                        </div>
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                        <div className="feature-tags">
                            {feature.tags.map((tag, idx) => (
                                <span key={idx} className="tag">{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturesPage;