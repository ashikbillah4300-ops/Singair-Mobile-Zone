import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

// Force dynamic rendering - this route uses cookies
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const token = request.cookies.get('adminToken')?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }
    
    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
    
    // Return admin user info
    return NextResponse.json({
      user: {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role,
      }
    });
  } catch (error) {
    console.error('Admin auth check error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    );
  }
}
