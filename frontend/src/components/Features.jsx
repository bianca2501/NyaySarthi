import React from 'react';

const Features = ({ onFeatureClick }) => {
    const features = [
        { icon: 'fa-exchange-alt', title: 'Law Converter', description: 'Convert old laws to new criminal codes (IPC→BNS, CrPC→BNSS, IEA→BSA) with comparative analysis.', tags: ['IPC to BNS', 'CrPC to BNSS', 'IEA to BSA'], page: 'converter' },
        { icon: 'fa-robot', title: 'AI Legal Chatbot', description: '24/7 AI assistant for legal queries, research, and case strategy discussion.', tags: ['Legal Research', 'Case Strategy', 'Instant Answers'], page: 'chatbot' },
        { icon: 'fa-gavel', title: 'Courtroom Prep', description: 'AI-powered argument writing and courtroom strategy for effective case presentation.', tags: ['Argument Builder', 'Strategy', 'Case Preparation'], page: 'courtroom' },
        { icon: 'fa-compress-alt', title: 'Case Summaries', description: 'AI-generated summaries of landmark and recent judgments with key takeaways.', tags: ['Landmark Cases', 'Recent Judgments', 'Key Takeaways'], page: 'summarizer' },
        { icon: 'fa-chart-line', title: 'Case Outcome Predictor', description: 'Predict case success probability with 85% accuracy using AI analysis.', tags: ['85% Accuracy', 'Risk Assessment', 'Judge Analysis'], page: 'predictor' }
    ];

    return (
        <section id="features" className="features" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-title">
                <h3>Everything You Need in One Platform</h3>
                <p>Designed specifically for legal professionals to enhance productivity and success rates</p>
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
        </section>
    );
};

export default Features;