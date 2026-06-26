import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { 
  Map, Zap, Shield, Fuel, Coffee, Clock, TrendingUp, Users, 
  Star, ChevronRight, Play, ArrowRight, Navigation, BarChart2,
  CheckCircle, Globe, Award, Headphones
} from 'lucide-react';

const STATS = [
  { value: 50000, suffix: '+', label: 'Routes Optimized', icon: Map, color: '#2563EB' },
  { value: 28, suffix: '%', label: 'Avg Fuel Saved', icon: Fuel, color: '#06B6D4' },
  { value: 35, suffix: 'min', label: 'Avg Time Saved', icon: Clock, color: '#10B981' },
  { value: 1200, suffix: '+', label: 'Happy Drivers', icon: Users, color: '#F59E0B' },
];

const FEATURES = [
  { icon: Navigation, title: 'AI Route Optimization', desc: 'Multi-factor route analysis using real-time traffic, road quality, and historical data to find the perfect path.', color: '#2563EB' },
  { icon: Fuel, title: 'Smart Fuel Planning', desc: 'Predictive fuel consumption modeling with recommended fuel stops and cost estimation for your vehicle type.', color: '#06B6D4' },
  { icon: Shield, title: 'Safety Intelligence', desc: 'Real-time safety alerts, road condition reports, and proactive hazard warnings for every journey.', color: '#10B981' },
  { icon: Clock, title: 'Toll-Free Routing', desc: 'Intelligent toll avoidance with alternate route suggestions that save money without compromising time.', color: '#F59E0B' },
  { icon: Coffee, title: 'Rest Stop Planner', desc: 'AI-recommended rest stops with ratings, amenities, and optimal timing based on driver fatigue patterns.', color: '#8B5CF6' },
  { icon: BarChart2, title: 'Performance Analytics', desc: 'Comprehensive driver efficiency dashboard with trend analysis, fuel savings reports, and KPI tracking.', color: '#EF4444' },
];

const TESTIMONIALS = [
  { name: 'Rajan Kumar', role: 'Senior Driver', company: 'Manivtha Tours', rating: 5, text: 'This AI system saved me ₹4,500 in fuel this month alone! The route suggestions are incredibly accurate.', avatar: 'RK' },
  { name: 'Priya Sharma', role: 'Fleet Manager', company: 'Corporate Travel', rating: 5, text: 'Our entire fleet now uses this platform. Driver efficiency improved by 32% in just two months.', avatar: 'PS' },
  { name: 'Arjun Nair', role: 'Driver', company: 'Airport Transfers', rating: 5, text: 'The rest stop recommendations are perfect. I feel less fatigued on long routes and passengers appreciate the smooth service.', avatar: 'AN' },
];

