import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const db = await connectDB();
    const dbBanners = await db.all('SELECT * FROM banners WHERE is_active = 1');
    const banners = dbBanners.map((b: any) => ({
      _id: b.id,
      title: b.title,
      image_url: b.image_url,
      link_target: b.link_target,
      is_active: b.is_active === 1
    }));
    return NextResponse.json(banners);
  } catch (err: any) {
    console.error("Error fetching banners from SQLite:", err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
