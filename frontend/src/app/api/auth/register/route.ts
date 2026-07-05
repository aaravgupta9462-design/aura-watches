import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretjwtkeyforaurawatches123!', {
    expiresIn: '30d',
  });
};

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: 'Please enter all fields' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ message: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const db = await connectDB();
    const existing = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existing) {
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const userId = 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    
    await db.run(
      `INSERT INTO users (id, name, email, password, role, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, name, email, hashedPassword, 'customer', new Date().toISOString()]
    );

    const token = generateToken(userId);
    return NextResponse.json({
      _id: userId,
      name,
      email,
      role: 'customer',
      token
    }, { status: 201 });
  } catch (err: any) {
    console.error("Error in SQLite register endpoint:", err);
    return NextResponse.json({ message: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
