<?php
/**
 * IRAF Foundation — Application Configuration
 * Core PHP | jQuery | AJAX | MySQL
 */

// ─── Environment ────────────────────────────────────────────────────────────
define('APP_NAME',    'Intentional Research Action Foundation (IRAF)');
define('APP_URL',     'http://localhost/iraf');
define('APP_VERSION', '2.0.0');
define('APP_ENV',     'development'); // 'development' | 'production'

// ─── Database ────────────────────────────────────────────────────────────────
define('DB_HOST',     'localhost');
define('DB_PORT',     '3306');
define('DB_USER',     'root');
define('DB_PASS',     'DIAMOND1331');   // Your XAMPP MySQL password
define('DB_NAME',     'my_project');
define('DB_CHARSET',  'utf8mb4');

// ─── Payment Gateways ────────────────────────────────────────────────────────
define('RAZORPAY_KEY_ID',     'your_razorpay_key_id');
define('RAZORPAY_KEY_SECRET', 'your_razorpay_key_secret');

define('PAYPAL_CLIENT_ID',    'your_paypal_client_id');
define('PAYPAL_SECRET',       'your_paypal_secret');
define('PAYPAL_MODE',         'sandbox'); // 'sandbox' | 'live'

// ─── Session ─────────────────────────────────────────────────────────────────
define('SESSION_LIFETIME', 3600); // 1 hour

// ─── Error Reporting ─────────────────────────────────────────────────────────
if (APP_ENV === 'development') {
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', 0);
    error_reporting(0);
}

// ─── Timezone ────────────────────────────────────────────────────────────────
date_default_timezone_set('Asia/Kolkata');

// ─── Session Start ────────────────────────────────────────────────────────────
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => SESSION_LIFETIME,
        'path'     => '/',
        'secure'   => false,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}
