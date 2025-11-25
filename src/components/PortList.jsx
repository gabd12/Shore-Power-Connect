import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Zap } from 'lucide-react';

const PortList = ({ ports, onPortClick, className }) => {
    if (!ports || ports.length === 0) return null;

    return (
        <div className={className} style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '80%',
            maxWidth: '1000px',
            zIndex: 10,
            display: 'flex',
            gap: '1rem',
            overflowX: 'auto',
            padding: '1rem',
            background: 'rgba(0, 20, 40, 0.6)',
            backdropFilter: 'blur(8px)',
            borderRadius: '16px',
            border: '1px solid var(--glass-border)',
        }}>
            {ports.map(port => (
                <motion.div
                    key={port.id}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onPortClick(port)}
                    style={{
                        minWidth: '200px',
                        padding: '1rem',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        cursor: 'pointer',
                        flexShrink: 0,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--rc-gold)' }}>
                        <MapPin size={14} />
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>{port.country}</span>
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {port.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: port.status === 'Installed' ? '#10B981' : port.status === 'In Process' ? '#F59E0B' : '#EF4444'
                        }} />
                        <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{port.status}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default PortList;
