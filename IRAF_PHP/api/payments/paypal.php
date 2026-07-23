<?php
/**
 * IRAF Foundation — PayPal REST API Handler (PHP)
 * Native PHP integration using cURL — no SDK required.
 * Handles: get access token → create order → capture order
 */

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/db.php';

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'data' => $data, 'message' => $msg]);
    exit;
}

// ─── PayPal base URL ──────────────────────────────────────────────────────
$baseUrl = (PAYPAL_MODE === 'live')
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

/**
 * Get PayPal OAuth2 access token via client_credentials
 */
function getPayPalToken(string $baseUrl): string {
    $ch = curl_init("$baseUrl/v1/oauth2/token");
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => 'grant_type=client_credentials',
        CURLOPT_USERPWD        => PAYPAL_CLIENT_ID . ':' . PAYPAL_SECRET,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/x-www-form-urlencoded'],
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_TIMEOUT        => 30,
    ]);
    $res     = curl_exec($ch);
    $code    = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($code !== 200) {
        error_log('PayPal token error: ' . $res);
        return '';
    }
    return json_decode($res, true)['access_token'] ?? '';
}

$action = $_GET['action'] ?? '';
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

switch ($action) {

    // ── Create PayPal Order ───────────────────────────────────────────────
    case 'create-order':
        $amount      = number_format(floatval($input['amount'] ?? 0), 2, '.', '');
        $currency    = strtoupper(preg_replace('/[^A-Z]/', '', $input['currency'] ?? 'USD'));
        $description = htmlspecialchars($input['description'] ?? 'IRAF Donation', ENT_QUOTES, 'UTF-8');

        if ((float)$amount <= 0 || !$currency) {
            respond(false, null, 'Amount and currency are required.', 422);
        }

        $token = getPayPalToken($baseUrl);
        if (!$token) respond(false, null, 'Could not authenticate with PayPal.', 500);

        $payload = json_encode([
            'intent'         => 'CAPTURE',
            'purchase_units' => [[
                'reference_id' => 'iraf_' . time(),
                'amount'       => ['currency_code' => $currency, 'value' => $amount],
                'description'  => $description,
            ]],
            'return_url' => APP_URL . '/?page=donate&status=success',
            'cancel_url' => APP_URL . '/?page=donate&status=cancel',
        ]);

        $ch = curl_init("$baseUrl/v2/checkout/orders");
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_HTTPHEADER     => [
                "Authorization: Bearer $token",
                'Content-Type: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_TIMEOUT        => 30,
        ]);
        $res     = curl_exec($ch);
        $code    = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($code !== 201) {
            error_log('PayPal create-order error: ' . $res);
            respond(false, null, 'Failed to create PayPal order.', 500);
        }

        $order = json_decode($res, true);
        respond(true, [
            'orderId' => $order['id'],
            'links'   => $order['links'],
        ]);
        break;

    // ── Capture PayPal Order ──────────────────────────────────────────────
    case 'capture-order':
        $orderId = htmlspecialchars(trim($input['orderId'] ?? ''), ENT_QUOTES, 'UTF-8');
        if (!$orderId) respond(false, null, 'Order ID required.', 422);

        $token = getPayPalToken($baseUrl);
        if (!$token) respond(false, null, 'Could not authenticate with PayPal.', 500);

        $ch = curl_init("$baseUrl/v2/checkout/orders/$orderId/capture");
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => '{}',
            CURLOPT_HTTPHEADER     => [
                "Authorization: Bearer $token",
                'Content-Type: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_TIMEOUT        => 30,
        ]);
        $res     = curl_exec($ch);
        $code    = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        $capture = json_decode($res, true);

        if ($code !== 201 || ($capture['status'] ?? '') !== 'COMPLETED') {
            error_log('PayPal capture error: ' . $res);
            respond(false, null, 'Payment capture failed.', 500);
        }

        $captureDetails = $capture['purchase_units'][0]['payments']['captures'][0] ?? [];

        respond(true, [
            'orderId'   => $capture['id'],
            'status'    => $capture['status'],
            'paymentId' => $captureDetails['id'] ?? '',
            'amount'    => $captureDetails['amount']['value'] ?? '',
            'currency'  => $captureDetails['amount']['currency_code'] ?? '',
        ], 'Payment captured successfully.');
        break;

    default:
        respond(false, null, 'Unknown action.', 400);
}
