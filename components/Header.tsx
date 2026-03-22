'use client'

import './loginbutton.css';
import Link from 'next/link';
import NavItem from './NavbarItems';
import './Header.css';
import { useUser, useAuth, SignInButton, UserButton } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import PostJobModal from './PostJobModal';

export default function Header() {
    const { isSignedIn, user } = useUser();
    const { getToken } = useAuth();
    const [jwtToken, setJwtToken] = useState<string | null>(null);
    const [showPostJobModal, setShowPostJobModal] = useState(false);
    const [showSuccessToast, setShowSuccessToast] = useState(false);
    const firstName = user?.firstName;
    
    // Get JWT token when user is signed in
    useEffect(() => {
        const getJwt = async () => {
            if (isSignedIn) {
                const token = await getToken();
                setJwtToken(token);
                console.log('JWT Token:', token);
            }
        };
        getJwt();
    }, [isSignedIn, getToken]);

    return (
        <>
            <nav style={{
                width: '100%',
                padding: '22px 70px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'transparent',
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 100,
                backdropFilter: 'blur(10px)',
                backgroundColor: 'rgba(11, 15, 15, 0.8)',
            }}>
                <Link href="/" className="animated-logo">
                    {"Pathwise".split("").map((letter, index) => (
                        <span
                            key={index}
                            style={{ '--index': index } as React.CSSProperties}
                        >
                            {letter}
                        </span>
                    ))}
                </Link>

                <div style={{
                    display: 'flex',
                    gap: '40px',
                    fontSize: '16px'
                }}>
                    <NavItem href="/">Home</NavItem>
                    <NavItem href="/job">Jobs</NavItem>
                    <NavItem href="/about">About</NavItem>
                    <NavItem href="/profile">Profile</NavItem>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '15px',
                    paddingBottom: '17px',
                    alignItems: 'center'
                }}>
                    {isSignedIn && (
                        <button
                            onClick={() => setShowPostJobModal(true)}
                            style={{
                                padding: '10px 20px',
                                background: '#c6ff4a',
                                color: 'black',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                marginRight: '10px'
                            }}
                        >
                            + Post Job
                        </button>
                    )}
                    
                    {!isSignedIn ? (
                        <SignInButton mode="modal">
                            <button className="cssbuttons-io">
                                <span>
                                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 0h24v24H0z" fill="none"></path>
                                        <path
                                            d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414L24 12zM2.828 12l4.243 4.243-1.414 1.414L0 12l5.657-5.657L7.07 7.757 2.828 12zm6.96 9H7.66l6.552-18h2.128L9.788 21z"
                                            fill="currentColor"
                                        ></path>
                                    </svg>
                                    Login
                                </span>
                            </button>
                        </SignInButton>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            
                            
                           
                            <UserButton />
                        </div>
                    )}
                </div>
            </nav>

            {/* Post Job Modal */}
            {showPostJobModal && (
                <PostJobModal
                    onClose={() => setShowPostJobModal(false)}
                    onSuccess={() => {
                        setShowPostJobModal(false);
                        setShowSuccessToast(true);
                        setTimeout(() => setShowSuccessToast(false), 3000);
                    }}
                />
            )}

            {/* Success Toast */}
            {showSuccessToast && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    background: '#c6ff4a',
                    color: 'black',
                    padding: '16px 24px',
                    borderRadius: '12px',
                    zIndex: 1001,
                    animation: 'slideIn 0.3s ease',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '24px' }}>✅</span>
                        <div>
                            <div style={{ fontWeight: '600', marginBottom: '4px' }}>Job Posted Successfully!</div>
                            <div style={{ fontSize: '14px', opacity: 0.8 }}>Your job is now live.</div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `}</style>
        </>
    );
}