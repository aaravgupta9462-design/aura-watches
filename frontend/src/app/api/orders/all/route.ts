import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) {
      return NextResponse.json({ message: 'No token provided' }, { status: 401 });
    }
    const userId = verifyToken(token);
    if (!userId) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const db = await connectDB();
    const dbOrders = await db.all('SELECT * FROM orders ORDER BY createdAt DESC');
    
    const orders = dbOrders.map((o: any) => {
      let parsedItems = [];
      try {
        parsedItems = JSON.parse(o.items);
      } catch (e) {
        parsedItems = [];
      }

      return {
        _id: o.id,
        user: { name: o.userName, email: o.userEmail },
        items: parsedItems.map((item: any) => ({
          product: { title: item.title, price: item.price },
          quantity: item.quantity,
          priceAtPurchase: item.price
        })),
        totalAmount: o.totalAmount,
        status: o.status,
        createdAt: o.createdAt
      };
    });

    return NextResponse.json(orders);
  } catch (err: any) {
    console.error("Error fetching all orders from SQLite:", err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
