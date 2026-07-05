import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const db = await connectDB();
    const searchParams = req.nextUrl.searchParams;
    const brand    = searchParams.get('brand');    // e.g. 'CITIZEN', 'Citizen' – matched case-insensitively
    const gender   = searchParams.get('gender');
    const priceMax = searchParams.get('price_max');
    const priceMin = searchParams.get('price_min');
    const search   = searchParams.get('search');

    // SQLite COLLATE NOCASE makes brand = ? case-insensitive
    // so ?brand=CITIZEN matches rows where brand='Citizen'
    let query = 'SELECT * FROM products WHERE 1=1';
    const params: any[] = [];

    if (brand) {
      query += ' AND brand = ? COLLATE NOCASE';
      params.push(brand);
    }

    if (search) {
      query += ' AND (title LIKE ? OR brand LIKE ? OR description LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    if (priceMax) {
      query += ' AND (COALESCE(discount_price, price) <= ?)';
      params.push(parseFloat(priceMax));
    }

    if (priceMin) {
      query += ' AND (COALESCE(discount_price, price) >= ?)';
      params.push(parseFloat(priceMin));
    }

    const dbProducts = await db.all(query, params);

    const products = dbProducts.map((p: any) => {
      let image_urls: string[] = [];
      let specifications: Record<string, any> = {};

      try {
        image_urls = JSON.parse(p.image_urls);
      } catch {
        image_urls = p.image_urls ? [p.image_urls] : [];
      }

      try {
        specifications = JSON.parse(p.specifications);
      } catch {
        specifications = {};
      }

      return {
        _id: p.id,
        title: p.title,
        brand: p.brand,
        description: p.description,
        price: p.price,
        discount_price: p.discount_price,
        stock_count: p.stock_count,
        category: p.category,
        image_urls,
        specifications,
      };
    });

    // Apply gender filter client-side (stored inside specifications JSON)
    const filteredProducts = gender
      ? products.filter((p: any) => p.specifications?.gender === gender)
      : products;

    return NextResponse.json(filteredProducts);
  } catch (err: any) {
    console.error('Error fetching products from SQLite:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
