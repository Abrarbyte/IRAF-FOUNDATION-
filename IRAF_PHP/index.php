<?php
/**
 * IRAF Foundation — Front Controller / Router
 * All requests go through here. Clean, secure page routing.
 */

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/db.php';

// ─── Allowed pages (whitelist — prevents directory traversal) ─────────────────
$pages = [
    ''                => 'home',
    'home'            => 'home',
    'about'           => 'about',
    'introduction'    => 'introduction',
    'mission'         => 'mission',
    'vision'          => 'vision',
    'people'          => 'people',
    'values'          => 'values',
    'certificates'    => 'certificates',
    'contact'         => 'contact',
    'areas-of-impact' => 'areas-of-impact',
    'education'       => 'education',
    'health'          => 'health',
    'environment'     => 'environment',
    'development'     => 'development',
    'our-project'     => 'our-project',
    'media'           => 'media',
    'blog'            => 'blog',
    'news'            => 'news',
    'publications'    => 'publications',
    'donate'          => 'donate',
    'login'           => 'login',
    'signup'          => 'signup',
    'admin'           => 'admin',
];

// ─── Get requested page ───────────────────────────────────────────────────────
$requested = trim($_GET['page'] ?? '', '/');
$page      = $pages[$requested] ?? null;

// ─── Load page or 404 ────────────────────────────────────────────────────────
$pageFile = __DIR__ . "/pages/{$page}.php";

if ($page && file_exists($pageFile)) {
    // Execute page first to set $pageTitle, $extraCSS, $extraJS
    ob_start();
    include $pageFile;
    $pageContent = ob_get_clean();

    include __DIR__ . '/includes/header.php';
    echo $pageContent;
    include __DIR__ . '/includes/footer.php';
} else {
    http_response_code(404);
    $pageTitle = '404 — Page Not Found | IRAF';
    include __DIR__ . '/includes/header.php';
    include __DIR__ . '/pages/404.php';
    include __DIR__ . '/includes/footer.php';
}
