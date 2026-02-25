'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { TabConfig, ViewState, DataRecord } from '@/lib/types';
import { fetchListData, fetchDetailData, fetchItemData } from '@/lib/api';
import DataTable from './DataTable';
import ItemDetail from './ItemDetail';
import StatCards from './StatCards';
import { TableSkeleton, StatCardsSkeleton } from './Skeleton';

interface TabContentProps {
  config: TabConfig;
  isActive: boolean;
}

export default function TabContent({ config, isActive }: TabContentProps) {
  const [viewState, setViewState] = useState<ViewState>({
    level: 'list',
    selectedId: null,
    selectedItemId: null,
  });
  const [listData, setListData] = useState<DataRecord[]>([]);
  const [detailData, setDetailData] = useState<DataRecord[]>([]);
  const [itemData, setItemData] = useState<DataRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const hasFetched = useRef(false);

  const loadListData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchListData(config.listEndpoint);
      setListData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [config.listEndpoint]);

  useEffect(() => {
    if (isActive && !hasFetched.current && !loading) {
      hasFetched.current = true;
      loadListData();
    }
  }, [isActive, loading, loadListData]);

  const handleListRowClick = async (row: DataRecord) => {
    const id = String(row[config.idField] ?? '');
    if (!id) return;
    setViewState({ level: 'detail', selectedId: id, selectedItemId: null });
    setLoading(true);
    setError('');
    try {
      const data = await fetchDetailData(config.detailEndpoint(id));
      setDetailData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load details');
    } finally {
      setLoading(false);
    }
  };

  const handleDetailRowClick = async (row: DataRecord) => {
    const itemId = String(row[config.detailIdField] ?? '');
    if (!itemId || !viewState.selectedId) return;
    setViewState((prev) => ({ ...prev, level: 'item', selectedItemId: itemId }));
    setLoading(true);
    setError('');
    try {
      const data = await fetchItemData(config.itemEndpoint(viewState.selectedId, itemId));
      setItemData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load item');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (viewState.level === 'item') {
      setViewState((prev) => ({ ...prev, level: 'detail', selectedItemId: null }));
      setItemData(null);
    } else if (viewState.level === 'detail') {
      setViewState({ level: 'list', selectedId: null, selectedItemId: null });
      setDetailData([]);
    }
  };

  const getBreadcrumb = (): string => {
    if (viewState.level === 'detail') return `${config.label} › Detail #${viewState.selectedId}`;
    if (viewState.level === 'item') return `${config.label} › Detail #${viewState.selectedId} › Item #${viewState.selectedItemId}`;
    return config.label;
  };

  if (!isActive) return null;

  return (
    <div className="fade-in">
      <div className="flex items-center gap-3 mb-4 min-h-[36px]">
        {viewState.level !== 'list' && (
          <button className="back-button" onClick={handleBack}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        )}
        <span className="text-xs text-white/40">{getBreadcrumb()}</span>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-center">
          <p className="text-sm text-red-400">{error}</p>
          <button
            onClick={viewState.level === 'list' ? loadListData : handleBack}
            className="mt-2 text-xs text-red-300 hover:text-red-200 underline"
          >
            {viewState.level === 'list' ? 'Retry' : 'Go back'}
          </button>
        </div>
      )}

      {loading ? (
        <div>
          {viewState.level === 'list' && <StatCardsSkeleton />}
          <TableSkeleton />
        </div>
      ) : (
        <>
          {viewState.level === 'list' && (
            <>
              <StatCards data={listData} />
              <DataTable data={listData} onRowClick={handleListRowClick} />
            </>
          )}
          {viewState.level === 'detail' && (
            <DataTable data={detailData} onRowClick={handleDetailRowClick} />
          )}
          {viewState.level === 'item' && itemData && (
            <ItemDetail data={itemData} />
          )}
        </>
      )}
    </div>
  );
}
