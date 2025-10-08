-- CitySafari Database Setup Script
-- This script creates the database and user table for the CitySafari application

-- Create the citysafari database
CREATE DATABASE IF NOT EXISTS citysafari;
USE citysafari;

-- Create citysafari user (replace 'your_password' with your actual password)
-- CREATE USER 'citysafari_user'@'localhost' IDENTIFIED BY 'your_password';
-- GRANT ALL PRIVILEGES ON citysafari.* TO 'citysafari_user'@'localhost';

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    phone_number VARCHAR(15),
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some sample data (optional)
-- INSERT INTO users (username, email, password, first_name, last_name, phone_number) VALUES
-- ('demo_user', 'demo@citysafari.com', '$2a$10$encoded_password_here', 'Demo', 'User', '9876543210');

-- Verify table creation
DESCRIBE users;