'use client';

import { useState, useMemo } from 'react';
import type { DataRecord } from '@/lib/types';

interface DataTableProps {
  data: DataRecord[];
  onRowClick?: (row: DataRecord) => void;
  pageSize?: number;
}

type SortDirection = 'asc' | 'desc' | null;

export default function DataTable({ data, onRowClick, pageSize = 10 }: DataTableProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [search, setSearch] = useState('');
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);

  const columns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => String(row[col] ?? '').toLowerCase().includes(q))
    );
  }, [data, search, columns]);

  const sorted = useMemo(() => {
    if (!sortColumn || !sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      }
      const cmp = String(aVal).localeCompare(String(bVal));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortColumn, sortDir]);

  const totalPages = Math.ceil(sorted.length / pageSize);
  const safeCurrentPage = Math.min(currentPage, Math.max(0, totalPages - 1));
  const startIdx = safeCurrentPage * pageSize;
  const pageData = sorted.slice(startIdx, startIdx + pageSize);

  const handleSort = (col: string) => {
    if (sortColumn !== col) {
      setSortColumn(col);
      setSortDir('asc');
    } else if (sortDir === 'asc') {
      setSortDir('desc');
    } else {
      setSortColumn(null);
      setSortDir(null);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(0);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(0, Math.min(page, totalPages - 1)));
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-16 text-white/40 text-sm">
        No data available
      </div>
    );
  }

  const renderSortIcon = (col: string) => {
    if (sortColumn !== col) {
      return <span className="sort-icon text-white/15 ml-1">↕</span>;
    }
    return (
      <span className="sort-icon sort-active ml-1">
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  const renderPageButtons = () => {
    const buttons: React.ReactNode[] = [];
    const maxVisible = 5;
    let startPage = Math.max(0, safeCurrentPage - Math.floor(maxVisible / 2));
    const endPage = Math.min(totalPages, startPage + maxVisible);
    if (endPage - startPage < maxVisible) {
      startPage = Math.max(0, endPage - maxVisible);
    }

    if (startPage > 0) {
      buttons.push(
        <button key="first" className="pagination-btn" onClick={() => goToPage(0)}>1</button>
      );
      if (startPage > 1) {
        buttons.push(<span key="dots-start" className="text-white/30 px-1">…</span>);
      }
    }

    for (let i = startPage; i < endPage; i++) {
      buttons.push(
        <button
          key={i}
          className={`pagination-btn ${i === safeCurrentPage ? 'active' : ''}`}
          onClick={() => goToPage(i)}
        >
          {i + 1}
        </button>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(<span key="dots-end" className="text-white/30 px-1">…</span>);
      }
      buttons.push(
        <button key="last" className="pagination-btn" onClick={() => goToPage(totalPages - 1)}>
          {totalPages}
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="fade-in">
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search across all columns..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="search-input w-full pl-9 pr-4 py-2.5 text-sm"
          />
        </div>
        <span className="text-xs text-white/30">
          {sorted.length} result{sorted.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="cursor-pointer select-none hover:text-white/70 transition-colors"
                >
                  <span className="inline-flex items-center">
                    {formatColumnName(col)}
                    {renderSortIcon(col)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row, idx) => (
              <tr
                key={startIdx + idx}
                onClick={() => onRowClick?.(row)}
                className="table-row-animated"
                style={{ '--row-index': idx } as React.CSSProperties}
              >
                {columns.map((col) => (
                  <td key={col} title={String(row[col] ?? '')}>
                    {formatCellValue(row[col])}
                  </td>
                ))}
              </tr>
            ))}
            {pageData.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="text-center py-8 text-white/30 text-sm">
                  No results match your search
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 px-2">
          <span className="text-xs text-white/35">
            Showing {startIdx + 1}–{Math.min(startIdx + pageSize, sorted.length)} of {sorted.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              className="pagination-btn"
              onClick={() => goToPage(safeCurrentPage - 1)}
              disabled={safeCurrentPage === 0}
            >
              ‹
            </button>
            {renderPageButtons()}
            <button
              className="pagination-btn"
              onClick={() => goToPage(safeCurrentPage + 1)}
              disabled={safeCurrentPage >= totalPages - 1}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function formatColumnName(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2');
}

function formatCellValue(value: string | number | boolean | null): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}
