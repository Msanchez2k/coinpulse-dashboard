# CoinPulse — Crypto Market Dashboard

Portfolio project: a real-time cryptocurrency dashboard built to demonstrate working with a live third-party API.

## Features

- **Live market data** for the top 50 cryptocurrencies (price, 24h change, market cap), fetched from the public [CoinGecko API](https://www.coingecko.com/en/api) — no API key required.
- **Auto-refresh** every 60 seconds, plus a manual refresh button and a "last updated" indicator.
- **Search** by coin name or symbol.
- **Sortable columns** (price, 24h change, market cap) with visual sort direction.
- **Multi-currency** display (USD / EUR / ARS) via live API requests.
- **7-day sparkline charts** rendered as inline SVG for each coin.
- Loading skeletons, empty-state, and error/rate-limit handling with a retry action.
- Fully responsive — the table collapses into stacked cards on mobile.

## Stack

React 19 · TypeScript · Vite · plain CSS (no UI framework, no charting library)

## Getting started

```bash
npm install
npm run dev
```

No environment variables or API keys needed — CoinGecko's public markets endpoint is used directly from the client.
