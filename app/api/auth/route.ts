import { NextResponse } from 'next/server';
import { db } from '@/services/db';

export async function POST(req: Request) {
  try {
    const { action, email, password, name } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    if (action === 'signup') {
      const existing = await db.users.findUnique(email);
      if (existing) {
        return NextResponse.json({ error: 'User already exists with this email' }, { status: 400 });
      }

      const user = await db.users.create({
        email,
        name: name || email.split('@')[0],
        passwordHash: password // simplified hashing for instant demo
      });

      return NextResponse.json({
        message: 'Registration successful',
        user: { id: user.id, email: user.email, name: user.name },
        token: `session_mock_token_${user.id}_${Date.now()}`
      });
    } else {
      // Login action
      const user = await db.users.findUnique(email);
      if (!user || user.passwordHash !== password) {
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
      }

      return NextResponse.json({
        message: 'Login successful',
        user: { id: user.id, email: user.email, name: user.name },
        token: `session_mock_token_${user.id}_${Date.now()}`
      });
    }
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
  }
}
