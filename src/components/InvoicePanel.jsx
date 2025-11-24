import React from 'react';
import { motion } from 'framer-motion';
import { X, FileText, Calendar, Clock, Zap, DollarSign } from 'lucide-react';

const InvoicePanel = ({ port, onClose }) => {
    if (!port || !port.invoices) return null;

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
                zIndex: 110, // Higher than Sidebar
                color: 'white',
                overflowY: 'auto',
            }}
        >
            <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <FileText size={24} color="var(--rc-gold)" />
                        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Invoice History</h2>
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

                <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <h3 style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '0.5rem' }}>{port.name}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Last 5 recorded transactions</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {port.invoices.map((invoice) => (
                        <motion.div
                            key={invoice.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '12px',
                                padding: '1.25rem',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: 'background 0.2s'
                            }}
                            whileHover={{ background: 'rgba(255,255,255,0.06)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{invoice.shipName}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8', fontSize: '0.9rem' }}>
                                    <Calendar size={14} />
                                    {invoice.date}
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem' }}>Duration</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Clock size={16} color="var(--rc-light-blue)" />
                                        <span>{invoice.duration}</span>
                                    </div>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem' }}>Avg Load</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Zap size={16} color="var(--rc-gold)" />
                                        <span>{invoice.avgLoadMW} MW</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                background: 'rgba(0,0,0,0.2)',
                                padding: '1rem',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Effective Rate</p>
                                    <p style={{ fontSize: '0.9rem' }}>${invoice.rateUSD} / kWh</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10B981' }}>
                                        ${invoice.totalUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </p>
                                    {invoice.originalCurrency.code !== 'USD' && (
                                        <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                            {invoice.originalCurrency.amount.toLocaleString(undefined, { style: 'currency', currency: invoice.originalCurrency.code })}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default InvoicePanel;
