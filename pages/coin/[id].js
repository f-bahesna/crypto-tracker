import Layout from '../../components/Layout'
import Link from 'next/link'

const Coin = ({coin}) => {
    if (!coin || coin.error) {
        return (
            <Layout title="Error">
                <div className="error-page">
                    <h1>Oops! Something went wrong.</h1>
                    <p>We couldn't fetch the data for this coin. Please try again later.</p>
                    <Link href="/" className="back-link">Back to Markets</Link>
                </div>
                <style jsx>{`
                    .error-page { text-align: center; padding: 4rem 2rem; }
                    .back-link { color: var(--accent-blue); text-decoration: underline; margin-top: 1rem; display: block; }
                `}</style>
            </Layout>
        );
    }

    const { market_data, image, name, symbol, market_cap_rank } = coin;

    return (
        <Layout title={name}>
            <div className="coin-page-container">
                <Link href="/" className="back-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                        Back to Markets
                </Link>

                <div className="coin-detail-header">
                    <div className="coin-identity">
                        {image?.large && <img src={image.large} alt={name} className="coin-large-img" />}
                        <div className="coin-titles">
                            <span className="coin-rank-badge">Rank #{market_cap_rank || 'N/A'}</span>
                            <h1 className="coin-h1">{name} <span className="symbol-dim">{symbol?.toUpperCase()}</span></h1>
                        </div>
                    </div>
                    <div className="coin-price-block">
                        <div className="price-main">IDR {market_data?.current_price?.idr?.toLocaleString() || '0'}</div>
                        <div className={`price-change ${market_data?.price_change_percentage_24h < 0 ? 'text-fall' : 'text-rise'}`}>
                            {market_data?.price_change_percentage_24h > 0 ? '+' : ''}
                            {market_data?.price_change_percentage_24h?.toFixed(2) || '0.00'}% (24h)
                        </div>
                    </div>
                </div>

                <div className="coin-stats-grid">
                    <div className="stat-card glass-card">
                        <span className="stat-label">Market Cap</span>
                        <span className="stat-value">IDR {market_data?.market_cap?.idr?.toLocaleString() || 'N/A'}</span>
                    </div>
                    <div className="stat-card glass-card">
                        <span className="stat-label">24h Volume</span>
                        <span className="stat-value">IDR {market_data?.total_volume?.idr?.toLocaleString() || 'N/A'}</span>
                    </div>
                    <div className="stat-card glass-card">
                        <span className="stat-label">Circulating Supply</span>
                        <span className="stat-value">{market_data?.circulating_supply?.toLocaleString() || 'N/A'} {symbol?.toUpperCase()}</span>
                    </div>
                    <div className="stat-card glass-card">
                        <span className="stat-label">All Time High</span>
                        <span className="stat-value text-accent">IDR {market_data?.ath?.idr?.toLocaleString() || 'N/A'}</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .coin-page-container {
                    padding: 2rem 0;
                }
                .back-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                    margin-bottom: 2rem;
                    transition: color 0.2s ease;
                }
                .back-link:hover { color: var(--accent-blue); }
                
                .coin-detail-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    margin-bottom: 3rem;
                    padding-bottom: 2rem;
                    border-bottom: 1px solid var(--glass-border);
                }
                .coin-identity {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }
                .coin-large-img {
                    width: 64px;
                    height: 64px;
                }
                .coin-titles {
                    display: flex;
                    flex-direction: column;
                    gap: 0.25rem;
                }
                .coin-rank-badge {
                    background: var(--glass-border);
                    padding: 0.2rem 0.6rem;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    color: var(--text-secondary);
                    width: fit-content;
                }
                .coin-h1 {
                    font-size: 2.25rem;
                    font-weight: 700;
                    margin: 0;
                }
                .symbol-dim {
                    color: var(--text-secondary);
                    font-weight: 400;
                    font-size: 1.25rem;
                }
                .coin-price-block {
                    text-align: right;
                }
                .price-main {
                    font-size: 2rem;
                    font-weight: 700;
                }
                .price-change {
                    font-weight: 600;
                    margin-top: 0.25rem;
                }
                
                .coin-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 1.5rem;
                }
                .stat-card {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .stat-label {
                    color: var(--text-secondary);
                    font-size: 0.85rem;
                    font-weight: 500;
                }
                .stat-value {
                    font-size: 1.15rem;
                    font-weight: 600;
                }

                @media (max-width: 768px) {
                    .coin-detail-header {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 1.5rem;
                    }
                    .coin-price-block {
                        text-align: left;
                    }
                    .coin-h1 { font-size: 1.75rem; }
                    .price-main { font-size: 1.5rem; }
                }
            `}</style>
        </Layout>
    )
}

export default Coin

export async function getServerSideProps(context) {
    const {id} = context.query

    const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`)

    const data = await res.json()

    return {
        props:{
            coin:data
        }
    }
}
