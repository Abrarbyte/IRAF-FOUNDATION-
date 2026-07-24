# 📘 IRAF Foundation — Full Technical Specification & Interview Guide

---

## 📑 1. Executive Summary

The **Intentional Research Action Foundation (IRAF)** web application is a production-ready, full-stack humanitarian NGO platform rebuilt in **Core PHP, jQuery, AJAX, and MySQL**. 

It features an interactive **Auth Popup Modal** on load, seamless **Razorpay PHP SDK & PayPal REST API Payment Integration**, an **Admin Dashboard** with DataTables AJAX pagination, and instant **Client-Side PDF Receipt Generation** via jsPDF.

---

## 🛠️ 2. Comprehensive List of Technologies & Tools Used

### A. Programming Languages & Core Web Standards
- **PHP 8+**: Core backend execution, PDO database layer, session management, and HTTP routing.
- **JavaScript (ES6+)**: Client-side logic, event handling, dynamic DOM manipulation, and asynchronous workflows.
- **HTML5**: Semantic web structure, accessible forms, meta data tags, and structured content.
- **CSS3**: Custom Design Tokens (CSS Variables), Flexbox, Grid, keyframe animations, and custom scrollbars.
- **SQL (MySQL / MariaDB)**: Relational schema design, DDL/DML queries, prepared statements, indexes, and transactions.

### B. Frontend Frameworks & UI Libraries
- **Bootstrap 5.3.0**: Responsive 12-column grid system, cards, tabbed navigation, badges, and modal popups.
- **jQuery 3.6.0**: Cross-browser DOM manipulation, event listener binding, and asynchronous `$.ajax()` communication.
- **DataTables 1.13**: Admin dashboard AJAX pagination, column sorting, and live keyword search filter.
- **jsPDF 2.5.1**: Client-side PDF document generation for official donation receipts (`IRAF-YYYYMMDD-XXXX.pdf`).
- **FontAwesome 6.4.0**: Vector icons for UI controls, navigation, and payment app logos.
- **Google Fonts API**: Modern web typography (*Inter*, *Outfit*, *Roboto*).

### C. Backend Packages & Package Management
- **Composer 2.x (`composer.phar`)**: Official PHP Dependency Manager.
- **Razorpay PHP SDK (`razorpay/razorpay` v2.9.3)**: Official PHP wrapper for order creation and cryptographic signature verification.
- **Requests Library (`rmccue/requests` v2.0.19)**: HTTP client for API communication.

### D. Payment Gateways & External APIs
- **Razorpay Checkout SDK (`checkout.js`)**: Frontend modal payment interface.
- **Razorpay REST API (`v1/orders`)**: Backend order creation endpoint.
- **PayPal OAuth2 & REST API (`v1/payments`)**: PayPal Sandbox checkout integration.
- **UPI Protocol**: Support for Google Pay, PhonePe, Paytm, and BHIM VPA handles (`success@razorpay`).

