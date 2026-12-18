<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
require_once $APP_DIR . '/security/submissions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Allow: POST');
  apiError(405, 'Method not allowed');
}
$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($contentType !== 'application/json') {
  apiError(415, 'Expected application/json');
}
$rawInput = file_get_contents('php://input', false, null, 0, 32769);
if ($rawInput === false || strlen($rawInput) > 32768) {
  apiError(413, 'Request too large');
}
$input = json_decode($rawInput, true, 8);
if (!is_array($input)) apiError(400, 'Invalid JSON');
if (!empty($input['company'])) exit(json_encode(['ok' => true]));

$limits = ['name' => 120, 'email' => 254, 'subject' => 200, 'phone' => 50,
           'message' => 6000, 'source' => 32, 'service_id' => 80, 'altcha' => 4096];
foreach ($limits as $field => $limit) {
  $value = $input[$field] ?? '';
  if (!is_string($value) || mb_strlen($value) > $limit ||
      ($field !== 'message' && preg_match('/[\x00-\x1f\x7f]/', $value))) {
    apiError(422, 'Invalid field: ' . $field);
  }
}
if (!verifyAltcha($input['altcha'] ?? '')) {
  apiError(422, 'ALTCHA verification failed');
}

// 9) Eingaben validieren
$name = trim((string)($input['name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$phone = trim((string)($input['phone'] ?? ''));
$subject = trim((string)($input['subject'] ?? ''));
$message = trim((string)($input['message'] ?? ''));
$source = trim((string)($input['source'] ?? 'unknown'));
$service_id = $input['service_id'] ?? null;

$errors = [];
if ($name === '') $errors['name'] = 'Name fehlt';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'E-Mail ungültig';
if ($message === '' || mb_strlen($message) < 5) $errors['message'] = 'Nachricht zu kurz (mindestens 5 Zeichen)';

if ($errors) {
  http_response_code(422);
  exit(json_encode(['ok' => false, 'errors' => $errors]));
}

$proof = json_decode(base64_decode($input['altcha'], true), true);
if (!reserveSubmission($_SERVER['REMOTE_ADDR'] ?? '', $proof['signature'])) {
  apiError(429, 'Bitte kurz warten und die Verifizierung wiederholen.');
}
$autoload = $APP_DIR . '/vendor/autoload.php';
require $autoload;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

/**
 * Decode helper for values stored with simple prefixes (e.g. base64:...).
 */
function decodeSecretValue($value) {
  if (!is_string($value)) {
    return $value;
  }
  $prefix = 'base64:';
  if (strpos($value, $prefix) === 0) {
    $decoded = base64_decode(substr($value, strlen($prefix)), true);
    if ($decoded !== false) {
      return $decoded;
    }
  }
  return $value;
}

/**
 * Load additional secrets from app/secure-config/mail.secrets.php if present.
 */
function loadSecureConfig(): array {
  static $cache = null;
  if ($cache !== null) {
    return $cache;
  }
  $cache = [];
  $files = [
    __DIR__ . '/../app/secure-config/mail.secrets.php',
    __DIR__ . '/../../app/secure-config/mail.secrets.php',
  ];
  foreach ($files as $file) {
    if (!is_readable($file)) {
      continue;
    }
    $data = include $file;
    if (!is_array($data)) {
      continue;
    }
    foreach ($data as $k => $v) {
      if (!is_string($k)) {
        continue;
      }
      $cache[$k] = decodeSecretValue($v);
    }
  }
  return $cache;
}

// Environment-Loader
function env($key, $default = null) {
  static $vars = null;
  if ($vars === null) {
    $vars = [];
    // try both httpdocs/app and account-root/app
    $paths = [
      __DIR__ . '/../app/.env',
      __DIR__ . '/../../app/.env',
    ];
    foreach ($paths as $path) {
      if (!is_readable($path)) continue;
      foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        if (empty($line) || $line[0] === '#') continue;
        $parts = explode('=', $line, 2);
        if (count($parts) === 2) {
          $k = trim($parts[0]);
          $v = trim($parts[1]);
          if ($k !== '') {
            $vars[$k] = decodeSecretValue($v);
          }
        }
      }
    }
    // Allow manual secure-config overrides to win
    foreach (loadSecureConfig() as $k => $v) {
      $vars[$k] = $v;
    }
  }
  return array_key_exists($key, $vars) ? $vars[$key] : $default;
}

// Specialcode.de uses the existing _EN mail configuration for both languages.
function detectDomainLang(): string {
  return 'en';
}

// Hole ENV mit Sprachsuffix, z. B. SMTP_HOST_DE oder SMTP_HOST_EN, fallback optional
function envLang(string $baseKey, ?string $lang = null, $default = null, bool $requireExact = false) {
  $lang = $lang ?: detectDomainLang();
  $suffix = strtoupper($lang);
  $keyExact = $baseKey . '_' . $suffix;
  $val = env($keyExact, null);
  if ($val !== null && $val !== '') {
    return $val;
  }
  if ($requireExact) {
    throw new RuntimeException('Missing configuration key: ' . $keyExact);
  }
  return env($baseKey, $default);
}

try {
  $lang = detectDomainLang();
  $fromE = envLang('FROM_EMAIL', $lang, null, true);
  $fromN = envLang('FROM_NAME', $lang) ?: 'Website';
  // If TO_EMAIL is missing, gracefully fall back to FROM_EMAIL instead of throwing (prevents 503)
  try {
    $toYou = envLang('TO_EMAIL', $lang, null, false) ?: $fromE;
  } catch (Throwable $e) {
    // Older deploys may still throw if requireExact was true; fallback to from-address
    $toYou = $fromE;
  }
  $smtpHost = envLang('SMTP_HOST', $lang, null, true);
  $smtpPort = (int)envLang('SMTP_PORT', $lang, 587);
  $smtpUser = envLang('SMTP_USER', $lang, null, true);
  $smtpPass = envLang('SMTP_PASS', $lang, null, true);

  if ($smtpPort <= 0) {
    $smtpPort = 587;
  }
  if (empty($fromE) || empty($smtpHost) || empty($smtpUser) || empty($smtpPass)) {
    throw new RuntimeException('SMTP configuration incomplete for domain context: ' . $lang);
  }

  // 9a) E-Mail an dich (Firmen-Benachrichtigung)
  $m = new PHPMailer(true);
  $m->isSMTP();
  $m->Host = $smtpHost;
  $m->Port = $smtpPort;
  $m->SMTPAuth = true;
  // Encryption: SMTPS for port 465, otherwise STARTTLS
  if ($m->Port === 465) {
    $m->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
  } else {
    $m->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
  }
  $m->Username = $smtpUser;
  $m->Password = $smtpPass;
  $m->CharSet = 'UTF-8';

  // WICHTIG: From = deine Domain (keine Spoofs); Reply-To = Kunde
  $m->setFrom($fromE, $fromN);
  // Set envelope sender (Return-Path) to your domain to avoid SPF/DMARC issues,
  // but the logical "sender" for the header is the user via Reply-To.
  $m->Sender = $fromE;
  $m->addAddress($toYou, $fromN);
  $backup = env('MAIL_BACKUP_BCC');
  if ($backup && filter_var($backup, FILTER_VALIDATE_EMAIL)) $m->addBCC($backup);
  $m->addReplyTo($email, $name);
  
  $emailSubject = 'Neue Anfrage über das Kontaktformular';
  if ($source === 'services' && $service_id) {
    $emailSubject = 'Neue Service-Anfrage: ' . $service_id;
  }
  
  $m->Subject = $emailSubject;
  
  $bodyText = "Name: $name\n";
  $bodyText .= "E-Mail: $email\n";
  if ($phone) $bodyText .= "Telefon: $phone\n";
  if ($subject) $bodyText .= "Betreff: $subject\n";
  if ($service_id) $bodyText .= "Service: $service_id\n";
  // Quelle im internen Mailtext nicht erforderlich
  $bodyText .= "Nachricht:\n$message";
  
  $m->Body = $bodyText;
  $m->send();

  // 9b) Bestätigungs-E-Mail an den Kunden
  $m2 = new PHPMailer(true);
  $m2->isSMTP();
  $m2->Host = $smtpHost;
  $m2->Port = $smtpPort;
  $m2->SMTPAuth = true;
  if ($m2->Port === 465) {
    $m2->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
  } else {
    $m2->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
  }
  $m2->Username = $smtpUser;
  $m2->Password = $smtpPass;
  $m2->CharSet = 'UTF-8';
  
  $m2->setFrom($fromE, $fromN);
  $m2->addAddress($email, $name);

  // Sprache der Nachricht heuristisch erkennen (DE/EN)
  $detectMessageLang = function(string $text, string $fallback) {
    $t = mb_strtolower($text);
    $scoreDe = 0; $scoreEn = 0;
    foreach ([' der ', ' die ', ' das ', ' und ', ' bitte', ' danke', 'hallo', 'grüße', 'gruesse', 'ß', 'ä', 'ö', 'ü'] as $m) {
      if (mb_strpos($t, $m) !== false) $scoreDe++;
    }
    foreach ([' the ', ' and ', ' you ', ' please', ' thanks', ' thank you', ' hello', ' hi ', 'regards'] as $m) {
      if (mb_strpos($t, $m) !== false) $scoreEn++;
    }
    if ($scoreDe === $scoreEn) return $fallback; // tie-breaker: domain language
    return ($scoreDe > $scoreEn) ? 'de' : 'en';
  };
  $msgLang = $detectMessageLang($message, $lang);

  $brandDomain = 'specialcode.de';

  if ($msgLang === 'en') {
    $m2->Subject = 'Inquiry received - ' . $brandDomain;
    $confirmationText  = "Hello,\n\n";
    $confirmationText .= "I've received your message. I usually reply within the next 7 business days.\n\n";
    $confirmationText .= "Best regards\nCedric Arnhold\nSpecialcode\n\n";

  } else {
    $m2->Subject = 'Anfrage erhalten - ' . $brandDomain;
    $confirmationText  = "Hallo,\n\n";
    $confirmationText .= "deine Nachricht ist bei mir eingegangen. Ich melde mich in der Regel innerhalb der nächsten 7 Werktage bei dir.\n\n";
    $confirmationText .= "Viele Grüße\nCedric Arnhold\nSpecialcode\n\n";

  }

  $m2->Body = $confirmationText;
  $m2->send();

  // Erfolg
  echo json_encode(['ok' => true, 'message' => 'Anfrage erfolgreich gesendet']);
  
} catch (Throwable $e) {
  error_log('Contact mail failed: ' . get_class($e));
  $status = ($e instanceof RuntimeException) ? 503 : 500;
  http_response_code($status);
  $publicError = $status === 503
    ? 'Service derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.'
    : 'Versand fehlgeschlagen. Bitte versuchen Sie es später erneut.';
  apiError($status, $publicError);
}
