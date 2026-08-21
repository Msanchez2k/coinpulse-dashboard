interface SparklineProps {
  data: number[];
  positive: boolean;
}

const WIDTH = 110;
const HEIGHT = 34;

export default function Sparkline({ data, positive }: SparklineProps) {
  if (!data || data.length < 2) {
    return <div className="sparkline sparkline--empty" />;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((price, i) => {
      const x = (i / (data.length - 1)) * WIDTH;
      const y = HEIGHT - ((price - min) / range) * HEIGHT;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');

  const color = positive ? 'var(--positive)' : 'var(--negative)';

  return (
    <svg
      className="sparkline"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={positive ? '7-day upward trend' : '7-day downward trend'}
    >
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
