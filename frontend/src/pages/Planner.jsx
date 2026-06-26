import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Navigation, MapPin, Fuel, Coffee, AlertCircle, Car, Zap, 
  ArrowRight, Info, ChevronDown, Loader2
} from 'lucide-react';
import { useRoute } from '../context/RouteContext';
import { generateAIRoute } from '../utils/aiEngine';
import toast from 'react-hot-toast';

const VEHICLE_TYPES = [
  { id: 'Sedan', label: 'Sedan', emoji: '🚗', desc: 'Toyota Etios, Honda City — 4 seater, 14 km/L', capacity: '4 seats' },
  { id: 'SUV', label: 'SUV', emoji: '🚙', desc: 'Innova Crysta, Ertiga — 7 seater, 10 km/L', capacity: '7 seats' },
  { id: 'Tempo Traveller', label: 'Tempo Traveller', emoji: '🚌', desc: 'Force Tempo — 12 seater, 7 km/L', capacity: '12 seats' },
];

const POPULAR_ROUTES = [
  { from: 'Chennai', to: 'Bengaluru', distance: '346 km' },
  { from: 'Mumbai', to: 'Pune', distance: '148 km' },
  { from: 'Delhi', to: 'Agra', distance: '227 km' },
  { from: 'Hyderabad', to: 'Vijayawada', distance: '275 km' },
  { from: 'Coimbatore', to: 'Madurai', distance: '211 km' },
];

