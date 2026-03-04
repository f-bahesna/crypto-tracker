import Link from 'next/link'

const Coins = ({rank, name, price, symbol, marketcap, volume, image, priceChange, id}) => {
    return (
        <Link href="/coin/[id]" as={`/coin/${id}`} className="coin-link">
                <div className="coin-row">
                    <span className="coin-rank">{rank}</span>
                    <div className="coin-info">
                        <img src={image} alt={name} className="coin-img"/>
                        <div className="coin-name-group">
                            <span className="coin-name">{name}</span>
                            <span className="coin-symbol">{symbol.toUpperCase()}</span>
                        </div>
                    </div>
                    <span className="coin-price">IDR {price.toLocaleString()}</span>
                    <span className={`coin-percent ${priceChange < 0 ? 'text-fall' : 'text-rise'}`}>
                        {priceChange > 0 ? '+' : ''}{priceChange.toFixed(2)}%
                    </span>
                    <span className="coin-volume">IDR {volume.toLocaleString()}</span>
                    <span className="coin-marketcap">IDR {marketcap.toLocaleString()}</span>
                </div>

                <style jsx>{`
                    .coin-link {
                        text-decoration: none;
                        display: block;
                        color: inherit;
                    }
                    .coin-row {
                        display: grid;
                        grid-template-columns: 40px 2.5fr 1.5fr 1fr 2fr 2fr;
                        padding: 1.25rem 1.5rem;
                        align-items: center;
                        border-bottom: 1px solid var(--glass-border);
                        transition: background-color 0.2s ease;
                        font-size: 0.95rem;
                    }
                    .coin-row:hover {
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
                        line-height: 1.2;
                    }
                    .coin-name {
                        color: var(--text-primary);
                        font-weight: 600;
                    }
                    .coin-symbol {
                        color: var(--text-secondary);
                        font-size: 0.75rem;
                        font-weight: 500;
                    }
                    .coin-rank {
                        color: var(--text-secondary);
                        font-size: 0.8rem;
                    }
                    .coin-price {
                        font-weight: 500;
                    }
                    .coin-percent {
                        font-weight: 600;
                        font-family: 'Inter', sans-serif;
                    }
                    
                    @media (max-width: 1024px) {
                        .coin-row {
                            grid-template-columns: 40px 2fr 1.5fr 1fr 0 2fr;
                        }
                        .coin-volume { display: none; }
                    }
                    @media (max-width: 768px) {
                        .coin-row {
                            grid-template-columns: 40px 1fr 1fr 1fr 0 0;
                        }
                        .coin-marketcap { display: none; }
                    }
                    @media (max-width: 480px) {
                        .coin-row {
                            grid-template-columns: 30px 1.5fr 1fr 1fr;
                            padding: 1rem;
                            font-size: 0.85rem;
                        }
                        .coin-rank { display: none; }
                        .coin-img { width: 20px; height: 20px; }
                    }
                `}</style>
        </Link>
    )
}

export default Coins
