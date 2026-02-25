import type { DataRecord } from './types';

const FIRST_NAMES = ['James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'Lucas', 'Mia', 'Logan', 'Charlotte', 'Aiden', 'Amelia', 'Jackson', 'Harper', 'Sebastian', 'Evelyn', 'Mateo', 'Aria', 'Owen', 'Ella', 'Daniel', 'Chloe', 'Henry', 'Luna', 'Alexander', 'Penelope', 'Michael', 'Layla', 'Benjamin', 'Riley', 'William', 'Zoey', 'Elijah', 'Nora', 'Leo', 'Lily', 'Jack', 'Eleanor', 'Ryan', 'Hannah', 'Nathan', 'Lillian', 'Caleb', 'Addison', 'Luke', 'Aubrey'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];
const SOURCES = ['Organic Search', 'Paid Ads', 'Referral', 'Direct', 'Social Media', 'Email Campaign', 'Partner', 'Affiliate'];
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'];
const CATEGORIES = ['SaaS', 'Enterprise', 'Self-Serve', 'Marketplace', 'Consulting'];
const PLANS = ['Free', 'Pro', 'Enterprise', 'Team'];
const USER_STATUS = ['Active', 'Active', 'Active', 'Inactive', 'Churned'];
const PRODUCT_NAMES = ['Cloud Dashboard', 'Analytics Suite', 'Data Pipeline', 'API Gateway', 'Auth Service', 'Storage Pro', 'CDN Express', 'Monitor Plus', 'Deploy Bot', 'Cache Layer', 'Queue Manager', 'Search Engine', 'ML Toolkit', 'Edge Functions', 'DB Connector', 'Log Aggregator', 'Alert System', 'Backup Vault', 'SSL Manager', 'DNS Shield', 'Rate Limiter', 'Load Balancer', 'Config Manager', 'Secret Vault', 'Webhook Relay', 'Form Builder', 'CMS Lite', 'Email Service', 'SMS Gateway', 'Push Notify', 'Chat Widget', 'Video Stream', 'File Convert', 'PDF Generator', 'Image Optimizer', 'Cron Scheduler', 'Workflow Engine', 'Report Builder', 'Export Tool', 'Import Wizard', 'Sync Bridge', 'Audit Trail', 'Compliance Kit', 'Access Control', 'Session Manager', 'Token Service', 'OAuth Provider', 'SAML Bridge', 'SSO Gateway', 'MFA Shield'];
const PRODUCT_CATEGORIES = ['Infrastructure', 'Security', 'Analytics', 'Developer Tools', 'Communication', 'Storage', 'Compute'];
const ORDER_STATUS = ['Completed', 'Processing', 'Shipped', 'Cancelled', 'Refunded'];
const SHIPPING = ['Standard', 'Express', 'Overnight', 'Economy', 'Priority'];

function seededValue(seed: number, arr: string[]): string {
  return arr[seed % arr.length];
}

function seededAmount(seed: number, min: number, max: number): number {
  const val = ((seed * 9301 + 49297) % 233280) / 233280;
  return Math.round((min + val * (max - min)) * 100) / 100;
}

function seededInt(seed: number, min: number, max: number): number {
  const val = ((seed * 9301 + 49297) % 233280) / 233280;
  return Math.floor(min + val * (max - min));
}

function makeDate(seed: number, year: number): string {
  const month = (seed % 12) + 1;
  const day = (seed % 28) + 1;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function makeName(i: number): string {
  return `${FIRST_NAMES[i % FIRST_NAMES.length]} ${LAST_NAMES[(i * 7 + 3) % LAST_NAMES.length]}`;
}

function makeEmail(name: string): string {
  return name.toLowerCase().replace(' ', '.') + '@example.com';
}

export function generateRevenueList(): DataRecord[] {
  return Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    date: makeDate(i * 3 + 7, i < 25 ? 2024 : 2025),
    source: seededValue(i * 5 + 2, SOURCES),
    amount: seededAmount(i * 13 + 1, 1200, 98000),
    region: seededValue(i * 3 + 1, REGIONS),
    category: seededValue(i * 7 + 4, CATEGORIES),
    growth_pct: seededAmount(i * 11, -8, 32),
  }));
}

