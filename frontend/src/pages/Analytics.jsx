import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, Fuel, Clock, Award, Map, Users, Zap } from 'lucide-react';
import { MOCK_ANALYTICS } from '../utils/aiEngine';
import { useRoute } from '../context/RouteContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--card-bg)', backdropFilter: 'blur(16px)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px 16px' }}>
        <p style={{ fontWeight: 700, marginBottom: '6px', color: 'var(--text)', fontSize: '0.85rem' }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color, fontSize: '0.8rem', fontWeight: 600 }}>
            {p.name}: {p.value}{p.name === 'fuel' ? '%' : p.name === 'time' ? ' min' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const { history } = useRoute();
  const analytics = MOCK_ANALYTICS;

  const totalRoutes = history.length + analytics.totalRoutes;

  const KPI_CARDS = [
    { label: 'Total Routes Generated', value: totalRoutes.toLocaleString(), icon: Map, color: '#2563EB', delta: '+12% this month' },
    { label: 'Avg Fuel Saved', value: analytics.avgFuelSaved, icon: Fuel, color: '#10B981', delta: '+2.3% vs last month' },
    { label: 'Avg Time Saved', value: analytics.avgTimeSaved, icon: Clock, color: '#F59E0B', delta: '+5 min vs last month' },
    { label: 'Driver Efficiency Score', value: `${analytics.efficiencyScore}/100`, icon: Award, color: '#8B5CF6', delta: '+3 pts this week' },
  ];

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Header */}
        <motion.div style={{ marginBottom: '32px' }} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="badge badge-blue" style={{ marginBottom: '12px' }}><Zap size={12} /> Live Analytics</div>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 900, color: 'var(--text)', marginBottom: '8px' }}>
            Driver <span className="gradient-text">Analytics</span> Dashboard
          </h1>
          <p style={{ color: '#94A3B8' }}>Track performance, fuel savings, and efficiency metrics in real-time</p>
        </motion.div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {KPI_CARDS.map((kpi, i) => (
            <motion.div key={kpi.label} className="glass-card stat-card" style={{ padding: '24px' }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${kpi.color}12`, border: `1px solid ${kpi.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <kpi.icon size={22} color={kpi.color} />
                </div>
                <span style={{ fontSize: '0.72rem', color: '#10B981', fontWeight: 600, background: 'rgba(16,185,129,0.1)', padding: '3px 8px', borderRadius: '100px' }}>
                  {kpi.delta}
                </span>
              </div>
              <div style={{ fontSize: '1.9rem', fontWeight: 900, fontFamily: 'Outfit,sans-serif', color: kpi.color, lineHeight: 1, marginBottom: '6px' }}>
                {kpi.value}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '0.82rem', fontWeight: 500 }}>{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
          {/* Area chart */}
          <motion.div className="glass-card" style={{ padding: '24px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>
              Route Efficiency Trends
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '20px' }}>Monthly route generation and fuel efficiency</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={analytics.trend}>
                <defs>
                  <linearGradient id="routeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="routes" stroke="#2563EB" fill="url(#routeGrad)" strokeWidth={2} name="routes" />
                <Area type="monotone" dataKey="fuel" stroke="#06B6D4" fill="url(#fuelGrad)" strokeWidth={2} name="fuel" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie chart */}
          <motion.div className="glass-card" style={{ padding: '24px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>
              Vehicle Usage
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '12px' }}>Distribution by vehicle type</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={analytics.vehicleUsage} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                  paddingAngle={4} dataKey="value">
                  {analytics.vehicleUsage.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => `${val}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {analytics.vehicleUsage.map(v => (
                <div key={v.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: v.color }} />
                    <span style={{ color: 'var(--text)' }}>{v.name}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: v.color }}>{v.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bar chart + Top routes */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Bar chart */}
          <motion.div className="glass-card" style={{ padding: '24px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>
              Fuel Savings Analysis
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '20px' }}>Monthly fuel savings & time reduced</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={analytics.trend.slice(-6)} barSize={16} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="fuel" fill="#2563EB" radius={[4,4,0,0]} name="fuel" />
                <Bar dataKey="time" fill="#06B6D4" radius={[4,4,0,0]} name="time" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Top routes */}
          <motion.div className="glass-card" style={{ padding: '24px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>
              Most Used Routes
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '16px' }}>Top performing routes this quarter</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {analytics.topRoutes.map((r, i) => (
                <div key={r.route} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '26px', height: '26px', borderRadius: '8px', flexShrink: 0,
                    background: i === 0 ? 'linear-gradient(135deg, #F59E0B, #EF4444)' : 'rgba(37,99,235,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i === 0 ? 'white' : '#2563EB', fontSize: '0.75rem', fontWeight: 700
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.83rem', color: 'var(--text)', marginBottom: '2px' }}>{r.route}</div>
                    <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(99,102,241,0.1)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(r.count / analytics.topRoutes[0].count) * 100}%`, background: 'linear-gradient(90deg, #2563EB, #06B6D4)', borderRadius: '2px' }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{r.count}</div>
                    <div style={{ fontSize: '0.7rem', color: '#10B981' }}>⛽{r.fuel}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
