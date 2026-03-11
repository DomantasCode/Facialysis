<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Get request data
$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['email']) || !isset($input['archetype']) || !isset($input['price'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit();
}

$email = filter_var($input['email'], FILTER_VALIDATE_EMAIL);
if (!$email) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit();
}

$archetype = $input['archetype'];
$price = floatval($input['price']);

// Create logs directory if it doesn't exist
$logsDir = __DIR__ . '/../logs';
if (!is_dir($logsDir)) {
    mkdir($logsDir, 0755, true);
}

// Log file path
$logFile = $logsDir . '/purchases.log';

// Prepare log entry
$timestamp = date('Y-m-d H:i:s');
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$logEntry = sprintf(
    "[%s] Email: %s | Archetype: %s | Price: $%.2f | IP: %s\n",
    $timestamp,
    $email,
    $archetype,
    $price,
    $ip
);

// Write to log file
if (file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX) !== false) {
    echo json_encode([
        'success' => true,
        'message' => 'Purchase logged successfully'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to write log',
        'details' => error_get_last()
    ]);
}
?>
