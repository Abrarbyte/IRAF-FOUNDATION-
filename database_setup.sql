-- XAMPP MySQL Database Setup Script for IRAF Project
-- Run this script in phpMyAdmin or MySQL command line to set up the database

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS my_project;

-- Use the database
USE my_project;

-- Create donation table
CREATE TABLE IF NOT EXISTS donation (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255),
  mobile VARCHAR(50),
  email VARCHAR(255) NOT NULL,
  country VARCHAR(100),
  donation_amount DECIMAL(15, 2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'INR',
  project VARCHAR(255),
  payment_method VARCHAR(50),
  receipt_number VARCHAR(50) UNIQUE,
  status VARCHAR(50) DEFAULT 'Payment Received',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'donor',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample donation data (optional)
-- INSERT INTO donation (name, email, donation_amount, currency, project, status) 
-- VALUES ('Test Donor', 'test@example.com', 1000, 'INR', 'General Fund', 'Payment Received');

-- Display tables
SHOW TABLES;

-- Test query
SELECT * FROM donation ORDER BY created_at DESC LIMIT 10;
