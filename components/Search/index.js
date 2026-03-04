import React from 'react'

const Search = ({...rest}) => {
    return (
        <div className="search-container">
            <div className="search-wrapper glass-card">
                <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input className="search-input" {...rest}/>
            </div>

            <style jsx>{`
                .search-container {
                    width: 100%;
                    max-width: 400px;
                    margin-bottom: 2rem;
                }
                .search-wrapper {
                    display: flex;
                    align-items: center;
                    padding: 0 1rem;
                    gap: 0.75rem;
                    transition: border-color 0.2s ease;
                }
                .search-wrapper:focus-within {
                    border-color: var(--accent-blue);
                }
                .search-icon {
                    color: var(--text-secondary);
                }
                .search-input {
                    background: transparent;
                    color: var(--text-primary);
                    border: none;
                    padding: 1rem 0;
                    outline: none;
                    width: 100%;
                    font-size: 0.95rem;
                    font-family: 'Inter', sans-serif;
                }
                .search-input::placeholder {
                    color: var(--text-secondary);
                    opacity: 0.7;
                }
                @media (max-width: 768px) {
                    .search-container {
                        max-width: 100%;
                    }
                }
            `}</style>
        </div>
    )
}

export default Search
