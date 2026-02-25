import type { DataRecord } from './types';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function uploadFile(file: File): Promise<{ success: boolean; message: string }> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${BASE_URL}/api/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    throw new Error(`Upload failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function fetchListData(endpoint: string): Promise<DataRecord[]> {
  return request<DataRecord[]>(endpoint);
}

export async function fetchDetailData(endpoint: string): Promise<DataRecord[]> {
  return request<DataRecord[]>(endpoint);
}

export async function fetchItemData(endpoint: string): Promise<DataRecord> {
  return request<DataRecord>(endpoint);
}
