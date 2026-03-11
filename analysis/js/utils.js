/**
 * Utility Functions
 * Reusable helper functions for the application
 */

import {
    FACE_DETECTION_OPTIONS,
    IMAGE_OPTIMIZATION,
    EMAIL_REGEX
} from './config.js';

/**
 * Validates if a face is detected in the provided image
 * Uses face-api.js for detection
 * @param {string} base64Image - Base64 encoded image data
 * @param {boolean} faceDetectorReady - Whether the face detector is loaded
 * @returns {Promise<{valid: boolean, message: string}>} Validation result
 */
export async function validateFace(base64Image, faceDetectorReady) {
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
        const maxSize = IMAGE_OPTIMIZATION.MAX_SIZE_DETECTION;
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
        const detection = await faceapi
            .detectSingleFace(canvas, new faceapi.TinyFaceDetectorOptions({
                inputSize: FACE_DETECTION_OPTIONS.inputSize,
                scoreThreshold: FACE_DETECTION_OPTIONS.scoreThreshold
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

/**
 * Validates an email address
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid
 */
export function validateEmail(email) {
    if (!email) return false;
    return EMAIL_REGEX.test(email);
}

/**
 * Validates PDF generation data
 * @param {Object} quizAnswers - User's quiz answers
 * @param {string} userEmail - User's email address
 * @param {string} uploadedImage - Base64 encoded image
 * @returns {{valid: boolean, errors: string[]}} Validation result
 */
export function validatePDFData(quizAnswers, userEmail, uploadedImage) {
    const errors = [];

    if (!quizAnswers || Object.keys(quizAnswers).length < 7) {
        errors.push('Incomplete quiz data');
    }

    if (!userEmail || !userEmail.includes('@')) {
        errors.push('Invalid email address');
    }

    if (!uploadedImage || !uploadedImage.startsWith('data:image')) {
        errors.push('Missing or invalid image');
    }

    return { valid: errors.length === 0, errors };
}

/**
 * Optimizes an image for PDF inclusion
 * Resizes and compresses the image
 * @param {string} base64Image - Base64 encoded image
 * @returns {Promise<string|null>} Optimized base64 image or null
 */
export async function optimizeImage(base64Image) {
    if (!base64Image || !base64Image.startsWith('data:image')) {
        return null;
    }

    return new Promise((resolve) => {
        const img = new Image();

        img.onload = function() {
            const canvas = document.createElement('canvas');
            const MAX_SIZE = IMAGE_OPTIMIZATION.MAX_SIZE_PDF;
            let width = img.width;
            let height = img.height;

            if (width > height && width > MAX_SIZE) {
                height *= MAX_SIZE / width;
                width = MAX_SIZE;
            } else if (height > MAX_SIZE) {
                width *= MAX_SIZE / height;
                height = MAX_SIZE;
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', IMAGE_OPTIMIZATION.JPEG_QUALITY));
        };

        img.onerror = function() {
            resolve(null);
        };

        img.src = base64Image;
    });
}

/**
 * Gets the archetype based on quiz answer
 * @param {string} q6Answer - Answer to question 6 (self-perception)
 * @returns {string} Archetype name
 */
export function getArchetype(q6Answer) {
    const map = {
        'guardian': 'The Observant Guardian',
        'leader': 'The Natural Leader',
        'advisor': 'The Wise Counselor'
    };
    return map[q6Answer] || 'The Observant Guardian';
}

/**
 * Gets template content for different report sections
 * @param {string} section - Section name ('stress', 'ancestral', or 'longevity')
 * @returns {string} Template content
 */
export function getTemplateContent(section) {
    const templates = {
        stress: "Your facial analysis reveals distinct tension patterns concentrated in three primary zones: the frontalis muscle (forehead region), corrugator supercilii (between the brows), and masseter (jaw area). These micro-expressions and muscular holding patterns often manifest 6-12 months before conscious stress awareness develops.\n\nResearch in facial biomechanics suggests that chronic tension in these areas correlates with elevated cortisol levels and sympathetic nervous system activation. The patterns observed in your facial structure indicate a need for targeted intervention in stress management.\n\nRecommended actions include daily facial massage focusing on these specific zones, progressive muscle relaxation techniques, and mindfulness practices that promote parasympathetic nervous system activation. Consider incorporating 5-10 minutes of facial release exercises into your morning routine.",

        ancestral: "Your facial bone structure demonstrates a fascinating interplay of genetic heritage markers that speak to diverse ancestral origins. The ratio of facial thirds (upper face to mid-face to lower face), orbital spacing, and zygomatic prominence all reflect ancestral adaptive traits that have been passed through multiple generations.\n\nAnthropological studies indicate that certain facial proportions correlate with specific geographic origins and environmental adaptations. Your bone structure suggests a blend of traits that historically aided survival in varied climates and social structures.\n\nThese inherited features carry not just physical characteristics, but also potential predispositions toward certain strengths in social perception, environmental awareness, and interpersonal communication. Understanding your ancestral facial patterns can provide insights into your natural tendencies and innate capabilities.",

        longevity: "Your Comprehensive Vitality Score: 78/100\n\nThis score reflects an integration of multiple biomarkers visible in facial analysis, including symmetry ratios, stress indicators, tissue quality, and structural balance. A score in the 75-85 range indicates good foundational health with opportunities for optimization.\n\nPositive indicators identified:\n• Balanced facial proportions suggesting good developmental health\n• Strong bone structure indicating adequate nutrition and mineralization\n• Clear self-awareness reflected in your quiz responses\n• Moderate stress markers (manageable with intervention)\n\nAreas for enhancement:\n• Stress management practices to reduce cortisol impact\n• Optimization of sleep quality (affects facial tissue repair)\n• Enhanced mindfulness to reduce unconscious tension patterns\n\nWith targeted interventions in the recommended areas, your vitality score has potential to increase to the 85-90 range within 6-12 months. Focus on the health recommendations section for specific actionable steps."
    };

    return templates[section] || templates.stress;
}

/**
 * Starts a progress counter
 * @param {Function} setScanProgress - State setter for progress
 * @returns {void}
 */
export function startProgressCounter(setScanProgress) {
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += 1;
        setScanProgress(progress);

        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, 150); // 100 increments over 15 seconds = 150ms per increment
}
