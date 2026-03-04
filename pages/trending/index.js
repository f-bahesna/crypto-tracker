import React from 'react'
import Layout from '../../components/Layout'
import TrendingData from '../../components/TrendingData'

const Trending = ({allTrending, error}) => {
    return (
        <Layout title="Trending Today">
            <div className="trending-page">
                <div className="page-header">
                    <h1 className="page-title">Trending Coins</h1>
                    <p className="page-subtitle">Most searched coins in the last 24 hours</p>
                </div>

                {error && (
                    <div className="error-notice">
                        <p>Unable to fetch trending data. Showing cached or empty results.</p>
                    </div>
                )}

                <div className="trending-grid glass-card">
                    <div className="grid-header">
                        <span># Name</span>
                        <span>Score</span>
                        <span style={{ textAlign: 'right' }}>Market Rank</span>
                    </div>
                    <div className="grid-body">
                        {(allTrending?.coins || []).map((trend, index) => (
                            <TrendingData 
                                key={trend.item.id}
                                id={trend.item.id}
                                name={trend.item.name}
                                symbol={trend.item.symbol}
                                image={trend.item.small}
                                score={trend.item.score}
                                market_cap={trend.item.market_cap_rank}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .trending-page {
                    padding: 2rem 0;
                }
                .page-header {
                    margin-bottom: 2rem;
                }
                .page-title {
                    font-size: 2rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                }
                .page-subtitle {
                    color: var(--text-secondary);
                    font-size: 1rem;
                }
                .trending-grid {
                    width: 100%;
                    overflow: hidden;
                }
                .grid-header {
                    display: grid;
                    grid-template-columns: 2.5fr 1fr 1fr;
                    padding: 1rem 1.5rem;
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: var(--text-secondary);
                    border-bottom: 1px solid var(--glass-border);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                .error-notice {
                    background: rgba(217, 123, 108, 0.1);
                    color: var(--fall-red);
                    padding: 1rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    border: 1px solid var(--fall-red);
                }
                @media (max-width: 480px) {
                    .grid-header {
                        grid-template-columns: 1.5fr 1fr 1fr;
                        padding: 1rem;
                        font-size: 0.75rem;
                    }
                }
            `}</style>
        </Layout>
    )
}

export default Trending

export const getServerSideProps = async () => {
    try {
        const res = await fetch('https://api.coingecko.com/api/v3/search/trending')
        if (!res.ok) throw new Error('API unstable');
        const allTrending = await res.json()

        return {
            props: {
                allTrending
            }
        }
    } catch (error) {
        return {
            props: {
                allTrending: { coins: [] },
                error: true
            }
        }
    }
}
