import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Users, Map, Zap, Star, TrendingUp, Shield, Activity, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRoute } from '../context/RouteContext';
import { MOCK_ANALYTICS } from '../utils/aiEngine';
import { Navigate } from 'react-router-dom';

const MOCK_USERS = [
  { id: 1, name: 'Rajan Kumar', email: 'rajan@manivtha.com', role: 'driver', routes: 42, rating: 4.8, joined: '2024-01-15' },
  { id: 2, name: 'Priya Sharma', email: 'priya@fleet.com', role: 'driver', routes: 38, rating: 4.9, joined: '2024-02-20' },
  { id: 3, name: 'Arjun Nair', email: 'arjun@manivtha.com', role: 'driver', routes: 55, rating: 4.7, joined: '2024-01-10' },
  { id: 4, name: 'Kavitha R', email: 'kavitha@corp.com', role: 'driver', routes: 29, rating: 4.6, joined: '2024-03-05' },
  { id: 5, name: 'Suresh M', email: 'suresh@manivtha.com', role: 'driver', routes: 67, rating: 4.9, joined: '2023-12-01' },
];

const PERFORMANCE_DATA = [
  { month: 'Oct', routes: 158, satisfaction: 88 },
  { month: 'Nov', routes: 167, satisfaction: 91 },
  { month: 'Dec', routes: 189, satisfaction: 93 },
  { month: 'Jan', routes: 202, satisfaction: 90 },
  { month: 'Feb', routes: 218, satisfaction: 94 },
  { month: 'Mar', routes: 235, satisfaction: 96 },
];

