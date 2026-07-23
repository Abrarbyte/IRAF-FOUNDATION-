<?php
/**
 * IRAF Foundation — Razorpay Payment Handler (PHP)
 * Native PHP integration — create order + verify webhook signature
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'data' => $data, 'message' => $msg]);
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($action) {

    // ── Create Razorpay Order ────────────────────────────────────────────
    case 'create-order':
        $amount      = floatval($input['amount'] ?? 0);
        $currency    = preg_replace('/[^A-Z]/', '', strtoupper($input['currency'] ?? 'INR'));
        $receipt     = htmlspecialchars($input['receipt'] ?? 'rcpt_' . time(), ENT_QUOTES, 'UTF-8');
        $description = htmlspecialchars($input['description'] ?? 'IRAF Donation', ENT_QUOTES, 'UTF-8');

        if ($amount <= 0 || !$currency) {
            respond(false, null, 'Amount and currency are required.', 422);
        }

        // Razorpay API — Basic Auth with key_id:key_secret
        $payload = json_encode([
            'amount'      => (int)($amount * 100), // Convert to paise
            'currency'    => $currency,
            'receipt'     => $receipt,
            'notes'       => ['description' => $description],
        ]);

        $ch = curl_init('https://api.razorpay.com/v1/orders');
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_USERPWD        => RAZORPAY_KEY_ID . ':' . RAZORPAY_KEY_SECRET,
            CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_TIMEOUT        => 30,
        ]);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode !== 200) {
            error_log('Razorpay create-order error: ' . $response);
            respond(false, null, 'Failed to create Razorpay order.', 500);
        }

        $order = json_decode($response, true);
        respond(true, [
            'key'      => RAZORPAY_KEY_ID,
            'orderId'  => $order['id'],
            'amount'   => $order['amount'],
            'currency' => $order['currency'],
        ]);
        break;

    // ── Verify Razorpay Payment Signature ────────────────────────────────
    case 'verify':
        $orderId   = $input['razorpay_order_id']   ?? '';
        $paymentId = $input['razorpay_payment_id'] ?? '';
        $signature = $input['razorpay_signature']  ?? '';

        if (!$orderId || !$paymentId || !$signature) {
            respond(false, null, 'Missing payment verification fields.', 422);
        }

        // HMAC-SHA256 signature verification
        $expectedSignature = hash_hmac(
            'sha256',
            $orderId . '|' . $paymentId,
            RAZORPAY_KEY_SECRET
        );

        if (!hash_equals($expectedSignature, $signature)) {
            respond(false, null, 'Payment signature verification failed.', 400);
        }

        // Signature valid — save verified payment to DB
        try {
            $pdo = db();
            $pdo->beginTransaction();

            // Update donation status to verified if we have the receipt
            $stmt = $pdo->prepare(
                'UPDATE donations SET status = ?, payment_method = ? WHERE receipt_number = ?'
            );
            $stmt->execute(['Payment Verified', 'Razorpay', $input['receiptNumber'] ?? '']);

            $pdo->commit();
        } catch (PDOException $e) {
            $pdo->rollBack();
            error_log('Razorpay DB update error: ' . $e->getMessage());
            // Don't fail — payment IS verified, DB update is secondary
        }

        respond(true, [
            'paymentId' => $paymentId,
            'orderId'   => $orderId,
        ], 'Payment verified successfully.');
        break;

    // ── Razorpay Webhook (for server-side events) ─────────────────────────
    case 'webhook':
        $webhookBody      = file_get_contents('php://input');
        $webhookSignature = $_SERVER['HTTP_X_RAZORPAY_SIGNATURE'] ?? '';
        $webhookSecret    = RAZORPAY_KEY_SECRET;

        $expectedSig = hash_hmac('sha256', $webhookBody, $webhookSecret);

        if (!hash_equals($expectedSig, $webhookSignature)) {
            http_response_code(400);
            echo 'Invalid webhook signature';
            exit;
        }

        $event = json_decode($webhookBody, true);
        $eventType = $event['event'] ?? '';

        if ($eventType === 'payment.captured') {
            $paymentId = $event['payload']['payment']['entity']['id'] ?? '';
            $amount    = $event['payload']['payment']['entity']['amount'] ?? 0;
            error_log("Razorpay webhook: Payment captured — $paymentId, Amount: $amount paise");
        }

        http_response_code(200);
        echo 'OK';
        exit;

    default:
        respond(false, null, 'Unknown action.', 400);
}
