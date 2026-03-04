import React from 'react'

const TrendingData = ({name, symbol, score, market_cap, image, id}) => {
    return (
        <div className="trending-row">
            <div className="coin-info">
                <img src={image} alt={name} className="coin-img" />
                <div className="coin-name-group">
                    <span className="coin-name">{name}</span>
                    <span className="coin-symbol">{symbol.toUpperCase()}</span>
                </div>
            </div>
            <span className="coin-score">{score}</span>
            <span className="coin-rank">Rank #{market_cap}</span>

            <style jsx>{`
                .trending-row {
                    display: grid;
                    grid-template-columns: 2.5fr 1fr 1fr;
                    padding: 1.25rem 1.5rem;
                    align-items: center;
                    border-bottom: 1px solid var(--glass-border);
                    transition: background-color 0.2s ease;
                }
                .trending-row:hover {
                    background-color: var(--glass-bg);
                }
                .coin-info {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .coin-img {
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                }
                .coin-name-group {
                    display: flex;
                    flex-direction: column;
                }
                .coin-name {
                    color: var(--text-primary);
                    font-weight: 600;
                    font-size: 0.95rem;
                }
                .coin-symbol {
                    color: var(--text-secondary);
                    font-size: 0.75rem;
                }
                .coin-score {
                    font-weight: 500;
                    color: var(--accent-blue);
                }
                .coin-rank {
                    color: var(--text-secondary);
                    font-size: 0.85rem;
                    text-align: right;
                }
                
                @media (max-width: 480px) {
                    .trending-row {
                        grid-template-columns: 1.5fr 1fr 1fr;
                        padding: 1rem;
                    }
                    .coin-name { font-size: 0.85rem; }
                }
            `}</style>
        </div>
    )
}

export default TrendingData
