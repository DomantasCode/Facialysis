<?php

require_once __DIR__ . '/env.php';

define('SMTP_HOST', env_value('SMTP_HOST', 'smtp.hostinger.com'));
define('SMTP_USERNAME', env_value('SMTP_USERNAME', ''));
define('SMTP_PASSWORD', env_value('SMTP_PASSWORD', ''));
define('SMTP_PORT', (int) env_value('SMTP_PORT', '465')); // 465 for SSL, 587 for TLS
define('SMTP_FROM_EMAIL', env_value('SMTP_FROM_EMAIL', SMTP_USERNAME));
define('SMTP_FROM_NAME', env_value('SMTP_FROM_NAME', 'Facialysis Results'));

?>
