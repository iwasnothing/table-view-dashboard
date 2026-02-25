'use client';

import type { DataRecord } from '@/lib/types';

interface ItemDetailProps {
  data: DataRecord;
}

export default function ItemDetail({ data }: ItemDetailProps) {
  const entries = Object.entries(data);

  if (entries.length === 0) {
    return (
      <div className="text-center py-16 text-white/40 text-sm">
        No data available
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="overflow-hidden rounded-lg glass-subtle">
        {entries.map(([key, value]) => (
          <div key={key} className="detail-row">
            <div className="detail-key">{formatKey(key)}</div>
            <div className="detail-value">{formatValue(value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2');
}

function formatValue(value: string | number | boolean | null): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}
