import type { TabConfig } from './types';

export const TAB_CONFIGS: TabConfig[] = [
  {
    id: 'revenue',
    label: 'Revenue',
    icon: '💰',
    listEndpoint: '/api/revenue',
    detailEndpoint: (id: string) => `/api/revenue/${id}`,
    itemEndpoint: (id: string, itemId: string) => `/api/revenue/${id}/items/${itemId}`,
    idField: 'id',
    detailIdField: 'id',
  },
  {
    id: 'users',
    label: 'Users',
    icon: '👥',
    listEndpoint: '/api/users',
    detailEndpoint: (id: string) => `/api/users/${id}`,
    itemEndpoint: (id: string, itemId: string) => `/api/users/${id}/items/${itemId}`,
    idField: 'id',
    detailIdField: 'id',
  },
  {
    id: 'products',
    label: 'Products',
    icon: '📦',
    listEndpoint: '/api/products',
    detailEndpoint: (id: string) => `/api/products/${id}`,
    itemEndpoint: (id: string, itemId: string) => `/api/products/${id}/items/${itemId}`,
    idField: 'id',
    detailIdField: 'id',
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: '📋',
    listEndpoint: '/api/orders',
    detailEndpoint: (id: string) => `/api/orders/${id}`,
    itemEndpoint: (id: string, itemId: string) => `/api/orders/${id}/items/${itemId}`,
    idField: 'id',
    detailIdField: 'id',
  },
];
