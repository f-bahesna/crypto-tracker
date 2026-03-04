import Link from 'next/link'
import Head from 'next/head'

const Layout = ({children, title = "Dompet Koin"}) => {
    return (
        <div className="layout">
            <Head>
                <title>{title} | Crypto Tracker</title>
                <link rel="icon" href="/favicon.ico" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </Head>
            
            <header className="header">
                <nav className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}>
                    <Link
                        href="/"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem', color: 'white' }}>

                        <div style={{ 
                            width: '32px', 
                            height: '32px', 
                            background: 'var(--accent-blue)', 
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                            </svg>
                        </div>
                        <span>Dompet Koin</span>

                    </Link>

                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
                        <Link href="/" style={{ color: 'var(--text-secondary)' }}>Markets</Link>
                        <Link href="/trending" style={{ color: 'var(--text-secondary)' }}>Trending</Link>
                        <Link href="/exchanger" style={{ color: 'var(--text-secondary)' }}>Exchanger</Link>
                    </div>
                </nav>
            </header>

            <main className="container">{children}</main>

            <style jsx>{`
                .header {
                    background: var(--glass-bg);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid var(--glass-border);
                    position: sticky;
                    top: 0;
                    z-index: 100;
                }
                .header a:hover {
                    color: var(--accent-blue) !important;
                    opacity: 1;
                }
            `}</style>
        </div>
    )
}

export default Layout;