import React from 'react';
import { motion } from 'framer-motion';
import { X, Anchor, Zap, Settings, Activity, ShieldCheck, Maximize, GitMerge } from 'lucide-react';
import { shipImages, shipDetails } from '../data/mockData';

const ShipDetailsPanel = ({ shipName, onClose }) => {
    const details = shipDetails[shipName];

    if (!details) return null;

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
                width: '50%',
                maxWidth: '600px',
                background: 'rgba(0, 20, 40, 0.95)',
                backdropFilter: 'blur(16px)',
                borderLeft: '1px solid var(--glass-border)',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
                zIndex: 120, // Higher than Sidebar and InvoicePanel
                color: 'white',
                overflowY: 'auto',
            }}
        >
            <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Anchor size={24} color="var(--rc-light-blue)" />
                        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Ship Specifications</h2>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            padding: '0.5rem',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                    >
                        <X size={24} />
                    </button>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <img
                        src={shipImages[shipName]}
                        alt={shipName}
                        style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                    <h1 style={{ fontSize: '2rem', lineHeight: 1.1 }}>{shipName}</h1>
                </div>

                <div style={{ display: 'grid', gap: '1rem' }}>
                    {/* Electrical Specs */}
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--rc-gold)' }}>
                            <Zap size={20} />
                            <h3 style={{ margin: 0 }}>Electrical Capabilities</h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Nominal Voltage</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.nominalVoltage}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Frequency</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.frequencyCompatibility}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Max Power Demand</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.maxPowerDemand}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Galvanic Isolation</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.galvanicIsolation}</p>
                            </div>
                        </div>
                    </div>

                    {/* Connection Specs */}
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--rc-light-blue)' }}>
                            <GitMerge size={20} />
                            <h3 style={{ margin: 0 }}>Connection Configuration</h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Door Frame Location</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.doorFrameLocation}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Connection Side</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.connectionSide}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>CMS Max Extension</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.cmsMaxExtension}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Automation Level</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.syncAutomation}</p>
                            </div>
                        </div>
                    </div>

                    {/* Compliance */}
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#10B981' }}>
                            <ShieldCheck size={20} />
                            <h3 style={{ margin: 0 }}>Compliance & Standards</h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Class Notation</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.classNotation}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>IEC/IEEE 80005</p>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{details.iecCompliance}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ShipDetailsPanel;
