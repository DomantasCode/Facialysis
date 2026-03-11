<?php
// Increase resource limits for handling large PDF attachments
ini_set('memory_limit', '256M');
ini_set('upload_max_filesize', '10M');
ini_set('post_max_size', '10M');
ini_set('max_execution_time', '300'); // 5 minutes

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

// Enable error logging to a file
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/email_errors.log');

// Load PHPMailer classes manually
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// Load configuration
require 'email_config.php';

// Set headers to allow cross-origin requests
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

try {
    // Get the raw POST data
    $rawData = file_get_contents("php://input");
    
    // Check if data was received
    if (empty($rawData)) {
        throw new Exception("No data received from frontend.");
    }

    $data = json_decode($rawData);

    // Check for JSON decoding errors
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception("JSON Decode Error: " . json_last_error_msg());
    }

    if (
        !empty($data->email) &&
        !empty($data->pdfBase64) &&
        !empty($data->archetype)
    ) {
        $toEmail = $data->email;
        $archetype = $data->archetype;
        $pdfBase64 = $data->pdfBase64;

        // Decode the Base64 PDF
        $pdfData = base64_decode($pdfBase64);

        if ($pdfData === false) {
            throw new Exception("Base64 decode failed.");
        }

        $mail = new PHPMailer(true);

        // Server settings
        // $mail->SMTPDebug = SMTP::DEBUG_SERVER;  // Enable verbose debug output if needed (check error log)
        $mail->isSMTP();                                            
        $mail->Host       = SMTP_HOST;                              
        $mail->SMTPAuth   = true;                                   
        $mail->Username   = SMTP_USERNAME;                          
        $mail->Password   = SMTP_PASSWORD;                          
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;            
        $mail->Port       = SMTP_PORT;                              

        // Recipients
        $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
        $mail->addAddress($toEmail);                                // Add a recipient
        // $mail->addBCC('moisejevas123@gmail.com');                // BCC Removed per user request

        // Attachments
        $mail->addStringAttachment($pdfData, 'Facialysis_Report.pdf', 'base64', 'application/pdf');

        // Content
        $mail->isHTML(true);                                        
        $mail->Subject = "Your Facialysis Archetype Report: " . $archetype;
        $mail->Body    = "
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                    .content { padding: 20px; background-color: #f9f9f9; }
                    .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #888; }
                </style>
            </head>
            <body>
                <div class='container'>
                    <div class='header'>
                        <h1>Facialysis</h1>
                    </div>
                    <div class='content'>
                        <p>Hello,</p>
                        <p>Thank you for using Facialysis. Your detailed facial archetype analysis is attached to this email.</p>
                        <p><strong>Your Archetype: " . htmlspecialchars($archetype) . "</strong></p>
                        <p>We hope this report provides you with valuable insights into your personality and potential.</p>
                        <p>Best regards,<br>The Facialysis Team</p>
                    </div>
                    <div class='footer'>
                        <p>&copy; " . date("Y") . " Facialysis. All rights reserved.</p>
                    </div>
                </div>
            </body>
            </html>
        ";
        $mail->AltBody = "Hello,\n\nThank you for using Facialysis. Your detailed facial archetype analysis is attached to this email.\n\nYour Archetype: " . $archetype . "\n\nBest regards,\nThe Facialysis Team";

        $mail->send();
        http_response_code(200);
        echo json_encode(["message" => "Email sent successfully."]);

    } else {
        throw new Exception("Incomplete data: Missing email, PDF, or archetype.");
    }

} catch (Exception $e) {
    http_response_code(500);
    error_log("Facialysis Email Error: " . $e->getMessage()); // Log to file
    echo json_encode(["message" => "Error sending email: " . $e->getMessage()]);
}
?>
