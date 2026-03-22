"use client";

import Link from 'next/link';
import { useState } from 'react';

interface NavItemProps {
    href: string;
    children: React.ReactNode;
}

export default function NavItem({ href, children }: NavItemProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link 
            href={href} 
            style={{
                color: 'white',
                textDecoration: 'none',
                position: 'relative',
                padding: '5px 0',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
            <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: isHovered ? '100%' : '0%',
                height: '2px',
                backgroundColor: '#c6ff4a',
                transition: 'width 0.3s ease',
            }}></span>
        </Link>
    );
}