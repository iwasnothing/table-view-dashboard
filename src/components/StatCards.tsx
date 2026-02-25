'use client';

import type { DataRecord } from '@/lib/types';

interface StatCardsProps {
  data: DataRecord[];
}

interface Stat {
  label: string;
  value: string;
  subtext: string;
  gradient: string;
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toFixed(n % 1 === 0 ? 0 : 2);
}

function detectNumericColumns(data: DataRecord[]): { key: string; values: number[] }[] {
  if (data.length === 0) return [];
  const keys = Object.keys(data[0]);
  return keys
    .filter((k) => k !== 'id')
    .map((key) => {
      const values = data
        .map((r) => r[key])
        .filter((v): v is number => typeof v === 'number');
      return { key, values };
    })
    .filter((col) => col.values.length > data.length * 0.5);
}

function deriveStats(data: DataRecord[]): Stat[] {
  const gradients = [
    'from-violet-500/80 to-blue-500/80',
    'from-cyan-400/80 to-teal-500/80',
    'from-pink-500/80 to-rose-500/80',
    'from-amber-400/80 to-orange-500/80',
  ];

  const stats: Stat[] = [
    {
      label: 'Total Records',
      value: data.length.toLocaleString(),
      subtext: `${Object.keys(data[0] || {}).length} fields each`,
      gradient: gradients[0],
    },
  ];

  const numericCols = detectNumericColumns(data);

  numericCols.slice(0, 3).forEach((col, idx) => {
    const sum = col.values.reduce((a, b) => a + b, 0);
    const avg = sum / col.values.length;
    const max = Math.max(...col.values);
    const label = col.key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');

    if (idx === 0) {
      stats.push({
        label: `Total ${label}`,
        value: formatNumber(sum),
        subtext: `Avg: ${formatNumber(avg)}`,
        gradient: gradients[1],
      });
    } else if (idx === 1) {
      stats.push({
        label: `Avg ${label}`,
        value: formatNumber(avg),
        subtext: `Max: ${formatNumber(max)}`,
        gradient: gradients[2],
      });
    } else {
      stats.push({
        label: `Peak ${label}`,
        value: formatNumber(max),
        subtext: `Avg: ${formatNumber(avg)}`,
        gradient: gradients[3],
      });
    }
  });

  const remaining = numericCols.slice(3);
  for (let i = 0; stats.length < 4 && i < remaining.length; i++) {
    const col = remaining[i];
    const max = Math.max(...col.values);
    const min = Math.min(...col.values);
    stats.push({
      label: 'Range',
      value: `${formatNumber(min)} – ${formatNumber(max)}`,
      subtext: col.key.replace(/_/g, ' '),
      gradient: gradients[stats.length % gradients.length],
    });
  }

  return stats.slice(0, 4);
}

export default function StatCards({ data }: StatCardsProps) {
  if (data.length === 0) return null;

  const stats = deriveStats(data);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="stat-card glass-subtle p-4 rounded-xl relative overflow-hidden group"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-300`} />
          <div className="relative">
            <p className="text-[11px] font-medium uppercase tracking-wider text-white/40 mb-1.5">
              {stat.label}
            </p>
            <p className="text-xl font-semibold gradient-text mb-1">
              {stat.value}
            </p>
            <p className="text-[11px] text-white/35">{stat.subtext}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
