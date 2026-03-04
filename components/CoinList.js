import React from 'react';
import Coins from "./Coins"

export default function CoinList({coinFilter}) {
    return (
    <div className="coin-list-container">
        <div className="coin-header-grid">
            <span className="col-rank">#</span>
            <span className="col-name">Name</span>
            <span className="col-price">Price</span>
            <span className="col-change">24h %</span>
            <span className="col-volume">Volume</span>
            <span className="col-mcap">Market Cap</span>
        </div>
        <div className="coin-items">
            {coinFilter.map((coin, index) => (
                <Coins
                    key={coin.id}
                    rank={index + 1}
                    name={coin.name}
                    id={coin.id}
                    price={coin.current_price}
                    symbol={coin.symbol}
                    marketcap={coin.market_cap}
                    volume={coin.total_volume}
                    image={coin.image}
                    priceChange={coin.price_change_percentage_24h}
                />
            ))}
        </div>

        <style jsx>{`
            .coin-list-container {
                width: 100%;
                margin-top: 1rem;
            }
            .coin-header-grid {
                display: grid;
                grid-template-columns: 40px 2.5fr 1.5fr 1fr 2fr 2fr;
                padding: 1rem 1.5rem;
                font-size: 0.85rem;
                font-weight: 600;
                color: var(--text-secondary);
                border-bottom: 1px solid var(--glass-border);
            }
            @media (max-width: 1024px) {
                .coin-header-grid {
                    grid-template-columns: 40px 2fr 1.5fr 1fr 0 2fr;
                }
                .col-volume { display: none; }
            }
            @media (max-width: 768px) {
                .coin-header-grid {
                    grid-template-columns: 40px 1fr 1fr 1fr 0 0;
                }
                .col-mcap { display: none; }
            }
            @media (max-width: 480px) {
                .coin-header-grid {
                    grid-template-columns: 30px 1.5fr 1fr 1fr;
                }
                .col-rank { font-size: 0.7rem; }
            }
        `}</style>
    </div>
    )
}