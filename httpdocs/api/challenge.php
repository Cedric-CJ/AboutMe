<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    apiError(405, 'Method not allowed');
}
echo json_encode(generateAltchaChallenge(), JSON_UNESCAPED_SLASHES);
