import { useEffect, useState } from 'react';
import type { Currency } from '../types';
import { formatRelativeTime } from '../utils/format';
import './Header.css';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  lastUpdated: Date | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}

const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
  { value: 'ars', label: 'ARS' },
];

export default function Header({
  search,
  onSearchChange,
  currency,
  onCurrencyChange,
  lastUpdated,
  onRefresh,
  isRefreshing,
}: HeaderProps) {
  const [, tick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="app-header">
      <div className="container app-header__inner">
        <div className="app-header__brand">
          <span className="app-header__logo">
            Coin<span>Pulse</span>
          </span>
          <span className="app-header__tag">Live crypto market dashboard</span>
        </div>

        <div className="app-header__controls">
          <div className="app-header__search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search coin or symbol..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search cryptocurrency"
            />
          </div>

          <select
            className="app-header__currency"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as Currency)}
            aria-label="Currency"
          >
            {CURRENCIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <button
            className={`app-header__refresh ${isRefreshing ? 'app-header__refresh--spinning' : ''}`}
            onClick={onRefresh}
            aria-label="Refresh data"
            title="Refresh"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 12a8 8 0 0 1 14.5-4.7M20 12a8 8 0 0 1-14.5 4.7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M18.5 3v5h-5M5.5 21v-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {lastUpdated && <span className="app-header__updated">Updated {formatRelativeTime(lastUpdated)}</span>}
        </div>
      </div>
    </header>
  );
}
