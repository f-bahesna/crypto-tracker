import React from 'react'
import Link from 'next/link'

export default function Exchanger({name, id, established, country, image, trust_score}){
    return (
        <Link href="/exchanger/[id]" as={`/exchanger/${id}`} style={{ textDecoration: 'none' }}>
                <div className="exchanger-card glass-card">
                    <div className="card-top">
                        <img src={image} alt={name} className="exchanger-img" />
                        <div className="exchanger-header">
                            <h2 className="exchanger-name">{name}</h2>
                            <span className="exchanger-country">{country || 'Global'}</span>
                        </div>
                    </div>
                    
                    <div className="card-details">
                        <div className="detail-item">
                            <span className="detail-label">Established</span>
                            <span className="detail-value">{established || 'N/A'}</span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">Trust Score</span>
                            <div className="trust-score-wrapper">
                                <span className={`trust-badge ${trust_score >= 8 ? 'high' : trust_score >= 5 ? 'medium' : 'low'}`}>
                                    {trust_score}/10
                                </span>
                            </div>
                        </div>
                    </div>

                    <style jsx>{`
                        .exchanger-card {
                            padding: 1.25rem;
                            display: flex;
                            flex-direction: column;
                            gap: 1.25rem;
                            transition: transform 0.2s ease, border-color 0.2s ease;
                            cursor: pointer;
                            color: var(--text-primary);
                        }
                        .exchanger-card:hover {
                            transform: translateY(-4px);
                            border-color: var(--accent-blue);
                        }
                        .card-top {
                            display: flex;
                            align-items: center;
                            gap: 1rem;
                        }
                        .exchanger-img {
                            width: 48px;
                            height: 48px;
                            border-radius: 8px;
                        }
                        .exchanger-header {
                            display: flex;
                            flex-direction: column;
                        }
                        .exchanger-name {
                            font-size: 1.15rem;
                            font-weight: 700;
                            margin: 0;
                        }
                        .exchanger-country {
                            font-size: 0.8rem;
                            color: var(--text-secondary);
                        }
                        .card-details {
                            display: grid;
                            grid-template-columns: 1fr 1fr;
                            gap: 1rem;
                            padding-top: 1rem;
                            border-top: 1px solid var(--glass-border);
                        }
                        .detail-item {
                            display: flex;
                            flex-direction: column;
                            gap: 0.25rem;
                        }
                        .detail-label {
                            font-size: 0.75rem;
                            color: var(--text-secondary);
                            text-transform: uppercase;
                            letter-spacing: 0.05em;
                        }
                        .detail-value {
                            font-weight: 600;
                            font-size: 0.95rem;
                        }
                        .trust-badge {
                            padding: 0.15rem 0.5rem;
                            border-radius: 4px;
                            font-size: 0.8rem;
                            font-weight: 700;
                        }
                        .trust-badge.high { background: rgba(111, 191, 115, 0.2); color: var(--rise-green); }
                        .trust-badge.medium { background: rgba(100, 181, 246, 0.2); color: var(--accent-blue); }
                        .trust-badge.low { background: rgba(217, 123, 108, 0.2); color: var(--fall-red); }
                    `}</style>
                </div>
        </Link>
    )
}

