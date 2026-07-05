import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';

export async function GET(req: NextRequest, context: any) {
  const params = await context.params;
  const id = params?.id || req.url.split('/').pop();

  try {
    const db = await connectDB();
    const product = await db.get('SELECT * FROM products WHERE id = ?', [id]);
    
    if (product) {
      let image_urls = [];
      let specifications = {};

      try {
        image_urls = JSON.parse(product.image_urls);
      } catch (e) {
        image_urls = [product.image_urls];
      }

      try {
        specifications = JSON.parse(product.specifications);
      } catch (e) {
        specifications = {};
      }

      return NextResponse.json({
        _id: product.id,
        title: product.title,
        brand: product.brand,
        description: product.description,
        price: product.price,
        discount_price: product.discount_price,
        stock_count: product.stock_count,
        category: product.category,
        image_urls,
        specifications
      });
    }

    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  } catch (err: any) {
    console.error("Error fetching product details from SQLite:", err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