export default function Admin() {
  const { isAdmin, isLoggedIn } = useAuth();
  const { history } = useRoute();
  const [activeSection, setActiveSection] = useState('overview');

  if (!isLoggedIn) return <Navigate to="/" />;
  if (!isAdmin) return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div className="glass-card" style={{ padding: '48px', textAlign: 'center', maxWidth: '400px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔒</div>
        <h2 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, color: 'var(--text)', marginBottom: '8px' }}>Admin Access Required</h2>
        <p style={{ color: '#94A3B8' }}>This page is restricted to administrators. Sign in with an admin account (use admin@... email).</p>
      </div>
    </div>
  );

  const SECTIONS = ['overview', 'users', 'routes', 'analytics'];

  const ADMIN_STATS = [
    { label: 'Total Users', value: '1,247', icon: Users, color: '#2563EB', delta: '+24 this week' },
    { label: 'Routes Generated', value: (MOCK_ANALYTICS.totalRoutes + history.length).toLocaleString(), icon: Map, color: '#06B6D4', delta: '+156 this week' },
    { label: 'AI API Calls', value: '8,492', icon: Zap, color: '#F59E0B', delta: '+342 this week' },
    { label: 'Avg Rating', value: '4.8 / 5', icon: Star, color: '#10B981', delta: '+0.1 this month' },
  ];

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '32px 24px' }}>
        
        {/* Header */}
        <motion.div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <div className="badge" style={{ background: 'rgba(239,68,68,0.1)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.2)', marginBottom: '10px', display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '100px', fontSize: '0.78rem', fontWeight: 600 }}>
              <Shield size={12} /> Admin Dashboard
            </div>
            <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 900, color: 'var(--text)' }}>
              System <span className="gradient-text">Overview</span>
            </h1>
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 18px', fontSize: '0.875rem' }}>
            <Download size={15} /> Export Report
          </button>
        </motion.div>

        {/* Section tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '28px', background: 'rgba(99,102,241,0.06)', borderRadius: '14px', padding: '4px', width: 'fit-content' }}>
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setActiveSection(s)} style={{
              padding: '9px 20px', borderRadius: '10px', border: 'none',
              background: activeSection === s ? 'linear-gradient(135deg, #2563EB, #06B6D4)' : 'transparent',
              color: activeSection === s ? 'white' : '#94A3B8',
              fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s',
              fontSize: '0.85rem', fontFamily: 'Inter,sans-serif', textTransform: 'capitalize'
            }}>
              {s}
            </button>
          ))}
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '28px' }}>
          {ADMIN_STATS.map((stat, i) => (
            <motion.div key={stat.label} className="glass-card stat-card" style={{ padding: '24px' }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${stat.color}12`, border: `1px solid ${stat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <stat.icon size={20} color={stat.color} />
                </div>
                <span style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: 600, background: 'rgba(16,185,129,0.1)', padding: '3px 8px', borderRadius: '100px' }}>
                  {stat.delta}
                </span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, fontFamily: 'Outfit,sans-serif', color: stat.color, marginBottom: '4px' }}>{stat.value}</div>
              <div style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500 }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Content by section */}
        <motion.div key={activeSection} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {(activeSection === 'overview' || activeSection === 'analytics') && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '20px' }}>Platform Performance</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={PERFORMANCE_DATA} barSize={20}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <Tooltip />
                    <Bar dataKey="routes" fill="#2563EB" radius={[4,4,0,0]} name="Routes" />
                    <Bar dataKey="satisfaction" fill="#06B6D4" radius={[4,4,0,0]} name="Satisfaction %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="glass-card" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>AI Usage Breakdown</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={[
                      { name: 'Route Generation', value: 68, color: '#2563EB' },
                      { name: 'Traffic Analysis', value: 18, color: '#06B6D4' },
                      { name: 'Safety Tips', value: 9, color: '#10B981' },
                      { name: 'Chat Assist', value: 5, color: '#F59E0B' },
                    ]} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={3} dataKey="value">
                      {[{ color: '#2563EB' }, { color: '#06B6D4' }, { color: '#10B981' }, { color: '#F59E0B' }].map((e, i) => (
                        <Cell key={i} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '8px' }}>
                  {[
                    { label: 'Route Generation', pct: '68%', color: '#2563EB' },
                    { label: 'Traffic Analysis', pct: '18%', color: '#06B6D4' },
                    { label: 'Safety Tips', pct: '9%', color: '#10B981' },
                    { label: 'Chat Assist', pct: '5%', color: '#F59E0B' },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                      <span style={{ color: '#94A3B8' }}>{item.label}</span>
                      <span style={{ fontWeight: 700, color: item.color, marginLeft: 'auto' }}>{item.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(activeSection === 'users' || activeSection === 'overview') && (
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>
                  {activeSection === 'overview' ? 'Recent Users' : 'All Users'}
                </h3>
                <span className="badge badge-blue">{MOCK_USERS.length} users shown</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Driver</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Routes</th>
                      <th>Rating</th>
                      <th>Joined</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_USERS.map(user => (
                      <tr key={user.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.78rem', flexShrink: 0 }}>
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)' }}>{user.name}</span>
                          </div>
                        </td>
                        <td style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{user.email}</td>
                        <td><span className={`badge badge-${user.role === 'admin' ? 'red' : 'blue'}`} style={{ fontSize: '0.72rem' }}>{user.role}</span></td>
                        <td style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.85rem' }}>{user.routes}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Star size={12} fill="#F59E0B" color="#F59E0B" />
                            <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)' }}>{user.rating}</span>
                          </div>
                        </td>
                        <td style={{ color: '#94A3B8', fontSize: '0.8rem' }}>{user.joined}</td>
                        <td><span className="badge badge-green" style={{ fontSize: '0.7rem' }}>Active</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'routes' && (
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '20px' }}>
                Most Used Routes — Platform Analytics
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {MOCK_ANALYTICS.topRoutes.map((r, i) => (
                  <div key={r.route} style={{ padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                      background: i === 0 ? 'linear-gradient(135deg, #F59E0B, #EF4444)' : 'rgba(37,99,235,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: i === 0 ? 'white' : '#2563EB', fontWeight: 800
                    }}>#{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{r.route}</div>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>🗺️ {r.count} routes</span>
                        <span style={{ fontSize: '0.8rem', color: '#10B981' }}>⛽ {r.fuel} saved</span>
                        <span style={{ fontSize: '0.8rem', color: '#06B6D4' }}>⏱️ {r.time} saved</span>
                      </div>
                    </div>
                    <div style={{ height: '6px', width: '120px', borderRadius: '3px', background: 'rgba(99,102,241,0.1)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(r.count / MOCK_ANALYTICS.topRoutes[0].count) * 100}%`, background: 'linear-gradient(90deg, #2563EB, #06B6D4)', borderRadius: '3px' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