export function generateRevenueDetail(id: string): DataRecord[] {
  const base = parseInt(id, 10) || 1;
  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    month: makeDate(base * 5 + i * 3, 2025),
    amount: seededAmount(base * 7 + i * 11, 800, 15000),
    transactions: seededInt(base * 3 + i * 9, 12, 340),
    avg_order: seededAmount(base * 13 + i * 5, 45, 250),
    refunds: seededInt(base + i * 4, 0, 12),
  }));
}

export function generateUsersList(): DataRecord[] {
  return Array.from({ length: 50 }, (_, i) => {
    const name = makeName(i);
    return {
      id: i + 1,
      name,
      email: makeEmail(name),
      signup_date: makeDate(i * 4 + 2, i < 30 ? 2024 : 2025),
      plan: seededValue(i * 3 + 5, PLANS),
      status: seededValue(i * 7 + 1, USER_STATUS),
      last_active: makeDate(i * 2 + 10, 2025),
      total_spent: seededAmount(i * 17 + 3, 0, 12000),
    };
  });
}

export function generateUsersDetail(id: string): DataRecord[] {
  const base = parseInt(id, 10) || 1;
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    action: seededValue(base + i * 3, ['Login', 'Purchase', 'Page View', 'Settings Change', 'API Call', 'Export']),
    timestamp: `2025-${String((base + i) % 12 + 1).padStart(2, '0')}-${String((base * 3 + i) % 28 + 1).padStart(2, '0')} ${String((base + i * 2) % 24).padStart(2, '0')}:${String((i * 17) % 60).padStart(2, '0')}`,
    ip_address: `${100 + (base % 56)}.${(i * 23) % 256}.${(base * 7) % 256}.${(i * 11 + base) % 256}`,
    device: seededValue(base + i, ['Desktop', 'Mobile', 'Tablet']),
    duration_sec: seededInt(base * 5 + i, 3, 1800),
  }));
}

export function generateProductsList(): DataRecord[] {
  return Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: PRODUCT_NAMES[i % PRODUCT_NAMES.length],
    category: seededValue(i * 4 + 2, PRODUCT_CATEGORIES),
    price: seededAmount(i * 9 + 1, 9.99, 999.99),
    stock: seededInt(i * 6 + 3, 0, 5000),
    rating: Math.round(seededAmount(i * 5, 2.5, 5.0) * 10) / 10,
    total_sales: seededInt(i * 14 + 7, 100, 50000),
  }));
}

export function generateProductsDetail(id: string): DataRecord[] {
  const base = parseInt(id, 10) || 1;
  return Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    sku: `SKU-${String(base * 100 + i).padStart(5, '0')}`,
    variant: seededValue(base + i * 2, ['Standard', 'Premium', 'Lite', 'Pro', 'Ultimate', 'Basic', 'Advanced']),
    price: seededAmount(base * 3 + i * 7, 19.99, 499.99),
    stock: seededInt(base * 2 + i * 5, 0, 800),
    sold_this_month: seededInt(base + i * 8, 5, 350),
    return_rate: seededAmount(base * 11 + i, 0.5, 8.0),
  }));
}

export function generateOrdersList(): DataRecord[] {
  return Array.from({ length: 50 }, (_, i) => ({
    id: 1000 + i,
    customer_name: makeName(i + 10),
    product: PRODUCT_NAMES[(i * 3 + 5) % PRODUCT_NAMES.length],
    amount: seededAmount(i * 8 + 5, 29.99, 2500),
    status: seededValue(i * 4 + 1, ORDER_STATUS),
    order_date: makeDate(i * 2 + 5, i < 20 ? 2024 : 2025),
    shipping: seededValue(i * 6 + 3, SHIPPING),
  }));
}

