import React from 'react'
import Layout from '../../components/Layout'
import ExchangerList from '../../components/Exchanger'

const Exchanger = ({exchanger, error}) => {
    return (
        <Layout title="Exchanges">
            <div className="exchanger-page">
                <div className="page-header">
                    <h1 className="page-title">Crypto Exchanges</h1>
                    <p className="page-subtitle">Top cryptocurrency exchanges ranked by trust score and volume</p>
                </div>
                
                {error && (
                    <div className="error-notice">
                        <p>Unable to fetch exchange data. Showing cached or empty results.</p>
                    </div>
                )}

                <div className="exchanger-grid">
                    {(exchanger && Array.isArray(exchanger) ? exchanger : []).map(exchange => (
                        <ExchangerList 
                            key={exchange.id}
                            name={exchange.name}
                            id={exchange.id}
                            established={exchange.year_established}
                            country={exchange.country}
                            url={exchange.url}
                            image={exchange.image}
                            trust_score={exchange.trust_score}
                        />
                    ))}
                </div>
            </div>

            <style jsx>{`
                .exchanger-page {
                    padding: 2rem 0;
                }
                .page-header {
                    margin-bottom: 2.5rem;
                }
                .page-title {
                    font-size: 2.25rem;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                }
                .page-subtitle {
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                    max-width: 600px;
                }
                .exchanger-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 1.5rem;
                }
                .error-notice {
                    background: rgba(217, 123, 108, 0.1);
                    color: var(--fall-red);
                    padding: 1rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    border: 1px solid var(--fall-red);
                }
                @media (max-width: 768px) {
                    .page-title { font-size: 1.75rem; }
                    .page-subtitle { font-size: 1rem; }
                }
            `}</style>
        </Layout>
    )
}

export default Exchanger

export const getServerSideProps = async () => {
    try {
        const res = await fetch('https://api.coingecko.com/api/v3/exchanges?per_page=30')
        if (!res.ok) throw new Error('API unstable');
        const exchanger = await res.json()

        return {
            props: {
                exchanger
            }
        }
    } catch (error) {
        return {
            props: {
                exchanger: [],
                error: true
            }
        }
    }
}
