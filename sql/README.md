# 🗄️ Manivtha AI Route Coaching — Database Documentation

This folder contains the complete SQL database design, tables, seeds, and analytical queries to transition the application from an in-memory database to a production-ready Relational Database Management System (RDBMS) like PostgreSQL, MySQL, or SQLite.

## 📂 Folder Structure

```bash
sql/
├── schema.sql      # DDL script to create tables, indexes, and constraints
├── seed.sql        # Mock data representing drivers, admins, routes, and feedback
├── queries.sql     # Compilation of SQL queries utilized in backend API routing
└── README.md       # Database setup guide and ER diagram documentation (This file)
```

---

## 📊 Entity Relationship Diagram (ERD)

Below is the database schema visualization illustrating relationships, constraints, and keys:

```mermaid
erDiagram
    users {
        VARCHAR(36) id PK
        VARCHAR(255) name
        VARCHAR(255) email UK
        VARCHAR(255) password "Bcrypt hash"
        VARCHAR(50) role "admin, driver"
        TIMESTAMP created_at
    }
    
    routes {
        VARCHAR(50) id PK "RT-timestamp format"
        VARCHAR(36) user_id FK
        VARCHAR(255) source
        VARCHAR(255) destination
        VARCHAR(50) vehicle_type "Sedan, SUV, Tempo Traveller"
        BOOLEAN avoid_tolls
        BOOLEAN need_fuel_stop
        BOOLEAN need_rest_stop
        TIMESTAMP created_at
        VARCHAR(50) distance "e.g., 348 km"
        VARCHAR(50) duration "e.g., 6h 15m"
        VARCHAR(50) fuel_cost "e.g., ₹2400"
        VARCHAR(50) time_saved "e.g., 35 min"
        VARCHAR(50) fuel_saved "e.g., 15%"
        INT efficiency_score
        VARCHAR(255) main_route_name
        TEXT main_route_description
        VARCHAR(50) traffic_level "Light, Moderate, Heavy"
        INT confidence_score
    }
    
    feedback {
        VARCHAR(36) id PK
        VARCHAR(36) user_id FK
        VARCHAR(50) route_id FK
        INT rating "1 to 5"
        TEXT comment
        VARCHAR(255) tags "Comma separated"
        TIMESTAMP created_at
    }

    users ||--o{ routes : "generates"
    users ||--o{ feedback : "submits"
    routes ||--o{ feedback : "receives"
```

---

## 🏗️ Table Descriptions & Schema Reference

### 1. `users` Table
Stores login credentials and roles for the application's actors.
*   **`id`** (`VARCHAR(36)`): Unique identifier (represented as UUIDs or simple text keys).
*   **`email`** (`VARCHAR(255)`): Unique user email used for login validation. An index `idx_users_email` is applied for rapid authentication lookup.
*   **`password`** (`VARCHAR(255)`): Standard Bcrypt password hash.
*   **`role`** (`VARCHAR(50)`): Enforces access levels (`admin` or `driver`).

### 2. `routes` Table
Stores details of the routes suggested by the AI engine.
*   **`id`** (`VARCHAR(50)`): Unique route code (e.g. `RT-1718800000000`).
*   **`user_id`** (`VARCHAR(36)`): Links back to the creator in `users.id`. Enforces `ON DELETE CASCADE` so deleting a user wipes their route history.
*   **`distance`, `duration`, `fuel_cost`, `time_saved`, `fuel_saved`**: Mapped as string columns to preserve formatted UI strings directly from the mock generator. 
*   **`efficiency_score`, `confidence_score`**: Integer scores for rating calculations.

### 3. `feedback` Table
Contains qualitative ratings left by drivers on suggested routes.
*   **`rating`**: Numeric rating between `1` and `5`.
*   **`tags`**: Stores multi-selection labels as a comma-separated list (`"Fast,Scenic,Safe"`).

---

## 🚀 Setup & Setup Instructions

### 🐘 PostgreSQL Setup
1. Create a database instance:
   ```sql
   CREATE DATABASE manivtha_route_db;
   ```
2. Import the schema and seed data using `psql`:
   ```bash
   psql -h localhost -U postgres -d manivtha_route_db -f schema.sql
   psql -h localhost -U postgres -d manivtha_route_db -f seed.sql
   ```

### 🐬 MySQL Setup
1. Create a database instance:
   ```sql
   CREATE DATABASE manivtha_route_db;
   USE manivtha_route_db;
   ```
2. Import the schema and seeds:
   ```bash
   mysql -u root -p manivtha_route_db < schema.sql
   mysql -u root -p manivtha_route_db < seed.sql
   ```

### 🪶 SQLite Setup
SQLite can read standard commands:
```bash
sqlite3 manivtha_route.db < schema.sql
sqlite3 manivtha_route.db < seed.sql
```

---

## 🛠️ Recommendations for App Integration
To switch the current node-in-memory array system (`backend/index.js`) to use this SQL schema, we recommend using:
1. **Knex.js** or **Sequelize** / **Prisma ORM** as a query builder or ORM layer.
2. Replacing the local array manipulations (`DB.users.push()`, etc.) with the query executions listed in `queries.sql`.
