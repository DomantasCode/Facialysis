import { useEffect, useState } from 'react';
import Footer from './Footer';

// QuizPage.js - Step 1: Quiz Page Component
export default function QuizPage({ currentQuestion, questions, onAnswer, onBack }) {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    const testimonials = [
        { name: "Margaret T.", age: 67, text: "I was shocked how accurate this was. It described feelings I've never shared with anyone.", rating: 5 },
        { name: "Robert M.", age: 58, text: "Finally, something that explains why I've always felt this way. Worth every penny.", rating: 5 },
        { name: "Patricia K.", age: 71, text: "My daughter said it described me perfectly. The stress markers were spot on.", rating: 5 },
        { name: "David L.", age: 62, text: "I've done personality tests before, but this felt different—more personal.", rating: 5 },
        { name: "Susan R.", age: 55, text: "The ancestral insights gave me chills. My mother had the same facial features.", rating: 5 }
    ];

    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Show progress incentive at midpoint
    const showIncentive = currentQuestion === 3;

    const handleRestart = () => {
        if (confirm('Restart the quiz? This will clear your progress.')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6" style={{ backgroundColor: 'var(--cream)' }}>
            {/* Back Button - Only show if not first question */}
            {currentQuestion > 0 && (
                <button
                    onClick={onBack}
                    className="fixed top-4 left-4 z-50 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105 shadow-lg flex items-center gap-2"
                    style={{
                        backgroundColor: 'white',
                        color: 'var(--navy)',
                        border: '2px solid var(--text-secondary)'
                    }}
                    title="Go back to previous question"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M15 18l-6-6 6-6"></path>
                    </svg>
                    Back
                </button>
            )}

            {/* Restart Button */}
            <button
                onClick={handleRestart}
                className="fixed top-4 right-4 z-50 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105 shadow-lg flex items-center gap-2"
                style={{
                    backgroundColor: 'white',
                    color: 'var(--navy)',
                    border: '2px solid var(--gold)'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--gold)';
                    e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = 'var(--navy)';
                }}
                title="Restart quiz from the beginning"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                    <path d="M21 3v5h-5"></path>
                    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                    <path d="M3 21v-5h5"></path>
                </svg>
                Restart
            </button>

            <div className="max-w-2xl w-full">
                <div className="text-center mb-6">
                    <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-2" style={{ color: 'var(--navy)' }}>
                        Facialysis
                    </h1>
                </div>

                {/* Progress Indicator */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-base md:text-lg font-semibold" style={{ color: 'var(--text-secondary)' }}>
                            Question {currentQuestion + 1} of {questions.length}
                        </span>
                        <span className="text-base md:text-lg font-bold" style={{ color: 'var(--gold)' }}>
                            {Math.round(progress)}%
                        </span>
                    </div>
                    <div className="rounded-full h-3 overflow-hidden" style={{ backgroundColor: '#e8dcc8' }}>
                        <div
                            className="h-full transition-all duration-500 rounded-full"
                            style={{ width: `${progress}%`, backgroundColor: 'var(--gold)' }}
                        ></div>
                    </div>
                </div>

                {/* Question */}
                <div className="text-center mb-8 quiz-question-enter">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4 leading-snug" style={{ color: 'var(--navy)' }}>
                        {question.question}
                    </h2>
                    {question.subtext && (
                        <p className="text-lg md:text-xl" style={{ color: 'var(--text-secondary)' }}>
                            {question.subtext}
                        </p>
                    )}
                </div>

                {/* Answer Options */}
                <div className="space-y-3 max-w-lg mx-auto">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => onAnswer(question.id, option.value)}
                            className="w-full py-4 px-6 text-lg md:text-xl font-semibold rounded-xl border-3 transition-all hover:scale-102 shadow-sm"
                            style={{
                                borderColor: 'var(--gold)',
                                borderWidth: '3px',
                                color: 'var(--navy)',
                                backgroundColor: 'white'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'var(--navy)';
                                e.currentTarget.style.color = 'white';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(30, 58, 95, 0.25)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'white';
                                e.currentTarget.style.color = 'var(--navy)';
                                e.currentTarget.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                {/* Progress Incentive at Midpoint */}
                {showIncentive && (
                    <div className="mt-6 text-center fade-in">
                        <div className="inline-block bg-green-50 border-2 border-green-200 rounded-xl px-5 py-3">
                            <p className="text-base md:text-lg font-semibold text-green-800">
                                You're halfway there!
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
}

