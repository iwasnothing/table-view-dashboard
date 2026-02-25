'use client';

export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="fade-in">
      <div className="flex gap-3 mb-5">
        <div className="skeleton-box h-10 w-72 rounded-xl" />
      </div>
      <div className="overflow-hidden rounded-lg">
        <div className="flex gap-4 px-4 py-3 mb-1">
          {Array.from({ length: cols }, (_, i) => (
            <div key={i} className="skeleton-box h-3 rounded-md" style={{ width: `${60 + (i * 20) % 80}px` }} />
          ))}
        </div>
        {Array.from({ length: rows }, (_, r) => (
          <div
            key={r}
            className="flex gap-4 px-4 py-3.5"
            style={{ animationDelay: `${r * 60}ms` }}
          >
            {Array.from({ length: cols }, (_, c) => (
              <div
                key={c}
                className="skeleton-box h-4 rounded-md"
                style={{ width: `${80 + ((r + c) * 30) % 100}px`, animationDelay: `${(r * cols + c) * 30}ms` }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatCardsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="glass-subtle p-4 rounded-xl" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="skeleton-box h-3 w-16 rounded-md mb-3" />
          <div className="skeleton-box h-6 w-24 rounded-md mb-2" />
          <div className="skeleton-box h-3 w-20 rounded-md" />
        </div>
      ))}
    </div>
  );
}
