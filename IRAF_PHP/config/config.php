<?php
/**
 * IRAF Foundation — Application Configuration
 * Core PHP | jQuery | AJAX | MySQL
 */

function env_file(string $path): array {
    if (!is_readable($path)) {
        return [];
    }
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $data = [];
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        if (strpos($line, '=') === false) {
            continue;
        }
        [$key, $value] = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);
        if ($value === '') {
            continue;
        }
        if (str_starts_with($value, '"') && str_ends_with($value, '"')) {
            $value = substr($value, 1, -1);
            $value = str_replace(['\\n', '\\r', '\\"', '\\\\'], ["\n", "\r", '"', '\\'], $value);
        }
        $data[$key] = $value;
    }
    return $data;
}

function env(string $key, $default = null) {
    static $dotenv = null;
    if ($dotenv === null) {
        $dotenv = env_file(__DIR__ . '/../.env');
    }
    if (array_key_exists($key, $_ENV)) {
        return $_ENV[$key];
    }
    $value = getenv($key);
    if ($value !== false) {
        return $value;
    }
    if (array_key_exists($key, $dotenv)) {
        return $dotenv[$key];
    }
    return $default;
}

// ─── Environment ────────────────────────────────────────────────────────────
define('APP_NAME',    env('APP_NAME', 'Intentional Research Action Foundation (IRAF)'));
define('APP_URL',     env('APP_URL', 'http://localhost/iraf'));
define('APP_VERSION', env('APP_VERSION', '2.0.0'));
define('APP_ENV',     env('APP_ENV', 'development'));

// ─── Database ────────────────────────────────────────────────────────────────
define('DB_HOST',     env('DB_HOST', 'localhost'));
define('DB_PORT',     env('DB_PORT', '3306'));
define('DB_USER',     env('DB_USER', 'root'));
define('DB_PASS',     env('DB_PASS', ''));
define('DB_NAME',     env('DB_NAME', 'my_project'));
define('DB_CHARSET',  env('DB_CHARSET', 'utf8mb4'));

// ─── Payment Gateways ────────────────────────────────────────────────────────
define('RAZORPAY_KEY_ID',           env('RAZORPAY_KEY_ID', 'rzp_test_THD07YAFj9lbhg'));
define('RAZORPAY_KEY_SECRET',       env('RAZORPAY_KEY_SECRET', '3QUlre22myBkgalcYH2T3jg3'));
define('RAZORPAY_PAYMENT_LINK_ID',  env('RAZORPAY_PAYMENT_LINK_ID', 'plink_THDTkfcG6wrimG'));
define('RAZORPAY_PAYMENT_LINK_URL', env('RAZORPAY_PAYMENT_LINK_URL', 'https://rzp.io/rzp/MuCmNEP9'));

define('PAYPAL_CLIENT_ID',    env('PAYPAL_CLIENT_ID', 'your_paypal_client_id'));
define('PAYPAL_SECRET',       env('PAYPAL_SECRET', 'your_paypal_secret'));
define('PAYPAL_MODE',         env('PAYPAL_MODE', 'sandbox'));

// ─── Session ─────────────────────────────────────────────────────────────────
define('SESSION_LIFETIME', env('SESSION_LIFETIME', 3600));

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
