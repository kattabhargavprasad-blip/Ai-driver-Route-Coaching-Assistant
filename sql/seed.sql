-- Manivtha AI Route Coaching Seed Data
-- Import this after schema.sql to populate tables with demo accounts and routes

-- 1. Insert Demo Users (Passwords are pre-hashed using bcryptjs with 10 salt rounds)
-- Admin User: admin@manivtha.com / admin123
-- Driver User: rajan@manivtha.com / driver123
INSERT INTO users (id, name, email, password, role, created_at)
VALUES 
('admin-1', 'Admin User', 'admin@manivtha.com', '$2a$10$tM28Bq7Xvj5P/89K6aAte.k8c.W9F1J29p9zGqX/2YyCg.6jT47L2', 'admin', CURRENT_TIMESTAMP - INTERVAL '10' DAY),
('driver-1', 'Rajan Kumar', 'rajan@manivtha.com', '$2a$10$wJ2D9f2G7V0L9Y8N6K3T2.d4h.S3D148n9yBqW/4ZzEg.1jG23M5K', 'driver', CURRENT_TIMESTAMP - INTERVAL '10' DAY)
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Sample Routes for driver-1
INSERT INTO routes (
    id, user_id, source, destination, vehicle_type, avoid_tolls, need_fuel_stop, need_rest_stop, created_at,
    distance, duration, fuel_cost, time_saved, fuel_saved, efficiency_score,
    main_route_name, main_route_description, traffic_level, confidence_score
)
VALUES
(
    'RT-1718800000000', 
    'driver-1', 
    'Chennai, Tamil Nadu', 
    'Bengaluru, Karnataka', 
    'Sedan', 
    FALSE, 
    TRUE, 
    TRUE, 
    CURRENT_TIMESTAMP - INTERVAL '5' DAY,
    '348 km', 
    '6h 15m', 
    '₹2400', 
    '35 min', 
    '15%', 
    88,
    'AI Optimized Highway Route', 
    'Via NH-48 (National Highway). Smooth roads, optimized traffic bypasses.', 
    'Moderate', 
    92
),
(
    'RT-1718810000000', 
    'driver-1', 
    'Bengaluru, Karnataka', 
    'Mysuru, Karnataka', 
    'SUV', 
    FALSE, 
    FALSE, 
    TRUE, 
    CURRENT_TIMESTAMP - INTERVAL '3' DAY,
    '143 km', 
    '2h 45m', 
    '₹1380', 
    '18 min', 
    '10%', 
    82,
    'Bengaluru-Mysore Expressway Route', 
    'Via NH-275. Excellent expressway, high speed limits, light traffic.', 
    'Light', 
    95
),
(
    'RT-1718820000000', 
    'driver-1', 
    'Chennai, Tamil Nadu', 
    'Puducherry', 
    'Tempo Traveller', 
    TRUE, 
    TRUE, 
    FALSE, 
    CURRENT_TIMESTAMP - INTERVAL '1' DAY,
    '150 km', 
    '3h 30m', 
    '₹2050', 
    '12 min', 
    '8%', 
    79,
    'East Coast Road (ECR) Scenic Route', 
    'Via SH-49. Coastal scenic route, toll-free state highway, scenic viewpoints.', 
    'Heavy', 
    86
)
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Feedback on Routes
INSERT INTO feedback (id, user_id, route_id, rating, comment, tags, created_at)
VALUES
(
    'FB-001', 
    'driver-1', 
    'RT-1718800000000', 
    5, 
    'Excellent speed suggestions and fuel stop recommendations. Saved a lot of time on the NH48 tolls!', 
    'Fast,Safe,Accurate', 
    CURRENT_TIMESTAMP - INTERVAL '5' DAY
),
(
    'FB-002', 
    'driver-1', 
    'RT-1718810000000', 
    4, 
    'Smooth ride on the expressway. The traffic prediction was spot-on.', 
    'Scenic,Comfortable', 
    CURRENT_TIMESTAMP - INTERVAL '3' DAY
),
(
    'FB-003', 
    'driver-1', 
    'RT-1718820000000', 
    3, 
    'The road was highly scenic but traffic on ECR was a bit dense during the evening hours.', 
    'Scenic,Traffic-Prone', 
    CURRENT_TIMESTAMP - INTERVAL '1' DAY
)
ON CONFLICT (id) DO NOTHING;
