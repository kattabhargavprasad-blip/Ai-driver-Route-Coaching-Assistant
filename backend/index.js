require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'manivtha-secret-key-2025';

// Middleware
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173'];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // Allow all in production for now
  },
  credentials: true
}));
app.use(express.json());

// ─── In-Memory Database ───────────────────────────────────────
const DB = {
  users: [
    { id: 'admin-1', name: 'Admin User', email: 'admin@manivtha.com', password: bcrypt.hashSync('admin123', 10), role: 'admin', createdAt: new Date().toISOString() },
    { id: 'driver-1', name: 'Rajan Kumar', email: 'rajan@manivtha.com', password: bcrypt.hashSync('driver123', 10), role: 'driver', createdAt: new Date().toISOString() },
  ],
  routes: [],
  feedback: [],
};

// ─── Auth Middleware ──────────────────────────────────────────
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

function adminMiddleware(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
  next();
}

// ─── Auth Routes ─────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role = 'driver' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
  if (DB.users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already registered' });

  const hashed = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, password: hashed, role, createdAt: new Date().toISOString() };
  DB.users.push(user);

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userWithoutPass } = user;
  res.status(201).json({ user: userWithoutPass, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = DB.users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userWithoutPass } = user;
  res.json({ user: userWithoutPass, token });
});

// ─── Route Generation ─────────────────────────────────────────
app.post('/api/routes/generate', authMiddleware, (req, res) => {
  const { source, destination, vehicleType, avoidTolls, needFuelStop, needRestStop } = req.body;
  if (!source || !destination) return res.status(400).json({ error: 'Source and destination required' });

  const STATE_FUEL_PRICES = {
    'tamil nadu': { petrol: 102.63, diesel: 94.24 },
    'karnataka': { petrol: 102.84, diesel: 94.85 },
    'kerala': { petrol: 105.92, diesel: 94.96 },
    'maharashtra': { petrol: 104.21, diesel: 92.15 },
    'telangana': { petrol: 107.41, diesel: 95.65 },
    'andhra pradesh': { petrol: 109.83, diesel: 97.46 },
    'delhi': { petrol: 94.72, diesel: 87.62 },
    'gujarat': { petrol: 96.43, diesel: 92.17 },
    'rajasthan': { petrol: 104.88, diesel: 90.36 },
    'west bengal': { petrol: 104.95, diesel: 91.76 },
    'default': { petrol: 101.50, diesel: 93.50 }
  };

  const MILEAGE = { 'Sedan': 14, 'SUV': 10, 'Tempo Traveller': 7 };
  const distanceKm = Math.floor(Math.random() * 360) + 120;
  const avgSpeed = avoidTolls ? 55 : 75;
  const travelMin = Math.round((distanceKm / avgSpeed) * 60);
  const h = Math.floor(travelMin / 60), m = travelMin % 60;

  const normalizedSource = source.toLowerCase().trim();
  let selectedState = 'default';
  for (const state of Object.keys(STATE_FUEL_PRICES)) {
    if (normalizedSource.includes(state)) {
      selectedState = state;
      break;
    }
  }

  const fuelType = (vehicleType === 'Sedan') ? 'petrol' : 'diesel';
  const costPerLitre = STATE_FUEL_PRICES[selectedState][fuelType];
  const fuelL = (distanceKm / (MILEAGE[vehicleType] || 14)).toFixed(1);
  const fuelCost = Math.round(fuelL * costPerLitre);

  const route = {
    id: `RT-${Date.now()}`,
    userId: req.user.id,
    source, destination, vehicleType, avoidTolls, needFuelStop, needRestStop,
    createdAt: new Date().toISOString(),
    stats: {
      distance: `${distanceKm} km`,
      duration: `${h}h ${m}m`,
      fuelCost: `₹${fuelCost}`,
      timeSaved: `${Math.floor(Math.random() * 30) + 10} min`,
      fuelSaved: `${Math.floor(Math.random() * 14) + 8}%`,
      efficiencyScore: Math.floor(Math.random() * 18) + 78,
    },
    mainRoute: {
      name: 'AI Optimized Route',
      description: `Via ${avoidTolls ? 'State Highway (Toll-Free)' : 'NH-48 (National Highway)'}`,
      trafficLevel: ['Light', 'Moderate', 'Heavy'][Math.floor(Math.random() * 3)],
      confidence: Math.floor(Math.random() * 10) + 88,
    },
  };

  DB.routes.push(route);
  res.json(route);
});

// ─── Route History ────────────────────────────────────────────
app.get('/api/routes/history', authMiddleware, (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const userRoutes = DB.routes
    .filter(r => r.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  const total = userRoutes.length;
  const routes = userRoutes.slice((page - 1) * limit, page * limit);
  res.json({ routes, total, page, totalPages: Math.ceil(total / limit) });
});

app.get('/api/routes/:id', authMiddleware, (req, res) => {
  const route = DB.routes.find(r => r.id === req.params.id && r.userId === req.user.id);
  if (!route) return res.status(404).json({ error: 'Route not found' });
  res.json(route);
});

app.delete('/api/routes/:id', authMiddleware, (req, res) => {
  const idx = DB.routes.findIndex(r => r.id === req.params.id && r.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Route not found' });
  DB.routes.splice(idx, 1);
  res.json({ message: 'Route deleted' });
});

// ─── Feedback ─────────────────────────────────────────────────
app.post('/api/feedback', authMiddleware, (req, res) => {
  const { routeId, rating, comment, tags } = req.body;
  if (!rating) return res.status(400).json({ error: 'Rating required' });
  const fb = { id: uuidv4(), userId: req.user.id, routeId, rating, comment, tags, createdAt: new Date().toISOString() };
  DB.feedback.push(fb);
  res.status(201).json(fb);
});

// ─── Analytics ────────────────────────────────────────────────
app.get('/api/analytics/driver', authMiddleware, (req, res) => {
  const userRoutes = DB.routes.filter(r => r.userId === req.user.id);
  res.json({
    totalRoutes: userRoutes.length,
    avgFuelSaved: '18.4%',
    avgTimeSaved: '27 min',
    efficiencyScore: 89,
  });
});

// ─── Admin Routes ─────────────────────────────────────────────
app.get('/api/admin/users', authMiddleware, adminMiddleware, (req, res) => {
  const users = DB.users.map(({ password, ...u }) => u);
  res.json({ users, total: users.length });
});

app.get('/api/admin/routes', authMiddleware, adminMiddleware, (req, res) => {
  res.json({ routes: DB.routes, total: DB.routes.length });
});

app.get('/api/admin/stats', authMiddleware, adminMiddleware, (req, res) => {
  res.json({
    totalUsers: DB.users.length,
    totalRoutes: DB.routes.length,
    totalFeedback: DB.feedback.length,
    avgRating: DB.feedback.length ? (DB.feedback.reduce((sum, f) => sum + f.rating, 0) / DB.feedback.length).toFixed(1) : 4.8,
  });
});

// ─── Health ───────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Manivtha AI Route API', version: '1.0.0', uptime: process.uptime().toFixed(0) + 's' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Manivtha AI Route Server running on port ${PORT}`);
  console.log(`📊 API: http://localhost:${PORT}/api/health`);
  console.log(`\n🔑 Demo credentials:`);
  console.log(`   Admin: admin@manivtha.com / admin123`);
  console.log(`   Driver: rajan@manivtha.com / driver123`);
});
