<?php
// Simple router for PHP built-in webserver to emulate .htaccess routing
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$requested = __DIR__ . $uri;
// If the request matches an existing file, serve it directly
if ($uri !== '/' && file_exists($requested)) {
    return false;
}
// Map root to empty page, otherwise set page to requested path
if ($uri === '/' || $uri === '') {
    // leave $_GET as-is
} else {
    $_GET['page'] = ltrim($uri, '/');
}
require __DIR__ . '/index.php';
