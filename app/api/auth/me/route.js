import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/models';
import jwt from 'jsonwebtoken';

// Force dynamic rendering - this route uses cookies
export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await dbConnect();
    
    // Get token from cookie
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { user: null, message: 'Not authenticated' },
        { status: 200 }
      );
    }
    
    // Verify token
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const decoded = jwt.verify(
      token,
      secret
    );
    
    // Get user from database
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return NextResponse.json(
        { user: null, message: 'User not found' },
        { status: 200 }
      );
    }
    
    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        address: user.address,
        dateOfBirth: user.dateOfBirth,
        gender: user.gender,
        notificationPreferences: user.notificationPreferences,
        privacySettings: user.privacySettings,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      }
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json(
      { user: null, message: 'Invalid token' },
      { status: 200 }
    );
  }
}
