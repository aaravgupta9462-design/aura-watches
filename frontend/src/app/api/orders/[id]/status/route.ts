import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function PUT(req: NextRequest, context: any) {
  const params = await context.params;
  const id = params?.id || req.url.split('/').slice(-2)[0];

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

    const { status } = await req.json();
    if (!status) {
      return NextResponse.json({ message: 'Status is required' }, { status: 400 });
    }

    const db = await connectDB();
    await db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    
    const updatedOrder = await db.get('SELECT * FROM orders WHERE id = ?', [id]);
    if (updatedOrder) {
      return NextResponse.json({
        _id: updatedOrder.id,
        status: updatedOrder.status
      });
    }

    return NextResponse.json({ message: 'Order not found' }, { status: 404 });
  } catch (err: any) {
    console.error("Error updating order status in SQLite:", err);
    return NextResponse.json({ message: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
