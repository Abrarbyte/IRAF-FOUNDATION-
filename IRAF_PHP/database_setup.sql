-- ═══════════════════════════════════════════════════════════════
-- IRAF Foundation — PHP Project Database Setup
-- Run this in phpMyAdmin after starting XAMPP MySQL
-- ═══════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS my_project
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE my_project;

-- ── Donations table ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  receipt_number   VARCHAR(50)  UNIQUE NOT NULL,
  name             VARCHAR(255) NOT NULL,
  address          TEXT,
  mobile           VARCHAR(50),
  email            VARCHAR(255) NOT NULL,
  country          VARCHAR(100),
  donation_amount  DECIMAL(15,2) NOT NULL,
  currency         VARCHAR(10)  DEFAULT 'INR',
  project          VARCHAR(255),
  payment_method   VARCHAR(50),
  status           VARCHAR(50)  DEFAULT 'Payment Received',
  created_at       TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email   (email),
  INDEX idx_status  (status),
  INDEX idx_created (created_at)
);

-- ── Users table ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(255) NOT NULL,
  email        VARCHAR(255) NOT NULL UNIQUE,
  password     VARCHAR(255) NOT NULL,
  role         ENUM('admin','donor','volunteer') DEFAULT 'donor',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login   TIMESTAMP NULL,
  INDEX idx_email (email),
  INDEX idx_role  (role)
);

-- ── Contact messages table ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  message    TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Verify ────────────────────────────────────────────────────────
SHOW TABLES;

-- ── Optional: sample admin user (password = Admin@1234) ──────────
-- INSERT INTO users (name, email, password, role)
-- VALUES ('Admin', 'admin@iraf.org', '$2y$12$LKWBwMHi7C7jzX2KBnmBKODvZ6RL0BV4MU1YjYMdx9Rm5w8Pu6yzO', 'admin');
