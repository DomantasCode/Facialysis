/**
 * Configuration Constants
 * All application configuration settings
 */

// STRIPE CONFIGURATION
// Production payment link for live payments
export const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/cNifZhdGg2a81k57uA67S01';
export const STRIPE_PAYMENT_LINK_DISCOUNT = 'https://buy.stripe.com/3cI7sL1Xyg0YgeZaGM67S03';
// Alternative: Use Stripe Checkout (requires backend)
// export const STRIPE_PUBLISHABLE_KEY = 'pk_test_YOUR_KEY';

// ANALYTICS CONFIGURATION
export const GOOGLE_ANALYTICS_ID = 'G-CETLZB9721';
export const FACEBOOK_PIXEL_ID = '845580108332866';

// API ENDPOINTS
export const API_ENDPOINTS = {
    SEND_PDF_EMAIL: 'api/send-pdf-email.php',
    LOG_PURCHASE: 'api/log-purchase.php'
};

// FACE DETECTION MODEL URL
export const FACE_API_MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';

// FACE DETECTION OPTIONS
export const FACE_DETECTION_OPTIONS = {
    inputSize: 128,
    scoreThreshold: 0.4
};

// IMAGE OPTIMIZATION
export const IMAGE_OPTIMIZATION = {
    MAX_SIZE_DETECTION: 640,
    MAX_SIZE_PDF: 800,
    JPEG_QUALITY: 0.8
};

// PRICING CONFIGURATION
export const PRICING = {
    DEFAULT_PRICE: 19,
    CURRENCY: 'USD',
    DISPLAY_PRICE: '$19'
};

// QUIZ QUESTIONS
export const quizQuestions = [
    {
        id: 1,
        type: "easy_yes",
        question: "Do you feel like you have more energy in the morning or the evening?",
        options: [
            { value: "morning", label: "Morning person" },
            { value: "evening", label: "Evening person" }
        ]
    },
    {
        id: 2,
        type: "ego_stroke",
        question: "Do you often sense when someone is lying to you before they even speak?",
        options: [
            { value: "yes", label: "Yes, I can usually tell" },
            { value: "sometimes", label: "Sometimes" },
            { value: "no", label: "Not really" }
        ]
    },
    {
        id: 3,
        type: "pain_point",
        question: "In the last 6 months, have you noticed stress affecting your physical appearance?",
        subtext: "Tired eyes, facial tension, etc.",
        options: [
            { value: "yes", label: "Yes, definitely" },
            { value: "somewhat", label: "Somewhat" },
            { value: "no", label: "Not at all" }
        ]
    },
    {
        id: 4,
        type: "scientific_bridge",
        question: "Does your family have a history of distinct facial features?",
        subtext: "High cheekbones, strong jawlines, etc.",
        options: [
            { value: "yes", label: "Yes, very distinct" },
            { value: "somewhat", label: "Somewhat noticeable" },
            { value: "no", label: "Not particularly" }
        ]
    },
    {
        id: 5,
        type: "legacy_concern",
        question: "What matters most to you at this stage of life?",
        options: [
            { value: "family", label: "Family & Legacy" },
            { value: "health", label: "Health & Vitality" },
            { value: "wisdom", label: "Wisdom & Self-Knowledge" }
        ]
    },
    {
        id: 6,
        type: "self_perception",
        question: "How do you think others perceive you?",
        options: [
            { value: "leader", label: "A natural leader" },
            { value: "guardian", label: "A protective guardian" },
            { value: "advisor", label: "A wise advisor" }
        ]
    },
    {
        id: 7,
        type: "commitment",
        question: "If we could reveal your 'Vitality Score' based on your facial geometry, would you be ready to see the truth?",
        options: [
            { value: "yes", label: "Yes, show me" },
            { value: "curious", label: "I'm curious" },
            { value: "unsure", label: "I'm not sure" }
        ]
    }
];

// STATUS MESSAGES FOR SCANNING ANIMATION
export const statusMessages = [
    "Calibrating Facial Geometry...",
    "Mapping 64 Micro-Landmarks...",
    "Analyzing Philtrum Depth...",
    "Cross-referencing Ancestral Database...",
    "Measuring Orbital Socket Ratio...",
    "Detecting Stress Markers...",
    "Processing Your Survey Data...",
    "Calculating Longevity Indicators...",
    "Correlating Facial Features with Responses...",
    "Processing Bone Structure Density...",
    "Finalizing Personality Profile..."
];

// SCANNING CONFIGURATION
export const SCANNING_CONFIG = {
    DURATION_MS: 15000,
    PROGRESS_INTERVAL_MS: 150,
    MESSAGE_INTERVAL_MS: 1500
};

// TESTIMONIALS (Used in QuizPage)
export const testimonials = [
    { name: "Margaret T.", age: 67, text: "I was shocked how accurate this was. It described feelings I've never shared with anyone.", rating: 5 },
    { name: "Robert M.", age: 58, text: "Finally, something that explains why I've always felt this way. Worth every penny.", rating: 5 },
    { name: "Patricia K.", age: 71, text: "My daughter said it described me perfectly. The stress markers were spot on.", rating: 5 },
    { name: "David L.", age: 62, text: "I've done personality tests before, but this felt different—more personal.", rating: 5 },
    { name: "Susan R.", age: 55, text: "The ancestral insights gave me chills. My mother had the same facial features.", rating: 5 }
];

// VIEWER COUNT CONFIGURATION
export const VIEWER_COUNT_CONFIG = {
    INITIAL_MIN: 500,
    INITIAL_MAX: 600,
    UPDATE_INTERVAL_MS: 8000
};

// CAMERA CONFIGURATION
export const CAMERA_CONFIG = {
    facingMode: 'user',
    width: { ideal: 1280 },
    height: { ideal: 720 },
    zoom: 1.0
};

// EMAIL VALIDATION REGEX
export const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
