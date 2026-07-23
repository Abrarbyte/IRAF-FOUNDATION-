<?php
/**
 * IRAF Foundation — PDO Database Connection
 * Uses prepared statements everywhere — SQL injection proof.
 */

require_once __DIR__ . '/config.php';

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%s;dbname=%s;charset=%s',
                DB_HOST, DB_PORT, DB_NAME, DB_CHARSET
            );
            try {
                self::$instance = new PDO($dsn, DB_USER, DB_PASS, [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                ]);
            } catch (PDOException $e) {
                // In production, log this — never expose DB errors to users
                if (APP_ENV === 'development') {
                    die(json_encode(['success' => false, 'message' => 'DB Error: ' . $e->getMessage()]));
                } else {
                    die(json_encode(['success' => false, 'message' => 'Database connection failed.']));
                }
            }
        }
        return self::$instance;
    }
}

// Shorthand helper
function db(): PDO {
    return Database::getConnection();
}
