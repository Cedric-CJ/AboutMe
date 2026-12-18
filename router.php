<?php
// The development server only exposes the two public API endpoints.
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
if (preg_match('#^/api/(submit|challenge)(?:\.php|/)?$#D', $path, $match)) {
    require __DIR__ . '/httpdocs/api/' . $match[1] . '.php';
    exit;
}
http_response_code(404);