export function generateOrdersDetail(id: string): DataRecord[] {
  const base = parseInt(id, 10) || 1000;
  return Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    item: PRODUCT_NAMES[(base + i * 4) % PRODUCT_NAMES.length],
    quantity: seededInt(base + i * 3, 1, 10),
    unit_price: seededAmount(base * 2 + i * 9, 19.99, 499.99),
    subtotal: seededAmount(base * 3 + i * 7, 19.99, 2000),
    discount: seededAmount(base + i, 0, 15),
  }));
}

export function generateItemDetail(entity: string, id: string, itemId: string): DataRecord {
  const base = (parseInt(id, 10) || 1) * 100 + (parseInt(itemId, 10) || 1);
  const common: DataRecord = {
    id: parseInt(itemId, 10) || 1,
    created_at: `2025-${String((base % 12) + 1).padStart(2, '0')}-${String((base % 28) + 1).padStart(2, '0')} ${String(base % 24).padStart(2, '0')}:${String((base * 7) % 60).padStart(2, '0')}:00`,
    updated_at: `2025-${String(((base + 3) % 12) + 1).padStart(2, '0')}-${String(((base + 5) % 28) + 1).padStart(2, '0')} ${String((base + 2) % 24).padStart(2, '0')}:${String((base * 11) % 60).padStart(2, '0')}:00`,
  };

  if (entity === 'revenue') {
    return { ...common, source: seededValue(base, SOURCES), amount: seededAmount(base * 3, 500, 15000), region: seededValue(base * 2, REGIONS), tax: seededAmount(base * 5, 50, 1200), net_amount: seededAmount(base * 7, 400, 14000), payment_method: seededValue(base, ['Credit Card', 'Wire Transfer', 'PayPal', 'ACH', 'Crypto']), currency: 'USD', notes: 'Auto-generated transaction record' };
  }
  if (entity === 'users') {
    const name = makeName(base);
    return { ...common, name, email: makeEmail(name), plan: seededValue(base * 3, PLANS), status: seededValue(base * 5, USER_STATUS), ip_address: `${100 + (base % 56)}.${(base * 23) % 256}.${(base * 7) % 256}.${(base * 11) % 256}`, device: seededValue(base, ['Desktop Chrome', 'Mobile Safari', 'Desktop Firefox', 'Mobile Chrome', 'Tablet Safari']), session_duration: `${seededInt(base, 1, 45)}m ${seededInt(base * 3, 0, 59)}s`, pages_viewed: seededInt(base * 7, 1, 30) };
  }
  if (entity === 'products') {
    return { ...common, name: PRODUCT_NAMES[base % PRODUCT_NAMES.length], sku: `SKU-${String(base).padStart(5, '0')}`, category: seededValue(base * 2, PRODUCT_CATEGORIES), price: seededAmount(base * 4, 9.99, 999.99), cost: seededAmount(base * 6, 5, 400), margin_pct: seededAmount(base * 8, 15, 75), stock: seededInt(base * 3, 0, 2000), warehouse: seededValue(base, ['US-East', 'US-West', 'EU-Central', 'APAC-South']), weight_kg: seededAmount(base * 9, 0.1, 25) };
  }
  return { ...common, customer: makeName(base + 5), product: PRODUCT_NAMES[base % PRODUCT_NAMES.length], quantity: seededInt(base * 2, 1, 10), unit_price: seededAmount(base * 5, 29.99, 499.99), total: seededAmount(base * 7, 29.99, 4000), shipping_method: seededValue(base * 3, SHIPPING), tracking_number: `TRK${String(base * 12345 % 999999999).padStart(9, '0')}`, estimated_delivery: makeDate(base + 14, 2025), notes: 'Standard processing' };
}
