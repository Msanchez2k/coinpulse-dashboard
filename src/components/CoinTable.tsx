import type { Coin, Currency, SortKey, SortState } from '../types';
import { formatCompact, formatPercent, formatPrice } from '../utils/format';
import Sparkline from './Sparkline';
import './CoinTable.css';

interface CoinTableProps {
  coins: Coin[];
  currency: Currency;
  sort: SortState;
  onSortChange: (key: SortKey) => void;
}

const COLUMNS: { key: SortKey; label: string; align?: 'right' }[] = [
  { key: 'market_cap_rank', label: '#' },
  { key: 'current_price', label: 'Price', align: 'right' },
  { key: 'price_change_percentage_24h', label: '24h', align: 'right' },
  { key: 'market_cap', label: 'Market Cap', align: 'right' },
];

export default function CoinTable({ coins, currency, sort, onSortChange }: CoinTableProps) {
  return (
    <div className="coin-table">
      <div className="coin-table__head" role="row">
        <span className="coin-table__cell coin-table__cell--rank">#</span>
        <span className="coin-table__cell coin-table__cell--name">Coin</span>
        {COLUMNS.filter((c) => c.key !== 'market_cap_rank').map((col) => (
          <button
            key={col.key}
            className={`coin-table__cell coin-table__sort-btn ${sort.key === col.key ? 'coin-table__sort-btn--active' : ''}`}
            onClick={() => onSortChange(col.key)}
          >
            {col.label}
            {sort.key === col.key && <span className="coin-table__sort-arrow">{sort.direction === 'asc' ? '↑' : '↓'}</span>}
          </button>
        ))}
        <span className="coin-table__cell coin-table__cell--chart">7d</span>
      </div>

      <div className="coin-table__body">
        {coins.map((coin) => {
          const positive = (coin.price_change_percentage_24h ?? 0) >= 0;
          return (
            <div key={coin.id} className="coin-table__row" role="row">
              <span className="coin-table__cell coin-table__cell--rank">{coin.market_cap_rank}</span>

              <span className="coin-table__cell coin-table__cell--name">
                <img src={coin.image} alt="" width={28} height={28} loading="lazy" />
                <span className="coin-table__name-text">
                  <strong>{coin.name}</strong>
                  <small>{coin.symbol.toUpperCase()}</small>
                </span>
              </span>

              <span className="coin-table__cell coin-table__cell--price" data-label="Price">
                {formatPrice(coin.current_price, currency)}
              </span>

              <span
                className={`coin-table__cell coin-table__cell--change ${positive ? 'is-positive' : 'is-negative'}`}
                data-label="24h"
              >
                {formatPercent(coin.price_change_percentage_24h)}
              </span>

              <span className="coin-table__cell coin-table__cell--cap" data-label="Market Cap">
                {formatCompact(coin.market_cap, currency)}
              </span>

              <span className="coin-table__cell coin-table__cell--chart">
                <Sparkline data={coin.sparkline_in_7d?.price} positive={positive} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
