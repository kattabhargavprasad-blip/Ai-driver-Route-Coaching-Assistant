-- Manivtha AI Route Coaching Database Schema
-- Compatible with PostgreSQL, MySQL, and SQLite (with minor syntax adjustments)

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- Holds Bcrypt hash
    role VARCHAR(50) NOT NULL DEFAULT 'driver',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_role CHECK (role IN ('admin', 'driver'))
);

-- Index on email for fast authentication lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 2. Routes Table
CREATE TABLE IF NOT EXISTS routes (
    id VARCHAR(50) PRIMARY KEY, -- Stores RT-timestamp format
    user_id VARCHAR(36) NOT NULL,
    source VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    vehicle_type VARCHAR(50) NOT NULL,
    avoid_tolls BOOLEAN DEFAULT FALSE,
    need_fuel_stop BOOLEAN DEFAULT FALSE,
    need_rest_stop BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Stats attributes
    distance VARCHAR(50),          -- e.g., "240 km"
    duration VARCHAR(50),          -- e.g., "3h 12m"
    fuel_cost VARCHAR(50),         -- e.g., "₹1850"
    time_saved VARCHAR(50),        -- e.g., "25 min"
    fuel_saved VARCHAR(50),        -- e.g., "14%"
    efficiency_score INT,          -- e.g., 85
    
    -- Main Route attributes
    main_route_name VARCHAR(255),
    main_route_description TEXT,
    traffic_level VARCHAR(50),
    confidence_score INT,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_routes_user_id ON routes(user_id);
CREATE INDEX IF NOT EXISTS idx_routes_created_at ON routes(created_at DESC);

-- 3. Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    route_id VARCHAR(50) NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    tags VARCHAR(255), -- Comma-separated tags (e.g. "Scenic,Fast,Safe")
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_rating CHECK (rating BETWEEN 1 AND 5),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE
);

-- Indexes for fast analytics
CREATE INDEX IF NOT EXISTS idx_feedback_route_id ON feedback(route_id);
CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON feedback(user_id);
