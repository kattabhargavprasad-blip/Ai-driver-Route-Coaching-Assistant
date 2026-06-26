import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, User, Mail, Lock, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'driver' });
  const { login } = useAuth();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate auth delay
    await new Promise(res => setTimeout(res, 1200));
    
    if (mode === 'login') {
      // Demo login — any credentials work
      const userData = {
        id: 'user-' + Date.now(),
        name: form.email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email: form.email,
        role: form.email.includes('admin') ? 'admin' : 'driver',
      };
      login(userData, 'mock-jwt-token-' + Date.now());
      toast.success(`Welcome back, ${userData.name}! 🚗`);
      onClose();
    } else {
      // Register
      const userData = {
        id: 'user-' + Date.now(),
        name: form.name,
        email: form.email,
        role: form.role,
      };
      login(userData, 'mock-jwt-token-' + Date.now());
      toast.success(`Account created! Welcome to Manivtha, ${form.name}! 🎉`);
      onClose();
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
          }}
          onClick={e => e.target === e.currentTarget && onClose()}
        >
          <motion.div className="glass-card"
            initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', duration: 0.4 }}
            style={{ width: '100%', maxWidth: '440px', padding: '32px', position: 'relative' }}>
            
            <button onClick={onClose} style={{
              position: 'absolute', top: '16px', right: '16px',
              background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8'
            }}>
              <X size={20} />
            </button>

            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '16px', margin: '0 auto 12px',
                background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(37,99,235,0.35)'
              }}>
                <User size={24} color="white" />
              </div>
              <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p style={{ color: '#94A3B8', fontSize: '0.875rem' }}>
                {mode === 'login' ? 'Sign in to your Manivtha account' : 'Join Manivtha Tours & Travels'}
              </p>
            </div>

            {/* Mode toggle */}
            <div style={{
              display: 'flex', background: 'rgba(99,102,241,0.08)', borderRadius: '12px',
              padding: '4px', marginBottom: '24px'
            }}>
              {['login', 'register'].map(m => (
                <button key={m} onClick={() => setMode(m)} style={{
                  flex: 1, padding: '8px', borderRadius: '10px', border: 'none',
                  background: mode === m ? 'linear-gradient(135deg, #2563EB, #06B6D4)' : 'transparent',
                  color: mode === m ? 'white' : 'var(--text)',
                  fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s',
                  fontSize: '0.875rem', fontFamily: 'Inter,sans-serif'
                }}>
                  {m === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {mode === 'register' && (
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                  <input className="input-field" name="name" value={form.name} onChange={handleChange}
                    placeholder="Full Name" required style={{ paddingLeft: '40px' }} />
                </div>
              )}
              
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                <input className="input-field" type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="Email address" required style={{ paddingLeft: '40px' }} />
              </div>

              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                <input className="input-field" type={showPass ? 'text' : 'password'} name="password" value={form.password}
                  onChange={handleChange} placeholder="Password" required style={{ paddingLeft: '40px', paddingRight: '44px' }} />
                <button type="button" onClick={() => setShowPass(p => !p)} style={{
                  position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8'
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {mode === 'register' && (
                <select className="input-field" name="role" value={form.role} onChange={handleChange}>
                  <option value="driver">Driver</option>
                  <option value="admin">Admin</option>
                </select>
              )}

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                {loading ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</> : (mode === 'login' ? 'Sign In' : 'Create Account')}
              </button>

              {mode === 'login' && (
                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#94A3B8' }}>
                  💡 Demo: use any email/password. Use "admin@..." for admin access.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
