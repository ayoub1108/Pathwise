"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && email.includes('@')) {
            // Here you would typically send this to your API
            console.log('Newsletter signup:', email);
            setIsSubmitted(true);
            setEmail('');
            
            // Reset success message after 3 seconds
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    return (
        <footer style={{
            background: '#0f0f0f',
            borderTop: '1px solid #1b1b1b',
            padding: '60px 70px 30px',
            marginTop: '80px'
        }}>
            <style jsx>{`
                .subscribe-btn {
                    font-family: inherit;
                    font-size: 20px;
                    background: #c6ff4a;
                    color: black;
                    padding: 0.7em 1em;
                    padding-left: 0.9em;
                    display: flex;
                    align-items: center;
                    border: none;
                    border-radius: 16px;
                    overflow: hidden;
                    transition: all 0.2s;
                    cursor: pointer;
                    width: 100%;
                    justify-content: center;
                }

                .subscribe-btn span {
                    display: block;
                    margin-left: 0.3em;
                    transition: all 0.3s ease-in-out;
                }

                .subscribe-btn svg {
                    display: block;
                    transform-origin: center center;
                    transition: transform 0.3s ease-in-out;
                }

                .subscribe-btn:hover .svg-wrapper {
                    animation: fly-1 0.6s ease-in-out infinite alternate;
                }

                .subscribe-btn:hover svg {
                    transform: translateX(1.2em) rotate(45deg) scale(1.1);
                }

                .subscribe-btn:hover span {
                    transform: translateX(5em);
                }

                .subscribe-btn:active {
                    transform: scale(0.95);
                }

                @keyframes fly-1 {
                    from {
                        transform: translateY(0.1em);
                    }
                    to {
                        transform: translateY(-0.1em);
                    }
                }
            `}</style>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '40px',
                marginBottom: '40px'
            }}>
                {/* Company Info */}
                <div>
                    <h3 style={{
                        color: '#c6ff4a',
                        fontSize: '24px',
                        marginBottom: '15px'
                    }}>Pathwise</h3>
                    <p style={{ color: '#9ba3a3', lineHeight: '1.6', marginBottom: '20px' }}>
                        Connecting ambitious students with forward-thinking employers.
                        Real opportunities, real growth.
                    </p>
                   
                </div>
                
                {/* Quick Links */}
                <div>
                    <h4 style={{ 
                        color: 'white', 
                        marginBottom: '20px',
                        fontSize: '18px',
                        fontWeight: '600'
                    }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none' }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/jobs" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Browse Jobs</Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/companies" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Companies</Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/about" style={{ color: '#9ba3a3', textDecoration: 'none' }}>About Us</Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/contact" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Contact</Link>
                        </li>
                    </ul>
                </div>
                
                {/* Legal */}
                <div>
                    <h4 style={{ 
                        color: 'white', 
                        marginBottom: '20px',
                        fontSize: '18px',
                        fontWeight: '600'
                    }}>Legal</h4>
                    <ul style={{ listStyle: 'none' }}>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/privacy" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Privacy Policy</Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/terms" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Terms of Service</Link>
                        </li>
                        <li style={{ marginBottom: '12px' }}>
                            <Link href="/cookies" style={{ color: '#9ba3a3', textDecoration: 'none' }}>Cookie Policy</Link>
                        </li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 style={{ 
                        color: 'white', 
                        marginBottom: '20px',
                        fontSize: '18px',
                        fontWeight: '600'
                    }}>Stay Updated</h4>
                    <p style={{ color: '#9ba3a3', marginBottom: '15px', lineHeight: '1.6' }}>
                        Subscribe to our newsletter for the latest job opportunities and career tips.
                    </p>
                    
                    <form onSubmit={handleSubmit} style={{ marginBottom: '15px' }}>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px'
                        }}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    border: '1px solid #333',
                                    background: '#111',
                                    color: 'white',
                                    fontSize: '14px',
                                    outline: 'none',
                                    transition: 'border-color 0.3s ease'
                                }}
                                onFocus={(e) => e.currentTarget.style.borderColor = '#c6ff4a'}
                                onBlur={(e) => e.currentTarget.style.borderColor = '#333'}
                            />
                            
                            <button
                                type="submit"
                                className="subscribe-btn"
                            >
                                <div className="svg-wrapper-1">
                                    <div className="svg-wrapper">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            width="20"
                                            height="20"
                                        >
                                            <path fill="none" d="M0 0h24v24H0z"></path>
                                            <path
                                                fill="currentColor"
                                                d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                                            ></path>
                                        </svg>
                                    </div>
                                </div>
                                <span>Subscribe</span>
                            </button>
                        </div>
                    </form>

                    {/* Success Message */}
                    {isSubmitted && (
                        <div style={{
                            padding: '10px',
                            background: 'rgba(198, 255, 74, 0.1)',
                            border: '1px solid #c6ff4a',
                            borderRadius: '6px',
                            color: '#c6ff4a',
                            fontSize: '14px',
                            textAlign: 'center'
                        }}>
                            ✓ Thanks for subscribing!
                        </div>
                    )}

                    <p style={{ color: '#6b7272', fontSize: '12px', marginTop: '15px' }}>
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </div>
            
            {/* Bottom Bar */}
            <div style={{
                borderTop: '1px solid #1b1b1b',
                paddingTop: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px'
            }}>
                <p style={{ color: '#9ba3a3', fontSize: '14px' }}>
                    © {new Date().getFullYear()} Pathwise. All rights reserved.
                </p>
                
                <div style={{ display: 'flex', gap: '20px' }}>
                    <Link href="/privacy" style={{ color: '#9ba3a3', fontSize: '14px', textDecoration: 'none' }}>
                        Privacy
                    </Link>
                    <Link href="/terms" style={{ color: '#9ba3a3', fontSize: '14px', textDecoration: 'none' }}>
                        Terms
                    </Link>
                    <Link href="/cookies" style={{ color: '#9ba3a3', fontSize: '14px', textDecoration: 'none' }}>
                        Cookies
                    </Link>
                </div>
            </div>
        </footer>
    );
}