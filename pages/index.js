import React from 'react'
import {useState} from 'react'
import Search from '../components/Search'
import CoinList from '../components/CoinList'
import Layout from '../components/Layout'

export default function Home({coinFilter, error}) {
  const [search, setSearch] = useState('')

  const allCoins = (coinFilter && Array.isArray(coinFilter) ? coinFilter : []).filter(coin => 
    coin.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleChange = e => {
    e.preventDefault()
    setSearch(e.target.value.toLowerCase())
  }

  return (
    <Layout>
      <div className="coin_app">
        <Search type="text" placeholder="Golek Crypto Opo Lek?" onChange={handleChange}/>
        
        {error && (
          <div className="error-notice">
            <p>API connection failed. Showing cached or empty data. Please try again later.</p>
          </div>
        )}

        <CoinList coinFilter={allCoins}/>
      </div>

      <style jsx>{`
        .error-notice {
          background: rgba(217, 123, 108, 0.1);
          color: var(--fall-red);
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          text-align: center;
          font-weight: 500;
          border: 1px solid var(--fall-red);
        }
      `}</style>
    </Layout>
  )
}

export const getServerSideProps = async () => {
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=idr&order=market_cap_desc&per_page=20&page=1&sparkline=false')
    
    if (!res.ok) {
      throw new Error('Network response was not ok');
    }

    const coinFilter = await res.json()

    return {
      props: {
        coinFilter
      }
    }
  } catch (error) {
    console.error("Fetch failed:", error);
    return {
      props: {
        coinFilter: [],
        error: true
      }
    }
  }
}
