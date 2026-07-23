<?php
/**
 * IRAF Foundation — Donations API
 * Handles all AJAX requests for donation CRUD operations.
 * Uses PDO prepared statements throughout — SQL injection safe.
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';

// ─── CORS & JSON headers ──────────────────────────────────────────────────
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// ─── Input sanitization helper ────────────────────────────────────────────
function clean(string $val): string {
    return htmlspecialchars(trim($val), ENT_QUOTES, 'UTF-8');
}

function respond(bool $success, $data = null, string $message = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => $success, 'data' => $data, 'message' => $message]);
    exit;
}

// ─── Route by action ─────────────────────────────────────────────────────
$action = $_GET['action'] ?? $_POST['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

switch ($action) {

    // ── Save donation (POST) ─────────────────────────────────────────────
    case 'save':
        if ($method !== 'POST') respond(false, null, 'Method not allowed', 405);

        $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

        $name          = clean($input['name'] ?? '');
        $address       = clean($input['address'] ?? '');
        $mobile        = clean($input['mobno'] ?? '');
        $email         = clean($input['email'] ?? '');
        $country       = clean($input['country'] ?? '');
        $amount        = floatval($input['donation'] ?? 0);
        $currency      = clean($input['currency'] ?? 'INR');
        $project       = clean($input['project'] ?? 'General Fund');
        $paymentMethod = clean($input['paymentMethod'] ?? 'QR Code');
        $receiptNumber = clean($input['receiptNumber'] ?? 'IRAF-' . date('Ymd') . '-' . rand(1000, 9999));
        $status        = clean($input['status'] ?? 'Payment Received');

        // Validate required fields
        if (!$name || !$email || !$amount) {
            respond(false, null, 'Name, email, and donation amount are required.', 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            respond(false, null, 'Invalid email address.', 422);
        }
        if ($amount <= 0) {
            respond(false, null, 'Donation amount must be greater than zero.', 422);
        }

        try {
            $pdo = db();
            // Use PDO transaction for ledger consistency
            $pdo->beginTransaction();

            $stmt = $pdo->prepare(
                'INSERT INTO donations
                 (receipt_number, name, address, mobile, email, country,
                  donation_amount, currency, project, payment_method, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $receiptNumber, $name, $address, $mobile, $email,
                $country, $amount, $currency, $project, $paymentMethod, $status
            ]);
            $insertId = $pdo->lastInsertId();
            $pdo->commit();

            respond(true, ['id' => $insertId, 'receiptNumber' => $receiptNumber], 'Donation saved successfully.', 201);
        } catch (PDOException $e) {
            $pdo->rollBack();
            error_log('Donation save error: ' . $e->getMessage());
            respond(false, null, 'Failed to save donation.', 500);
        }
        break;

    // ── Get all donations (GET) for Admin — AJAX DataTable ───────────────
    case 'list':
        if ($method !== 'GET') respond(false, null, 'Method not allowed', 405);

        // Optional search (SQL injection safe via PDO param binding)
        $search = '%' . trim($_GET['search'] ?? '') . '%';
        $limit  = min((int)($_GET['limit'] ?? 50), 200);
        $offset = max((int)($_GET['offset'] ?? 0), 0);

        try {
            $stmt = db()->prepare(
                'SELECT id, receipt_number, name, email, country,
                        donation_amount, currency, project, payment_method, status, created_at
                 FROM donations
                 WHERE name LIKE ? OR email LIKE ? OR receipt_number LIKE ? OR project LIKE ?
                 ORDER BY created_at DESC
                 LIMIT ? OFFSET ?'
            );
            $stmt->execute([$search, $search, $search, $search, $limit, $offset]);
            $donations = $stmt->fetchAll();

            // Count total (for pagination)
            $countStmt = db()->prepare(
                'SELECT COUNT(*) FROM donations
                 WHERE name LIKE ? OR email LIKE ? OR receipt_number LIKE ? OR project LIKE ?'
            );
            $countStmt->execute([$search, $search, $search, $search]);
            $total = (int)$countStmt->fetchColumn();

            respond(true, ['donations' => $donations, 'total' => $total]);
        } catch (PDOException $e) {
            error_log('Donation list error: ' . $e->getMessage());
            respond(false, null, 'Failed to fetch donations.', 500);
        }
        break;

    // ── Get donation by receipt number ───────────────────────────────────
    case 'get':
        $receipt = clean($_GET['receipt'] ?? '');
        if (!$receipt) respond(false, null, 'Receipt number required.', 422);

        try {
            $stmt = db()->prepare('SELECT * FROM donations WHERE receipt_number = ? LIMIT 1');
            $stmt->execute([$receipt]);
            $donation = $stmt->fetch();
            if (!$donation) respond(false, null, 'Donation not found.', 404);
            respond(true, $donation);
        } catch (PDOException $e) {
            respond(false, null, 'Error fetching donation.', 500);
        }
        break;

    // ── Dashboard summary stats ──────────────────────────────────────────
    case 'stats':
        try {
            $pdo = db();
            $total       = $pdo->query('SELECT COUNT(*) FROM donations')->fetchColumn();
            $totalAmount = $pdo->query('SELECT COALESCE(SUM(donation_amount),0) FROM donations')->fetchColumn();
            $today       = $pdo->query("SELECT COUNT(*) FROM donations WHERE DATE(created_at) = CURDATE()")->fetchColumn();
            respond(true, [
                'total_donations'  => (int)$total,
                'total_amount'     => number_format((float)$totalAmount, 2),
                'donations_today'  => (int)$today,
            ]);
        } catch (PDOException $e) {
            respond(false, null, 'Failed to load stats.', 500);
        }
        break;

    // ── Recent news placeholder ──────────────────────────────────────────
    case 'recent_news':
        // Placeholder static data (replace with DB table when ready)
        $news = [
            ['title' => 'IRAF Launches New Education Drive in Rural India',
             'excerpt' => 'Over 500 students will benefit from the new scholarship program launched this month.',
             'category' => 'Education', 'date' => 'July 2026'],
            ['title' => 'Medical Aid Reaches Gaza Communities',
             'excerpt' => 'Emergency medical supplies and volunteers deployed to support affected families.',
             'category' => 'Health', 'date' => 'July 2026'],
            ['title' => 'Tree Plantation Drive: 10,000 Trees Planted',
             'excerpt' => 'IRAF volunteers planted 10,000 trees across three states in our biggest drive yet.',
             'category' => 'Environment', 'date' => 'June 2026'],
        ];
        respond(true, $news);
        break;

    // ── Delete donation ──────────────────────────────────────────────────
    case 'delete':
        if ($method !== 'POST') respond(false, null, 'Method not allowed', 405);
        $id = (int)($_POST['id'] ?? 0);
        if (!$id) respond(false, null, 'ID required.', 422);
        try {
            $stmt = db()->prepare('DELETE FROM donations WHERE id = ?');
            $stmt->execute([$id]);
            respond(true, null, 'Donation deleted.');
        } catch (PDOException $e) {
            respond(false, null, 'Delete failed.', 500);
        }
        break;

    default:
        respond(false, null, 'Unknown action.', 400);
}
