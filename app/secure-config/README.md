# Mail and spam protection on Specialcode.de

The deployment excludes this directory. Keep the actual settings in the
untracked file `app/secure-config/mail.secrets.php` on the server. Use the
existing Specialcode mailbox for both languages. The suffix `_EN` keeps the
configuration compatible with that mailbox.

```php
<?php
return [
    'ALTCHA_SECRET_KEY' => '<random secret>',
    'SMTP_HOST_EN'     => '<SMTP host>',
    'SMTP_PORT_EN'     => '587',
    'SMTP_USER_EN'     => '<SMTP user>',
    'SMTP_PASS_EN'     => '<SMTP password>',
    'FROM_EMAIL_EN'    => 'info@specialcode.de',
    'TO_EMAIL_EN'      => '<inbox address>',
    'FROM_NAME_EN'     => 'Specialcode.de',
];
```

Omit `MAIL_BACKUP_BCC` unless an additional recipient should receive the
entire inquiry. Keep passwords and keys out of Git, including encoded copies.
Rotate any real credentials that appeared in previous examples.

PHP needs write access to `app/logs` for the short-lived submission records.
The API creates this directory if permitted. The web server must deny public
access to `app`. The deployment includes the root and app-level Apache rules.
