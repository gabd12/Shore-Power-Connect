import React, { useState, useMemo } from 'react';
import GlobeViz from './components/GlobeViz';
import Sidebar from './components/Sidebar';
import Controls from './components/Controls';
import PortList from './components/PortList';
import { ports } from './data/mockData';

function App() {
    const [selectedPort, setSelectedPort] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        status: 'All',
        shipClass: 'All',
        country: 'All',
        city: 'All',
    });

    const filteredPorts = useMemo(() => {
        return ports.filter(port => {
            // Search Filter
            const matchesSearch =
                port.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                port.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                port.country.toLowerCase().includes(searchTerm.toLowerCase());

            // Status Filter
            const matchesStatus = filters.status === 'All' || port.status === filters.status;

            // Ship Class Filter
            const matchesShipClass = filters.shipClass === 'All' || port.compatibleShips.includes(filters.shipClass);

            // Country Filter
            const matchesCountry = filters.country === 'All' || port.country === filters.country;

            // City Filter
            const matchesCity = filters.city === 'All' || port.city === filters.city;

            return matchesSearch && matchesStatus && matchesShipClass && matchesCountry && matchesCity;
        });
    }, [searchTerm, filters]);

    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
            <GlobeViz
                onPortClick={setSelectedPort}
                filteredPorts={filteredPorts}
                selectedPort={selectedPort}
            />

            <Controls
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filters={filters}
                setFilters={setFilters}
                className={selectedPort ? "mobile-hidden" : ""}
            />

            <PortList
                ports={filteredPorts}
                onPortClick={(port) => {
                    setSelectedPort(port);
                    // Optional: You might want to trigger the globe zoom here too if not handled by GlobeViz prop updates
                }}
                className={selectedPort ? "mobile-hidden" : ""}
            />

            <Sidebar
                port={selectedPort}
                onClose={() => setSelectedPort(null)}
            />

            {/* Logo / Title Overlay */}
            <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                pointerEvents: 'none',
                zIndex: 10
            }}>
                <h1 style={{
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                }}>
                    Shore Power <span style={{ color: 'var(--rc-gold)' }}>Connect</span>
                </h1>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Royal Caribbean Group</p>
            </div>
        </div>
    );
}

export default App;
