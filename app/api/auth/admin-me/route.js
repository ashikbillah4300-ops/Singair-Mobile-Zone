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
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const decoded = jwt.verify(
      token,
      secret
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
