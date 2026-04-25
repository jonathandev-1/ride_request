-- Database Schema for Voyage.Drive Terminal

-- 1. Table for User Profiles (Drivers and Passengers)
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('passenger', 'rider')) NOT NULL,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Table for Ride Missions and History
CREATE TABLE rides (
    ride_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id), -- Passenger who requested
    pickup_location TEXT NOT NULL,
    destination_location TEXT NOT NULL,
    status VARCHAR(20) CHECK (status IN ('pending', 'active', 'completed', 'cancelled')) DEFAULT 'pending',
    fare TEXT NOT NULL,
    ride_type VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    driver_id UUID REFERENCES users(user_id), -- Driver assigned
    driver_name VARCHAR(100),
    car_model VARCHAR(100)
);

-- 3. Sample Operational Queries

-- Fetch completed ride history for a specific driver
-- SELECT * FROM rides 
-- WHERE driver_id = 'DRIVER_UUID_HERE' 
-- AND status = 'completed' 
-- ORDER BY created_at DESC;

-- Calculate daily earnings for a driver
-- SELECT SUM(CAST(REPLACE(REPLACE(fare, 'RWF ', ''), ',', '') AS DECIMAL)) as daily_total 
-- FROM rides 
-- WHERE driver_id = 'DRIVER_UUID_HERE' 
-- AND status = 'completed' 
-- AND created_at >= CURRENT_DATE;

-- Get top rated drivers
-- SELECT first_name, last_name, rating 
-- FROM users 
-- WHERE role = 'rider' 
-- ORDER BY rating DESC 
-- LIMIT 10;

-- Update ride status to active when a mission starts
-- UPDATE rides 
-- SET status = 'active', driver_id = 'DRIVER_UUID_HERE' 
-- WHERE ride_id = 'RIDE_UUID_HERE';