### E. Server, Hosting & DevOps Infrastructure
- **XAMPP Control Panel**: Local Apache HTTP Web Server and MySQL Database Stack.
- **Apache Web Server**: URL rewriting via `mod_rewrite` and `.htaccess` access security.
- **MySQL Database**: `my_project` database with `donations`, `users`, and `contact_messages` tables.
- **phpMyAdmin**: Web-based MySQL database administration GUI.
- **Git & GitHub**: Version Control System and Remote Code Repository ([github.com/Abrarbyte/IRAF-FOUNDATION-](https://github.com/Abrarbyte/IRAF-FOUNDATION-.git)).
- **PowerShell & CMD**: CLI build scripts, dev server management, and automated testing suites.

---

## 📁 3. Categorized Directory & Component Structure

```
IRAF_PHP/
│
├── ⚙️ CONFIGURATION LAYER
│   ├── config/config.php         # App constants, .env file loader, session start
│   ├── config/db.php             # Singleton PDO Database connection pool
│   ├── .env                      # Environment secrets (DB, Razorpay & PayPal keys)
│   └── database_setup.sql        # MySQL Table Schemas and seed data
│
├── 🚦 ROUTING & CONTROLLER LAYER
│   ├── index.php                 # Front Controller router (whitelist routing & ob_start)
│   ├── router.php                # CLI development server router
│   └── .htaccess                 # Apache rewrite rules & security headers
│
├── 🧩 REUSABLE COMPONENT LAYER
│   ├── includes/header.php       # Navbar, brand logo, user session display, modal triggers
│   ├── includes/footer.php       # Footer links, newsletter subscription, script imports
│   ├── includes/auth-modal.php   # Bootstrap 5 Auth Popup Modal (User Login, Sign Up, Admin Login)
│   └── includes/page-helpers.php # CSRF protection, HTML sanitization, string helpers
│
├── 🖼️ VIEW / PAGE TEMPLATE LAYER
│   ├── pages/home.php            # Main Landing Page hero section, stats counters, impact areas
│   ├── pages/donate.php          # 3-Step Donation Wizard & Payment Gateway Checkout
│   ├── pages/admin.php           # Admin Dashboard with DataTables & Stat Widgets
│   ├── pages/contact.php         # Interactive Contact Form
│   ├── pages/about.php           # About IRAF Foundation
│   ├── pages/our-project.php     # Project Portfolio & Impact Areas
│   ├── pages/login.php           # Standalone Login Page
│   └── pages/signup.php          # Standalone Sign Up Page
│
├── ⚡ BACKEND API CONTROLLERS (AJAX Endpoints)
│   ├── api/auth.php              # Auth Controller (Login, Register, Logout, Admin Auto-seed)
│   ├── api/donations.php         # Donations Controller (Save donation, DataTables pagination)
│   └── api/contact.php           # Contact Form Controller (Store messages in MySQL)
│
├── 💳 PAYMENT GATEWAYS LAYER
│   ├── api/payments/razorpay.php # Razorpay PHP SDK Integration (Order creation & Signature verification)
│   └── api/payments/paypal.php   # PayPal REST API Integration (OAuth2 authentication)
│
├── 🎨 FRONTEND ASSETS & SCRIPTS
│   ├── assets/css/main.css       # Core Design System, CSS variables, typography, modal styling
│   ├── assets/css/donate.css     # Step wizard styling & payment card options
│   ├── assets/css/admin.css      # DataTables & Dashboard widgets styling
│   ├── assets/js/main.js         # Core jQuery logic & Auth Modal AJAX handlers
│   ├── assets/js/donate.js       # Step wizard controller & jsPDF receipt generator
│   └── assets/js/admin.js        # Admin AJAX pagination, live search, deletion handlers
│
└── 📦 DEPENDENCY LAYER
    ├── composer.json             # PHP Package Manifest (`razorpay/razorpay`)
    ├── composer.phar             # PHP Package Manager Executable
    └── vendor/                   # Composer Autoloader & Razorpay SDK classes
```

---

## 🏗️ 4. Key Architectural Patterns Explained

### 1. Front Controller Pattern (`index.php`)
All incoming HTTP requests pass through `index.php`. It sanitizes the `?page=` parameter, checks it against an allowed whitelist array, and includes the corresponding template file from `pages/`. This prevents directory traversal attacks and centralizes middleware.

### 2. Output Buffering (`ob_start()`)
`index.php` starts output buffering before including page templates. Child templates set variables such as `$pageTitle`, `$pageMeta`, `$extraCSS`, and `$extraJS`. When `header.php` is included, these values are rendered dynamically into the HTML `<head>`.

### 3. Singleton Database Pattern (`config/db.php`)
`DB::getInstance()` ensures only one PDO connection instance is instantiated during a single request lifecycle, conserving memory and database connection pools.

### 4. Asynchronous AJAX Architecture (`$.ajax()`)
All web forms (Login, Signup, Donation, Contact, Admin Delete) communicate asynchronously via JSON HTTP requests to `/api/` controllers, eliminating page refreshes and providing a smooth single-page-application (SPA) feel.

---

## 🗄️ 5. Database Schema (MySQL)

```sql
CREATE DATABASE IF NOT EXISTS `my_project` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `my_project`;

-- Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('user', 'admin') DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Donations Table
CREATE TABLE IF NOT EXISTS `donations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `receipt_number` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(100) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `mobno` VARCHAR(20) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `country` VARCHAR(50) NOT NULL,
  `donation` DECIMAL(10,2) NOT NULL,
  `currency` VARCHAR(10) DEFAULT 'INR',
  `project` VARCHAR(100) NOT NULL,
  `payment_method` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) DEFAULT 'Payment Received',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `mobile` VARCHAR(20) DEFAULT NULL,
  `subject` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## 💡 6. Technical Interview Q&A Cheatsheet

### Q1: What architecture pattern did you use for routing in PHP?
**Answer:** I implemented the **Front Controller Pattern** using `index.php`. All web requests pass through `index.php`, which validates `$_GET['page']` against a security whitelist array (`home`, `donate`, `admin`, `contact`, etc.) and includes the template file. Output buffering (`ob_start()`) allows child page files to set dynamic titles and meta tags before rendering `header.php`.

### Q2: How did you secure your database against SQL Injection?
**Answer:** I used PHP's **PDO (PHP Data Objects)** extension with prepared statements across all database queries (`$stmt->prepare()` and `$stmt->execute([...])`). This completely separates SQL commands from user input parameters, making SQL injection impossible.

### Q3: How does your Auth Popup Modal work?
**Answer:** The modal (`includes/auth-modal.php`) opens on page load if no active session exists. It contains three tabs: **User Login**, **Sign Up**, and **Admin Login**. When a form is submitted, jQuery sends an AJAX POST request to `api/auth.php`. On success, the API updates the PHP `$_SESSION` and returns a JSON response, closing the modal and updating the UI header without a page reload.

### Q4: How did you integrate Razorpay and verify payments securely?
**Answer:** 
1. **Order Creation:** When a donor submits the donation form, the backend calls `api/payments/razorpay.php` using the official `Razorpay\Api\Api` PHP SDK to create an order on Razorpay servers.
2. **Checkout Modal:** The frontend receives the `orderId` and opens Razorpay's native Checkout JS modal (`checkout.js`).
3. **Cryptographic Verification:** After payment succeeds, Razorpay returns `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`. The PHP SDK verifies this signature using `$api->utility->verifyPaymentSignature()`, which calculates an `HMAC-SHA256` hash using our secret key.

### Q5: How are donation receipts generated?
**Answer:** After successful payment recording in MySQL, `assets/js/donate.js` invokes **jsPDF** (`jspdf.umd.min.js`). It builds a formatted PDF document containing the NGO logo, serial receipt number (`IRAF-YYYYMMDD-XXXX`), donor details, payment method, amount, and date stamp, and triggers an immediate download.
