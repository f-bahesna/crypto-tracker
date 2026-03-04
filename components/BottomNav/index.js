import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const BottomNav = () => {
    const router = useRouter();
    const currentPath = router.pathname;

    const navItems = [
        { 
            label: 'Home', 
            path: '/', 
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            )
        },
        { 
            label: 'Exchanger', 
            path: '/exchanger', 
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                    <line x1="1" y1="10" x2="23" y2="10"></line>
                </svg>
            )
        },
        { 
            label: 'Trending', 
            path: '/trending', 
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
            )
        }
    ];

    return (
        <div className="bottom-nav-container">
            <div className="bottom-nav glass-card">
                {navItems.map((item) => (
                    <Link 
                        key={item.path} 
                        href={item.path}
                        className={`nav-item ${currentPath === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </Link>
                ))}
            </div>

            <style jsx>{`
                .bottom-nav-container {
                    position: fixed;
                    bottom: 1.5rem;
                    left: 0;
                    right: 0;
                    display: flex;
                    justify-content: center;
                    z-index: 1000;
                    pointer-events: none;
                }
                .bottom-nav {
                    display: flex;
                    padding: 0.5rem 1rem;
                    gap: 0.5rem;
                    pointer-events: auto;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
                }
                .nav-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    color: var(--text-secondary);
                    transition: all 0.2s ease;
                    gap: 0.25rem;
                }
                .nav-item:hover {
                    background: var(--glass-border);
                    color: var(--text-primary);
                }
                .nav-item.active {
                    color: var(--accent-blue);
                }
                .nav-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .nav-label {
                    font-size: 0.7rem;
                    font-weight: 500;
                }
                
                @media (min-width: 769px) {
                    .bottom-nav-container {
                        display: none;
                    }
                }
            `}</style>
        </div>
    )
}

export default BottomNav
