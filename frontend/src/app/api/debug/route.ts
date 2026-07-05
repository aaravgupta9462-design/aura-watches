import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const db = await connectDB();
    const dbConnected = !!db;
    return NextResponse.json({ dbConnected });
  } catch (error) {
    return NextResponse.json({ dbConnected: false });
  }
}
