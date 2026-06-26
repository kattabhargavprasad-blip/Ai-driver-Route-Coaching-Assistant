import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trash2, Copy, Download, Navigation, Clock, Filter, X } from 'lucide-react';
import { useRoute } from '../context/RouteContext';
import { useRoute as useCurrentRoute } from '../context/RouteContext';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import { format } from 'date-fns';

export default function History() {
  const { history, deleteRoute, setCurrentRoute } = useRoute();
  const [search, setSearch] = useState('');
  const [filterVehicle, setFilterVehicle] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = history
    .filter(r => {
      const q = search.toLowerCase();
      const matchSearch = !q || r.source?.toLowerCase().includes(q) || r.destination?.toLowerCase().includes(q);
      const matchVehicle = filterVehicle === 'all' || r.vehicleType === filterVehicle;
      return matchSearch && matchVehicle;
    })
    .sort((a, b) => sortBy === 'newest' ? b.id - a.id : a.id - b.id);

  const handleCopy = (route) => {
    const text = `Route: ${route.source} → ${route.destination} | ${route.vehicleType} | ${route.stats?.distance} | ${route.stats?.duration} | Fuel: ${route.stats?.fuelCost}`;
    navigator.clipboard.writeText(text);
    toast.success('Copied!');
  };

  const handleExport = (route) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setTextColor(37, 99, 235);
    doc.text('Manivtha Tours & Travels — Route Report', 20, 20);
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(`${route.source} → ${route.destination}`, 20, 35);
    doc.text(`Vehicle: ${route.vehicleType}`, 20, 48);
    doc.text(`Distance: ${route.stats?.distance} | ETA: ${route.stats?.duration}`, 20, 61);
    doc.text(`Fuel Cost: ${route.stats?.fuelCost} | Saved: ${route.stats?.fuelSaved}`, 20, 74);
    doc.text(`Generated: ${new Date(route.createdAt).toLocaleString()}`, 20, 87);
    doc.save(`Route_${route.source}_${route.destination}.pdf`);
    toast.success('PDF exported!');
  };

  const handleView = (route) => {
    setCurrentRoute(route);
  };

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 24px' }}>
        
        {/* Header */}
        <motion.div style={{ marginBottom: '32px' }} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 900, color: 'var(--text)', marginBottom: '8px' }}>
            Route <span className="gradient-text">History</span>
          </h1>
          <p style={{ color: '#94A3B8' }}>View, search, and manage all your previously generated routes</p>
        </motion.div>

        {/* Filters */}
        <motion.div className="glass-card" style={{ padding: '16px 20px', marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input className="input-field" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search routes..." style={{ paddingLeft: '38px', padding: '10px 14px 10px 38px' }} />
          </div>
          <select className="input-field" value={filterVehicle} onChange={e => setFilterVehicle(e.target.value)}
            style={{ width: 'auto', padding: '10px 14px' }}>
            <option value="all">All Vehicles</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Tempo Traveller">Tempo Traveller</option>
          </select>
          <select className="input-field" value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{ width: 'auto', padding: '10px 14px' }}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
          <div style={{ color: '#94A3B8', fontSize: '0.85rem', fontWeight: 500 }}>
            {filtered.length} of {history.length} routes
          </div>
        </motion.div>

        {/* Routes list */}
        {filtered.length === 0 ? (
          <motion.div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🗺️</div>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
              {history.length === 0 ? 'No Routes Yet' : 'No Matching Routes'}
            </h3>
            <p style={{ color: '#94A3B8', marginBottom: '24px' }}>
              {history.length === 0 ? 'Generate your first AI route to see it here' : 'Try adjusting your search filters'}
            </p>
            <Link to="/planner"><button className="btn-primary">Plan Your First Route</button></Link>
          </motion.div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <AnimatePresence>
              {filtered.map((route, i) => (
                <motion.div key={route.id} className="glass-card"
                  style={{ padding: '20px 24px', borderLeft: '4px solid #2563EB' }}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }} transition={{ delay: i * 0.05 }}
                  whileHover={{ x: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>
                          {route.source} <span style={{ color: '#06B6D4' }}>→</span> {route.destination}
                        </h3>
                        <span className="badge badge-blue" style={{ fontSize: '0.72rem' }}>{route.vehicleType}</span>
                        {route.avoidTolls && <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>Toll-Free</span>}
                      </div>
                      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                        {[
                          { icon: '📏', label: route.stats?.distance },
                          { icon: '⏱️', label: route.stats?.duration },
                          { icon: '⛽', label: route.stats?.fuelCost },
                          { icon: '⚡', label: `Saved ${route.stats?.fuelSaved}` },
                        ].map(s => (
                          <div key={s.icon} style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'flex', gap: '4px', alignItems: 'center' }}>
                            <span>{s.icon}</span> <span>{s.label}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} />
                        {route.createdAt ? format(new Date(route.createdAt), 'MMM d, yyyy · h:mm a') : 'Recently'}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to="/results">
                        <button onClick={() => handleView(route)} style={{
                          padding: '8px 14px', borderRadius: '10px', border: '1px solid rgba(37,99,235,0.25)',
                          background: 'rgba(37,99,235,0.06)', color: '#2563EB', cursor: 'pointer',
                          fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px',
                          transition: 'all 0.2s', fontFamily: 'Inter,sans-serif'
                        }}>
                          <Navigation size={13} /> View
                        </button>
                      </Link>
                      <button onClick={() => handleCopy(route)} style={{
                        width: '34px', height: '34px', borderRadius: '10px', border: '1px solid var(--card-border)',
                        background: 'transparent', color: '#94A3B8', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
                      }}>
                        <Copy size={14} />
                      </button>
                      <button onClick={() => handleExport(route)} style={{
                        width: '34px', height: '34px', borderRadius: '10px', border: '1px solid var(--card-border)',
                        background: 'transparent', color: '#94A3B8', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
                      }}>
                        <Download size={14} />
                      </button>
                      <button onClick={() => { deleteRoute(route.id); toast.success('Route deleted'); }} style={{
                        width: '34px', height: '34px', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.2)',
                        background: 'rgba(239,68,68,0.06)', color: '#EF4444', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
                      }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
