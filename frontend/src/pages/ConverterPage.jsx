import React, { useState, useEffect, useCallback } from 'react';
import { getDatasetByType } from '../data/lawConverterData';

const ConverterPage = ({ onBack }) => {
    const [activeCodeType, setActiveCodeType] = useState('IPC');
    const [currentDataset, setCurrentDataset] = useState([]);
    const [currentFilter, setCurrentFilter] = useState('all');
    const [currentSearch, setCurrentSearch] = useState('');
    const [expandedCard, setExpandedCard] = useState(null);

    useEffect(() => {
        const dataset = getDatasetByType(activeCodeType);
        setCurrentDataset(dataset);
        setExpandedCard(null);
    }, [activeCodeType]);

    const getFilteredData = useCallback(() => {
        let filtered = [...currentDataset];
        
        // Apply filter
        if (currentFilter !== 'all') {
            filtered = filtered.filter(item => item.mapType === currentFilter);
        }
        
        // Apply search
        if (currentSearch.trim()) {
            const searchTerm = currentSearch.trim().toLowerCase();
            filtered = filtered.filter(item =>
                item.oldLabel.toLowerCase().includes(searchTerm) ||
                item.oldDesc.toLowerCase().includes(searchTerm) ||
                item.newLabel.toLowerCase().includes(searchTerm) ||
                (item.newDesc && item.newDesc.toLowerCase().includes(searchTerm)) ||
                (item.chapter && item.chapter.toLowerCase().includes(searchTerm))
            );
        }
        
        return filtered;
    }, [currentDataset, currentFilter, currentSearch]);

    const toggleExpand = (index) => {
        setExpandedCard(expandedCard === index ? null : index);
    };

    const getMapClass = (mapType) => {
        switch(mapType) {
            case 'direct': return 'map-direct';
            case 'modified': return 'map-modified';
            case 'omitted': return 'map-omitted';
            case 'replacement': return 'map-new';
            default: return 'map-direct';
        }
    };

    const getMapLabel = (mapType) => {
        switch(mapType) {
            case 'direct': return 'Direct';
            case 'modified': return 'Modified';
            case 'omitted': return 'Omitted';
            case 'replacement': return 'New Provision';
            default: return mapType;
        }
    };

    const filteredData = getFilteredData();

    return (
        <div className="page-container">
            <div className="tool-header">
                <h2><i className="fas fa-exchange-alt"></i> Unified Legal Converter</h2>
                <button className="back-btn" onClick={onBack}>
                    <i className="fas fa-arrow-left"></i> Back to Home
                </button>
            </div>

            {/* Code Selector */}
            <div style={{ 
                display: 'flex', 
                gap: '0.75rem', 
                flexWrap: 'wrap', 
                marginBottom: '2rem',
                justifyContent: 'center'
            }}>
                <button 
                    className={activeCodeType === 'IPC' ? 'btn-primary' : 'btn-secondary'}
                    style={{ padding: '0.6rem 1.5rem', borderRadius: '40px' }}
                    onClick={() => setActiveCodeType('IPC')}
                >
                    <i className="fas fa-book"></i> IPC → BNS
                </button>
                <button 
                    className={activeCodeType === 'CRPC' ? 'btn-primary' : 'btn-secondary'}
                    style={{ padding: '0.6rem 1.5rem', borderRadius: '40px' }}
                    onClick={() => setActiveCodeType('CRPC')}
                >
                    <i className="fas fa-gavel"></i> CrPC → BNSS
                </button>
                <button 
                    className={activeCodeType === 'IEA' ? 'btn-primary' : 'btn-secondary'}
                    style={{ padding: '0.6rem 1.5rem', borderRadius: '40px' }}
                    onClick={() => setActiveCodeType('IEA')}
                >
                    <i className="fas fa-file-alt"></i> IEA → BSA
                </button>
            </div>

            {/* Search Panel */}
            <div className="tool-container" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: 2, position: 'relative' }}>
                        <i className="fas fa-search" style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#818cf8' }}></i>
                        <input 
                            type="text" 
                            value={currentSearch}
                            onChange={(e) => setCurrentSearch(e.target.value)}
                            placeholder="Search by section number, description, or new code..."
                            style={{ 
                                width: '100%', 
                                padding: '1rem 1rem 1rem 3rem',
                                background: 'var(--primary-dark)',
                                border: '2px solid var(--border)',
                                borderRadius: '60px',
                                fontSize: '1rem',
                                color: 'white'
                            }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '0.6rem' }}>
                        <button 
                            className={currentFilter === 'all' ? 'btn-primary' : 'btn-secondary'}
                            style={{ padding: '0.5rem 1.2rem', borderRadius: '40px', fontSize: '0.85rem' }}
                            onClick={() => setCurrentFilter('all')}
                        >
                            All
                        </button>
                        <button 
                            className={currentFilter === 'modified' ? 'btn-primary' : 'btn-secondary'}
                            style={{ padding: '0.5rem 1.2rem', borderRadius: '40px', fontSize: '0.85rem' }}
                            onClick={() => setCurrentFilter('modified')}
                        >
                            Modified
                        </button>
                        <button 
                            className={currentFilter === 'direct' ? 'btn-primary' : 'btn-secondary'}
                            style={{ padding: '0.5rem 1.2rem', borderRadius: '40px', fontSize: '0.85rem' }}
                            onClick={() => setCurrentFilter('direct')}
                        >
                            Direct
                        </button>
                    </div>
                </div>
                <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    📌 Showing {filteredData.length} of {currentDataset.length} sections · {activeCodeType} mapping · click card for details
                </div>
            </div>

            {/* Cards Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {filteredData.map((item, idx) => (
                    <div 
                        key={idx}
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: `1px solid ${expandedCard === idx ? 'var(--accent)' : 'var(--border)'}`,
                            borderRadius: '24px',
                            padding: '0 0 0 1rem',
                            transition: '0.15s',
                            cursor: 'pointer'
                        }}
                    >
                        <div 
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem 1rem 1rem 0',
                                flexWrap: 'wrap',
                                gap: '0.8rem'
                            }}
                            onClick={() => toggleExpand(idx)}
                        >
                            <span style={{
                                background: 'var(--primary-medium)',
                                borderRadius: '40px',
                                padding: '0.35rem 1.2rem',
                                fontWeight: 700,
                                fontFamily: 'monospace',
                                fontSize: '1rem',
                                minWidth: '110px',
                                textAlign: 'center',
                                borderLeft: `3px solid var(--accent)`
                            }}>
                                <i className="fas fa-code-branch"></i> {item.oldLabel}
                            </span>
                            <span style={{ flex: 2, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {item.oldDesc}
                            </span>
                            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                                <span className={`tag`} style={{ 
                                    background: item.mapType === 'direct' ? 'rgba(6, 95, 70, 0.2)' : 
                                               item.mapType === 'modified' ? 'rgba(146, 64, 14, 0.2)' : 
                                               'rgba(127, 29, 29, 0.2)',
                                    color: item.mapType === 'direct' ? '#6ee7b7' : 
                                           item.mapType === 'modified' ? '#fcd34d' : '#fca5a5'
                                }}>
                                    {getMapLabel(item.mapType)}
                                </span>
                                <i className="fas fa-arrow-right" style={{ color: 'var(--accent)' }}></i>
                                <span style={{
                                    background: 'var(--primary-light)',
                                    padding: '0.3rem 1.2rem',
                                    borderRadius: '40px',
                                    fontWeight: 600,
                                    color: '#c4b5fd'
                                }}>
                                    {item.newLabel}
                                </span>
                                <i className={`fas fa-chevron-${expandedCard === idx ? 'up' : 'down'} expand-icon`} style={{ color: 'var(--text-muted)' }}></i>
                            </div>
                        </div>
                        
                        {expandedCard === idx && (
                            <div style={{ 
                                padding: '0 0 1.2rem 0',
                                borderTop: '1px dashed var(--border)',
                                marginTop: '0.2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem'
                            }}>
                                <div style={{ background: 'var(--primary-dark)', borderRadius: '18px', padding: '1rem 1.3rem' }}>
                                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                                        <strong style={{ color: '#a5b4fc' }}><i className="fas fa-gavel"></i> New Provision:</strong>
                                        <span>{item.newLabel} — {item.newDesc || "Corresponding provision"}</span>
                                    </div>
                                    <div style={{ marginTop: '12px', display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem' }}>
                                        <span><strong>Chapter:</strong> {item.chapter || 'General'}</span>
                                        <span><strong>Mapping type:</strong> {getMapLabel(item.mapType)}</span>
                                        <span><strong>Notes:</strong> {item.notes || 'Standard realignment'}</span>
                                    </div>
                                    {item.mapType === 'omitted' && (
                                        <div style={{ marginTop: '12px', background: '#2d1a2e', padding: '0.5rem 1rem', borderRadius: '16px' }}>
                                            <i className="fas fa-exclamation-triangle"></i> This provision has been omitted / decriminalized in the new Sanhita.
                                        </div>
                                    )}
                                    {item.mapType === 'modified' && (
                                        <div style={{ marginTop: '12px', background: '#1e293b', padding: '0.5rem 1rem', borderRadius: '16px' }}>
                                            <i className="fas fa-pen-fancy"></i> Modified structure: ensure to cite corresponding new section.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {filteredData.length === 0 && (
                <div style={{ 
                    background: 'var(--primary-dark)', 
                    borderRadius: '2rem', 
                    padding: '3rem', 
                    textAlign: 'center' 
                }}>
                    <i className="fas fa-search-minus"></i> 
                    <p style={{ marginTop: '1rem' }}>No matching sections found.</p>
                </div>
            )}

            {/* Info Box */}
            <div style={{ 
                marginTop: '2rem', 
                padding: '1rem', 
                background: 'rgba(99, 102, 241, 0.1)', 
                borderRadius: '8px',
                border: '1px solid var(--accent)',
                textAlign: 'center'
            }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    <i className="fas fa-gavel"></i> NyaySarthi · IPC→BNS, CrPC→BNSS, IEA→BSA · based on official schedules 2023
                </p>
            </div>
        </div>
    );
};

export default ConverterPage;