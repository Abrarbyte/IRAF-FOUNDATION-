<?php
/**
 * IRAF Foundation — Contact Form API
 * AJAX handler — saves message to DB, sends email notification
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'data' => $data, 'message' => $msg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(false, null, 'Method not allowed.', 405);

$input   = json_decode(file_get_contents('php://input'), true) ?? $_POST;
$name    = htmlspecialchars(trim($input['name']    ?? ''), ENT_QUOTES, 'UTF-8');
$email   = htmlspecialchars(trim($input['email']   ?? ''), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($input['message'] ?? ''), ENT_QUOTES, 'UTF-8');

if (!$name || !$email || !$message) respond(false, null, 'All fields are required.', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, null, 'Invalid email.', 422);

try {
    $stmt = db()->prepare(
        'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)'
    );
    $stmt->execute([$name, $email, $message]);
    respond(true, null, 'Message sent! We will get back to you soon.');
} catch (PDOException $e) {
    error_log('Contact form error: ' . $e->getMessage());
    respond(false, null, 'Failed to send message. Please try again.', 500);
}
