<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header_remove('X-Powered-By');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function apiError(int $status, string $message): void {
    http_response_code($status);
    exit(json_encode(['ok' => false, 'error' => $message]));
}

set_exception_handler(static function (Throwable $error): void {
    error_log('Contact API failure: ' . get_class($error));
    apiError(500, 'Internal server error');
});

// Production and the local Vite proxy both serve the API on the page origin.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = PHP_SAPI === 'cli-server'
    ? ['http://127.0.0.1:5173', 'http://localhost:5173']
    : ['https://specialcode.de'];
if (($origin !== '' && !in_array($origin, $allowed, true))
    || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'cross-site') {
    apiError(403, 'Origin denied');
}

$APP_DIR = is_dir(__DIR__ . '/../app') ? __DIR__ . '/../app' : __DIR__ . '/../../app';
require_once $APP_DIR . '/security/altcha.php';
