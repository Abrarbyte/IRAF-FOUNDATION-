-- =====================================================
-- IRAF Foundation — MySQL Database Setup Script
-- Run this in phpMyAdmin (or MySQL CLI) after XAMPP starts
-- =====================================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS my_project
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Step 2: Use it
USE my_project;

-- =====================================================
-- TABLE: donations
-- Used by: routes/donations.js  →  /api/donations
-- Used by: Admin page
-- =====================================================
CREATE TABLE IF NOT EXISTS donations (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  receipt_number   VARCHAR(50)  UNIQUE NOT NULL,
  name             VARCHAR(255) NOT NULL,
  address          TEXT,
  mobile           VARCHAR(50),
  email            VARCHAR(255) NOT NULL,
  country          VARCHAR(100),
  donation_amount  DECIMAL(15, 2) NOT NULL,
  currency         VARCHAR(10)  DEFAULT 'INR',
  project          VARCHAR(255),
  payment_method   VARCHAR(50),
  status           VARCHAR(50)  DEFAULT 'Payment Received',
  created_at       TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: donation  (legacy inline routes in server.js)
-- Used by: server.js GET/POST /donations
-- =====================================================
CREATE TABLE IF NOT EXISTS donation (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(255) NOT NULL,
  address          VARCHAR(255),
  mobile           VARCHAR(50),
  email            VARCHAR(255) NOT NULL,
  country          VARCHAR(100),
  donation_amount  DECIMAL(15, 2) NOT NULL,
  currency         VARCHAR(10)  DEFAULT 'INR',
  project          VARCHAR(255),
  payment_method   VARCHAR(50),
  receipt_number   VARCHAR(50)  UNIQUE,
  status           VARCHAR(50)  DEFAULT 'Payment Received',
  created_at       TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: users  (for future authentication)
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(255) NOT NULL,
  email        VARCHAR(255) NOT NULL UNIQUE,
  password     VARCHAR(255) NOT NULL,
  role         VARCHAR(50)  DEFAULT 'donor',
  created_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  last_login   TIMESTAMP    NULL
);

-- =====================================================
-- Verify everything was created
-- =====================================================
SHOW TABLES;

-- =====================================================
-- OPTIONAL: Insert a sample donation to test Admin page
-- Uncomment the lines below to add test data
-- =====================================================
-- INSERT INTO donations (receipt_number, name, email, donation_amount, currency, project, payment_method, status)
-- VALUES ('IRAF-TEST-0001', 'Test Donor', 'test@example.com', 500.00, 'INR', 'General Fund', 'QR Code', 'Payment Received');
