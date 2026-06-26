import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const CONTACT_INFO = [
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Sat, 8AM–8PM', color: '#2563EB' },
  { icon: Mail, label: 'Email', value: 'hello@manivthatours.com', sub: 'We reply within 24 hours', color: '#06B6D4' },
  { icon: MapPin, label: 'Office', value: '45, Anna Salai, Nungambakkam', sub: 'Chennai — 600006, Tamil Nadu', color: '#10B981' },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat: 8 AM – 8 PM', sub: 'Sun: 10 AM – 4 PM', color: '#F59E0B' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(res => setTimeout(res, 1500));
    setSubmitting(false);
    setSubmitted(true);
    toast.success('Message sent! We\'ll get back to you soon. 📧');
  };

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Hero */}
      <section style={{ padding: '60px 24px 40px', background: 'linear-gradient(135deg, #0F172A, #1E3A5F)', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-overlay" style={{ position: 'absolute', inset: 0, opacity: 0.25 }} />
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="badge badge-cyan" style={{ marginBottom: '16px' }}><MessageSquare size={12} /> Get In Touch</div>
            <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: 'white', marginBottom: '14px' }}>
              Contact <span className="gradient-text">Manivtha Tours</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', lineHeight: 1.7 }}>
              Have questions about our AI route coaching? Want to partner with us? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 40" fill="none"><path d="M0 40L1440 40L1440 20C1200 0 900 40 720 20C540 0 240 40 0 20L0 40Z" fill="var(--bg)" /></svg>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '40px', alignItems: 'start' }}>
          
          {/* Contact info */}
          <div>
            <motion.div style={{ marginBottom: '24px' }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: '8px' }}>Let's Talk</h2>
              <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                Whether you need help with route planning, have a business inquiry, or want to explore our enterprise solutions — we're here to help.
              </p>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              {CONTACT_INFO.map((info, i) => (
                <motion.div key={info.label} className="glass-card" style={{ padding: '18px 20px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${info.color}12`, border: `1px solid ${info.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <info.icon size={20} color={info.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', marginBottom: '3px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{info.label}</div>
                    <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.9rem', marginBottom: '2px' }}>{info.value}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.78rem' }}>{info.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map embed */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--card-border)', height: '220px', position: 'relative' }}>
                <iframe
                  title="Manivtha Tours Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8269474985!2d80.2391!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sAnna+Salai!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%" height="220" style={{ border: 0, display: 'block' }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.div className="glass-card" style={{ padding: '36px' }}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #10B981, #06D6A0)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <CheckCircle size={36} color="white" />
                  </div>
                </motion.div>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: '10px' }}>Message Sent!</h3>
                <p style={{ color: '#94A3B8', marginBottom: '24px', lineHeight: 1.7 }}>
                  Thank you, {form.name}! Our team will contact you at {form.email} within 24 hours.
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="btn-primary">
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 800, color: 'var(--text)', marginBottom: '24px' }}>
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>Full Name *</label>
                      <input className="input-field" name="name" value={form.name} onChange={handleChange} placeholder="Rajan Kumar" required />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>Phone Number</label>
                      <input className="input-field" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>Email Address *</label>
                    <input className="input-field" type="email" name="email" value={form.email} onChange={handleChange} placeholder="rajan@example.com" required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>Subject *</label>
                    <select className="input-field" name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="">Select a topic</option>
                      <option value="route-help">Route Planning Help</option>
                      <option value="enterprise">Enterprise / Fleet Solutions</option>
                      <option value="partnership">Partnership Inquiry</option>
                      <option value="feedback">General Feedback</option>
                      <option value="technical">Technical Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>Message *</label>
                    <textarea className="input-field" name="message" value={form.message} onChange={handleChange}
                      placeholder="Tell us how we can help you..." rows={5} required
                      style={{ resize: 'vertical', lineHeight: 1.6 }} />
                  </div>
                  <motion.button type="submit" className="btn-primary" disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.02 }}
                    style={{ width: '100%', padding: '14px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    {submitting ? <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Sending...</> : <><Send size={18} /> Send Message</>}
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
