// Footer.js - Shared Footer Component
export default function Footer() {
    return (
        <footer style={{
            backgroundColor: 'transparent',
            color: '#1e3a5f',
            padding: '40px 16px',
            marginTop: 'auto',
            borderTop: '1px solid rgba(0,0,0,0.05)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                textAlign: 'center'
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '24px',
                        fontSize: '13px',
                        fontWeight: '500'
                    }}>
                        <a
                            href="/privacy-policy.html"
                            style={{
                                color: '#64748b',
                                textDecoration: 'none',
                                transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#1e3a5f'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="/terms-of-service.html"
                            style={{
                                color: '#64748b',
                                textDecoration: 'none',
                                transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#1e3a5f'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                        >
                            Terms of Service
                        </a>
                    </div>
                    <p style={{
                        color: '#94a3b8',
                        fontSize: '12px',
                        margin: 0
                    }}>
                        &copy; {new Date().getFullYear()} Facialysis. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
