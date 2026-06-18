// components/Stats.jsx
import React from 'react';

const Stats = () => {
    const stats = [
        { value: '85%', label: 'Prediction Accuracy' },
        { value: '100+', label: 'Case Laws Analyzed' },
        { value: '22', label: 'Languages Supported' },
        { value: '50+', label: 'Hours Saved/Month' }
    ];

    return (
        <section className="stats">
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                        <h5>{stat.value}</h5>
                        <p>{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;