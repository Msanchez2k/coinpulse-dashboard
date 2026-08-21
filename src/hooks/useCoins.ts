import { useCallback, useEffect, useState } from 'react';
import type { Coin, Currency } from '../types';

const REFRESH_INTERVAL = 60_000;

export function useCoins(currency: Currency) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchCoins = useCallback(
    async (signal?: AbortSignal) => {
      setError(null);
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h`,
          { signal }
        );
        if (!res.ok) {
          throw new Error(
            res.status === 429
              ? 'Too many requests right now — the public API is rate-limited. Try again in a minute.'
              : 'Could not load market data.'
          );
        }
        const data: Coin[] = await res.json();
        setCoins(data);
        setLastUpdated(new Date());
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    },
    [currency]
  );

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchCoins(controller.signal);
    const interval = setInterval(() => fetchCoins(), REFRESH_INTERVAL);
    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [fetchCoins]);

  return { coins, loading, error, lastUpdated, refetch: () => fetchCoins() };
}
