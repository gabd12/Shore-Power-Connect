import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X, Search, ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ports } from '../data/mockData';

const PortComparisonPanel = ({ currentPort, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [comparisonPort, setComparisonPort] = useState(null);

    const availablePorts = useMemo(() => {
        return ports.filter(p =>
            p.id !== currentPort.id &&
            (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.city.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [currentPort, searchTerm]);

    const calculateDelta = (current, other) => {
        const diff = current - other;
        if (other === 0) {
            return {
                diff: Math.abs(diff).toFixed(2),
                percent: 'N/A',
                isCheaper: false, // Technically infinite percent more expensive if current > 0
                isEqual: diff === 0
            };
        }
        const percent = ((diff / other) * 100).toFixed(1);
        return {
            diff: Math.abs(diff).toFixed(2),
            percent: Math.abs(percent),
            isCheaper: diff < 0,
            isEqual: diff === 0
        };
    };

    return (
        <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
                position: 'absolute',
                top: 0,
                right: 0,
                height: '100%',
                width: comparisonPort ? '100%' : '50%', // Expand to full width for comparison
                maxWidth: comparisonPort ? '100%' : '600px',
                background: 'rgba(0, 20, 40, 0.95)',
                backdropFilter: 'blur(16px)',
                borderLeft: '1px solid var(--glass-border)',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
                zIndex: 130,
                color: 'white',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            {/* Header */}
            <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
                    {comparisonPort ? 'Port Comparison' : 'Select Port to Compare'}
                </h2>
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        borderRadius: '50%',
                    }}
                >
                    <X size={24} />
                </button>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                {!comparisonPort ? (
                    // SEARCH MODE
                    <>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            background: 'rgba(255,255,255,0.1)',
                            padding: '0.75rem 1rem',
                            borderRadius: '12px',
                            marginBottom: '2rem'
                        }}>
                            <Search size={20} color="#94a3b8" style={{ marginRight: '0.75rem' }} />
                            <input
                                type="text"
                                placeholder="Search ports..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'white',
                                    fontSize: '1rem',
                                    width: '100%',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {availablePorts.map(port => (
                                <motion.div
                                    key={port.id}
                                    onClick={() => setComparisonPort(port)}
                                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.15)' }}
                                    style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        padding: '1.5rem',
                                        borderRadius: '12px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                >
                                    <div>
                                        <h3 style={{ margin: '0 0 0.25rem 0' }}>{port.name}</h3>
                                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>{port.city}, {port.country}</p>
                                    </div>
                                    <ArrowRight size={20} color="var(--rc-gold)" />
                                </motion.div>
                            ))}
                        </div>
                    </>
                ) : (
                    // COMPARISON MODE
                    <div style={{ display: 'flex', height: '100%', gap: '2rem', position: 'relative' }}>

                        {/* Left: Current Port */}
                        <div style={{ flex: 1, paddingRight: '1rem' }}>
                            <h3 style={{ color: 'var(--rc-gold)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>Current Port</h3>
                            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>{currentPort.name}</h1>

                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem', textAlign: 'center' }}>
                                <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>Cost per kWh</p>
                                <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>${currentPort.costPerKWh}</p>
                                <p style={{ color: '#cbd5e1' }}>{currentPort.financialType}</p>
                            </div>

                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                                <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Additional Fees</h4>
                                <div style={{ display: 'grid', gap: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Connection</span>
                                        <strong>{currentPort.financialDetails?.connectionFee || 'N/A'}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Demand Charge</span>
                                        <strong>{currentPort.financialDetails?.demandCharge || 'N/A'}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Taxes</span>
                                        <strong>{currentPort.financialDetails?.taxes || 'N/A'}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Center: Delta Overlay */}
                        <div style={{
                            position: 'absolute',
                            left: '50%',
                            top: '20%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: 10,
                            background: 'rgba(0,0,0,0.8)',
                            backdropFilter: 'blur(8px)',
                            padding: '1rem 2rem',
                            borderRadius: '16px',
                            border: '1px solid var(--rc-gold)',
                            textAlign: 'center',
                            minWidth: '200px'
                        }}>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Price Delta</p>
                            {(() => {
                                const delta = calculateDelta(currentPort.costPerKWh, comparisonPort.costPerKWh);
                                return (
                                    <>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            fontWeight: 'bold',
                                            color: delta.isEqual ? 'white' : delta.isCheaper ? '#10B981' : '#EF4444',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            {delta.isEqual ? <Minus size={32} /> : delta.isCheaper ? <TrendingDown size={32} /> : <TrendingUp size={32} />}
                                            ${delta.diff}
                                        </div>
                                        <p style={{ color: delta.isEqual ? '#cbd5e1' : delta.isCheaper ? '#10B981' : '#EF4444', margin: 0 }}>
                                            {delta.isEqual ? 'Same Price' : delta.isCheaper ? `${delta.percent}% Cheaper` : `${delta.percent}% More Expensive`}
                                        </p>
                                    </>
                                );
                            })()}
                        </div>

                        {/* Divider */}
                        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>

                        {/* Right: Comparison Port */}
                        <div style={{ flex: 1, paddingLeft: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ color: 'var(--rc-light-blue)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>Comparison Port</h3>
                                <button
                                    onClick={() => setComparisonPort(null)}
                                    style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
                                >
                                    Change
                                </button>
                            </div>
                            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>{comparisonPort.name}</h1>

                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem', textAlign: 'center' }}>
                                <p style={{ color: '#94a3b8', marginBottom: '0.5rem' }}>Cost per kWh</p>
                                <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>${comparisonPort.costPerKWh}</p>
                                <p style={{ color: '#cbd5e1' }}>{comparisonPort.financialType}</p>
                            </div>

                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                                <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Additional Fees</h4>
                                <div style={{ display: 'grid', gap: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Connection</span>
                                        <strong>{comparisonPort.financialDetails?.connectionFee || 'N/A'}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Demand Charge</span>
                                        <strong>{comparisonPort.financialDetails?.demandCharge || 'N/A'}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#94a3b8' }}>Taxes</span>
                                        <strong>{comparisonPort.financialDetails?.taxes || 'N/A'}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default PortComparisonPanel;
