import { NextResponse } from 'next/server';

export async function POST() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return NextResponse.json({ success: true, message: 'File uploaded successfully' });
}
