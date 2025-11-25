import React, { useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { shipClasses, ports } from '../data/mockData';

const Controls = ({ searchTerm, setSearchTerm, filters, setFilters, className }) => {
    const uniqueCountries = useMemo(() => [...new Set(ports.map(p => p.country))].sort(), []);
    const uniqueCities = useMemo(() => [...new Set(ports.map(p => p.city))].sort(), []);

    return (
        <div className={className} style={{
            position: 'absolute',
            top: '2rem',
            left: '2rem',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            width: '350px',
            maxHeight: 'calc(100vh - 100px)',
            overflowY: 'auto',
            paddingBottom: '1rem'
        }}>
            {/* Search Bar */}
            <div style={{
                position: 'relative',
                background: 'rgba(0, 20, 40, 0.7)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}>
                <Search size={20} color="var(--rc-gold)" />
                <input
                    type="text"
                    placeholder="Search ports, cities, countries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        width: '100%',
                        outline: 'none',
                        fontSize: '1rem',
                    }}
                />
            </div>

            {/* Filters */}
            <div style={{
                background: 'rgba(0, 20, 40, 0.7)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--rc-light-blue)', marginBottom: '0.5rem' }}>
                    <Filter size={16} />
                    <span style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.8rem' }}>Filters</span>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>Status</label>
                    <select
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            outline: 'none',
                        }}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Installed">Installed</option>
                        <option value="In Process">In Process</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>Country</label>
                    <select
                        value={filters.country}
                        onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            outline: 'none',
                        }}
                    >
                        <option value="All">All Countries</option>
                        {uniqueCountries.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>City</label>
                    <select
                        value={filters.city}
                        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            outline: 'none',
                        }}
                    >
                        <option value="All">All Cities</option>
                        {uniqueCities.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#cbd5e1' }}>Ship Class</label>
                    <select
                        value={filters.shipClass}
                        onChange={(e) => setFilters({ ...filters, shipClass: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            outline: 'none',
                        }}
                    >
                        <option value="All">All Ship Classes</option>
                        {shipClasses.map(cls => (
                            <option key={cls} value={cls}>{cls}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Controls;
