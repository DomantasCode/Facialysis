import { useEffect, useRef, useState } from 'react';

// ScanningPage.js - Step 3: Scanning Animation Component
export default function ScanningPage({ image, statusMessage, onEmailSubmit, initialEmail, scanComplete, scanProgress }) {
    const [showEmailPopup, setShowEmailPopup] = useState(false);
    const [email, setEmail] = useState(initialEmail || '');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const landmarkCanvasRef = useRef(null);

    useEffect(() => {
        if (scanComplete) {
            // Show email popup after scan completes
            setTimeout(() => setShowEmailPopup(true), 500);
        }
    }, [scanComplete]);

    // Facial landmark detection
    useEffect(() => {
        const detectLandmarks = async () => {
            const img = document.getElementById('scanningImage');
            const canvas = landmarkCanvasRef.current;

            if (!img || !canvas || !image) {
                console.log('Landmark detection skipped: missing elements');
                return;
            }

            // Wait for image to load
            if (!img.complete) {
                img.onload = detectLandmarks;
                return;
            }

            const ctx = canvas.getContext('2d');

            // Set canvas size to match the container
            canvas.width = img.clientWidth;
            canvas.height = img.clientHeight;

            console.log('Canvas dimensions:', canvas.width, 'x', canvas.height);
            console.log('Image natural dimensions:', img.naturalWidth, 'x', img.naturalHeight);
            console.log('Image display dimensions:', img.width, 'x', img.height);
            console.log('Scan progress:', scanProgress + '%');

            try {
                // Check if face-api models are loaded
                if (!window.faceapi.nets.tinyFaceDetector.isLoaded || !window.faceapi.nets.faceLandmark68Net.isLoaded) {
                    console.log('Waiting for face-api.js models to load...');
                    return;
                }

                // Detect face with landmarks
                const detections = await window.faceapi
                    .detectSingleFace(img, new window.faceapi.TinyFaceDetectorOptions())
                    .withFaceLandmarks();

                if (detections) {
                    console.log('Face detected! Landmarks found:', detections.landmarks.positions.length);

                    // Calculate the actual displayed size considering object-fit: contain
                    const imgAspect = img.naturalWidth / img.naturalHeight;
                    const containerAspect = canvas.width / canvas.height;

                    let displayWidth, displayHeight, offsetX, offsetY;

                    if (imgAspect > containerAspect) {
                        // Image is wider - fits to width
                        displayWidth = canvas.width;
                        displayHeight = canvas.width / imgAspect;
                        offsetX = 0;
                        offsetY = (canvas.height - displayHeight) / 2;
                    } else {
                        // Image is taller - fits to height
                        displayHeight = canvas.height;
                        displayWidth = canvas.height * imgAspect;
                        offsetX = (canvas.width - displayWidth) / 2;
                        offsetY = 0;
                    }

                    console.log('Actual display:', displayWidth, 'x', displayHeight, 'offset:', offsetX, offsetY);

                    // Calculate scaling factors based on actual display size
                    const scaleX = displayWidth / img.naturalWidth;
                    const scaleY = displayHeight / img.naturalHeight;

                    // Get landmark points
                    const landmarks = detections.landmarks.positions;

                    // Clear canvas
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    // Gradually reveal landmarks based on scan progress
                    const visibleCount = Math.floor((scanProgress / 100) * landmarks.length);
                    console.log('Drawing', visibleCount, 'of', landmarks.length, 'landmarks');

                    // Define facial regions with their landmark indices
                    const regions = {
                        jawline: { indices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
                        rightEyebrow: { indices: [17, 18, 19, 20, 21] },
                        leftEyebrow: { indices: [22, 23, 24, 25, 26] },
                        noseBridge: { indices: [27, 28, 29, 30] },
                        noseBottom: { indices: [31, 32, 33, 34, 35, 31] },
                        rightEye: { indices: [36, 37, 38, 39, 40, 41, 36] },
                        leftEye: { indices: [42, 43, 44, 45, 46, 47, 42] },
                        outerLips: { indices: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 48] },
                        innerLips: { indices: [60, 61, 62, 63, 64, 65, 66, 67, 60] }
                    };

                    // Draw connecting lines for each region with elegant gold
                    Object.values(regions).forEach(region => {
                        if (visibleCount > region.indices[region.indices.length - 1]) {
                            ctx.beginPath();
                            ctx.strokeStyle = 'rgba(184, 134, 11, 0.35)';
                            ctx.lineWidth = 2;
                            ctx.shadowColor = 'rgba(184, 134, 11, 0.6)';
                            ctx.shadowBlur = 4;

                            region.indices.forEach((index, i) => {
                                if (index < landmarks.length) {
                                    const point = landmarks[index];
                                    const x = (point.x * scaleX) + offsetX;
                                    const y = (point.y * scaleY) + offsetY;

                                    if (i === 0) {
                                        ctx.moveTo(x, y);
                                    } else {
                                        ctx.lineTo(x, y);
                                    }
                                }
                            });
                            ctx.stroke();
                            ctx.shadowBlur = 0;
                        }
                    });

                    // Draw triangulated mesh for a more technical look
                    ctx.strokeStyle = 'rgba(184, 134, 11, 0.08)';
                    ctx.lineWidth = 1;
                    if (visibleCount >= 68) {
                        // Key facial triangles for structure
                        const triangles = [
                            [36, 27, 42], // eyes to nose bridge
                            [48, 33, 54], // lips to nose bottom
                            [2, 14, 8],   // jawline triangle
                            [19, 24, 27], // eyebrows to nose bridge
                        ];

                        triangles.forEach(triangle => {
                            ctx.beginPath();
                            triangle.forEach((index, i) => {
                                if (index < landmarks.length) {
                                    const point = landmarks[index];
                                    const x = (point.x * scaleX) + offsetX;
                                    const y = (point.y * scaleY) + offsetY;
                                    if (i === 0) ctx.moveTo(x, y);
                                    else ctx.lineTo(x, y);
                                }
                            });
                            ctx.closePath();
                            ctx.stroke();
                        });
                    }

                    // Draw each landmark dot with premium effect
                    landmarks.slice(0, visibleCount).forEach((point, index) => {
                        const x = (point.x * scaleX) + offsetX;
                        const y = (point.y * scaleY) + offsetY;

                        // Large outer glow
                        ctx.beginPath();
                        ctx.arc(x, y, 10, 0, 2 * Math.PI);
                        const outerGlow = ctx.createRadialGradient(x, y, 0, x, y, 10);
                        outerGlow.addColorStop(0, 'rgba(184, 134, 11, 0.4)');
                        outerGlow.addColorStop(0.5, 'rgba(184, 134, 11, 0.15)');
                        outerGlow.addColorStop(1, 'rgba(184, 134, 11, 0)');
                        ctx.fillStyle = outerGlow;
                        ctx.fill();

                        // Medium glow ring
                        ctx.beginPath();
                        ctx.arc(x, y, 5, 0, 2 * Math.PI);
                        ctx.strokeStyle = 'rgba(184, 134, 11, 0.5)';
                        ctx.lineWidth = 1.5;
                        ctx.stroke();

                        // Main dot
                        ctx.beginPath();
                        ctx.arc(x, y, 3, 0, 2 * Math.PI);
                        ctx.fillStyle = 'rgba(184, 134, 11, 1)';
                        ctx.shadowColor = 'rgba(184, 134, 11, 0.8)';
                        ctx.shadowBlur = 6;
                        ctx.fill();
                        ctx.shadowBlur = 0;

                        // Bright center highlight
                        ctx.beginPath();
                        ctx.arc(x, y, 1.2, 0, 2 * Math.PI);
                        ctx.fillStyle = 'rgba(255, 230, 150, 1)';
                        ctx.fill();
                    });
                } else {
                    console.log('No face detected in image');
                }
            } catch (error) {
                console.error('Landmark detection error:', error);
            }
        };

        // Add a small delay to ensure models are loaded
        const timer = setTimeout(detectLandmarks, 100);
        return () => clearTimeout(timer);
    }, [image, scanProgress]);

    const validateEmail = (email) => {
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim()) {
            setError('Please enter your email address');
            return;
        }

        if (!validateEmail(email.trim())) {
            setError('Please enter a valid email address');
            return;
        }

        setIsSubmitting(true);

        // KLAVIYO TRACKING: Started Checkout
        if (window.klaviyo) {
            window.klaviyo.push(['track', 'Started Checkout', {
                '$event_id': Date.now().toString(),
                '$value': 19.00,
                'ItemNames': ['Facialysis Analysis Report'],
                'CheckoutURL': 'https://facialysis.com/analysis/',
                'DiscountAvailable': false // Default state
            }]);

            // Identify user immediately so we can email them if they abandon
            window.klaviyo.push(['identify', {
                '$email': email.trim()
            }]);
        }

        setTimeout(() => {
            onEmailSubmit(email.trim());
            setIsSubmitting(false);
        }, 300);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-4 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}>

            {/* Animated background elements */}
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gold)' }}></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--gold)' }}></div>

            <div className="max-w-2xl w-full relative z-10">

                {/* Header - Compact */}
                <div className="text-center mb-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3" style={{ background: 'rgba(184, 134, 11, 0.1)', border: '1px solid rgba(184, 134, 11, 0.3)' }}>
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                        <span className="text-xs font-semibold" style={{ color: 'var(--gold)' }}>AI Analysis in Progress</span>
                    </div>
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-2">
                        Analyzing Your Face
                    </h2>
                    <p className="text-base md:text-lg" style={{ color: '#94a3b8' }}>
                        Mapping facial landmarks and features...
                    </p>
                </div>

                {/* Image Scanner - Compact */}
                <div className="relative mb-5 rounded-2xl overflow-hidden shadow-2xl" style={{ backgroundColor: '#1e293b', border: '2px solid rgba(184, 134, 11, 0.3)' }}>
                    <div className="relative aspect-[4/3]" style={{ maxWidth: '450px', margin: '0 auto' }}>
                        {/* Original image */}
                        <img
                            id="scanningImage"
                            src={image}
                            alt="Uploaded face"
                            className="w-full h-full object-contain"
                            style={{ borderRadius: '10px' }}
                        />

                        {/* Facial landmarks canvas overlay */}
                        <canvas
                            ref={landmarkCanvasRef}
                            className="absolute top-0 left-0 w-full h-full pointer-events-none"
                            style={{ borderRadius: '10px', zIndex: 2 }}
                        ></canvas>

                        {/* Progress percentage overlay */}
                        <div style={{
                            position: 'absolute',
                            top: '15px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'rgba(0,0,0,0.85)',
                            padding: '8px 25px',
                            borderRadius: '20px',
                            backdropFilter: 'blur(10px)',
                            border: '2px solid var(--gold)',
                            boxShadow: '0 0 25px rgba(184, 134, 11, 0.3)',
                            zIndex: 10
                        }}>
                            <div style={{
                                fontSize: '28px',
                                fontWeight: 'bold',
                                color: 'var(--gold)',
                                textShadow: '0 0 15px rgba(184, 134, 11, 0.8)'
                            }}>
                                {scanProgress}%
                            </div>
                        </div>

                        {/* Laser line animation */}
                        <div className="absolute left-0 right-0 h-1 laser-line"
                            style={{
                                background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
                                boxShadow: '0 0 20px rgba(184, 134, 11, 0.9)',
                                height: '2px',
                                zIndex: 5
                            }}>
                        </div>

                        {/* Grid overlay */}
                        <div className="absolute inset-0 grid-overlay" style={{ borderRadius: '10px', zIndex: 1 }}></div>
                    </div>
                </div>

                {/* Progress Bar - Compact */}
                <div className="mb-4">
                    <div className="rounded-full h-2.5 overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                        <div className="h-full progress-animate rounded-full transition-all duration-300"
                            style={{
                                background: 'linear-gradient(90deg, var(--gold), #d4af37)',
                                boxShadow: '0 0 12px rgba(184, 134, 11, 0.8)'
                            }}>
                        </div>
                    </div>
                </div>

                {/* Status Messages - Compact */}
                <div className="text-center mb-5">
                    <p className="text-lg md:text-xl font-bold transition-all duration-300" style={{ color: 'var(--gold)', textShadow: '0 0 15px rgba(184, 134, 11, 0.5)' }}>
                        {statusMessage}
                    </p>
                </div>

                {/* Technical Details - Compact */}
                <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="relative p-3 rounded-xl border-2 backdrop-blur-sm" style={{ backgroundColor: 'rgba(30, 41, 59, 0.6)', borderColor: 'var(--gold)', boxShadow: '0 3px 15px rgba(0,0,0,0.3)' }}>
                        <p className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--gold)', textShadow: '0 0 8px rgba(184, 134, 11, 0.5)' }}>64</p>
                        <p className="text-xs md:text-sm font-semibold" style={{ color: '#94a3b8' }}>Landmarks</p>
                    </div>
                    <div className="relative p-3 rounded-xl border-2 backdrop-blur-sm" style={{ backgroundColor: 'rgba(30, 41, 59, 0.6)', borderColor: 'var(--gold)', boxShadow: '0 3px 15px rgba(0,0,0,0.3)' }}>
                        <p className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--gold)', textShadow: '0 0 8px rgba(184, 134, 11, 0.5)' }}>12</p>
                        <p className="text-xs md:text-sm font-semibold" style={{ color: '#94a3b8' }}>Metrics</p>
                    </div>
                    <div className="relative p-3 rounded-xl border-2 backdrop-blur-sm" style={{ backgroundColor: 'rgba(30, 41, 59, 0.6)', borderColor: 'var(--gold)', boxShadow: '0 3px 15px rgba(0,0,0,0.3)' }}>
                        <p className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--gold)', textShadow: '0 0 8px rgba(184, 134, 11, 0.5)' }}>99%</p>
                        <p className="text-xs md:text-sm font-semibold" style={{ color: '#94a3b8' }}>Accuracy</p>
                    </div>
                </div>
            </div>

            {/* Email Popup Modal - Ultra Premium Design */}
            {showEmailPopup && (
                <div className="fixed inset-0 flex items-center justify-center z-50 px-4" style={{
                    background: 'radial-gradient(circle at center, rgba(30, 58, 95, 0.97) 0%, rgba(21, 42, 69, 0.98) 100%)',
                    backdropFilter: 'blur(12px)',
                    animation: 'fadeIn 0.4s ease-out'
                }}>
                    {/* Animated gradient orbs */}
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{
                        background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)',
                        animation: 'pulse 4s ease-in-out infinite'
                    }}></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{
                        background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
                        animation: 'pulse 4s ease-in-out infinite 2s'
                    }}></div>

                    <div className="relative max-w-lg w-full" style={{
                        animation: 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}>
                        {/* Main card */}
                        <div className="rounded-3xl overflow-hidden" style={{
                            background: 'linear-gradient(145deg, #ffffff 0%, #fefdfb 50%, #faf8f5 100%)',
                            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.25), 0 0 1px rgba(184, 134, 11, 0.3)'
                        }}>
                            {/* Premium gold accent with shimmer */}
                            <div className="h-1.5 relative overflow-hidden">
                                <div className="absolute inset-0" style={{
                                    background: 'linear-gradient(90deg, transparent 0%, var(--gold) 50%, transparent 100%)',
                                    animation: 'shimmer 3s infinite'
                                }}></div>
                                <div style={{ background: 'linear-gradient(90deg, var(--gold) 0%, #d4af37 50%, var(--gold) 100%)' }} className="h-full"></div>
                            </div>

                            {/* Success icon - clean design */}
                            <div className="pt-10 pb-4 flex justify-center">
                                <div className="relative">
                                    {/* Subtle glow */}
                                    <div className="absolute inset-0 rounded-full opacity-30 blur-xl" style={{ background: 'var(--gold)' }}></div>
                                    {/* Icon circle */}
                                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full" style={{
                                        background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)',
                                        boxShadow: '0 8px 25px rgba(184, 134, 11, 0.35)'
                                    }}>
                                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="px-8 md:px-12 pb-10 text-center">
                                {/* Success badge with premium styling */}
                                <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-6" style={{
                                    background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.12) 0%, rgba(212, 175, 55, 0.08) 100%)',
                                    border: '1.5px solid rgba(184, 134, 11, 0.25)',
                                    boxShadow: '0 2px 12px rgba(184, 134, 11, 0.08)'
                                }}>
                                    <div className="w-2.5 h-2.5 rounded-full" style={{
                                        background: 'var(--gold)',
                                        boxShadow: '0 0 8px var(--gold)',
                                        animation: 'pulse 2s ease-in-out infinite'
                                    }}></div>
                                    <span className="text-sm font-bold tracking-wide" style={{ color: 'var(--gold)' }}>ANALYSIS COMPLETE</span>
                                </div>

                                <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-4" style={{
                                    color: 'var(--navy)',
                                    lineHeight: '1.15',
                                    letterSpacing: '-0.02em'
                                }}>
                                    Your Results<br />Are Ready
                                </h3>

                                <p className="text-lg mb-8 max-w-sm mx-auto" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                    Enter your email to receive your comprehensive facial analysis report
                                </p>

                                <form onSubmit={handleSubmit} className="mb-6">
                                    <div className="mb-6">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setError('');
                                            }}
                                            placeholder="your.email@example.com"
                                            className="w-full px-6 py-5 text-lg rounded-2xl transition-all focus:outline-none"
                                            style={{
                                                border: error ? '2.5px solid #ef4444' : '2.5px solid rgba(184, 134, 11, 0.2)',
                                                backgroundColor: error ? '#fef2f2' : '#ffffff',
                                                color: 'var(--navy)',
                                                boxShadow: error ? '0 0 0 4px rgba(239, 68, 68, 0.1)' : '0 4px 16px rgba(184, 134, 11, 0.08), inset 0 1px 2px rgba(255,255,255,0.5)',
                                                fontWeight: '500'
                                            }}
                                            disabled={isSubmitting}
                                            autoFocus
                                            onFocus={(e) => {
                                                if (!error) {
                                                    e.target.style.borderColor = 'var(--gold)';
                                                    e.target.style.boxShadow = '0 4px 20px rgba(184, 134, 11, 0.15), 0 0 0 4px rgba(184, 134, 11, 0.08)';
                                                }
                                            }}
                                            onBlur={(e) => {
                                                if (!error) {
                                                    e.target.style.borderColor = 'rgba(184, 134, 11, 0.2)';
                                                    e.target.style.boxShadow = '0 4px 16px rgba(184, 134, 11, 0.08), inset 0 1px 2px rgba(255,255,255,0.5)';
                                                }
                                            }}
                                        />
                                        {error && (
                                            <p className="mt-3 text-left text-sm font-semibold flex items-center gap-2" style={{ color: '#ef4444' }}>
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
                                                </svg>
                                                {error}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group w-full text-xl font-bold py-5 rounded-2xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 relative overflow-hidden"
                                        style={{
                                            background: 'linear-gradient(135deg, #b8860b 0%, #d4af37 50%, #b8860b 100%)',
                                            color: 'white',
                                            boxShadow: '0 8px 30px rgba(184, 134, 11, 0.35), inset 0 1px 2px rgba(255,255,255,0.2)',
                                            transform: isSubmitting ? 'scale(0.98)' : 'scale(1)'
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'scale(1.02) translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 12px 40px rgba(184, 134, 11, 0.45), inset 0 1px 2px rgba(255,255,255,0.2)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'scale(1)';
                                                e.currentTarget.style.boxShadow = '0 8px 30px rgba(184, 134, 11, 0.35), inset 0 1px 2px rgba(255,255,255,0.2)';
                                            }
                                        }}
                                    >
                                        {/* Shine effect */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                                            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                                            transform: 'translateX(-100%)',
                                            animation: 'shimmer 2s infinite'
                                        }}></div>

                                        {isSubmitting ? (
                                            <>
                                                <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <span className="relative">View My Results</span>
                                                <svg className="w-6 h-6 relative transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </form>

                                {/* Trust badges - refined */}
                                <div className="flex items-center justify-center gap-5 text-sm font-semibold" style={{ color: '#64748b' }}>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path>
                                        </svg>
                                        <span>Secure</span>
                                    </div>
                                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#cbd5e1' }}></div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                        </svg>
                                        <span>No Spam</span>
                                    </div>
                                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#cbd5e1' }}></div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                                        </svg>
                                        <span>Instant</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
