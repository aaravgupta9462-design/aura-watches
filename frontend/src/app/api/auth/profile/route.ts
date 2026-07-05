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
    const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
    
    if (user) {
      // Fetch user's orders from SQLite to build order_history
      const orders = await db.all('SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC', [userId]);
      const orderHistory = orders.map((o: any) => ({
        _id: o.id,
        items: JSON.parse(o.items),
        totalAmount: o.totalAmount,
        status: o.status,
        createdAt: o.createdAt
      }));

      return NextResponse.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        order_history: orderHistory,
      });
    }

    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  } catch (err: any) {
    console.error("Error in SQLite profile endpoint:", err);
    return NextResponse.json({ message: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
