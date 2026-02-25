import { NextRequest, NextResponse } from 'next/server';
import type { DataRecord } from '@/lib/types';
import {
  generateRevenueList,
  generateRevenueDetail,
  generateUsersList,
  generateUsersDetail,
  generateProductsList,
  generateProductsDetail,
  generateOrdersList,
  generateOrdersDetail,
  generateItemDetail,
} from '@/lib/mockData';

type RouteContext = { params: Promise<{ slug: string[] }> };

const listGenerators: Record<string, () => DataRecord[]> = {
  revenue: generateRevenueList,
  users: generateUsersList,
  products: generateProductsList,
  orders: generateOrdersList,
};

const detailGenerators: Record<string, (id: string) => DataRecord[]> = {
  revenue: generateRevenueDetail,
  users: generateUsersDetail,
  products: generateProductsDetail,
  orders: generateOrdersDetail,
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (slug.length === 1) {
    const generator = listGenerators[slug[0]];
    if (generator) return NextResponse.json(generator());
  }

  if (slug.length === 2) {
    const generator = detailGenerators[slug[0]];
    if (generator) return NextResponse.json(generator(slug[1]));
  }

  if (slug.length === 4 && slug[2] === 'items') {
    return NextResponse.json(generateItemDetail(slug[0], slug[1], slug[3]));
  }

  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}