export default function Planner() {
  const navigate = useNavigate();
  const { setCurrentRoute, setIsGenerating, saveRoute } = useRoute();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    source: '',
    destination: '',
    vehicleType: 'Sedan',
    avoidTolls: false,
    needFuelStop: true,
    needRestStop: true,
    passengers: 1,
    tripType: 'one-way',
  });
  const [step, setStep] = useState(0);

  const STEPS = ['Route Details', 'Vehicle & Preferences', 'Generate'];

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const fillRoute = (r) => {
    setForm(f => ({ ...f, source: r.from, destination: r.to }));
    toast.success(`Route filled: ${r.from} → ${r.to}`);
  };

  const handleGenerate = async () => {
    if (!form.source.trim() || !form.destination.trim()) {
      toast.error('Please enter source and destination!');
      setStep(0);
      return;
    }
    setLoading(true);
    setIsGenerating(true);
    try {
      const result = await generateAIRoute(form);
      const saved = saveRoute(result);
      setCurrentRoute(saved);
      toast.success('🤖 AI Route generated successfully!');
      navigate('/results');
    } catch (err) {
      toast.error('Route generation failed. Please try again.');
    } finally {
      setLoading(false);
      setIsGenerating(false);
    }
  };

  const stepValid = step === 0 ? (form.source && form.destination) : true;

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>
        
        {/* Header */}
        <motion.div style={{ textAlign: 'center', marginBottom: '40px' }}
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="badge badge-blue" style={{ marginBottom: '14px' }}><Zap size={12} /> AI Route Planner</div>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 900, color: 'var(--text)', marginBottom: '12px' }}>
            Plan Your <span className="gradient-text">Optimized Route</span>
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            Our AI analyzes traffic, tolls, fuel stops, and rest areas to generate the perfect route for your journey.
          </p>
        </motion.div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '40px' }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <button onClick={() => i < step + 1 && setStep(i)} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                background: 'none', border: 'none', cursor: i <= step ? 'pointer' : 'default'
              }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: i <= step ? 'linear-gradient(135deg, #2563EB, #06B6D4)' : 'rgba(99,102,241,0.1)',
                  border: `2px solid ${i <= step ? 'transparent' : 'rgba(99,102,241,0.2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: i <= step ? 'white' : '#94A3B8', fontWeight: 700, fontSize: '0.85rem',
                  transition: 'all 0.3s'
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: i === step ? '#2563EB' : '#94A3B8', whiteSpace: 'nowrap' }}>{s}</span>
              </button>
              {i < STEPS.length - 1 && (
                <div style={{ height: '2px', flex: 1, maxWidth: '80px', background: i < step ? 'linear-gradient(90deg, #2563EB, #06B6D4)' : 'rgba(99,102,241,0.15)', margin: '0 8px 20px' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px', alignItems: 'start' }}>
          {/* Main form */}
          <motion.div className="glass-card" style={{ padding: '32px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: '24px' }}>
                    📍 Route Details
                  </h2>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text)' }}>
                        Starting Location *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <MapPin size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#2563EB' }} />
                        <input className="input-field" value={form.source}
                          onChange={e => handleChange('source', e.target.value)}
                          placeholder="e.g. Chennai, Tamil Nadu"
                          style={{ paddingLeft: '40px' }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}
                        style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(6,182,212,0.1))', border: '1px solid rgba(37,99,235,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        onClick={() => setForm(f => ({ ...f, source: f.destination, destination: f.source }))}>
                        ↕️
                      </motion.div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text)' }}>
                        Destination *
                      </label>
                      <div style={{ position: 'relative' }}>
                        <Navigation size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#06B6D4' }} />
                        <input className="input-field" value={form.destination}
                          onChange={e => handleChange('destination', e.target.value)}
                          placeholder="e.g. Bengaluru, Karnataka"
                          style={{ paddingLeft: '40px' }} />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text)' }}>Trip Type</label>
                        <select className="input-field" value={form.tripType} onChange={e => handleChange('tripType', e.target.value)}>
                          <option value="one-way">One Way</option>
                          <option value="round-trip">Round Trip</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text)' }}>Passengers</label>
                        <input type="number" className="input-field" value={form.passengers} min={1} max={20}
                          onChange={e => handleChange('passengers', parseInt(e.target.value))} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: '24px' }}>
                    🚗 Vehicle & Preferences
                  </h2>

                  {/* Vehicle selector */}
                  <div style={{ marginBottom: '28px' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '12px', color: 'var(--text)' }}>Vehicle Type *</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {VEHICLE_TYPES.map(v => (
                        <button key={v.id} onClick={() => handleChange('vehicleType', v.id)} style={{
                          padding: '16px 20px', borderRadius: '14px', border: `2px solid ${form.vehicleType === v.id ? '#2563EB' : 'rgba(99,102,241,0.15)'}`,
                          background: form.vehicleType === v.id ? 'rgba(37,99,235,0.08)' : 'transparent',
                          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', textAlign: 'left', transition: 'all 0.2s'
                        }}>
                          <span style={{ fontSize: '1.8rem' }}>{v.emoji}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>{v.label}</div>
                            <div style={{ color: '#94A3B8', fontSize: '0.8rem' }}>{v.desc}</div>
                          </div>
                          <span className="badge badge-blue" style={{ fontSize: '0.7rem' }}>{v.capacity}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Toggles */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[
                      { field: 'avoidTolls', label: 'Avoid Toll Plazas', desc: 'Use state highways and alternate roads to skip tolls', icon: '🛣️' },
                      { field: 'needFuelStop', label: 'Fuel Stop Recommendations', desc: 'AI will suggest optimal fuel stations on route', icon: '⛽' },
                      { field: 'needRestStop', label: 'Rest Stop Planning', desc: 'Schedule driver rest points for long journeys', icon: '☕' },
                    ].map(pref => (
                      <div key={pref.field} style={{
                        padding: '16px 20px', borderRadius: '14px',
                        border: `1px solid ${form[pref.field] ? 'rgba(37,99,235,0.3)' : 'rgba(99,102,241,0.15)'}`,
                        background: form[pref.field] ? 'rgba(37,99,235,0.05)' : 'transparent',
                        display: 'flex', alignItems: 'center', gap: '14px', transition: 'all 0.2s'
                      }}>
                        <span style={{ fontSize: '1.4rem' }}>{pref.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{pref.label}</div>
                          <div style={{ color: '#94A3B8', fontSize: '0.78rem' }}>{pref.desc}</div>
                        </div>
                        <label className="toggle-switch">
                          <input type="checkbox" checked={form[pref.field]} onChange={e => handleChange(pref.field, e.target.checked)} />
                          <span className="toggle-slider" />
                        </label>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: '24px' }}>
                    ✅ Review & Generate
                  </h2>

                  {/* Summary */}
                  <div style={{ padding: '20px', borderRadius: '14px', background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.15)', marginBottom: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      {[
                        { label: 'From', value: form.source || '—', icon: '📍' },
                        { label: 'To', value: form.destination || '—', icon: '🏁' },
                        { label: 'Vehicle', value: form.vehicleType, icon: '🚗' },
                        { label: 'Passengers', value: form.passengers, icon: '👥' },
                        { label: 'Toll Avoidance', value: form.avoidTolls ? 'Enabled' : 'Disabled', icon: '🛣️' },
                        { label: 'Fuel Stops', value: form.needFuelStop ? 'Enabled' : 'Disabled', icon: '⛽' },
                      ].map(item => (
                        <div key={item.label}>
                          <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600, marginBottom: '3px' }}>{item.icon} {item.label}</div>
                          <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI info */}
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', marginBottom: '24px', display: 'flex', gap: '12px' }}>
                    <Info size={18} color="#06B6D4" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div style={{ fontSize: '0.83rem', color: '#94A3B8', lineHeight: 1.6 }}>
                      Our AI will analyze <strong style={{ color: '#06B6D4' }}>real-time traffic</strong>, fuel efficiency models, safety databases, and road condition data to generate your optimized route in seconds.
                    </div>
                  </div>

                  <motion.button className="btn-primary" onClick={handleGenerate} disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }}
                    style={{ width: '100%', padding: '16px', fontSize: '1.05rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    {loading ? (
                      <>
                        <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                        AI is analyzing your route...
                      </>
                    ) : (
                      <><Zap size={20} /> Generate AI Route <ArrowRight size={18} /></>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)} className="btn-secondary" style={{ flex: 1 }}>
                  ← Back
                </button>
              )}
              {step < 2 && (
                <button onClick={() => { if (!stepValid && step === 0) { toast.error('Please fill source and destination'); return; } setStep(s => s + 1); }}
                  className="btn-primary" style={{ flex: 1 }}>
                  Continue → 
                </button>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Popular routes */}
            <motion.div className="glass-card" style={{ padding: '20px' }}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '14px' }}>
                🔥 Popular Routes
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {POPULAR_ROUTES.map(r => (
                  <button key={r.from + r.to} onClick={() => fillRoute(r)} style={{
                    padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(99,102,241,0.15)',
                    background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--text)' }}>{r.from} → {r.to}</div>
                      <div style={{ color: '#94A3B8', fontSize: '0.73rem' }}>{r.distance}</div>
                    </div>
                    <ArrowRight size={14} color="#2563EB" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tips */}
            <motion.div className="glass-card" style={{ padding: '20px' }}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)', marginBottom: '12px' }}>
                💡 Planning Tips
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  'Enable Fuel Stop for long routes (200+ km)',
                  'Avoid Tolls saves ₹80–₹240 per trip',
                  'Rest Stop every 2h reduces fatigue by 45%',
                  'Early morning departures save 20–30 min',
                ].map(tip => (
                  <div key={tip} style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.5 }}>
                    <span style={{ color: '#06B6D4', flexShrink: 0 }}>→</span> {tip}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
