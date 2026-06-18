import React, { useState, useEffect } from 'react';

const PredictorPage = ({ onBack }) => {
    const [isModelTrained, setIsModelTrained] = useState(false);
    const [isPredicting, setIsPredicting] = useState(false);
    const [caseDetails, setCaseDetails] = useState({
        facts: '',
        crimeType: '',
        evidenceStrength: 'moderate',
        durationYears: 2.5,
        courtTier: 'district',
        caseComplexity: 'moderate'
    });
    const [predictions, setPredictions] = useState(null);
    const [similarCases, setSimilarCases] = useState([]);
    const [error, setError] = useState('');
    const [trainingStats, setTrainingStats] = useState(null);

    // Check model status on component mount (auto-trained on Python startup)
    useEffect(() => {
        checkModelStatus();
    }, []);

    const checkModelStatus = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/predictor/status');
            const data = await response.json();
            
            if (data.isTrained && data.caseCount > 0) {
                setIsModelTrained(true);
                setTrainingStats({
                    caseCount: data.caseCount,
                    crimeTypes: data.crimeTypes,
                    outcomes: data.outcomes
                });
            } else {
                // If not trained, try to train
                await trainModel();
            }
        } catch (err) {
            console.error('Status check error:', err);
            setError('Failed to connect to server. Make sure backend is running.');
        }
    };

    const trainModel = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/predictor/train', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ datasetPath: './data/cases' })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setIsModelTrained(true);
                setTrainingStats({
                    caseCount: data.caseCount,
                    crimeTypes: data.crimeTypes,
                    outcomes: data.outcomes
                });
            } else {
                setError(data.error || 'Training failed');
            }
        } catch (err) {
            console.error('Training error:', err);
            setError('Failed to connect to server. Make sure backend is running.');
        }
    };

    const handleInputChange = (e) => {
        setCaseDetails({
            ...caseDetails,
            [e.target.name]: e.target.value
        });
    };

    const handlePredict = async () => {
        if (!caseDetails.facts.trim()) {
            setError('Please enter case facts');
            return;
        }
        
        if (!caseDetails.crimeType) {
            setError('Please select a crime type');
            return;
        }
        
        setIsPredicting(true);
        setError('');
        
        try {
            const response = await fetch('http://localhost:5000/api/predictor/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ caseDetails })
            });
            
            const data = await response.json();
            
            if (data.success) {
                setPredictions(data.predictions);
                setSimilarCases(data.similarCases);
            } else {
                setError(data.error || 'Prediction failed');
            }
        } catch (err) {
            console.error('Prediction error:', err);
            setError('Failed to get prediction. Please try again.');
        } finally {
            setIsPredicting(false);
        }
    };

    const clearForm = () => {
        setCaseDetails({
            facts: '',
            crimeType: '',
            evidenceStrength: 'moderate',
            durationYears: 2.5,
            courtTier: 'district',
            caseComplexity: 'moderate'
        });
        setPredictions(null);
        setSimilarCases([]);
        setError('');
    };

    return (
        <div className="page-container">
            <div className="tool-header">
                <h2><i className="fas fa-chart-line"></i> Case Outcome Predictor</h2>
                <button className="back-btn" onClick={onBack}>
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>
            </div>

            {/* Training Stats (compact) */}
            {trainingStats && (
                <div className="tool-container" style={{ marginBottom: '2rem', padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <i className="fas fa-database" style={{ color: 'var(--accent)', marginRight: '0.5rem' }}></i>
                            <span>📊 {trainingStats.caseCount} cases loaded | {trainingStats.crimeTypes?.slice(0, 3).join(', ')}...</span>
                        </div>
                        <button 
                            className="btn-secondary" 
                            onClick={trainModel}
                            style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}
                        >
                            <i className="fas fa-sync-alt"></i> Retrain
                        </button>
                    </div>
                </div>
            )}
            
            {error && (
                <div style={{ 
                    marginBottom: '1rem', 
                    padding: '0.75rem', 
                    background: 'rgba(239, 68, 68, 0.1)', 
                    border: '1px solid #ef4444', 
                    borderRadius: '8px', 
                    color: '#ef4444' 
                }}>
                    <i className="fas fa-exclamation-triangle"></i> {error}
                </div>
            )}

            {/* Input Form */}
            <div className="tool-container">
                <h3 style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>
                    <i className="fas fa-edit"></i> Enter Case Details
                </h3>
                
                <div className="input-group">
                    <label>Case Facts / Description *</label>
                    <textarea 
                        name="facts"
                        value={caseDetails.facts}
                        onChange={handleInputChange}
                        placeholder="Describe the case facts, evidence, circumstances, witnesses, and other relevant details..."
                        rows="6"
                        required
                    />
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <i className="fas fa-info-circle"></i> Include key details like: what happened, evidence available, witness statements, etc.
                    </p>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    <div className="input-group">
                        <label>Crime Type *</label>
                        <select name="crimeType" value={caseDetails.crimeType} onChange={handleInputChange} required>
                            <option value="">Select crime type</option>
                            <option value="murder">Murder / Homicide (302 IPC)</option>
                            <option value="rape">Rape / Sexual Assault (376 IPC)</option>
                            <option value="dowry_death">Dowry Death (304B IPC)</option>
                            <option value="robbery">Robbery / Theft (390 IPC)</option>
                            <option value="assault">Assault / Hurt (323 IPC)</option>
                            <option value="fraud">Fraud / Cheating (420 IPC)</option>
                            <option value="cheque_bounce">Cheque Bounce (138 NI Act)</option>
                            <option value="matrimonial">Matrimonial / Divorce</option>
                        </select>
                    </div>
                    
                    <div className="input-group">
                        <label>Evidence Strength</label>
                        <select name="evidenceStrength" value={caseDetails.evidenceStrength} onChange={handleInputChange}>
                            <option value="weak">Weak Evidence</option>
                            <option value="moderate">Moderate Evidence</option>
                            <option value="strong">Strong Evidence</option>
                        </select>
                    </div>
                    
                    <div className="input-group">
                        <label>Court Tier</label>
                        <select name="courtTier" value={caseDetails.courtTier} onChange={handleInputChange}>
                            <option value="district">District Court</option>
                            <option value="high">High Court</option>
                            <option value="supreme">Supreme Court</option>
                        </select>
                    </div>
                    
                    <div className="input-group">
                        <label>Case Complexity</label>
                        <select name="caseComplexity" value={caseDetails.caseComplexity} onChange={handleInputChange}>
                            <option value="low">Low Complexity</option>
                            <option value="moderate">Moderate Complexity</option>
                            <option value="high">High Complexity</option>
                        </select>
                    </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button 
                        className="btn-primary" 
                        onClick={handlePredict} 
                        disabled={isPredicting || !isModelTrained}
                        style={{ flex: 2 }}
                    >
                        {isPredicting ? (
                            <><i className="fas fa-spinner fa-spin"></i> Analyzing Case...</>
                        ) : (
                            <><i className="fas fa-balance-scale"></i> Predict Case Outcome</>
                        )}
                    </button>
                    <button 
                        className="btn-secondary" 
                        onClick={clearForm}
                        style={{ flex: 1 }}
                    >
                        <i className="fas fa-trash"></i> Clear
                    </button>
                </div>
            </div>

            {/* Prediction Results */}
            {predictions && (
                <>
                    {/* Main Prediction Card */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <h3 style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>
                            <i className="fas fa-chart-simple"></i> Prediction Results
                        </h3>
                        
                        {/* Probability Gauge */}
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto' }}>
                                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                                    <path
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="#334155"
                                        strokeWidth="3"
                                    />
                                    <path
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke={predictions.verdictColor}
                                        strokeWidth="3"
                                        strokeDasharray={`${predictions.probability * 100}, 100`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 'bold', color: predictions.verdictColor }}>
                                        {predictions.probabilityPercent}%
                                    </span>
                                </div>
                            </div>
                            <p style={{ color: predictions.verdictColor, fontWeight: 'bold', marginTop: '0.5rem', fontSize: '1.1rem' }}>
                                {predictions.verdict}
                            </p>
                        </div>
                        
                        {/* Stats Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                            <div className="stat-card">
                                <div className="stat-value" style={{ color: predictions.verdictColor }}>{predictions.probabilityPercent}%</div>
                                <div className="stat-label">Conviction Probability</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{predictions.durationYears} years</div>
                                <div className="stat-label">Predicted Duration</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{predictions.durationMonths} months</div>
                                <div className="stat-label">Time to Judgment</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{predictions.hearings}</div>
                                <div className="stat-label">Estimated Hearings</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{predictions.adjournments}</div>
                                <div className="stat-label">Estimated Adjournments</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-value">{predictions.similarCasesCount}</div>
                                <div className="stat-label">Similar Cases Found</div>
                            </div>
                        </div>
                        
                        {/* Phase Breakdown */}
                        <h4 style={{ marginBottom: '1rem', color: 'var(--accent-light)' }}>
                            <i className="fas fa-clock"></i> Phase-wise Timeline
                        </h4>
                        <div style={{ background: 'var(--primary-dark)', borderRadius: '12px', padding: '1rem' }}>
                            {predictions.phaseBreakdown.map((phase, idx) => (
                                <div key={idx} style={{ marginBottom: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <span>{phase.name}</span>
                                        <span>{phase.years.toFixed(1)} years ({phase.months.toFixed(0)} months)</span>
                                    </div>
                                    <div style={{ background: '#334155', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                                        <div style={{ 
                                            width: `${(phase.years / predictions.durationYears) * 100}%`, 
                                            background: 'var(--accent)', 
                                            height: '100%', 
                                            borderRadius: '10px' 
                                        }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Similar Precedents */}
                    {similarCases.length > 0 && (
                        <div className="tool-container" style={{ marginTop: '2rem' }}>
                            <h3 style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>
                                <i className="fas fa-gavel"></i> Similar Precedents ({similarCases.length} found)
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {similarCases.map((case_, idx) => (
                                    <div key={idx} style={{ 
                                        background: 'var(--primary-dark)', 
                                        borderRadius: '12px', 
                                        padding: '1rem',
                                        border: `2px solid ${case_.similarity > 0.7 ? 'var(--success)' : 'var(--border)'}`
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            <div>
                                                <strong style={{ color: 'var(--accent-light)' }}>{case_.case_id}</strong>
                                                <span className="tag" style={{ marginLeft: '0.5rem' }}>Similarity: {(case_.similarity * 100).toFixed(0)}%</span>
                                            </div>
                                            <div>
                                                <span className={`tag`} style={{ 
                                                    background: case_.outcome === 'convicted' ? 'rgba(239, 68, 68, 0.2)' : 
                                                               case_.outcome === 'acquitted' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                                    color: case_.outcome === 'convicted' ? '#ef4444' : 
                                                           case_.outcome === 'acquitted' ? '#10b981' : '#f59e0b'
                                                }}>
                                                    {case_.outcome || 'Unknown'}
                                                </span>
                                            </div>
                                        </div>
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            <i className="fas fa-tag"></i> {case_.crime_type} | 
                                            <i className="fas fa-chart-line" style={{ marginLeft: '0.5rem' }}></i> Evidence: {case_.evidence_strength} |
                                            <i className="fas fa-clock" style={{ marginLeft: '0.5rem' }}></i> Duration: {case_.duration_years} years
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Recommendations */}
                    <div className="tool-container" style={{ marginTop: '2rem' }}>
                        <h3 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>
                            <i className="fas fa-lightbulb"></i> Recommendations
                        </h3>
                        <ul style={{ listStyle: 'none' }}>
                            {predictions.probability > 0.7 ? (
                                <>
                                    <li style={{ marginBottom: '0.75rem', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
                                        <i className="fas fa-check-circle" style={{ color: '#10b981', marginRight: '0.5rem' }}></i> 
                                        <strong>Strong Case:</strong> High probability of conviction based on similar cases
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-clock" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i> 
                                        Expected duration: {predictions.durationYears} years with {predictions.hearings} hearings
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-gavel" style={{ color: '#6366f1', marginRight: '0.5rem' }}></i> 
                                        Prepare thoroughly for {predictions.adjournments} expected adjournments
                                    </li>
                                    <li>
                                        <i className="fas fa-file-alt" style={{ color: '#6366f1', marginRight: '0.5rem' }}></i> 
                                        Gather all evidence and witness statements before trial
                                    </li>
                                </>
                            ) : predictions.probability > 0.4 ? (
                                <>
                                    <li style={{ marginBottom: '0.75rem', padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px' }}>
                                        <i className="fas fa-exclamation-triangle" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i> 
                                        <strong>Uncertain Outcome:</strong> Case could go either way based on historical data
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-handshake" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i> 
                                        Consider mediation or settlement options to avoid lengthy litigation
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-search" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i> 
                                        Strengthen evidence and legal arguments before proceeding
                                    </li>
                                    <li>
                                        <i className="fas fa-user-tie" style={{ color: '#f59e0b', marginRight: '0.5rem' }}></i> 
                                        Consult with an experienced senior advocate for strategy
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li style={{ marginBottom: '0.75rem', padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                                        <i className="fas fa-chart-line" style={{ color: '#ef4444', marginRight: '0.5rem' }}></i> 
                                        <strong>Weak Case:</strong> Low probability of conviction based on similar precedents
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-handshake" style={{ color: '#ef4444', marginRight: '0.5rem' }}></i> 
                                        Strongly consider out-of-court settlement to save time and resources
                                    </li>
                                    <li style={{ marginBottom: '0.75rem' }}>
                                        <i className="fas fa-gavel" style={{ color: '#ef4444', marginRight: '0.5rem' }}></i> 
                                        Weigh cost-benefit of {predictions.durationYears} years of litigation
                                    </li>
                                    <li>
                                        <i className="fas fa-database" style={{ color: '#ef4444', marginRight: '0.5rem' }}></i> 
                                        Review similar precedents above for defense strategy insights
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
};

export default PredictorPage;