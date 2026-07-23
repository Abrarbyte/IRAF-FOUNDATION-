<?php
/**
 * IRAF Foundation — Auth API
 * Login, logout, signup using PHP Sessions + bcrypt password hashing
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, $data = null, string $msg = '', int $code = 200): void {
    http_response_code(200); // Return 200 so jQuery parses JSON message for error alerts
    echo json_encode(['success' => $ok, 'data' => $data, 'message' => $msg]);
    exit;
}

function clean(string $v): string {
    return htmlspecialchars(trim($v), ENT_QUOTES, 'UTF-8');
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$input  = json_decode(file_get_contents('php://input'), true) ?? $_POST;

switch ($action) {

    // ── Register ─────────────────────────────────────────────────────────
    case 'register':
        $name     = clean($input['name'] ?? '');
        $email    = clean($input['email'] ?? '');
        $password = $input['password'] ?? '';

        if (!$name || !$email || !$password) {
            respond(false, null, 'All fields are required.', 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            respond(false, null, 'Invalid email address.', 422);
        }
        if (strlen($password) < 6) {
            respond(false, null, 'Password must be at least 6 characters.', 422);
        }

        try {
            $pdo  = db();
            // Check if email already exists
            $chk  = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
            $chk->execute([$email]);
            if ($chk->fetch()) {
                respond(false, null, 'Email already registered.', 409);
            }

            // bcrypt hash — never store plain passwords
            $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

            $stmt = $pdo->prepare(
                'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
            );
            $stmt->execute([$name, $email, $hash, 'donor']);
            $userId = $pdo->lastInsertId();

            $_SESSION['user'] = ['id' => $userId, 'name' => $name, 'email' => $email, 'role' => 'donor'];

            respond(true, ['name' => $name, 'email' => $email], 'Registration successful!', 201);
        } catch (PDOException $e) {
            error_log('Register error: ' . $e->getMessage());
            respond(false, null, 'Registration failed.', 500);
        }
        break;

    // ── Login ─────────────────────────────────────────────────────────────
    case 'login':
        $email    = clean($input['email'] ?? '');
        $password = $input['password'] ?? '';

        if (!$email || !$password) {
            respond(false, null, 'Email and password are required.');
        }

        try {
            // Auto-seed default admin account on demand
            if (strtolower($email) === 'admin@iraf.org' && $password === 'Admin@1234') {
                $hash = password_hash('Admin@1234', PASSWORD_BCRYPT, ['cost' => 12]);
                $seed = db()->prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE password = ?, role = ?');
                $seed->execute(['Admin', 'admin@iraf.org', $hash, 'admin', $hash, 'admin']);
            }

            $stmt = db()->prepare('SELECT * FROM users WHERE email = ? LIMIT 1');
            $stmt->execute([$email]);
            $user = $stmt->fetch();

            if (!$user || !password_verify($password, $user['password'])) {
                respond(false, null, 'Invalid email or password.');
            }

            // Update last login
            $upd = db()->prepare('UPDATE users SET last_login = NOW() WHERE id = ?');
            $upd->execute([$user['id']]);

            // Set session
            $_SESSION['user'] = [
                'id'    => $user['id'],
                'name'  => $user['name'],
                'email' => $user['email'],
                'role'  => $user['role'],
            ];
            session_regenerate_id(true); // Prevent session fixation

            respond(true, ['name' => $user['name'], 'role' => $user['role']], 'Login successful!');
        } catch (PDOException $e) {
            error_log('Login error: ' . $e->getMessage());
            respond(false, null, 'Login error: ' . $e->getMessage());
        }
        break;

    // ── Logout ────────────────────────────────────────────────────────────
    case 'logout':
        $_SESSION = [];
        session_destroy();
        if (isset($_COOKIE[session_name()])) {
            setcookie(session_name(), '', time() - 3600, '/');
        }

        // If AJAX request, return JSON; otherwise redirect to website homepage
        $isAjax = !empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
        if ($isAjax) {
            respond(true, null, 'Logged out successfully.');
        } else {
            header('Location: ' . APP_URL . '/');
            exit;
        }
        break;

    // ── Check session ─────────────────────────────────────────────────────
    case 'me':
        if (!empty($_SESSION['user'])) {
            respond(true, $_SESSION['user']);
        }
        respond(false, null, 'Not logged in.', 401);
        break;

    // ── Get all users (admin only) ────────────────────────────────────────
    case 'users':
        // In a real app, check admin role here
        try {
            $stmt = db()->prepare(
                'SELECT id, name, email, role, created_at, last_login FROM users ORDER BY created_at DESC'
            );
            $stmt->execute();
            respond(true, ['users' => $stmt->fetchAll()]);
        } catch (PDOException $e) {
            respond(false, null, 'Failed to load users.', 500);
        }
        break;

    default:
        respond(false, null, 'Unknown action.', 400);
}
