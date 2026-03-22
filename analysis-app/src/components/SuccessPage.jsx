import { useEffect, useState } from 'react';
import Footer from './Footer';
import { generatePDFReport, getArchetype, optimizeImage, validatePDFData } from '../pdf/pdfGenerator';

// SuccessPage.js - Step 5: Post-Purchase Success Component
export default function SuccessPage({ quizAnswers }) {
    const [pdfGenerating, setPdfGenerating] = useState(false);
    const [pdfProgress, setPdfProgress] = useState('');
    const [emailSent, setEmailSent] = useState(false);
    const [userEmailAddress, setUserEmailAddress] = useState('');

    const archetypes = {
        guardian: "The Observant Guardian",
        leader: "The Natural Leader",
        advisor: "The Wise Counselor"
    };

    const archetype = archetypes[quizAnswers[6]] || archetypes.guardian;

    // Fire Facebook Pixel Purchase event when SuccessPage loads
    useEffect(() => {
        setTimeout(() => {
            if (typeof window.fbq !== 'undefined') {
                window.fbq('track', 'Purchase', {
                    value: 19.00,
                    currency: 'USD'
                });
            }

            // Fire Klaviyo Purchase Event
            if (typeof window.klaviyo !== 'undefined') {
                window.klaviyo.push(['track', 'Placed Order', {
                    '$event_id': Date.now().toString(),
                    '$value': 19.00,
                    'ItemNames': ['Facialysis Analysis Report'],
                    'Items': [{
                        'Feature': 'Archetype Analysis',
                        'Quantity': 1,
                        'ItemPrice': 19.00,
                        'RowTotal': 19.00
                    }]
                }]);
            }
        }, 500);
    }, []);

    // Trigger PDF generation with template content only
    useEffect(() => {
        const generateReport = async () => {
            setPdfGenerating(true);
            setPdfProgress('Preparing your personalized report...');

            try {
                const userEmail = localStorage.getItem('userEmail');
                const uploadedImage = localStorage.getItem('uploadedImage');

                // Validate data (assumes validatePDFData is available globally)
                const validation = validatePDFData(quizAnswers, userEmail, uploadedImage);
                if (!validation.valid) {
                    console.error('Validation errors:', validation.errors);
                    setPdfProgress('Unable to generate report. Please contact support.');
                    return;
                }

                // Wait 2 seconds
                await new Promise(resolve => setTimeout(resolve, 2000));

                // Optimize image (assumes optimizeImage is available globally)
                setPdfProgress('Optimizing your photo...');
                const optimizedImage = await optimizeImage(uploadedImage);

                // Wait 1.5 seconds
                await new Promise(resolve => setTimeout(resolve, 1500));

                setPdfProgress('Analyzing your facial features...');
                // Wait 2 seconds
                await new Promise(resolve => setTimeout(resolve, 2000));

                setPdfProgress('Generating your report...');
                // Wait 1.5 seconds
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Generate PDF with template content only (assumes generatePDFReport is available globally)
                const result = await generatePDFReport(quizAnswers, userEmail, optimizedImage || uploadedImage);

                setPdfProgress('Sending report to your email...');
                // Wait for email
                await new Promise(resolve => setTimeout(resolve, 1000));

                setPdfGenerating(false);

                // Track purchase in Google Analytics
                const archetypeValue = getArchetype(quizAnswers[6]);
                if (typeof window.gtag !== 'undefined') {
                    window.gtag('event', 'purchase', {
                        transaction_id: Date.now().toString(),
                        value: 19.00,
                        currency: 'USD',
                        items: [{
                            item_name: 'Facialysis Analysis Report',
                            item_category: archetypeValue,
                            price: 19.00,
                            quantity: 1
                        }]
                    });
                }

                // Log purchase to server
                try {
                    await fetch('api/log-purchase.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: userEmail,
                            archetype: archetypeValue,
                            price: 19.00
                        })
                    });
                } catch (error) {
                    console.log('Server logging failed (non-critical):', error);
                }

                if (result.emailSent) {
                    setPdfProgress(`✓ Report downloaded and emailed to ${userEmail}!`);
                    setEmailSent(true);
                    setUserEmailAddress(userEmail);
                } else if (result.emailError) {
                    setPdfProgress('✓ Report downloaded! (Email delivery failed - check your Downloads folder)');
                } else {
                    setPdfProgress('✓ Your PDF report has been downloaded!');
                }
            } catch (error) {
                console.error('PDF generation failed:', error);
                setPdfProgress('Generation failed. Please try refreshing the page.');
                setPdfGenerating(false);
            }
        };

        setTimeout(generateReport, 1500);
    }, []);

    return (
        <div className="min-h-screen bg-white px-4 py-12 flex flex-col items-center justify-center">
            <div className="max-w-2xl w-full text-center fade-in">
                {/* Success Icon */}
                <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-6">
                        <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                    </div>
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1e293b' }}>
                        Thank You for Your Purchase!
                    </h1>
                    <p className="text-xl md:text-2xl mb-8" style={{ color: '#64748b' }}>
                        Your complete {archetype} analysis is being prepared
                    </p>

                    {/* PDF Generation Progress */}
                    {pdfGenerating && pdfProgress !== 'Report downloaded!' && (
                        <div className="inline-block px-6 py-3 rounded-full bg-blue-50 border-2 border-blue-200">
                            <p className="text-sm font-medium" style={{ color: '#3b82f6' }}>
                                {pdfProgress}
                            </p>
                        </div>
                    )}

                    {pdfProgress === 'Report downloaded!' && (
                        <div className="inline-block px-6 py-3 rounded-full bg-green-50 border-2 border-green-200">
                            <p className="text-sm font-medium" style={{ color: '#16a34a' }}>
                                ✓ Your PDF report has been downloaded!
                            </p>
                        </div>
                    )}

                    {/* Email Success Banner */}
                    {emailSent && (
                        <div className="mt-6 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-2xl p-6 shadow-lg fade-in">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                                </svg>
                                <h3 className="text-xl md:text-2xl font-bold" style={{ color: '#16a34a' }}>
                                    ✓ Report Sent to Your Email!
                                </h3>
                            </div>
                            <p className="text-base md:text-lg font-medium" style={{ color: '#475569' }}>
                                We've sent your complete Facialysis report to <span className="font-bold text-gold">{userEmailAddress}</span>
                            </p>
                            <p className="text-sm mt-2" style={{ color: '#64748b' }}>
                                Check your inbox (and spam folder) within the next 5 minutes
                            </p>
                        </div>
                    )}

                    {/* Manual Download Button */}
                    <button
                        onClick={async () => {
                            const userEmail = localStorage.getItem('userEmail');
                            const uploadedImage = localStorage.getItem('uploadedImage');
                            if (generatePDFReport) {
                                await generatePDFReport(quizAnswers, userEmail, uploadedImage, false);
                            }
                        }}
                        className="mt-6 px-8 py-4 rounded-xl font-bold text-lg text-white transition-all hover:scale-105 shadow-lg flex items-center gap-2 mx-auto relative overflow-hidden group"
                        style={{
                            background: 'linear-gradient(135deg, var(--navy) 0%, #1e40af 100%)',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        Download PDF Report
                    </button>
                </div>

                {/* What's Next */}
                <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-8 text-left">
                    <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-6" style={{ color: '#1e293b' }}>
                        What Happens Next:
                    </h2>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold">
                                1
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold mb-2" style={{ color: '#1e293b' }}>
                                    Check Your Email
                                </h3>
                                <p className="text-base md:text-lg" style={{ color: '#64748b' }}>
                                    Your receipt and download link will arrive within 5 minutes. Check your spam folder if you don't see it.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold">
                                2
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold mb-2" style={{ color: '#1e293b' }}>
                                    Download Your Report
                                </h3>
                                <p className="text-base md:text-lg" style={{ color: '#64748b' }}>
                                    Your personalized 12-page PDF report includes all unlocked insights, recommendations, and lifetime access.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold">
                                3
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold mb-2" style={{ color: '#1e293b' }}>
                                    Discover Your Full Analysis
                                </h3>
                                <p className="text-base md:text-lg" style={{ color: '#64748b' }}>
                                    Explore your stress markers, ancestral lineage, longevity score, and personalized recommendations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Support */}
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
                    <p className="text-base md:text-lg" style={{ color: '#475569' }}>
                        <strong>Need help?</strong> Contact us at <a href="mailto:info@facialysis.com" className="text-gold font-semibold hover:underline">info@facialysis.com</a>
                    </p>
                </div>

                {/* Share CTA */}
                <div className="text-center">
                    <p className="text-lg md:text-xl mb-4" style={{ color: '#64748b' }}>
                        Know someone who would benefit from their own analysis?
                    </p>
                    <button
                        onClick={() => {
                            if (navigator.share) {
                                navigator.share({
                                    title: 'Facialysis Face Reading',
                                    text: 'I just discovered my personality archetype through face reading!',
                                    url: window.location.origin
                                });
                            }
                        }}
                        className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
                        style={{
                            backgroundColor: '#f1f5f9',
                            color: '#1e293b',
                            border: '2px solid #c0a062'
                        }}
                    >
                        Share Facialysis
                    </button>
                </div>
            </div>

            <Footer />


        </div>
    );
}

