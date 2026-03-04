import React from 'react'
import Layout from '../../components/Layout'
import Link from 'next/link'

const ExchangerDetail = ({result}) => {
    if (!result || result.error) {
        return (
            <Layout title="Error">
                <div className="error-page">
                    <h1>Oops! Something went wrong.</h1>
                    <p>We couldn't fetch the data for this exchange. Please try again later.</p>
                    <Link href="/exchanger" className="back-link">Back to Exchanges</Link>
                </div>
                <style jsx>{`
                    .error-page { text-align: center; padding: 4rem 2rem; }
                    .back-link { color: var(--accent-blue); text-decoration: underline; margin-top: 1rem; display: block; }
                `}</style>
            </Layout>
        );
    }

    const { 
        name, image, country, year_established, url, trust_score, 
        trust_score_rank, trade_volume_24h_btc, facebook_url, reddit_url, tickers 
    } = result;

    return (
        <Layout title={name}>
            <div className="exchange-page-container">
                <Link href="/exchanger" className="back-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                        Back to Exchanges
                </Link>

                <div className="exchange-header">
                    <div className="exchange-identity">
                        <img src={image} alt={name} className="exchange-large-img" />
                        <div className="exchange-titles">
                            <span className="rank-badge">Rank #{trust_score_rank}</span>
                            <h1 className="exchange-h1">{name}</h1>
                            <p className="exchange-location">{country || 'Global'} • Established in {year_established || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="trust-block">
                        <div className="trust-score-label">Trust Score</div>
                        <div className={`trust-score-value ${trust_score >= 8 ? 'text-rise' : trust_score >= 5 ? 'text-accent' : 'text-fall'}`}>
                            {trust_score}/10
                        </div>
                    </div>
                </div>

                <div className="exchange-stats-grid">
                    <div className="stat-card glass-card">
                        <span className="stat-label">Volume (24h)</span>
                        <span className="stat-value">{trade_volume_24h_btc.toLocaleString()} BTC</span>
                    </div>
                    <div className="stat-card glass-card">
                        <span className="stat-label">Official Website</span>
                        {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="stat-link text-accent">{new URL(url).hostname}</a> : <span className="stat-value">N/A</span>}
                    </div>
                    <div className="stat-card glass-card">
                        <span className="stat-label">Social Media</span>
                        <div className="social-links">
                            {facebook_url && <a href={facebook_url} target="_blank" rel="noopener noreferrer" className="text-secondary">Facebook</a>}
                            {reddit_url && <a href={reddit_url} target="_blank" rel="noopener noreferrer" className="text-secondary">Reddit</a>}
                        </div>
                    </div>
                </div>

                <div className="tickers-section">
                    <h2 className="section-title">Top Trading Pairs</h2>
                    <div className="tickers-list glass-card">
                        {tickers.slice(0, 10).map((ti, index) => (
                            <div key={index} className="ticker-row">
                                <div className="ticker-pair">
                                    <span className="pair-text">{ti.base}/{ti.target}</span>
                                    <span className="market-text">{ti.market.name}</span>
                                </div>
                                <div className="ticker-status">
                                    <span className={`status-badge ${ti.trust_score === 'green' ? 'high' : 'low'}`}>
                                        {(ti.trust_score || 'N/A').toUpperCase()} SPREAD
                                    </span>
                                </div>
                                <div className="ticker-volume">
                                    <span className="vol-text">IDR {ti.converted_volume?.idr?.toLocaleString() || '0'}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .exchange-page-container {
                    padding: 2rem 0;
                }
                .back-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                    margin-bottom: 2.5rem;
                    transition: color 0.2s ease;
                }
                .back-link:hover { color: var(--accent-blue); }

                .exchange-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    margin-bottom: 3rem;
                    padding-bottom: 2rem;
                    border-bottom: 1px solid var(--glass-border);
                }
                .exchange-identity {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }
                .exchange-large-img {
                    width: 80px;
                    height: 80px;
                    border-radius: 12px;
                }
                .exchange-titles {
                    display: flex;
                    flex-direction: column;
                    gap: 0.35rem;
                }
                .rank-badge {
                    background: var(--glass-border);
                    padding: 0.2rem 0.6rem;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    color: var(--text-secondary);
                    width: fit-content;
                }
                .exchange-h1 {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin: 0;
                }
                .exchange-location {
                    color: var(--text-secondary);
                    font-size: 1rem;
                }
                .trust-block { text-align: right; }
                .trust-score-label { color: var(--text-secondary); font-size: 0.85rem; }
                .trust-score-value { font-size: 2.25rem; font-weight: 800; }

                .exchange-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 4rem;
                }
                .stat-card {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .stat-label { color: var(--text-secondary); font-size: 0.85rem; font-weight: 500; }
                .stat-value { font-size: 1.25rem; font-weight: 700; }
                .stat-link { font-weight: 600; text-decoration: underline; }
                .social-links { display: flex; gap: 1rem; }
                .social-links a:hover { color: var(--accent-blue); }

                .tickers-section { margin-top: 3rem; }
                .section-title { font-size: 1.5rem; font-weight: 700; margin-bottom: 1.5rem; }
                .tickers-list { overflow: hidden; }
                .ticker-row {
                    display: grid;
                    grid-template-columns: 2fr 1.5fr 2fr;
                    padding: 1.25rem 1.5rem;
                    align-items: center;
                    border-bottom: 1px solid var(--glass-border);
                }
                .ticker-row:last-child { border-bottom: none; }
                .ticker-pair { display: flex; flex-direction: column; }
                .pair-text { font-weight: 700; color: var(--text-primary); }
                .market-text { font-size: 0.75rem; color: var(--text-secondary); }
                .status-badge {
                    font-size: 0.7rem;
                    font-weight: 700;
                    padding: 0.2rem 0.5rem;
                    border-radius: 4px;
                    width: fit-content;
                }
                .status-badge.high { background: rgba(111, 191, 115, 0.1); color: var(--rise-green); }
                .status-badge.low { background: rgba(217, 123, 108, 0.1); color: var(--fall-red); }
                .ticker-volume { text-align: right; font-weight: 600; }

                @media (max-width: 768px) {
                    .exchange-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
                    .trust-block { text-align: left; }
                    .exchange-h1 { font-size: 2rem; }
                    .ticker-row { grid-template-columns: 1fr 1fr; gap: 1rem; }
                    .ticker-volume { display: none; }
                }
            `}</style>
        </Layout>
    )
}

export default ExchangerDetail

export async function getServerSideProps(context){
    const {id} = context.query
    const res = await fetch(`https://api.coingecko.com/api/v3/exchanges/${id}`)
    const result = await res.json()

    return {
        props: {
            result
        }
    }
}
