import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Anchor, DollarSign, MapPin, FileText, Scale } from 'lucide-react';
import { shipImages } from '../data/mockData';
import InvoicePanel from './InvoicePanel';
import ShipDetailsPanel from './ShipDetailsPanel';
import PortComparisonPanel from './PortComparisonPanel';

const Sidebar = ({ port, onClose }) => {
    const [showInvoices, setShowInvoices] = useState(false);
    const [selectedShip, setSelectedShip] = useState(null);
    const [showComparison, setShowComparison] = useState(false);

    // Reset views when port changes
    React.useEffect(() => {
        setShowInvoices(false);
        setSelectedShip(null);
        setShowComparison(false);
    }, [port]);

    return (
        <AnimatePresence>
            {port && (
                <>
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
                            background: 'rgba(0, 20, 40, 0.85)',
                            backdropFilter: 'blur(12px)',
                            borderLeft: '1px solid var(--glass-border)',
                            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
                            zIndex: 100,
                            color: 'white',
                            overflowY: 'auto',
                        }}
                    >
                        <div style={{ padding: '2rem' }}>
                            <button
                                onClick={onClose}
                                style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    background: 'none',
                                    border: 'none',
                                    color: 'white',
                                    cursor: 'pointer',
                                }}
                            >
                                <X size={24} />
                            </button>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--rc-gold)' }}>
                                    <MapPin size={16} />
                                    <span style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                                        {port.city}, {port.country}
                                    </span>
                                </div>

                                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{port.name}</h1>

                                <div style={{
                                    display: 'inline-block',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '99px',
                                    background: port.status === 'Installed' ? 'rgba(16, 185, 129, 0.2)' : port.status === 'In Process' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                    color: port.status === 'Installed' ? '#10B981' : port.status === 'In Process' ? '#F59E0B' : '#EF4444',
                                    fontWeight: 'bold',
                                    marginBottom: '2rem',
                                    border: `1px solid ${port.status === 'Installed' ? '#10B981' : port.status === 'In Process' ? '#F59E0B' : '#EF4444'}`
                                }}>
                                    {port.status}
                                </div>

                                <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: '#cbd5e1', marginBottom: '2rem' }}>
                                    {port.description}
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--rc-light-blue)' }}>
                                            <Zap size={20} />
                                            <h3>Shore Power Specs</h3>
                                        </div>
                                        <ul style={{ listStyle: 'none', color: '#cbd5e1', padding: 0 }}>
                                            <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'white' }}>Voltage:</strong> {port.shorePowerInfo.voltage}</li>
                                            <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'white' }}>Frequency:</strong> {port.shorePowerInfo.frequency}</li>
                                            <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'white' }}>Capacity:</strong> {port.shorePowerInfo.capacity}</li>
                                            <li style={{ marginBottom: '0.5rem' }}><strong style={{ color: 'white' }}>Max Power:</strong> {port.maxPowerOutput}</li>
                                            <li><strong style={{ color: 'white' }}>Cable System:</strong> {port.cableManagementSystem}</li>
                                        </ul>
                                    </div>

                                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--rc-gold)' }}>
                                            <DollarSign size={20} />
                                            <h3>Cost Estimation</h3>
                                        </div>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                                            ${port.costPerKWh} <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/ kWh</span>
                                        </p>
                                        <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '0.25rem', marginBottom: '1rem' }}>
                                            {port.financialType}
                                        </p>

                                        {port.financialDetails && (
                                            <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                    <span>Connection Fee:</span>
                                                    <strong>{port.financialDetails.connectionFee}</strong>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                    <span>Demand Charge:</span>
                                                    <strong>{port.financialDetails.demandCharge}</strong>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                    <span>Taxes:</span>
                                                    <strong>{port.financialDetails.taxes}</strong>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={() => setShowComparison(true)}
                                            style={{
                                                width: '100%',
                                                padding: '0.5rem',
                                                background: 'rgba(255,255,255,0.1)',
                                                border: '1px solid var(--rc-gold)',
                                                borderRadius: '6px',
                                                color: 'var(--rc-gold)',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                        >
                                            <Scale size={16} />
                                            Port Versus
                                        </button>
                                    </div>
                                </div>

                                {port.invoices && port.invoices.length > 0 && (
                                    <button
                                        onClick={() => setShowInvoices(true)}
                                        style={{
                                            width: '100%',
                                            padding: '1rem',
                                            marginBottom: '2rem',
                                            background: 'linear-gradient(135deg, var(--rc-blue) 0%, var(--rc-light-blue) 100%)',
                                            border: 'none',
                                            borderRadius: '12px',
                                            color: 'white',
                                            fontWeight: 'bold',
                                            fontSize: '1rem',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                            transition: 'transform 0.2s, box-shadow 0.2s'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                                        }}
                                    >
                                        <FileText size={20} />
                                        View Invoices
                                    </button>
                                )}

                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--rc-white)' }}>
                                        <Anchor size={20} />
                                        <h3>Compatible Ships</h3>
                                    </div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                        {port.compatibleShips.map(ship => (
                                            <motion.div
                                                key={ship}
                                                onClick={() => setSelectedShip(ship)}
                                                whileHover={{ scale: 1.05 }}
                                                style={{
                                                    background: 'rgba(255,255,255,0.1)',
                                                    padding: '0.5rem',
                                                    borderRadius: '8px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    gap: '0.5rem',
                                                    width: '120px',
                                                    cursor: 'pointer',
                                                    border: '1px solid transparent',
                                                    transition: 'border-color 0.2s'
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--rc-light-blue)'}
                                                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                                            >
                                                <img
                                                    src={shipImages[ship]}
                                                    alt={ship}
                                                    style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
                                                />
                                                <span style={{ fontSize: '0.8rem', textAlign: 'center' }}>{ship}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                            </motion.div>
                        </div>
                    </motion.div>

                    {showInvoices && (
                        <InvoicePanel
                            port={port}
                            onClose={() => setShowInvoices(false)}
                        />
                    )}

                    {selectedShip && (
                        <ShipDetailsPanel
                            shipName={selectedShip}
                            onClose={() => setSelectedShip(null)}
                        />
                    )}

                    {showComparison && (
                        <PortComparisonPanel
                            currentPort={port}
                            onClose={() => setShowComparison(false)}
                        />
                    )}
                </>
            )}
        </AnimatePresence>
    );
};

export default Sidebar;
