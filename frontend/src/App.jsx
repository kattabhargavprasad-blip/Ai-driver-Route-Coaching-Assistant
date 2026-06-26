import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { RouteProvider } from './context/RouteContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import About from './pages/About';
import Planner from './pages/Planner';
import Results from './pages/Results';
import History from './pages/History';
import Analytics from './pages/Analytics';
import Feedback from './pages/Feedback';
import Admin from './pages/Admin';
import Contact from './pages/Contact';

// Footer component
function Footer() {
  return (
    <footer style={{
      background: '#0F172A',
      color: 'rgba(255,255,255,0.6)',
      padding: '48px 24px 24px',
      marginTop: 'auto'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          <div>
            <div style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'white', marginBottom: '8px' }}>
              🗺️ Manivtha Tours
            </div>
            <p style={{ fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '16px' }}>
              AI-powered route coaching for smarter, safer, and more efficient journeys across India.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['📘', '🐦', '📸', '💼'].map(icon => (
                <div key={icon} style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.9rem' }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'white', marginBottom: '14px', fontSize: '0.9rem' }}>Platform</div>
            {['AI Route Planner', 'Route History', 'Driver Analytics', 'Feedback System'].map(item => (
              <div key={item} style={{ fontSize: '0.82rem', marginBottom: '8px', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#06B6D4'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                {item}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'white', marginBottom: '14px', fontSize: '0.9rem' }}>Company</div>
            {['About Us', 'Our Services', 'Why Choose Us', 'Contact'].map(item => (
              <div key={item} style={{ fontSize: '0.82rem', marginBottom: '8px', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#06B6D4'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                {item}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'white', marginBottom: '14px', fontSize: '0.9rem' }}>Contact</div>
            <div style={{ fontSize: '0.82rem', marginBottom: '8px' }}>📞 +91 98765 43210</div>
            <div style={{ fontSize: '0.82rem', marginBottom: '8px' }}>✉️ hello@manivthatours.com</div>
            <div style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>📍 45, Anna Salai<br />Chennai — 600006</div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '0.8rem' }}>© 2025 Manivtha Tours & Travels. All rights reserved.</span>
          <span style={{ fontSize: '0.8rem' }}>Built with ❤️ using React + AI Route Coaching</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <ThemeProvider>
      <AuthProvider>
        <RouteProvider>
          <Router>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar onAuthOpen={() => setAuthOpen(true)} />
              <main style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/planner" element={<Planner />} />
                  <Route path="/results" element={<Results />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
              <Footer />
              <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
              <ChatWidget />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: 'var(--card-bg)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text)',
                    borderRadius: '12px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                  },
                  success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
                  error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
                }}
              />
            </div>
          </Router>
        </RouteProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
