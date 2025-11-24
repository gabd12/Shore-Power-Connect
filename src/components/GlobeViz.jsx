import React, { useState, useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';
import * as THREE from 'three';
import { ports } from '../data/mockData';

const GlobeViz = ({ onPortClick, filteredPorts, selectedPort }) => {
  const globeEl = useRef();
  const [hoveredPort, setHoveredPort] = useState(null);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    // Auto-rotate
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }

    // Handle resize
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // React to selectedPort changes
  useEffect(() => {
    if (selectedPort && globeEl.current) {
      // Stop auto-rotation
      globeEl.current.controls().autoRotate = false;

      // Smoothly fly to the selected port
      globeEl.current.pointOfView({
        lat: selectedPort.lat,
        lng: selectedPort.lng,
        altitude: 1.5 // Zoom level (lower is closer)
      }, 2000); // Duration in ms
    }
  }, [selectedPort]);

  const getMarkerColor = (status) => {
    switch (status) {
      case 'Installed': return '#10B981'; // Green
      case 'In Process': return '#F59E0B'; // Yellow
      case 'Pending': return '#EF4444'; // Red
      default: return '#FFFFFF';
    }
  };

  const handlePortClick = (port) => {
    onPortClick(port);
    // Immediate feedback handled by the useEffect via prop change, 
    // but we can also trigger it here for direct clicks if needed.
    // However, relying on the prop change is cleaner for both list and map clicks.
  };

  // Force re-render of objects when selection changes
  const globeObjects = React.useMemo(() => [...filteredPorts], [filteredPorts, selectedPort]);

  return (
    <Globe
      ref={globeEl}
      width={dimensions.width}
      height={dimensions.height}
      globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
      backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

      // Custom 3D shapes (Lines + Selection Ring)
      objectsData={globeObjects}
      objectLat="lat"
      objectLng="lng"
      objectAltitude={0}
      objectThreeObject={(d) => {
        const group = new THREE.Group();

        // 1. The Line (Cylinder)
        // Radius: 0.3 (twice as thick), Height: 30, Segments: 8
        const geometry = new THREE.CylinderGeometry(0.3, 0.3, 30, 8);
        geometry.rotateX(Math.PI / 2);
        geometry.translate(0, 0, 15); // Shift up along Z (normal) by half height (30/2)

        const material = new THREE.MeshLambertMaterial({
          color: getMarkerColor(d.status),
          transparent: true,
          opacity: 0.8
        });
        const cylinder = new THREE.Mesh(geometry, material);
        group.add(cylinder);

        // 2. Selection Outline (Static Ring)
        if (selectedPort && d.id === selectedPort.id) {
          const ringGeo = new THREE.RingGeometry(0.8, 1.2, 32);
          const ringMat = new THREE.MeshBasicMaterial({
            color: '#3b82f6',
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 1.0
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.position.z = 0.05; // Lift slightly above surface
          group.add(ring);
        }

        return group;
      }}
      objectLabel={(d) => `
        <div style="
          background: rgba(0,0,0,0.8); 
          color: white; 
          padding: 8px; 
          border-radius: 4px; 
          font-family: sans-serif;
          border: 1px solid ${getMarkerColor(d.status)};
        ">
          <b>${d.name}</b><br/>
          ${d.city}, ${d.country}<br/>
          <span style="color: ${getMarkerColor(d.status)}">${d.status}</span>
        </div>
      `}
      onObjectClick={handlePortClick}
      onObjectHover={setHoveredPort}

      // Dots at the base
      pointsData={filteredPorts}
      pointLat="lat"
      pointLng="lng"
      pointColor={(d) => getMarkerColor(d.status)}
      pointAltitude={0}
      pointRadius={0.6} // Slightly larger dot base
      onPointClick={handlePortClick}
      onPointHover={setHoveredPort}
    />
  );
};

export default GlobeViz;
