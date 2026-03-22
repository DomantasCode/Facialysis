// LockedResultCard.js - Reusable Locked Result Card Component
export default function LockedResultCard({ icon, title, preview }) {
    return (
        <div className="relative bg-white rounded-xl shadow-lg p-4 transition-all hover:shadow-xl" style={{
            border: '2px solid rgba(184, 134, 11, 0.2)',
            filter: 'blur(1.5px)',
            opacity: '0.7'
        }}>
            {/* Lock badge */}
            <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center" style={{
                background: 'rgba(184, 134, 11, 0.15)'
            }}>
                <svg className="w-3 h-3" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path>
                </svg>
            </div>

            {/* Icon */}
            <div className="text-3xl mb-2">{icon}</div>

            {/* Title */}
            <h4 className="font-bold text-base mb-2" style={{ color: 'var(--navy)' }}>
                {title}
            </h4>

            {/* Preview text */}
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {preview}
            </p>
        </div>
    );
}

