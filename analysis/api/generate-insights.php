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

// Get your Gemini API key from environment or config
// IMPORTANT: Set this in Hostinger's environment variables or a secure config file
// $apiKey = getenv('GOOGLE_GEMINI_API_KEY');

// API key configured - ready for deployment
$apiKey = 'AIzaSyDUF5PDdWqEaubkVPAbxOBC9ygqwXTpsAg';

if (empty($apiKey)) {
    http_response_code(500);
    echo json_encode(['error' => 'API key not configured']);
    exit();
}

// Get request data
$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['section']) || !isset($input['quizAnswers']) || !isset($input['archetype'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit();
}

$section = $input['section'];
$quizAnswers = $input['quizAnswers'];
$archetype = $input['archetype'];

// Build prompt based on section
function buildPrompt($section, $answers, $archetype) {
    $prompts = [
        'stress' => "Write 3-4 sentences analyzing hidden stress markers for someone with:
- Stress awareness: {$answers[3]}
- Energy: {$answers[1]}
- Archetype: {$archetype}
Be specific about facial zones. Professional tone.",

        'ancestral' => "Write 3-4 sentences about ancestral lineage patterns for:
- Family features: {$answers[4]}
- Archetype: {$archetype}
Discuss bone structure patterns. Professional tone.",

        'longevity' => "Provide vitality analysis for:
- Life priority: {$answers[5]}
- Commitment: {$answers[7]}
Include score (70-95/100), 2 positive factors, 1 focus area. Professional tone."
    ];

    return isset($prompts[$section]) ? $prompts[$section] : $prompts['stress'];
}

$prompt = buildPrompt($section, $quizAnswers, $archetype);

// Call Google Gemini API
$url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" . $apiKey;

$data = [
    'contents' => [
        [
            'parts' => [
                ['text' => $prompt]
            ]
        ]
    ],
    'generationConfig' => [
        'maxOutputTokens' => 500,
        'temperature' => 0.7
    ]
];

$options = [
    'http' => [
        'header'  => "Content-Type: application/json\r\n",
        'method'  => 'POST',
        'content' => json_encode($data),
        'timeout' => 30
    ]
];

$context  = stream_context_create($options);
$result = @file_get_contents($url, false, $context);

if ($result === FALSE) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to call Gemini API']);
    exit();
}

$response = json_decode($result, true);

if (isset($response['candidates'][0]['content']['parts'][0]['text'])) {
    $content = $response['candidates'][0]['content']['parts'][0]['text'];
    echo json_encode(['content' => $content]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Invalid API response', 'response' => $response]);
}
?>
