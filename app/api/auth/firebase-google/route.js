import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import { User } from '@/models';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json(
        { error: 'Firebase ID token is required' },
        { status: 400 }
      );
    }

    const firebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!firebaseApiKey) {
      return NextResponse.json(
        { error: 'Firebase API key is not configured on the server' },
        { status: 500 }
      );
    }

    // Verify Firebase ID token using Google Identity Toolkit API
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );

    const verifyData = await verifyRes.json();
    const firebaseUser = verifyData?.users?.[0];

    if (!verifyRes.ok || !firebaseUser?.email) {
      console.error('Firebase token verification failed:', verifyData);
      return NextResponse.json(
        { error: 'Invalid or expired Google sign-in token' },
        { status: 401 }
      );
    }

    // Find or create user in MongoDB Atlas
    await dbConnect();
    const email = firebaseUser.email.toLowerCase();
    let user = await User.findOne({ email });

    if (user) {
      if (user.status !== 'active') {
        return NextResponse.json(
          { error: 'Account is suspended or inactive' },
          { status: 403 }
        );
      }
      if (!user.googleId) user.googleId = firebaseUser.localId;
      if (!user.avatar && firebaseUser.photoUrl) user.avatar = firebaseUser.photoUrl;
      user.lastLogin = new Date();
      await user.save();
    } else {
      user = await User.create({
        name: (firebaseUser.displayName || email.split('@')[0]).slice(0, 50),
        email,
        avatar: firebaseUser.photoUrl || '',
        googleId: firebaseUser.localId,
        authProvider: 'google',
        role: 'customer',
        status: 'active',
        lastLogin: new Date(),
      });
    }

    // Sign site JWT cookie
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      secret,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    const userPayload = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatar: user.avatar,
      role: user.role,
      status: user.status,
      address: user.address,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin,
    };

    const response = NextResponse.json(
      {
        message: 'Google sign-in successful',
        user: userPayload,
        token,
      },
      { status: 200 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch (error) {
    console.error('Firebase Google auth error:', error);
    return NextResponse.json(
      { error: 'Google sign-in failed. Please try again.' },
      { status: 500 }
    );
  }
}
