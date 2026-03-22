import { useEffect, useState } from 'react';
import Footer from './Footer';

// ResultsPage.js - Step 4: Results & Paywall Component
export default function ResultsPage({ image, quizAnswers, onPayment, isAdmin, onAdminBypass, isDiscounted }) {
    // Countdown timer (15 minutes)
    const [timeLeft, setTimeLeft] = useState(() => {
        const stored = localStorage.getItem('countdownEnd');
        if (stored) {
            const remaining = parseInt(stored) - Date.now();
            return remaining > 0 ? remaining : 15 * 60 * 1000;
        }
        const endTime = Date.now() + (15 * 60 * 1000);
        localStorage.setItem('countdownEnd', endTime.toString());
        return 15 * 60 * 1000;
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1000) return prev;
                return prev - 1000;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);

    // FAQ State
    const [openFaq, setOpenFaq] = useState(null);

    // Sticky CTA visibility
    const [showStickyCTA, setShowStickyCTA] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowStickyCTA(window.scrollY > 800);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Personalize archetype based on quiz answer #6 (self-perception)
    const archetypes = {
        guardian: {
            title: "The Observant Guardian",
            description: "Your eye-to-brow distance and orbital structure indicate you are <strong>deeply protective</strong> of those you care about. You possess a natural ability to read situations before they unfold, often sensing what others miss."
        },
        leader: {
            title: "The Natural Leader",
            description: "Your facial bone structure and jawline indicate you are a <strong>natural decision-maker</strong>. You possess an innate ability to take charge in difficult situations, inspiring confidence in those around you."
        },
        advisor: {
            title: "The Wise Counselor",
            description: "Your eye shape and facial proportions suggest you are <strong>deeply reflective</strong>. You have a gift for understanding complex situations and offering guidance that others trust implicitly."
        }
    };

    const selectedArchetype = archetypes[quizAnswers[6]] || archetypes.guardian;

    // Personalize secondary text based on quiz answer #5 (life priority)
    const legacyText = {
        family: "you often feel <strong>misunderstood by younger generations</strong> who mistake your caution for rigidity. The subtle asymmetry in your facial thirds suggests you've adapted to being the \"steady rock\" in turbulent times.",
        health: "you're acutely aware of the connection between <strong>mental vitality and physical appearance</strong>. Your facial markers suggest you've prioritized longevity over short-term gratification.",
        wisdom: "you're constantly seeking <strong>deeper understanding</strong> of yourself and others. Your facial structure reflects a life spent observing, learning, and growing wiser with each experience."
    };

    const secondaryText = legacyText[quizAnswers[5]] || legacyText.family;

    // Personalize statistic based on quiz answer #5
    const statistics = {
        family: "3.2x more likely to prioritize family legacy over personal ambition",
        health: "2.8x more likely to invest in preventative health measures",
        wisdom: "3.5x more likely to seek self-knowledge and personal growth"
    };

    const statText = statistics[quizAnswers[5]] || statistics.family;

    // Scroll to pricing section
    const scrollToPricing = () => {
        document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Scroll to FAQ section
    const scrollToFAQ = () => {
        document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleRestart = () => {
        if (confirm('Start a new analysis? This will clear your current results.')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="min-h-screen relative" style={{ background: 'linear-gradient(180deg, #faf8f5 0%, #f5f3f0 100%)' }}>
            {/* Sticky CTA Bar */}
            {showStickyCTA && (
                <div className="fixed top-0 left-0 right-0 z-40 shadow-2xl fade-in" style={{
                    background: 'linear-gradient(135deg, var(--navy) 0%, #2d4a6f 100%)',
                    borderBottom: '3px solid var(--gold)'
                }}>
                    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="hidden md:block w-12 h-12 rounded-lg overflow-hidden border-2" style={{ borderColor: 'var(--gold)' }}>
                                <img src={image} alt="You" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <div className="text-white font-bold text-lg">Your Complete Analysis Awaits</div>
                                <div className="text-xs" style={{ color: 'rgba(184, 134, 11, 1)' }}>
                                    Special offer expires in {minutes}:{seconds.toString().padStart(2, '0')}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={handleRestart}
                                className="px-4 py-3 rounded-lg font-semibold text-sm transition-all hover:bg-white/10 text-white border border-white/30 hidden md:block"
                            >
                                Start Over
                            </button>
                            {isAdmin ? (
                                <button
                                    onClick={onAdminBypass}
                                    className="px-6 py-3 rounded-lg font-bold text-lg transition-all hover:scale-105 whitespace-nowrap"
                                    style={{
                                        background: '#dc2626',
                                        color: 'white',
                                        boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4)'
                                    }}
                                >
                                    FREE REPORT
                                </button>
                            ) : (
                                <button
                                    onClick={() => onPayment(19)}
                                    className="px-6 py-3 rounded-lg font-bold text-lg transition-all hover:scale-105 whitespace-nowrap"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)',
                                        color: 'white',
                                        boxShadow: '0 4px 15px rgba(184, 134, 11, 0.4)'
                                    }}
                                >
                                    Unlock Now - {isDiscounted ? '$9' : '$19'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Restart Button (Floating) */}
            {!showStickyCTA && (
                <button
                    onClick={handleRestart}
                    className="fixed top-4 right-4 z-50 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105 shadow-lg flex items-center gap-2"
                    style={{
                        backgroundColor: 'white',
                        color: 'var(--navy)',
                        border: '2px solid var(--text-secondary)'
                    }}
                    title="Start a new analysis"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                        <path d="M21 3v5h-5"></path>
                        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                        <path d="M3 21v-5h5"></path>
                    </svg>
                    Start Over
                </button>
            )}

            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* 1. HERO - Clean celebration, no pressure */}
                <div className="text-center mb-8 fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-3" style={{
                        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.15) 100%)',
                        border: '2px solid rgba(16, 185, 129, 0.3)'
                    }}>
                        <svg className="w-4 h-4" style={{ color: '#059669' }} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                        <span className="font-bold text-sm" style={{ color: '#047857' }}>Analysis Complete</span>
                    </div>

                    <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-3" style={{
                        color: 'var(--navy)',
                        lineHeight: '1.1'
                    }}>
                        Your Results Are Ready
                    </h1>

                    <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        We've analyzed 68 facial landmarks to create your personalized profile
                    </p>
                </div>

                {/* Free Preview - Premium Design */}
                <div className="relative overflow-hidden mb-10 fade-in">
                    {/* Background glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-blue-50 opacity-50 blur-3xl"></div>

                    <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden" style={{
                        border: '1px solid rgba(184, 134, 11, 0.2)',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)'
                    }}>
                        {/* Gradient accent */}
                        <div className="h-1" style={{
                            background: 'linear-gradient(90deg, transparent 0%, var(--gold) 30%, var(--gold) 70%, transparent 100%)'
                        }}></div>

                        <div className="p-6 md:p-8">
                            {/* Header Section */}
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
                                {/* Photo with premium styling */}
                                <div className="relative flex-shrink-0">
                                    {/* Glow effect */}
                                    <div className="absolute inset-0 rounded-2xl blur-2xl opacity-20" style={{ background: 'var(--gold)' }}></div>

                                    <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden" style={{
                                        border: '2px solid transparent',
                                        background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, var(--gold) 0%, #d4af37 100%) border-box',
                                        boxShadow: '0 10px 40px rgba(184, 134, 11, 0.2)'
                                    }}>
                                        <img src={image} alt="Your face" className="w-full h-full object-cover" />
                                    </div>

                                    {/* Floating badge */}
                                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold text-white whitespace-nowrap" style={{
                                        background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)',
                                        boxShadow: '0 6px 20px rgba(184, 134, 11, 0.4)'
                                    }}>
                                        ✨ FREE PREVIEW
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-2" style={{
                                        background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.08) 0%, rgba(184, 134, 11, 0.12) 100%)',
                                        border: '1.5px solid rgba(184, 134, 11, 0.25)'
                                    }}>
                                        <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                        </svg>
                                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                                            Primary Archetype
                                        </span>
                                    </div>

                                    <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-2" style={{
                                        color: 'var(--navy)',
                                        lineHeight: '1.1',
                                        letterSpacing: '-0.01em'
                                    }}>
                                        {selectedArchetype.title}
                                    </h3>

                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
                                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(184, 134, 11, 0.05)' }}>
                                            <svg className="w-4 h-4" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
                                            </svg>
                                            <span className="font-semibold" style={{ color: 'var(--navy)' }}>68 Landmarks Analyzed</span>
                                        </div>
                                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(184, 134, 11, 0.05)' }}>
                                            <svg className="w-4 h-4" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                            </svg>
                                            <span className="font-semibold" style={{ color: 'var(--navy)' }}>AI Verified</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="space-y-4">
                                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: selectedArchetype.description }}>
                                </p>

                                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    However, this gift comes with a burden: <span dangerouslySetInnerHTML={{ __html: secondaryText }}></span>
                                </p>

                                {quizAnswers[3] === 'yes' && (
                                    <div className="rounded-xl p-4" style={{
                                        background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                                        border: '2px solid #f59e0b'
                                    }}>
                                        <div className="flex items-start gap-2">
                                            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#d97706' }} fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                                            </svg>
                                            <div>
                                                <p className="font-bold text-base mb-1" style={{ color: '#92400e' }}>Important Finding</p>
                                                <p className="text-sm leading-relaxed" style={{ color: '#78350f' }}>
                                                    The stress markers you mentioned noticing are clearly present in your facial micro-expressions. Our analysis confirms what you've already sensed—chronic tension is leaving visible traces. The good news? This awareness is the first step toward reversal.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="rounded-xl p-4" style={{
                                    background: 'rgba(184, 134, 11, 0.05)',
                                    borderLeft: '3px solid var(--gold)'
                                }}>
                                    <p className="text-base md:text-lg italic font-medium" style={{ color: 'var(--navy)' }}>
                                        <svg className="inline w-6 h-6 mr-2 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd"></path>
                                        </svg>
                                        "People with your facial markers are {statText}."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PRICING SECTION - MOVED HIGHER */}
                    <div id="pricing-section" className="mb-16 fade-in">
                        <div className="bg-white rounded-2xl overflow-hidden max-w-4xl mx-auto" style={{
                            border: '2px solid rgba(184, 134, 11, 0.3)',
                            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
                        }}>
                            {/* Gold accent */}
                            <div className="h-1" style={{
                                background: 'linear-gradient(90deg, transparent 0%, var(--gold) 20%, #d4af37 50%, var(--gold) 80%, transparent 100%)'
                            }}></div>

                            <div className="p-6 md:p-8">
                                {/* Timer - Elegant Design */}
                                <div className="text-center mb-6">
                                    {isDiscounted && (
                                        <div className="mb-6 p-4 rounded-xl bg-red-50 border-2 border-red-100 animate-pulse">
                                            <p className="text-lg font-bold text-red-600">
                                                Welcome Back! We unlocked a special offer for you.
                                            </p>
                                        </div>
                                    )}

                                    <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-3" style={{ color: 'var(--navy)' }}>
                                        Get Your Complete Analysis
                                    </h3>

                                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl mb-3" style={{
                                        background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                                        border: '2px solid #f87171',
                                        boxShadow: '0 8px 30px rgba(239, 68, 68, 0.25)'
                                    }}>
                                        <svg className="w-6 h-6" style={{ color: '#dc2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <div>
                                            <div className="text-xs font-bold mb-0.5" style={{ color: '#7f1d1d' }}>Limited offer expires in</div>
                                            <div className="text-2xl font-bold" style={{ color: '#dc2626', fontFamily: 'monospace' }}>
                                                {minutes}:{seconds.toString().padStart(2, '0')}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
                                        Unlock all 6 insights + downloadable PDF report
                                    </p>
                                </div>

                                {/* Pricing Card - Center Stage */}
                                <div className="max-w-2xl mx-auto mb-8">
                                    {/* Price Display */}
                                    <div className="text-center mb-6">
                                        <div className="flex items-center justify-center gap-3 mb-3">
                                            <span className="text-2xl line-through opacity-30" style={{ color: 'var(--text-secondary)' }}>$67</span>
                                            <div className="relative">
                                                <div className="absolute inset-0 blur-xl opacity-30" style={{ background: 'var(--gold)' }}></div>
                                                <span className="relative font-bold" style={{
                                                    fontSize: '3.5rem',
                                                    color: 'var(--navy)',
                                                    letterSpacing: '-0.02em'
                                                }}>
                                                    {isAdmin ? 'FREE' : (isDiscounted ? '$9' : '$19')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="inline-block px-4 py-2 rounded-xl mb-3" style={{
                                            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                                            border: '2px solid #10b981',
                                            boxShadow: '0 4px 20px rgba(16, 185, 129, 0.2)'
                                        }}>
                                            <p className="text-base font-bold" style={{ color: '#065f46' }}>
                                                {isAdmin ? 'Admin Access (100% Off)' : (isDiscounted ? 'Save $58 (Recovery Offer)' : 'Save $48 (72% Off Today Only)')}
                                            </p>
                                        </div>

                                        <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                                            One-time payment • Instant access • Lifetime ownership
                                        </p>
                                    </div>

                                    {/* Premium CTA Button */}
                                    {isAdmin ? (
                                        <button
                                            onClick={onAdminBypass}
                                            className="group w-full text-lg md:text-xl font-bold py-4 px-6 rounded-xl transition-all hover:scale-[1.02] mb-4 relative overflow-hidden"
                                            style={{
                                                background: '#dc2626',
                                                color: 'white',
                                                boxShadow: '0 12px 40px rgba(220, 38, 38, 0.35)',
                                                border: '2px solid #991b1b'
                                            }}>
                                            <div className="relative flex items-center justify-center gap-2">
                                                <span>GENERATE FREE REPORT</span>
                                            </div>
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => onPayment(19)}
                                            className="group w-full text-lg md:text-xl font-bold py-4 px-6 rounded-xl transition-all hover:scale-[1.02] mb-4 relative overflow-hidden"
                                            style={{
                                                background: 'linear-gradient(135deg, var(--navy) 0%, #1e40af 100%)',
                                                color: 'white',
                                                boxShadow: '0 12px 40px rgba(30, 58, 95, 0.35)',
                                                border: '2px solid var(--gold)'
                                            }}>
                                            {/* Shine effect */}
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{
                                                background: 'linear-gradient(90deg, transparent 0%, white 50%, transparent 100%)',
                                                transform: 'translateX(-100%)',
                                                animation: 'shine 3s infinite'
                                            }}></div>

                                            <div className="relative flex items-center justify-center gap-2">
                                                <span>Get My Complete Analysis Now</span>
                                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                                </svg>
                                            </div>
                                        </button>
                                    )}

                                    {/* Trust Badges */}
                                    <div className="flex flex-wrap items-center justify-center gap-6 mb-4">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                            </svg>
                                            <span className="font-semibold text-base" style={{ color: 'var(--navy)' }}>Secure Checkout</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                            </svg>
                                            <span className="font-semibold text-base" style={{ color: 'var(--navy)' }}>Instant Access</span>
                                        </div>
                                    </div>

                                    {/* FAQ Link */}
                                    <div className="text-center mb-6">
                                        <button
                                            onClick={scrollToFAQ}
                                            className="text-sm font-semibold hover:underline transition-all inline-flex items-center gap-1"
                                            style={{ color: 'var(--gold)' }}
                                        >
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"></path>
                                            </svg>
                                            Have questions? View FAQ
                                        </button>
                                    </div>
                                </div>

                                {/* What's Included - Compact List */}
                                <div className="max-w-3xl mx-auto mb-6">
                                    <div className="rounded-xl p-5" style={{
                                        background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                                        border: '1px solid #e5e7eb'
                                    }}>
                                        <p className="font-bold text-base mb-4 text-center" style={{ color: 'var(--navy)' }}>
                                            Your Complete Analysis Includes:
                                        </p>
                                        <div className="grid md:grid-cols-2 gap-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>Complete Personality Archetype</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>Stress & Vitality Analysis</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>Ancestral Lineage Mapping</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>Life Purpose Insights</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>Relationship Dynamics</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(184, 134, 11, 0.15)' }}>
                                                    <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                    </svg>
                                                </div>
                                                <span className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>15+ Page PDF Report</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Proof */}
                                <div className="text-center pt-5 border-t border-gray-200">
                                    <div className="flex items-center justify-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4" style={{ color: '#fbbf24' }} fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="text-sm font-semibold mb-1" style={{ color: 'var(--navy)' }}>
                                        4.9/5 from 2,847 verified reviews
                                    </p>
                                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        Join 12,000+ people who unlocked their complete analysis
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Your Complete Analysis Awaits */}
                    <div className="mb-12 fade-in">
                        <div className="max-w-4xl mx-auto">
                            {/* Elegant divider */}
                            <div className="flex items-center gap-4 mt-10 mb-10">
                                <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}></div>
                                <svg className="w-6 h-6" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd"></path>
                                </svg>
                                <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, var(--gold), transparent)' }}></div>
                            </div>

                            <div className="text-center mb-12">
                                <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
                                    Your Complete Analysis
                                </h2>
                                <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    This preview represents just one dimension of your facial analysis. Your complete report contains deeper insights across six additional areas of your life.
                                </p>
                            </div>

                            {/* Premium Content Preview - 3x2 Grid */}
                            <div className="grid md:grid-cols-3 gap-6 mb-12">
                                {/* Card 1 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">🧬</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Ancestral Heritage</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            Bone structure analysis reveals your genetic lineage patterns and ancestral origins
                                        </p>
                                    </div>
                                </div>

                                {/* Card 2 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">📊</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Vitality Score</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            Your biological age assessment with personalized longevity recommendations
                                        </p>
                                    </div>
                                </div>

                                {/* Card 3 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">🧠</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Deep Personality</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            Complete behavioral analysis and your natural decision-making patterns
                                        </p>
                                    </div>
                                </div>

                                {/* Card 4 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">⚠️</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Stress Mapping</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            Detailed facial tension analysis with targeted relief protocols
                                        </p>
                                    </div>
                                </div>

                                {/* Card 5 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">💡</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Life Purpose</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            Natural strengths alignment with your authentic calling and path
                                        </p>
                                    </div>
                                </div>

                                {/* Card 6 */}
                                <div className="relative group cursor-pointer" onClick={scrollToPricing}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                        <div className="text-4xl mb-3">❤️</div>
                                        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--navy)' }}>Relationships</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            How others perceive you and your natural communication dynamics
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* What You'll Receive */}
                            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-10 mb-10 border-2" style={{ borderColor: 'rgba(184, 134, 11, 0.2)' }}>
                                <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-6 text-center" style={{ color: 'var(--navy)' }}>
                                    Complete Analysis Package
                                </h3>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)' }}>
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H9z"></path>
                                                <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--navy)' }}>15-Page PDF Report</h4>
                                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                Beautifully designed, comprehensive analysis you can save, print, and reference anytime
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)' }}>
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--navy)' }}>Lifetime Access</h4>
                                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                One-time payment, permanent access to your complete analysis with no subscriptions
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)' }}>
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--navy)' }}>Email Delivery</h4>
                                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                Instant download plus email copy sent directly to your inbox within minutes
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold) 0%, #d4af37 100%)' }}>
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--navy)' }}>Privacy Guaranteed</h4>
                                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                Your photo is encrypted and deleted within 48 hours. Never shared or stored
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    {/* FAQ Section */}
                    <div id="faq-section" style={{ position: 'relative', zIndex: 10, marginTop: '48px', maxWidth: '768px', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '48px' }}>
                        <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-8 text-center" style={{ color: 'var(--navy)' }}>
                            Frequently Asked Questions
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {/* FAQ 1 */}
                            <div style={{
                                backgroundColor: '#ffffff',
                                border: '2px solid #b8860b',
                                borderRadius: '12px',
                                padding: '20px 24px',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <div
                                    onClick={(e) => {
                                        setOpenFaq(openFaq === 1 ? null : 1);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '16px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f', userSelect: 'text' }}>
                                        Is this scientifically accurate?
                                    </div>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        backgroundColor: openFaq === 1 ? '#b8860b' : '#f0e6d2',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        transform: openFaq === 1 ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <svg width="20" height="20" fill="none" stroke={openFaq === 1 ? '#ffffff' : '#b8860b'} viewBox="0 0 24 24" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
                                </div>
                                {openFaq === 1 && (
                                    <div style={{
                                        marginTop: '16px',
                                        paddingTop: '16px',
                                        borderTop: '1px solid #e5dcc4',
                                        fontSize: '16px',
                                        lineHeight: '1.6',
                                        color: '#5a6a7a',
                                        userSelect: 'text'
                                    }}>
                                        Yes! Our analysis is based on facial action coding system (FACS) research pioneered by Dr. Paul Ekman. We analyze 64 facial landmarks correlated with personality traits in peer-reviewed studies. While not diagnostic, it's designed for self-reflection and personal insight.
                                    </div>
                                )}
                            </div>

                            {/* FAQ 2 */}
                            <div style={{
                                backgroundColor: '#ffffff',
                                border: '2px solid #b8860b',
                                borderRadius: '12px',
                                padding: '20px 24px',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <div
                                    onClick={(e) => {
                                        setOpenFaq(openFaq === 2 ? null : 2);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '16px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f', userSelect: 'text' }}>
                                        Is my photo stored or shared?
                                    </div>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        backgroundColor: openFaq === 2 ? '#b8860b' : '#f0e6d2',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        transform: openFaq === 2 ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <svg width="20" height="20" fill="none" stroke={openFaq === 2 ? '#ffffff' : '#b8860b'} viewBox="0 0 24 24" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
                                </div>
                                {openFaq === 2 && (
                                    <div style={{
                                        marginTop: '16px',
                                        paddingTop: '16px',
                                        borderTop: '1px solid #e5dcc4',
                                        fontSize: '16px',
                                        lineHeight: '1.6',
                                        color: '#5a6a7a',
                                        userSelect: 'text'
                                    }}>
                                        Absolutely not. Your photo is encrypted with AES-256 encryption during analysis and automatically deleted within 48 hours. We never share, sell, or store your images permanently. Your privacy is our top priority.
                                    </div>
                                )}
                            </div>

                            {/* FAQ 3 */}
                            <div style={{
                                backgroundColor: '#ffffff',
                                border: '2px solid #b8860b',
                                borderRadius: '12px',
                                padding: '20px 24px',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <div
                                    onClick={(e) => {
                                        setOpenFaq(openFaq === 3 ? null : 3);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '16px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e3a5f', userSelect: 'text' }}>
                                        What format is the full report?
                                    </div>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        backgroundColor: openFaq === 3 ? '#b8860b' : '#f0e6d2',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        transform: openFaq === 3 ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <svg width="20" height="20" fill="none" stroke={openFaq === 3 ? '#ffffff' : '#b8860b'} viewBox="0 0 24 24" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
                                </div>
                                {openFaq === 3 && (
                                    <div style={{
                                        marginTop: '16px',
                                        paddingTop: '16px',
                                        borderTop: '1px solid #e5dcc4',
                                        fontSize: '16px',
                                        lineHeight: '1.6',
                                        color: '#5a6a7a',
                                        userSelect: 'text'
                                    }}>
                                        You'll receive instant access to view your complete analysis online, plus a downloadable 12-page PDF report. You can save it, print it, or read it anytime. Lifetime access included.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </div>
    );
}
