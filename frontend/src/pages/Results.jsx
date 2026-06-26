import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Navigation, MapPin, Fuel, Coffee, Shield, Zap, Clock, 
  AlertTriangle, Copy, Download, RefreshCw, ChevronRight,
  TrendingUp, Star, Info, CheckCircle
} from 'lucide-react';
import { useRoute } from '../context/RouteContext';
import { generateAIRoute } from '../utils/aiEngine';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';

// Fix Leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createColorIcon = (color) => L.divIcon({
  className: '',
  html: `<div style="width:20px;height:20px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function MapContent({ mapData, fuelStops, restStops }) {
  const map = useMap();
  const { startCoords, endCoords } = mapData;
  
  useEffect(() => {
    if (startCoords && endCoords) {
      const bounds = L.latLngBounds([startCoords, endCoords]);
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [startCoords, endCoords, map]);

  const routePath = mapData.routeCoordinates || [
    startCoords,
    mapData.midCoords,
    endCoords
  ].filter(Boolean);

  return (
    <>
      <Marker position={startCoords} icon={createColorIcon('#2563EB')}>
        <Popup>📍 Start: Departure Point</Popup>
      </Marker>
      <Marker position={endCoords} icon={createColorIcon('#10B981')}>
        <Popup>🏁 Destination</Popup>
      </Marker>
      
      {/* Recommended Fuel Stops */}
      {fuelStops && fuelStops.map((stop, idx) => stop.coords && (
        <Marker key={`fuel-${idx}`} position={stop.coords} icon={createColorIcon('#F59E0B')}>
          <Popup>
            <div style={{ fontFamily: 'Inter, sans-serif' }}>
              <strong>⛽ {stop.name}</strong>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '2px' }}>{stop.distance}</div>
              <div style={{ fontSize: '0.78rem', color: '#F59E0B', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px', marginTop: '2px' }}>
                ⭐ {stop.rating}
              </div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                {stop.amenities?.map(a => (
                  <span key={a} style={{ fontSize: '0.68rem', padding: '2px 6px', background: 'rgba(245,158,11,0.1)', color: '#D97706', borderRadius: '4px', fontWeight: 500 }}>
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Recommended Rest Stops */}
      {restStops && restStops.map((stop, idx) => stop.coords && (
        <Marker key={`rest-${idx}`} position={stop.coords} icon={createColorIcon('#10B981')}>
          <Popup>
            <div style={{ fontFamily: 'Inter, sans-serif' }}>
              <strong>☕ {stop.name}</strong>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '2px' }}>{stop.distance}</div>
              <div style={{ fontSize: '0.78rem', color: '#F59E0B', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px', marginTop: '2px' }}>
                ⭐ {stop.rating}
              </div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                {stop.amenities?.map(a => (
                  <span key={a} style={{ fontSize: '0.68rem', padding: '2px 6px', background: 'rgba(16,185,129,0.1)', color: '#059669', borderRadius: '4px', fontWeight: 500 }}>
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {mapData.midCoords && !mapData.routeCoordinates && (
        <Marker position={mapData.midCoords} icon={createColorIcon('#F59E0B')}>
          <Popup>⛽ Midpoint / Waypoint</Popup>
        </Marker>
      )}
      <Polyline positions={routePath} color="#2563EB" weight={4} opacity={0.8}
        dashArray={null} />
      <Polyline positions={routePath} color="#06B6D4" weight={2} opacity={0.4} />
    </>
  );
}

export default function Results() {
  const navigate = useNavigate();
  const { currentRoute, setCurrentRoute, setIsGenerating, saveRoute } = useRoute();
  const [activeTab, setActiveTab] = useState('overview');
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    if (!currentRoute) navigate('/planner');
  }, [currentRoute, navigate]);

  if (!currentRoute) return null;

  const { source, destination, vehicleType, mainRoute, alternativeRoutes, fuel, toll, fuelStops, restStops, safetyTips, trafficAlerts, aiSuggestions, mapData, stats } = currentRoute;

  const handleCopy = () => {
    const text = `Route: ${source} → ${destination}\nVehicle: ${vehicleType}\nDistance: ${stats.distance}\nETA: ${stats.duration}\nFuel Cost: ${stats.fuelCost}\nRoute: ${mainRoute.description}`;
    navigator.clipboard.writeText(text);
    toast.success('Route details copied!');
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text('Manivtha Tours & Travels', 20, 20);
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text('AI Route Coaching Report', 20, 32);
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 44);
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    const lines = [
      `Route: ${source} → ${destination}`,
      `Vehicle: ${vehicleType} | Passengers: ${currentRoute.passengers || 1}`,
      `Distance: ${stats.distance} | ETA: ${stats.duration}`,
      `Fuel Consumption: ${fuel.liters}L | Fuel Cost: ${fuel.cost}`,
      `Time Saved: ${stats.timeSaved} | Fuel Saved: ${stats.fuelSaved}`,
      '',
      'Optimized Route: ' + mainRoute.description,
      '',
      'Safety Tips:',
      ...safetyTips.map(t => '• ' + t),
      '',
      'AI Suggestions:',
      ...aiSuggestions.map(s => '• ' + s.replace(/[^\x00-\x7F]/g, '')),
    ];
    lines.forEach((line, i) => { doc.text(line, 20, 60 + i * 8); });
    doc.save(`Manivtha_Route_${source}_${destination}_${Date.now()}.pdf`);
    toast.success('PDF downloaded!');
  };

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      const result = await generateAIRoute({ source, destination, vehicleType, avoidTolls: currentRoute.avoidTolls, needFuelStop: currentRoute.needFuelStop, needRestStop: currentRoute.needRestStop });
      const saved = saveRoute(result);
      setCurrentRoute(saved);
      toast.success('🤖 New route generated!');
    } finally {
      setRegenerating(false);
    }
  };

  const TABS = ['overview', 'fuel & rest', 'safety', 'alternatives'];

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
        
        {/* Header */}
        <motion.div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <div className="badge badge-green" style={{ marginBottom: '10px' }}>
              <CheckCircle size={11} /> Route Generated
            </div>
            <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>
              {source} <span style={{ color: '#06B6D4' }}>→</span> {destination}
            </h1>
            <p style={{ color: '#94A3B8', fontSize: '0.875rem' }}>
              {vehicleType} · {mainRoute.description} · Confidence: {mainRoute.confidence}%
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button onClick={handleRegenerate} disabled={regenerating} className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', fontSize: '0.875rem' }}>
              <RefreshCw size={15} style={{ animation: regenerating ? 'spin 1s linear infinite' : 'none' }} />
              Regenerate
            </button>
            <button onClick={handleCopy} className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', fontSize: '0.875rem' }}>
              <Copy size={15} /> Copy
            </button>
            <button onClick={handleExportPDF} className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', fontSize: '0.875rem' }}>
              <Download size={15} /> Export PDF
            </button>
          </div>
        </motion.div>

        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          {[
            { label: 'Distance', value: stats.distance, icon: '📏', color: '#2563EB' },
            { label: 'Est. Time', value: stats.duration, icon: '⏱️', color: '#06B6D4' },
            { label: 'Fuel Cost', value: stats.fuelCost, icon: '⛽', color: '#F59E0B' },
            { label: 'Time Saved', value: stats.timeSaved, icon: '⚡', color: '#10B981' },
            { label: 'Fuel Saved', value: stats.fuelSaved, icon: '💰', color: '#8B5CF6' },
            { label: 'AI Score', value: `${stats.efficiencyScore}%`, icon: '🤖', color: '#EF4444' },
          ].map((s, i) => (
            <motion.div key={s.label} className="glass-card" style={{ padding: '18px', textAlign: 'center' }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{s.icon}</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'Outfit,sans-serif', color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ color: '#94A3B8', fontSize: '0.75rem', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Map + Details */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', marginBottom: '24px' }}>
          {/* Map */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <div style={{ height: '380px', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
              <MapContainer
                center={mapData.startCoords}
                zoom={7}
                style={{ height: '100%', width: '100%' }}
                zoomControl={true}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapContent mapData={mapData} fuelStops={fuelStops} restStops={restStops} />
              </MapContainer>
            </div>
          </motion.div>

          {/* Route info panel */}
          <motion.div className="glass-card" style={{ padding: '24px' }}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
              🤖 AI Optimized Route
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2563EB', flexShrink: 0 }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{source}</div>
              </div>
              <div style={{ marginLeft: '4px', height: '24px', width: '2px', background: 'linear-gradient(180deg, #2563EB, #06B6D4)', opacity: 0.5 }} />
              {mapData.midCoords && (
                <>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B', flexShrink: 0 }} />
                    <div style={{ fontSize: '0.82rem', color: '#94A3B8' }}>Waypoint / Midpoint</div>
                  </div>
                  <div style={{ marginLeft: '4px', height: '24px', width: '2px', background: 'linear-gradient(180deg, #F59E0B, #10B981)', opacity: 0.5 }} />
                </>
              )}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{destination}</div>
              </div>
            </div>

            {/* Route details */}
            <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.12)', marginBottom: '16px' }}>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)', marginBottom: '4px' }}>{mainRoute.name}</div>
              <div style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '8px' }}>{mainRoute.description}</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge badge-blue" style={{ fontSize: '0.72rem' }}>Traffic: {mainRoute.trafficLevel}</span>
                <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>Confidence: {mainRoute.confidence}%</span>
              </div>
            </div>

            {/* Toll info */}
            <div style={{ padding: '12px', borderRadius: '12px', background: toll.saved ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.08)', border: `1px solid ${toll.saved ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.6 }}>{toll.message}</div>
              {toll.saved && <div style={{ color: '#10B981', fontWeight: 700, fontSize: '0.9rem', marginTop: '4px' }}>Saved: {toll.saved}</div>}
              {toll.cost && <div style={{ color: '#F59E0B', fontWeight: 700, fontSize: '0.9rem', marginTop: '4px' }}>Toll Cost: {toll.cost}</div>}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', background: 'rgba(99,102,241,0.06)', borderRadius: '14px', padding: '4px' }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
              background: activeTab === tab ? 'linear-gradient(135deg, #2563EB, #06B6D4)' : 'transparent',
              color: activeTab === tab ? 'white' : '#94A3B8', fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.3s', fontSize: '0.85rem', fontFamily: 'Inter,sans-serif',
              textTransform: 'capitalize'
            }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* AI Suggestions */}
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                  🤖 AI Suggestions
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {aiSuggestions.map((tip, i) => (
                    <div key={i} style={{ padding: '12px', borderRadius: '10px', background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.1)', fontSize: '0.83rem', color: 'var(--text)', lineHeight: 1.6 }}>
                      {tip}
                    </div>
                  ))}
                </div>
              </div>

              {/* Traffic Alerts */}
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                  🚦 Traffic Alerts
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {trafficAlerts.map((alert, i) => (
                    <div key={i} style={{ padding: '12px', borderRadius: '10px', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)', display: 'flex', gap: '10px', fontSize: '0.83rem', color: 'var(--text)', lineHeight: 1.6 }}>
                      <AlertTriangle size={15} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                      {alert}
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '16px', padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(6,182,212,0.08))', border: '1px solid rgba(37,99,235,0.15)' }}>
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginBottom: '6px' }}>EFFICIENCY SCORE</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ flex: 1, height: '8px', borderRadius: '4px', background: 'rgba(99,102,241,0.1)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${stats.efficiencyScore}%`, background: 'linear-gradient(90deg, #2563EB, #06B6D4)', borderRadius: '4px', transition: 'width 1s' }} />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1rem', color: '#2563EB' }}>{stats.efficiencyScore}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fuel & rest' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Fuel stops */}
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                  ⛽ Fuel Stop Recommendations
                </h3>
                {fuelStops.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#94A3B8', padding: '32px 0', fontSize: '0.875rem' }}>Fuel stops not enabled for this route</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {fuelStops.map((stop, i) => (
                      <div key={i} style={{ padding: '14px', borderRadius: '12px', border: '1px solid rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.05)' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text)', marginBottom: '4px' }}>{stop.name}</div>
                        <div style={{ color: '#94A3B8', fontSize: '0.78rem', marginBottom: '8px' }}>{stop.distance}</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {stop.amenities?.map(a => <span key={a} className="badge badge-orange" style={{ fontSize: '0.7rem' }}>{a}</span>)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px' }}>
                          <Star size={12} fill="#F59E0B" color="#F59E0B" />
                          <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{stop.rating}</span>
                        </div>
                      </div>
                    ))}
                    <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', fontSize: '0.82rem', color: '#06B6D4' }}>
                      💡 Total fuel: {fuel.liters}L · Cost: {fuel.cost} · Efficiency: {fuel.efficiency}
                    </div>
                  </div>
                )}
              </div>

              {/* Rest stops */}
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                  ☕ Rest Stop Recommendations
                </h3>
                {restStops.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#94A3B8', padding: '32px 0', fontSize: '0.875rem' }}>Rest stops not enabled for this route</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {restStops.map((stop, i) => (
                      <div key={i} style={{ padding: '14px', borderRadius: '12px', border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.05)' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text)', marginBottom: '4px' }}>{stop.name}</div>
                        <div style={{ color: '#94A3B8', fontSize: '0.78rem', marginBottom: '8px' }}>{stop.distance}</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {stop.amenities?.map(a => <span key={a} className="badge badge-green" style={{ fontSize: '0.7rem' }}>{a}</span>)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '8px' }}>
                          <Star size={12} fill="#F59E0B" color="#F59E0B" />
                          <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{stop.rating}</span>
                        </div>
                      </div>
                    ))}
                    <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', fontSize: '0.82rem', color: '#10B981' }}>
                      ✅ AI recommends 15-min breaks every 2 hours to maintain driver alertness
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'safety' && (
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                🛡️ Route Safety Tips & Insights
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                {safetyTips.map((tip, i) => (
                  <div key={i} style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.04)', display: 'flex', gap: '12px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Shield size={14} color="#10B981" />
                    </div>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text)', lineHeight: 1.6, margin: 0 }}>{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'alternatives' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid #2563EB' }}>
                <div className="badge badge-blue" style={{ marginBottom: '10px' }}>Recommended</div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>{mainRoute.name}</div>
                <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginBottom: '12px' }}>{mainRoute.description}</div>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <span className="badge badge-blue">📏 {stats.distance}</span>
                  <span className="badge badge-cyan">⏱️ {stats.duration}</span>
                  <span className="badge badge-green">🚦 {mainRoute.trafficLevel}</span>
                </div>
              </div>
              {alternativeRoutes.map((alt, i) => (
                <div key={i} className="glass-card" style={{ padding: '20px', borderLeft: '4px solid rgba(99,102,241,0.3)' }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>{alt.name}</div>
                  <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginBottom: '12px' }}>{alt.description}</div>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.75rem' }}>📏 {alt.distance}</span>
                    <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>⏱️ {alt.eta}</span>
                    <span className="badge badge-green" style={{ fontSize: '0.75rem' }}>🚦 {alt.trafficLevel}</span>
                    <span className="badge badge-orange" style={{ fontSize: '0.75rem' }}>Confidence: {alt.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <div style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/planner"><button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Navigation size={15} /> Plan New Route</button></Link>
          <Link to="/history"><button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>📜 View History</button></Link>
          <Link to="/feedback"><button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>⭐ Rate This Route</button></Link>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
