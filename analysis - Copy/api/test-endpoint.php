<?php
// Simple test to see if PHP works
echo json_encode([
    'status' => 'success',
    'message' => 'PHP endpoint is working!',
    'method' => $_SERVER['REQUEST_METHOD'],
    'php_version' => phpversion()
]);
?>
