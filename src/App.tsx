import { useMemo, useState } from 'react';
import Header from './components/Header';
import CoinTable from './components/CoinTable';
import { useCoins } from './hooks/useCoins';
import type { Currency, SortKey, SortState } from './types';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [currency, setCurrency] = useState<Currency>('usd');
  const [sort, setSort] = useState<SortState>({ key: 'market_cap_rank', direction: 'asc' });

  const { coins, loading, error, lastUpdated, refetch } = useCoins(currency);

  const handleSortChange = (key: SortKey) => {
    setSort((prev) =>
      prev.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'desc' }
    );
  };

  const visibleCoins = useMemo(() => {
    const filtered = coins.filter((coin) => {
      const query = search.trim().toLowerCase();
      if (!query) return true;
      return coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query);
    });

    const sorted = [...filtered].sort((a, b) => {
      const aValue = a[sort.key] ?? 0;
      const bValue = b[sort.key] ?? 0;
      const diff = (aValue as number) - (bValue as number);
      return sort.direction === 'asc' ? diff : -diff;
    });

    return sorted;
  }, [coins, search, sort]);

  return (
    <>
      <Header
        search={search}
        onSearchChange={setSearch}
        currency={currency}
        onCurrencyChange={setCurrency}
        lastUpdated={lastUpdated}
        onRefresh={refetch}
        isRefreshing={loading}
      />

      <main className="container app-main">
        {error && (
          <div className="state-banner state-banner--error">
            <p>{error}</p>
            <button className="btn" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {loading && coins.length === 0 && !error && (
          <div className="skeleton-list" aria-label="Loading market data">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton-row" />
            ))}
          </div>
        )}

        {!loading && !error && visibleCoins.length === 0 && coins.length > 0 && (
          <p className="state-banner">No coins matched "{search}".</p>
        )}

        {coins.length > 0 && (
          <CoinTable coins={visibleCoins} currency={currency} sort={sort} onSortChange={handleSortChange} />
        )}
      </main>

      <footer className="app-footer container">
        Market data from{' '}
        <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">
          CoinGecko
        </a>
        . Portfolio project — not financial advice.
      </footer>
    </>
  );
}

export default App;
