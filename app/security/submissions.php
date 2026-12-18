<?php
declare(strict_types=1);

// Keep only short-lived, keyed identifiers. One locked file per installation
// lets concurrent PHP workers enforce the same limits without a session cookie.
function reserveSubmission(string $ip, string $signature): bool {
    $directory = __DIR__ . '/../logs';
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Cannot create submission store');
    }
    $file = fopen($directory . '/submissions.json', 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        throw new RuntimeException('Cannot lock submission store');
    }
    try {
        $raw = stream_get_contents($file);
        $entries = $raw === '' ? [] : json_decode($raw, true, 4, JSON_THROW_ON_ERROR);
        $now = time();
        $entries = array_filter($entries, static fn($until) => $until > $now);
        $client = hash_hmac('sha256', $ip, altchaEnv('ALTCHA_SECRET_KEY'));
        if (isset($entries[$client]) || isset($entries[$signature]) || count($entries) >= 2000) {
            return false;
        }
        $entries[$client] = $now + 10;
        $entries[$signature] = $now + ALTCHA_LIFETIME;
        $json = json_encode($entries, JSON_THROW_ON_ERROR);
        if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $json) !== strlen($json) || !fflush($file)) {
            throw new RuntimeException('Cannot update submission store');
        }
        return true;
    } finally {
        fclose($file);
    }
}
