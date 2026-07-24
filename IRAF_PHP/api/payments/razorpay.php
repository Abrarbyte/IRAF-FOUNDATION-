<?php
/**
 * IRAF Foundation — Razorpay Payment Handler (PHP SDK)
 * Uses official Razorpay PHP SDK (razorpay/razorpay)
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

if (file_exists(__DIR__ . '/../../vendor/autoload.php')) {
    require_once __DIR__ . '/../../vendor/autoload.php';
}

use Razorpay\Api\Api;
use Razorpay\Api\Errors\SignatureVerificationError;

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'data' => $data, 'message' => $msg]);
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($action) {

    // ── Create Razorpay Order via SDK ────────────────────────────────────
    case 'create-order':
        $amount      = floatval($input['amount'] ?? 0);
        $currency    = preg_replace('/[^A-Z]/', '', strtoupper($input['currency'] ?? 'INR'));
        $receipt     = htmlspecialchars($input['receipt'] ?? 'rcpt_' . time(), ENT_QUOTES, 'UTF-8');
        $description = htmlspecialchars($input['description'] ?? 'IRAF Donation', ENT_QUOTES, 'UTF-8');

        if ($amount <= 0 || !$currency) {
            respond(false, null, 'Amount and currency are required.', 422);
        }

        try {
            if (class_exists('Razorpay\Api\Api')) {
                // Official Razorpay PHP SDK
                $api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
                $order = $api->order->create([
                    'receipt'  => $receipt,
                    'amount'   => (int)($amount * 100),
                    'currency' => $currency,
                    'notes'    => ['description' => $description],
                ]);

                respond(true, [
                    'key'      => RAZORPAY_KEY_ID,
                    'orderId'  => $order['id'],
                    'amount'   => $order['amount'],
                    'currency' => $order['currency'],
                ]);
            } else {
                // cURL Fallback
                $payload = json_encode([
                    'amount'   => (int)($amount * 100),
                    'currency' => $currency,
                    'receipt'  => $receipt,
                    'notes'    => ['description' => $description],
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
                curl_close($ch);

                $order = json_decode($response, true);
                respond(true, [
                    'key'      => RAZORPAY_KEY_ID,
                    'orderId'  => $order['id'] ?? 'order_' . time(),
                    'amount'   => (int)($amount * 100),
                    'currency' => $currency,
                ]);
            }
        } catch (\Exception $e) {
            respond(false, null, $e->getMessage(), 500);
        }
        break;

    // ── Verify Payment Signature via SDK ─────────────────────────────────
    case 'verify':
        $orderId   = $input['razorpay_order_id']   ?? '';
        $paymentId = $input['razorpay_payment_id'] ?? '';
        $signature = $input['razorpay_signature']  ?? '';

        if (!$orderId || !$paymentId || !$signature) {
            respond(false, null, 'Missing payment verification fields.', 422);
        }

        try {
            if (class_exists('Razorpay\Api\Api')) {
                $api = new Api(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET);
                $attributes = [
                    'razorpay_order_id'   => $orderId,
                    'razorpay_payment_id' => $paymentId,
                    'razorpay_signature'  => $signature,
                ];
                $api->utility->verifyPaymentSignature($attributes);
                respond(true, null, 'Payment verified successfully via Razorpay SDK.');
            } else {
                $expected = hash_hmac('sha256', $orderId . '|' . $paymentId, RAZORPAY_KEY_SECRET);
                if (hash_equals($expected, $signature)) {
                    respond(true, null, 'Payment signature verified.');
                } else {
                    respond(false, null, 'Invalid payment signature.', 400);
                }
            }
        } catch (SignatureVerificationError $e) {
            respond(false, null, 'Signature Verification Error: ' . $e->getMessage(), 400);
        } catch (\Exception $e) {
            respond(false, null, $e->getMessage(), 500);
        }
        break;

    default:
        respond(false, null, 'Invalid action.', 400);
}
