import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sun, Moon, Menu, X, Bell, User, LogOut, ChevronDown,
  Map, BarChart2, Clock, MessageSquare, Shield, Phone, Home, Info
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'About', icon: Info },
  { to: '/planner', label: 'Route Planner', icon: Map },
  { to: '/history', label: 'History', icon: Clock },
  { to: '/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/feedback', label: 'Feedback', icon: MessageSquare },
  { to: '/contact', label: 'Contact', icon: Phone },
];

const NOTIFICATIONS = [
  { id: 1, title: 'Route Optimized!', msg: 'Chennai → Bengaluru route saved 22% fuel', time: '2m ago', read: false },
  { id: 2, title: 'Traffic Alert', msg: 'Heavy traffic on NH-48 near Krishnagiri', time: '15m ago', read: false },
  { id: 3, title: 'New Feature', msg: 'AI Rest Stop Recommendations now available', time: '1h ago', read: true },
];

export default function Navbar({ onAuthOpen }) {
  const { isDark, toggle } = useTheme();
  const { user, logout, isAdmin } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setNotifOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.1)' : 'none' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: '70px', gap: '16px' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flex: '0 0 auto' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(37,99,235,0.35)'
          }}>
            <Map size={20} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', lineHeight: 1.1 }}>
              Manivtha Tours
            </div>
            <div style={{ fontSize: '0.65rem', color: '#2563EB', fontWeight: 600, letterSpacing: '0.05em' }}>
              AI ROUTE COACHING
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '4px', flex: 1, justifyContent: 'center', flexWrap: 'wrap' }} className="hidden-mobile">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              padding: '7px 14px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isActive ? '#2563EB' : 'var(--text)',
              background: isActive ? 'rgba(37,99,235,0.1)' : 'transparent',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            })}>
              {label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin" style={({ isActive }) => ({
              padding: '7px 14px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isActive ? '#EF4444' : '#EF4444',
              background: isActive ? 'rgba(239,68,68,0.1)' : 'transparent',
              transition: 'all 0.2s',
            })}>
              Admin
            </NavLink>
          )}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto', flex: '0 0 auto' }}>
          {/* Theme toggle */}
          <button onClick={toggle} style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'var(--card-bg)', border: '1px solid var(--card-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text)', transition: 'all 0.2s'
          }}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => { setNotifOpen(p => !p); setUserOpen(false); }} style={{
              width: '38px', height: '38px', borderRadius: '10px',
              background: 'var(--card-bg)', border: '1px solid var(--card-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text)', position: 'relative'
            }}>
              <Bell size={18} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute', top: '6px', right: '6px',
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: '#EF4444', border: '2px solid var(--nav-bg)'
                }} />
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div className="glass-card notification-panel"
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div style={{ padding: '16px', borderBottom: '1px solid var(--card-border)' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Notifications</span>
                  </div>
                  {NOTIFICATIONS.map(n => (
                    <div key={n.id} style={{
                      padding: '14px 16px',
                      borderBottom: '1px solid var(--card-border)',
                      background: n.read ? 'transparent' : 'rgba(37,99,235,0.04)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{n.title}</span>
                        <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{n.time}</span>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>{n.msg}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => { setUserOpen(p => !p); setNotifOpen(false); }} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '6px 12px', borderRadius: '10px',
                background: 'var(--card-bg)', border: '1px solid var(--card-border)',
                cursor: 'pointer', color: 'var(--text)', transition: 'all 0.2s'
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: 'white'
                }}>
                  {user.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }} className="hidden-mobile">{user.name?.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {userOpen && (
                  <motion.div className="glass-card"
                    style={{ position: 'absolute', top: '48px', right: 0, minWidth: '180px', padding: '8px', zIndex: 100 }}
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <div style={{ padding: '8px 12px', marginBottom: '4px', borderRadius: '8px', background: 'rgba(37,99,235,0.06)' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{user.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{user.email}</div>
                    </div>
                    <button onClick={logout} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '10px 12px', borderRadius: '8px', border: 'none',
                      background: 'transparent', color: '#EF4444', cursor: 'pointer',
                      fontSize: '0.875rem', fontWeight: 500, transition: 'background 0.2s'
                    }}>
                      <LogOut size={15} /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button onClick={onAuthOpen} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Sign In
            </button>
          )}

          {/* Mobile menu toggle */}
          <button onClick={() => setMenuOpen(p => !p)} className="show-mobile" style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'var(--card-bg)', border: '1px solid var(--card-border)',
            display: 'none', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text)'
          }}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', borderTop: '1px solid var(--card-border)', background: 'var(--nav-bg)' }}>
            <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {NAV_LINKS.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px 16px', borderRadius: '10px', textDecoration: 'none',
                  color: isActive ? '#2563EB' : 'var(--text)',
                  background: isActive ? 'rgba(37,99,235,0.1)' : 'transparent',
                  fontWeight: 500, fontSize: '0.9rem'
                })}>
                  <Icon size={18} /> {label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
