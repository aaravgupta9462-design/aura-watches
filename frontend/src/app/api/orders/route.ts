import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    let userId = 'anonymous';
    let userName = 'Guest User';
    let userEmail = 'guest@example.com';

    if (token) {
      try {
        const decodedId = verifyToken(token);
        if (decodedId) {
          userId = decodedId;
          const db = await connectDB();
          const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
          if (user) {
            userName = user.name;
            userEmail = user.email;
          }
        }
      } catch (e) {
        console.warn("Guest order fallback, token verification failed:", e);
      }
    }

    const { items, totalAmount, shippingDetails } = await req.json();

    if (!items || !totalAmount) {
      return NextResponse.json({ message: 'Missing order details' }, { status: 400 });
    }

    // Override names with shipping details if provided
    if (shippingDetails) {
      userName = shippingDetails.name || userName;
      userEmail = shippingDetails.email || userEmail;
    }

    const db = await connectDB();
    const orderId = 'order-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    
    await db.run(
      `INSERT INTO orders (id, userId, userEmail, userName, items, totalAmount, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        userId,
        userEmail,
        userName,
        JSON.stringify(items),
        totalAmount,
        'Processing',
        new Date().toISOString()
      ]
    );

    return NextResponse.json({
      _id: orderId,
      message: 'Order created successfully'
    }, { status: 201 });
  } catch (err: any) {
    console.error("Error creating order in SQLite:", err);
    return NextResponse.json({ message: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
