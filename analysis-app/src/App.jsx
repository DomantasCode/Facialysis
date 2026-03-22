import { useEffect, useState } from 'react';
import PhotoUploadPage from './components/PhotoUploadPage';
import QuizPage from './components/QuizPage';
import ResultsPage from './components/ResultsPage';
import ScanningPage from './components/ScanningPage';
import SuccessPage from './components/SuccessPage';

// app.js - Main FacialysisApp Component
// This file orchestrates all page components and manages global state
export default function FacialysisApp() {
    const [currentStep, setCurrentStep] = useState(() => {
        const saved = localStorage.getItem('currentStep');
        // Check if user just completed payment
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('success') === 'true') {
            localStorage.setItem('hasPurchased', 'true');
            return 5; // Success page
        }
        return saved ? parseInt(saved) : 1;
    });
    const [uploadedImage, setUploadedImage] = useState(() => {
        const saved = localStorage.getItem('uploadedImage');
        return saved || null;
    });
    const [scanProgress, setScanProgress] = useState(0);
    const [statusMessage, setStatusMessage] = useState("");
    const [quizAnswers, setQuizAnswers] = useState(() => {
        const saved = localStorage.getItem('quizAnswers');
        return saved ? JSON.parse(saved) : {};
    });
    const [currentQuizQuestion, setCurrentQuizQuestion] = useState(() => {
        const saved = localStorage.getItem('currentQuizQuestion');
        return saved ? parseInt(saved) : 0;
    });
    const [userEmail, setUserEmail] = useState(() => {
        const saved = localStorage.getItem('userEmail');
        return saved || '';
    });
    const [scanComplete, setScanComplete] = useState(false);

    // Face detection states
    const [isValidating, setIsValidating] = useState(false);
    const [faceError, setFaceError] = useState(null);

    // STRIPE CONFIGURATION
    // Production payment link for live payments
    const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/cNifZhdGg2a81k57uA67S01';
    const STRIPE_PAYMENT_LINK_DISCOUNT = 'https://buy.stripe.com/3cI7sL1Xyg0YgeZaGM67S03';
    // Alternative: Use Stripe Checkout (requires backend)
    // const STRIPE_PUBLISHABLE_KEY = 'pk_test_YOUR_KEY';

    const statusMessages = [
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

    // Initialize face-api.js Face Detection (fast & lightweight)
    const [faceDetectorReady, setFaceDetectorReady] = useState(false);

    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
            try {
                // Load TinyFaceDetector and FaceLandmark models for detection
                await Promise.all([
                    window.faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    window.faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
                ]);
                setFaceDetectorReady(true);
                console.log('✓ Face-api.js models loaded (TinyFaceDetector + Landmarks)');
            } catch (error) {
                console.warn('Face detection unavailable:', error);
                setFaceDetectorReady(false);
            }
        };
        loadModels();
    }, []);

    const quizQuestions = [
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

    const handleQuizAnswer = (questionId, answer) => {
        const newAnswers = {
            ...quizAnswers,
            [questionId]: answer
        };
        setQuizAnswers(newAnswers);
        localStorage.setItem('quizAnswers', JSON.stringify(newAnswers));

        // Auto-advance to next question
        if (currentQuizQuestion < quizQuestions.length - 1) {
            const nextQuestion = currentQuizQuestion + 1;
            setCurrentQuizQuestion(nextQuestion);
            localStorage.setItem('currentQuizQuestion', nextQuestion.toString());
        } else {
            // Quiz complete, move to photo upload
            setCurrentStep(2);
            localStorage.setItem('currentStep', '2');
        }
    };

    const handleQuizBack = () => {
        if (currentQuizQuestion > 0) {
            const prevQuestion = currentQuizQuestion - 1;
            setCurrentQuizQuestion(prevQuestion);
            localStorage.setItem('currentQuizQuestion', prevQuestion.toString());
        }
    };

    const handleEmailSubmit = (email) => {
        setUserEmail(email);
        localStorage.setItem('userEmail', email);

        // Klaviyo Integration
        if (window.klaviyo) {
            // Identify the user
            window.klaviyo.push(['identify', {
                '$email': email
            }]);

            // Track the event
            window.klaviyo.push(['track', 'Face Analysis Completed', {
                'Result': 'Completed'
            }]);
        }

        setCurrentStep(4); // Results page
        localStorage.setItem('currentStep', '4');
    };

    // Face validation function with face-api.js (ultra-fast mode)
    async function validateFace(base64Image) {
        try {
            if (!faceDetectorReady) {
                return { valid: true, message: 'Validation skipped' };
            }

            // Load image
            const img = new Image();
            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
                img.src = base64Image;
            });

            // Resize for faster processing (max 640px)
            const maxSize = 640;
            let width = img.naturalWidth;
            let height = img.naturalHeight;

            if (width > maxSize || height > maxSize) {
                if (width > height) {
                    height = (height / width) * maxSize;
                    width = maxSize;
                } else {
                    width = (width / height) * maxSize;
                    height = maxSize;
                }
            }

            // Draw resized image to canvas
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            // Detect face
            const detection = await window.faceapi
                .detectSingleFace(canvas, new window.faceapi.TinyFaceDetectorOptions({
                    inputSize: 128,
                    scoreThreshold: 0.4
                }));

            if (!detection) {
                return {
                    valid: false,
                    message: 'No face detected. Please upload a clear photo of your face.'
                };
            }

            return {
                valid: true,
                message: 'Face detected successfully'
            };

        } catch (error) {
            console.error('Face validation error:', error);
            return { valid: true, message: 'Validation error, proceeding' };
        }
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !file.type.startsWith('image/')) return;

        setIsValidating(true);

        const reader = new FileReader();
        reader.onload = async (event) => {
            const base64Image = event.target.result;

            // Validate face
            const validation = await validateFace(base64Image);

            if (!validation.valid) {
                setFaceError(validation.message);
                setIsValidating(false);
                return;
            }

            // Valid face - proceed to scanning
            setUploadedImage(base64Image);
            localStorage.setItem('uploadedImage', base64Image);
            setIsValidating(false);
            setFaceError(null);
            setCurrentStep(3);
        };
        reader.readAsDataURL(file);
    };

    useEffect(() => {
        if (currentStep === 3) {
            // Reset scanComplete when entering scanning page
            setScanComplete(false);
            setScanProgress(0);

            // Start progress counter
            startProgressCounter();

            // Cycle through status messages
            let messageIndex = 0;
            const messageInterval = setInterval(() => {
                setStatusMessage(statusMessages[messageIndex]);
                messageIndex = (messageIndex + 1) % statusMessages.length;
            }, 1500);

            // Complete scan after 15 seconds - show email popup
            const scanTimer = setTimeout(() => {
                setScanComplete(true);
            }, 15000);

            return () => {
                clearInterval(messageInterval);
                clearTimeout(scanTimer);
            };
        }
    }, [currentStep, uploadedImage]);

    // Progress counter
    function startProgressCounter() {
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 1;
            setScanProgress(progress);

            if (progress >= 100) {
                clearInterval(progressInterval);
            }
        }, 150); // 100 increments over 15 seconds = 150ms per increment
    }

    // Payment Handlers
    const handlePayment = (discountPrice = null) => {
        // Check if Stripe is configured
        if (STRIPE_PAYMENT_LINK.includes('YOUR_PAYMENT_LINK')) {
            alert('⚠️ STRIPE NOT CONFIGURED YET\n\n' +
                'To enable payments:\n' +
                '1. Create a Stripe account at stripe.com\n' +
                '2. Create a Payment Link (see STRIPE_SETUP_GUIDE.md)\n' +
                '3. Replace YOUR_PAYMENT_LINK in line 160 of index.html\n\n' +
                'For now, this is just a demo. The rest of the app works!');
            return;
        }

        // Check for Discount Mode (Abandoned Cart Recovery)
        const urlParams = new URLSearchParams(window.location.search);
        const isDiscounted = urlParams.get('discount') === 'recover9';

        // Store user data before redirect
        localStorage.setItem('purchasePrice', isDiscounted ? '9' : (discountPrice || '19'));
        localStorage.setItem('purchaseTime', Date.now().toString());

        // Redirect to Stripe Payment Link (Discounted or Regular)
        window.location.href = isDiscounted ? STRIPE_PAYMENT_LINK_DISCOUNT : STRIPE_PAYMENT_LINK;
    };

    // Check for Admin Mode
    const isAdmin = new URLSearchParams(window.location.search).get('admin') === 'true';

    // Check for Discount Mode (Abandoned Cart Recovery)
    const isDiscounted = new URLSearchParams(window.location.search).get('discount') === 'recover9';

    const handleAdminBypass = () => {
        // Store dummy purchase data
        localStorage.setItem('hasPurchased', 'true');
        localStorage.setItem('purchasePrice', '0'); // Free
        localStorage.setItem('purchaseTime', Date.now().toString());

        // Move to success page
        setCurrentStep(5);
        localStorage.setItem('currentStep', '5');
    };

    return (
        <div className="min-h-screen">
            {currentStep === 1 && <QuizPage
                currentQuestion={currentQuizQuestion}
                questions={quizQuestions}
                onAnswer={handleQuizAnswer}
                onBack={handleQuizBack}
            />}
            {currentStep === 2 && <PhotoUploadPage onImageUpload={handleImageUpload} faceError={faceError} setFaceError={setFaceError} isValidating={isValidating} />}
            {currentStep === 3 && <ScanningPage
                image={uploadedImage}
                statusMessage={statusMessage}
                onEmailSubmit={handleEmailSubmit}
                initialEmail={userEmail}
                scanComplete={scanComplete}
                scanProgress={scanProgress}
            />}
            {currentStep === 4 && <ResultsPage
                image={uploadedImage}
                quizAnswers={quizAnswers}
                onPayment={handlePayment}
                isAdmin={isAdmin}
                onAdminBypass={handleAdminBypass}
                isDiscounted={isDiscounted}
            />}
            {currentStep === 5 && <SuccessPage quizAnswers={quizAnswers} />}

            {/* Exit Intent Popup */}
            {/* Exit intent popup - DISABLED */}
        </div>
    );
}

