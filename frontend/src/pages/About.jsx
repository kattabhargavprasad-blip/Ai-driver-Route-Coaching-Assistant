import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, MapPin, Briefcase, Clock, Star, CheckCircle, Globe, Shield, Zap } from 'lucide-react';

const SERVICES = [
  { icon: '✈️', title: 'Airport Transfers', desc: 'Reliable, punctual pick-up and drop at all major airports. Track your driver in real-time.' },
  { icon: '🗺️', title: 'Outstation Trips', desc: 'City-to-city travel with AI-optimized routes, fuel stops, and rest area recommendations.' },
  { icon: '👔', title: 'Corporate Travel', desc: 'Premium chauffeur service for executives with advance booking and dedicated fleet management.' },
  { icon: '🚗', title: 'Chauffeur-Driven Rides', desc: 'Professional, background-verified drivers with luxury vehicles for all occasions.' },
  { icon: '🏔️', title: 'Long-Distance Tours', desc: 'Curated tour packages with AI route planning for comfortable, efficient long journeys.' },
  { icon: '🏢', title: 'Fleet Management', desc: 'Enterprise fleet solutions with AI route coaching, analytics, and driver performance tracking.' },
];

const WHY_US = [
  { icon: Zap, title: 'AI-Powered Routes', desc: 'Every route is analyzed by our AI engine for optimal efficiency.', color: '#2563EB' },
  { icon: Shield, title: 'Safety First', desc: 'Real-time safety alerts and driver monitoring for every trip.', color: '#10B981' },
  { icon: Globe, title: 'Pan-India Coverage', desc: '500+ cities and towns covered across India.', color: '#F59E0B' },
  { icon: Users, title: 'Expert Drivers', desc: '1,200+ trained, verified professional drivers in our network.', color: '#8B5CF6' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer support for all travel needs.', color: '#EF4444' },
  { icon: Award, title: 'Award-Winning', desc: 'Best Transportation Platform 2025 — Tourism Excellence Award.', color: '#06B6D4' },
];

const TIMELINE = [
  { year: '2015', title: 'Founded', desc: 'Manivtha Tours & Travels established in Chennai with a fleet of 5 vehicles.' },
  { year: '2018', title: 'Fleet Expansion', desc: 'Grew to 150+ vehicles across Tamil Nadu and Karnataka.' },
  { year: '2021', title: 'Digital Transformation', desc: 'Launched digital booking platform and driver app integration.' },
  { year: '2023', title: 'AI Integration', desc: 'Partnered with AI labs to develop the Route Coaching Assistant.' },
  { year: '2025', title: 'National Expansion', desc: 'Operating in 15 states with 500+ cities covered and 1,200+ drivers.' },
];

export default function About() {
  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Hero */}
      <section style={{ padding: '80px 24px 60px', background: 'linear-gradient(135deg, #0F172A, #1E3A5F)', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-overlay" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="badge badge-cyan" style={{ marginBottom: '20px' }}><MapPin size={12} /> Chennai, India</div>
            <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 900, color: 'white', marginBottom: '20px', lineHeight: 1.1 }}>
              About <span className="gradient-text">Manivtha Tours</span> & Travels
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', lineHeight: 1.7 }}>
              A decade of excellence in transportation, now powered by AI. We're transforming how India travels — one optimized route at a time.
            </p>
          </motion.div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none"><path d="M0 60L1440 60L1440 30C1200 0 900 60 720 30C540 0 240 60 0 30L0 60Z" fill="var(--bg)" /></svg>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
            {[
              { icon: Target, title: 'Our Mission', color: '#2563EB', text: 'To provide safe, efficient, and AI-powered transportation solutions that reduce costs, save time, and improve the overall travel experience for drivers and passengers across India.' },
              { icon: Eye, title: 'Our Vision', color: '#06B6D4', text: 'To become India\'s most trusted AI-powered transportation management platform, revolutionizing how millions of people travel with intelligent route coaching and data-driven fleet optimization.' },
              { icon: Award, title: 'Our Values', color: '#10B981', text: 'Safety, efficiency, transparency, and continuous innovation. We believe every journey should be optimized, every driver empowered, and every passenger satisfied with premium service.' },
            ].map((item, i) => (
              <motion.div key={item.title} className="glass-card" style={{ padding: '32px' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${item.color}12`, border: `1px solid ${item.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <item.icon size={26} color={item.color} />
                </div>
                <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>{item.title}</h2>
                <p style={{ color: '#94A3B8', lineHeight: 1.7, fontSize: '0.9rem' }}>{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Company overview */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', marginBottom: '60px' }}>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '20px' }}>
                A Decade of Trusted Travel
              </h2>
              <p style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: '16px' }}>
                Founded in 2015 in Chennai, Manivtha Tours & Travels began with a simple promise: to make every journey safe, comfortable, and affordable. Over the past decade, we've grown from a 5-vehicle fleet to over 500+ vehicles operating across 15 states.
              </p>
              <p style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: '24px' }}>
                In 2023, we integrated our AI Route Coaching Assistant — a proprietary system that analyzes hundreds of route parameters to give every driver the most optimized path. The result? 28% average fuel savings and 35 minutes saved per trip.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Pan-India operations in 500+ cities', '1,200+ professional, verified drivers', 'AI route coaching for all vehicle types', '24/7 customer support and driver assistance'].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'center', color: 'var(--text)', fontSize: '0.9rem' }}>
                    <CheckCircle size={16} color="#10B981" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { value: '10+', label: 'Years of Experience', color: '#2563EB' },
                  { value: '500+', label: 'Cities Covered', color: '#06B6D4' },
                  { value: '1,200+', label: 'Expert Drivers', color: '#10B981' },
                  { value: '4.8★', label: 'Customer Rating', color: '#F59E0B' },
                ].map(stat => (
                  <div key={stat.label} className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Outfit,sans-serif', color: stat.color, marginBottom: '6px' }}>{stat.value}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.82rem', fontWeight: 500 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-bg-alt" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: '48px' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>Our Services</h2>
            <p style={{ color: '#94A3B8', fontSize: '1rem' }}>Comprehensive transportation solutions for every need</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {SERVICES.map((s, i) => (
              <motion.div key={s.title} className="glass-card" style={{ padding: '24px' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)', marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: '48px' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>Our Journey</h2>
          </motion.div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, #2563EB, #06B6D4)', transform: 'translateX(-50%)' }} />
            {TIMELINE.map((item, i) => (
              <motion.div key={item.year} style={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', marginBottom: '32px', position: 'relative' }}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div style={{ width: '45%' }}>
                  <div className="glass-card" style={{ padding: '20px 24px' }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#2563EB', fontFamily: 'Outfit,sans-serif', marginBottom: '4px' }}>{item.year}</div>
                    <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '6px', fontSize: '0.95rem' }}>{item.title}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.83rem', lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </div>
                <div style={{
                  position: 'absolute', left: '50%', top: '20px', transform: 'translateX(-50%)',
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                  border: '3px solid var(--bg)', boxShadow: '0 0 0 3px rgba(37,99,235,0.3)'
                }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-bg-alt" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: '48px' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>Why Choose Manivtha?</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {WHY_US.map((w, i) => (
              <motion.div key={w.title} className="glass-card" style={{ padding: '24px' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${w.color}12`, border: `1px solid ${w.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <w.icon size={22} color={w.color} />
                </div>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '8px' }}>{w.title}</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.6 }}>{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
