<?php
// Load PHPMailer classes manually
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';
require 'email_config.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>SMTP Email Test (Custom Recipient)</h1>";

// Get recipient from URL parameter, default to SMTP_USERNAME
$recipient = isset($_GET['to']) ? $_GET['to'] : SMTP_USERNAME;

echo "<p>Attempting to send email to: <strong>" . htmlspecialchars($recipient) . "</strong></p>";

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->SMTPDebug = 2;                                       // Enable verbose debug output
    $mail->isSMTP();                                            // Send using SMTP
    $mail->Host       = SMTP_HOST;                              // Set the SMTP server to send through
    $mail->SMTPAuth   = true;                                   // Enable SMTP authentication
    $mail->Username   = SMTP_USERNAME;                          // SMTP username
    $mail->Password   = SMTP_PASSWORD;                          // SMTP password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;            // Enable implicit TLS encryption
    $mail->Port       = SMTP_PORT;                              // TCP port to connect to

    // Recipients
    $mail->setFrom(SMTP_FROM_EMAIL, 'Facialysis Test');
    $mail->addAddress($recipient);     

    // Content
    $mail->isHTML(true);                                        // Set email format to HTML
    $mail->Subject = 'Test Email from Facialysis (External Check)';
    $mail->Body    = 'This is a test email to verify if we can reach external addresses. <br>If you see this, your mail server is accepting our messages!';

    $mail->send();
    echo '<p style="color: green; font-weight: bold;">Message has been sent successfully!</p>';
    echo '<p>If it says "sent" here but you don\'t receive it, the issue is definitely <strong>SPF/DKIM/Spam Filters</strong>, not the website code.</p>';
} catch (Exception $e) {
    echo '<p style="color: red; font-weight: bold;">Message could not be sent. Mailer Error: ' . $mail->ErrorInfo . '</p>';
}
?>
