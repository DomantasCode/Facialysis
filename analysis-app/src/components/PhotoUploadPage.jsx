import { useEffect, useRef, useState } from 'react';

// PhotoUploadPage.js - Step 2: Photo Upload/Camera Component
export default function PhotoUploadPage({ onImageUpload, faceError, setFaceError, isValidating }) {
    const [viewerCount, setViewerCount] = useState(() => {
        const stored = localStorage.getItem('viewerCount');
        return stored ? parseInt(stored) : 500 + Math.floor(Math.random() * 100);
    });
    const [showCamera, setShowCamera] = useState(false);
    const [stream, setStream] = useState(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setViewerCount(prev => {
                const newCount = prev + Math.floor(Math.random() * 3) - 1; // -1, 0, 1, or 2
                localStorage.setItem('viewerCount', newCount.toString());
                return newCount;
            });
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    const openCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    zoom: 1.0
                },
                audio: false
            });
            setStream(mediaStream);
            setShowCamera(true);

            // Wait for next render to set video source
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            }, 100);
        } catch (error) {
            console.error('Camera access denied:', error);
            alert('Camera access is required to take a photo. Please enable camera permissions or use the upload option.');
        }
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0);

            canvas.toBlob((blob) => {
                const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
                const event = {
                    target: {
                        files: [file]
                    }
                };
                onImageUpload(event);
                closeCamera();
            }, 'image/jpeg', 0.95);
        }
    };

    const closeCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
        setShowCamera(false);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #faf8f5 0%, #f0ebe4 50%, #faf8f5 100%)' }}>
            {/* Decorative Background Elements */}
            <div className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-5" style={{ background: 'var(--gold)' }}></div>
            <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full opacity-5" style={{ background: 'var(--navy)' }}></div>

            <div className="max-w-4xl w-full text-center fade-in relative z-10">
                {/* Live Social Proof - Enhanced */}
                <div className="mb-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-base md:text-lg shadow-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(184, 134, 11, 0.2)' }}>
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="font-bold" style={{ color: 'var(--navy)' }}>
                        {viewerCount.toLocaleString()} people discovered their archetype today
                    </span>
                </div>

                {/* Headline - Enhanced */}
                <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-3 leading-tight" style={{ color: 'var(--navy)' }}>
                    Perfect! Now Let's Scan Your Face
                </h2>

                {/* Decorative underline */}
                <div className="flex justify-center mb-5">
                    <div className="h-1 w-24 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}></div>
                </div>

                {/* Subheadline - Enhanced */}
                <p className="text-xl md:text-2xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                    We'll analyze your facial features to create your personalized report
                </p>

                {/* Face validation error */}
                {faceError && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
                        <p className="text-red-600 font-semibold mb-2">{faceError}</p>
                        <button
                            onClick={() => setFaceError(null)}
                            className="text-red-400 underline hover:text-red-600"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Face validation loading */}
                {isValidating && (
                    <div className="text-center mb-6 py-4">
                        <div className="flex justify-center gap-2 mb-3">
                            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: 'var(--gold)', animationDelay: '0s' }}></div>
                            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: 'var(--gold)', animationDelay: '0.2s' }}></div>
                            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: 'var(--gold)', animationDelay: '0.4s' }}></div>
                        </div>
                        <p className="font-semibold text-lg" style={{ color: 'var(--gold)' }}>Detecting face...</p>
                    </div>
                )}

                {/* Camera and Upload Options - Redesigned */}
                <div className="mb-10 grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                    {/* Take Photo Button - Enhanced */}
                    <button onClick={openCamera} className="cursor-pointer group">
                        <div className="relative rounded-3xl p-8 md:p-10 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden"
                             style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #2d5a8a 100%)', border: '2px solid rgba(184, 134, 11, 0.3)' }}>
                            {/* Shine effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ transform: 'skewX(-20deg)' }}></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full mb-4 transition-transform group-hover:scale-110" style={{ background: 'rgba(255, 255, 255, 0.15)' }}>
                                    <svg className="text-white" width="36" height="36" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                </div>
                                <p className="text-2xl md:text-3xl font-bold mb-2 text-white">
                                    Take Photo Now
                                </p>
                                <p className="text-base md:text-lg text-white opacity-90">
                                    Quick camera capture
                                </p>
                                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold" style={{ background: 'rgba(184, 134, 11, 0.9)', color: 'white' }}>
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                    </svg>
                                    Recommended
                                </div>
                            </div>
                        </div>
                    </button>

                    {/* Upload from Device Button - Enhanced */}
                    <label htmlFor="fileUpload" className="cursor-pointer group">
                        <div className="relative rounded-3xl p-8 md:p-10 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 overflow-hidden"
                             style={{ borderColor: 'var(--gold)', backgroundColor: 'white' }}>
                            {/* Hover background */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300" style={{ background: 'var(--gold)' }}></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full mb-4 transition-transform group-hover:scale-110" style={{ background: 'rgba(184, 134, 11, 0.1)' }}>
                                    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
                                        <path stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                    </svg>
                                </div>
                                <p className="text-2xl md:text-3xl font-bold mb-2" style={{ color: 'var(--navy)' }}>
                                    Upload Photo
                                </p>
                                <p className="text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                                    Select from gallery
                                </p>
                                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold" style={{ background: 'rgba(184, 134, 11, 0.1)', color: 'var(--gold)' }}>
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"></path>
                                    </svg>
                                    From Device
                                </div>
                            </div>
                        </div>
                    </label>
                    <input
                        id="fileUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={onImageUpload}
                    />
                </div>

                {/* Trust Signals - Enhanced */}
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                    <div className="flex items-center gap-3 px-5 py-3 rounded-xl shadow-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', border: '1px solid rgba(30, 58, 95, 0.1)' }}>
                        <div className="flex items-center justify-center w-10 h-10 rounded-full" style={{ background: 'rgba(184, 134, 11, 0.1)' }}>
                            <svg width="20" height="20" fill="var(--gold)" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path>
                            </svg>
                        </div>
                        <span className="text-base md:text-lg font-bold" style={{ color: 'var(--navy)' }}>
                            Fully Secure
                        </span>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3 rounded-xl shadow-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', border: '1px solid rgba(30, 58, 95, 0.1)' }}>
                        <div className="flex items-center justify-center w-10 h-10 rounded-full" style={{ background: 'rgba(184, 134, 11, 0.1)' }}>
                            <svg width="20" height="20" fill="var(--gold)" viewBox="0 0 20 20">
                                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                            </svg>
                        </div>
                        <span className="text-base md:text-lg font-bold" style={{ color: 'var(--navy)' }}>
                            Biometric AI
                        </span>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3 rounded-xl shadow-sm" style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', border: '1px solid rgba(30, 58, 95, 0.1)' }}>
                        <div className="flex items-center justify-center w-10 h-10 rounded-full" style={{ background: 'rgba(184, 134, 11, 0.1)' }}>
                            <svg width="20" height="20" fill="var(--gold)" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                            </svg>
                        </div>
                        <span className="text-base md:text-lg font-bold" style={{ color: 'var(--navy)' }}>
                            Privacy Protected
                        </span>
                    </div>
                </div>
            </div>

            {/* Camera Modal - Ultra Premium Design */}
            {showCamera && (
                <div className="fixed inset-0 z-50 fade-in flex items-center justify-center p-4" style={{ background: 'radial-gradient(circle at center, rgba(30, 58, 95, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)', backdropFilter: 'blur(12px)' }}>
                    {/* Floating decorative elements */}
                    <div className="absolute top-20 left-20 w-32 h-32 rounded-full opacity-20 blur-3xl animate-pulse" style={{ background: 'var(--gold)' }}></div>
                    <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full opacity-20 blur-3xl animate-pulse" style={{ background: 'var(--gold)', animationDelay: '1s' }}></div>

                    <div className="relative w-full max-w-2xl">
                        {/* Main glassmorphic container */}
                        <div className="rounded-3xl overflow-hidden shadow-2xl relative" style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(184, 134, 11, 0.2)'
                        }}>
                            {/* Close button inside modal - top right */}
                            <button
                                onClick={closeCamera}
                                className="absolute top-4 right-4 z-20 p-2 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90"
                                style={{
                                    background: 'rgba(30, 58, 95, 0.1)',
                                    border: '1.5px solid rgba(30, 58, 95, 0.2)'
                                }}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="var(--navy)" viewBox="0 0 24 24" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>

                            {/* Header with gradient text */}
                            <div className="relative px-8 pt-8 pb-6 text-center overflow-hidden">
                                {/* Subtle animated gradient background */}
                                <div className="absolute inset-0 opacity-30" style={{
                                    background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.05) 0%, rgba(30, 58, 95, 0.05) 100%)'
                                }}></div>

                                <div className="relative z-10">
                                    <h3 className="font-playfair text-3xl md:text-4xl font-bold mb-2" style={{
                                        background: 'linear-gradient(135deg, var(--navy) 0%, #2d5a8a 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text'
                                    }}>
                                        Position Your Face
                                    </h3>
                                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        Follow the guide for best results
                                    </p>
                                </div>
                            </div>

                            {/* Floating instruction pills */}
                            <div className="px-8 pb-6 flex justify-center gap-3">
                                <div className="group flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 hover:scale-105" style={{
                                    background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.12) 0%, rgba(184, 134, 11, 0.08) 100%)',
                                    border: '1.5px solid rgba(184, 134, 11, 0.25)',
                                    boxShadow: '0 4px 15px rgba(184, 134, 11, 0.1)'
                                }}>
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:rotate-12" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                        <svg width="16" height="16" fill="none" stroke="var(--gold)" viewBox="0 0 24 24" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-bold" style={{ color: 'var(--navy)' }}>Good Lighting</span>
                                </div>

                                <div className="group flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 hover:scale-105" style={{
                                    background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.12) 0%, rgba(184, 134, 11, 0.08) 100%)',
                                    border: '1.5px solid rgba(184, 134, 11, 0.25)',
                                    boxShadow: '0 4px 15px rgba(184, 134, 11, 0.1)'
                                }}>
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                        <svg width="16" height="16" fill="none" stroke="var(--gold)" viewBox="0 0 24 24" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                    <span className="text-sm font-bold" style={{ color: 'var(--navy)' }}>Center Face</span>
                                </div>
                            </div>

                            {/* Video container with premium styling */}
                            <div className="px-8 pb-6">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{
                                    border: '2px solid rgba(184, 134, 11, 0.3)',
                                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.1)'
                                }}>
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        className="w-full h-auto transform scale-x-[-1]"
                                        style={{
                                            maxHeight: '52vh',
                                            objectFit: 'contain',
                                            background: '#000'
                                        }}
                                    ></video>

                                    {/* Premium face guide with multiple layers */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="relative">
                                            {/* Outermost subtle pulse */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-64 h-80 border-2 rounded-full animate-pulse" style={{
                                                    borderColor: 'rgba(184, 134, 11, 0.15)',
                                                    animationDuration: '3s'
                                                }}></div>
                                            </div>
                                            {/* Middle ring */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-56 h-72 border-2 rounded-full" style={{
                                                    borderColor: 'rgba(184, 134, 11, 0.3)'
                                                }}></div>
                                            </div>
                                            {/* Main glowing guide */}
                                            <div className="w-48 h-64 border-4 rounded-full" style={{
                                                borderColor: 'var(--gold)',
                                                boxShadow: '0 0 40px rgba(184, 134, 11, 0.8), 0 0 80px rgba(184, 134, 11, 0.4), inset 0 0 40px rgba(184, 134, 11, 0.2)'
                                            }}></div>
                                        </div>
                                    </div>

                                    {/* Elegant corner accents */}
                                    <div className="absolute top-3 left-3 w-10 h-10">
                                        <div className="absolute top-0 left-0 w-full h-0.5 rounded-full" style={{ background: 'var(--gold)' }}></div>
                                        <div className="absolute top-0 left-0 w-0.5 h-full rounded-full" style={{ background: 'var(--gold)' }}></div>
                                    </div>
                                    <div className="absolute top-3 right-3 w-10 h-10">
                                        <div className="absolute top-0 right-0 w-full h-0.5 rounded-full" style={{ background: 'var(--gold)' }}></div>
                                        <div className="absolute top-0 right-0 w-0.5 h-full rounded-full" style={{ background: 'var(--gold)' }}></div>
                                    </div>
                                    <div className="absolute bottom-3 left-3 w-10 h-10">
                                        <div className="absolute bottom-0 left-0 w-full h-0.5 rounded-full" style={{ background: 'var(--gold)' }}></div>
                                        <div className="absolute bottom-0 left-0 w-0.5 h-full rounded-full" style={{ background: 'var(--gold)' }}></div>
                                    </div>
                                    <div className="absolute bottom-3 right-3 w-10 h-10">
                                        <div className="absolute bottom-0 right-0 w-full h-0.5 rounded-full" style={{ background: 'var(--gold)' }}></div>
                                        <div className="absolute bottom-0 right-0 w-0.5 h-full rounded-full" style={{ background: 'var(--gold)' }}></div>
                                    </div>
                                </div>
                            </div>

                            {/* Hidden canvas */}
                            <canvas ref={canvasRef} className="hidden"></canvas>

                            {/* Premium capture button */}
                            <div className="px-8 pb-8">
                                <button
                                    onClick={capturePhoto}
                                    className="group relative w-full text-xl font-bold py-5 rounded-2xl transition-all duration-300 hover:scale-105 overflow-hidden"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 50%, var(--gold) 100%)',
                                        backgroundSize: '200% 100%',
                                        color: 'white',
                                        boxShadow: '0 10px 40px rgba(184, 134, 11, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1) inset'
                                    }}
                                >
                                    {/* Shimmer effect */}
                                    <div className="absolute inset-0 w-1/2 h-full opacity-0 group-hover:opacity-30 transition-opacity duration-500" style={{
                                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
                                        transform: 'skewX(-20deg)',
                                        animation: 'shimmer 2s infinite'
                                    }}></div>

                                    <span className="relative flex items-center justify-center gap-3">
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full" style={{ background: 'rgba(255, 255, 255, 0.25)' }}>
                                            <svg width="20" height="20" fill="white" viewBox="0 0 24 24" className="transition-transform group-hover:scale-110">
                                                <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                                                <circle cx="12" cy="13" r="2.5" fill="rgba(184, 134, 11, 0.8)"></circle>
                                            </svg>
                                        </div>
                                        Capture Photo
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