function CountUp({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Hero */}
      <section className="hero-gradient" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
        <div className="grid-overlay" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="badge badge-cyan" style={{ marginBottom: '20px' }}>
                <Zap size={12} /> AI-Powered Route Intelligence
              </div>
              <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '20px' }}>
                Drive Smarter with <span className="gradient-text">AI Route</span> Coaching
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '36px', maxWidth: '480px' }}>
                Manivtha Tours & Travels' AI-powered platform analyzes traffic, fuel stops, rest points, and toll routes to give your drivers the most optimized journey every time.
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <Link to="/planner">
                  <motion.button className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', fontSize: '1rem' }}>
                    <Navigation size={18} /> Plan Your Route <ArrowRight size={16} />
                  </motion.button>
                </Link>
                <Link to="/about">
                  <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '14px 28px', fontSize: '1rem', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                    <Play size={16} /> Watch Demo
                  </button>
                </Link>
              </div>

              {/* Trust badges */}
              <div style={{ display: 'flex', gap: '24px', marginTop: '40px', flexWrap: 'wrap' }}>
                {['ISO Certified', 'GDPR Compliant', '99.9% Uptime'].map(badge => (
                  <div key={badge} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                    <CheckCircle size={14} color="#06B6D4" /> {badge}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero visual */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              style={{ position: 'relative' }}>
              <div className="glass-card" style={{
                padding: '28px', border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.05)'
              }}>
                {/* Mock route output */}
                <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 700, fontSize: '1rem' }}>🤖 AI Route Generated</span>
                  <span className="badge badge-green">Optimized</span>
                </div>
                
                {/* Route path */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  {[
                    { label: 'FROM', value: 'Chennai Central', icon: '📍', color: '#2563EB' },
                    { label: 'TO', value: 'Bengaluru Airport', icon: '🏁', color: '#06B6D4' },
                  ].map(item => (
                    <div key={item.label} className="glass-card" style={{ padding: '12px 16px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600 }}>{item.label}</div>
                        <div style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '16px' }}>
                  {[
                    { label: 'Distance', value: '346 km', icon: '📏' },
                    { label: 'ETA', value: '4h 32m', icon: '⏱️' },
                    { label: 'Fuel Cost', value: '₹2,340', icon: '⛽' },
                  ].map(s => (
                    <div key={s.label} style={{
                      padding: '12px', borderRadius: '12px', textAlign: 'center',
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{s.icon}</div>
                      <div style={{ color: 'white', fontWeight: 700, fontSize: '1rem' }}>{s.value}</div>
                      <div style={{ color: '#94A3B8', fontSize: '0.7rem' }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* AI suggestions preview */}
                <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                  <div style={{ color: '#06B6D4', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>🤖 AI Insight</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem' }}>Depart at 6:00 AM to save 28 minutes. Fuel stop recommended at km 180 (Indian Oil, ⭐ 4.5)</div>
                </div>

                {/* Savings badge */}
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute', top: '-16px', right: '-16px', padding: '10px 16px',
                    borderRadius: '12px', background: 'linear-gradient(135deg, #10B981, #06D6A0)',
                    boxShadow: '0 8px 20px rgba(16,185,129,0.4)', color: 'white', fontWeight: 700, fontSize: '0.85rem'
                  }}>
                  💰 Save ₹420
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 0 900 80 720 40C540 0 240 80 0 40L0 80Z" fill="var(--bg)" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {STATS.map(({ value, suffix, label, icon: Icon, color }) => (
              <motion.div key={label} className="glass-card stat-card"
                style={{ padding: '28px', textAlign: 'center' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: `0 16px 40px ${color}20` }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', margin: '0 auto 16px', background: `${color}15`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color={color} />
                </div>
                <div style={{ fontSize: '2.4rem', fontWeight: 900, fontFamily: 'Outfit,sans-serif', color: color, lineHeight: 1 }}>
                  <CountUp target={value} suffix={suffix} />
                </div>
                <div style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '6px', fontWeight: 500 }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-bg-alt" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: '56px' }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="badge badge-blue" style={{ marginBottom: '16px' }}><Zap size={12} /> Platform Features</div>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 800, marginBottom: '16px', color: 'var(--text)' }}>
              Everything Your Fleet Needs
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto' }}>
              A comprehensive AI-powered toolkit designed for modern transportation and fleet management.
            </p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} className="glass-card"
                style={{ padding: '28px', cursor: 'default' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, boxShadow: `0 20px 50px ${f.color}18` }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', marginBottom: '18px', background: `${f.color}12`, border: `1px solid ${f.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <f.icon size={24} color={f.color} />
                </div>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{f.title}</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: '48px' }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>
              Trusted by Drivers Across India
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '1rem' }}>See what our drivers say about AI Route Coaching</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} className="glass-card" style={{ padding: '28px' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(t.rating)].map((_, si) => <Star key={si} size={16} fill="#F59E0B" color="#F59E0B" />)}
                </div>
                <p style={{ color: 'var(--text)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>{t.name}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.8rem' }}>{t.role} · {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #0F172A, #1E3A5F)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: 'white', marginBottom: '16px' }}>
              Ready to Drive Smarter?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '36px', lineHeight: 1.6 }}>
              Join 1,200+ drivers already using AI Route Coaching to save fuel, time, and money on every journey.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/planner">
                <motion.button className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                  style={{ padding: '16px 36px', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={20} /> Start Route Planning <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link to="/contact">
                <button style={{
                  padding: '16px 36px', fontSize: '1.05rem', borderRadius: '12px',
                  border: '2px solid rgba(255,255,255,0.25)', background: 'transparent',
                  color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                  fontFamily: 'Inter,sans-serif', fontWeight: 600, transition: 'all 0.3s'
                }}>
                  <Headphones size={18} /> Contact Sales
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
