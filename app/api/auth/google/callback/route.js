import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import { User } from '@/models';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    request.nextUrl.origin;

  try {
    const code = request.nextUrl.searchParams.get('code');
    const errorParam = request.nextUrl.searchParams.get('error');

    if (errorParam || !code) {
      return NextResponse.redirect(
        new URL('/login?error=google_cancelled', origin)
      );
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return NextResponse.redirect(
        new URL('/login?error=google_not_configured', origin)
      );
    }

    const redirectUri = `${origin}/api/auth/google/callback`;

    // 1. Exchange authorization code for access token
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error('Google token exchange failed:', tokenData);
      return NextResponse.redirect(
        new URL('/login?error=google_auth_failed', origin)
      );
    }

    // 2. Fetch Google user profile
    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const googleUser = await userRes.json();

    if (!userRes.ok || !googleUser.email) {
      return NextResponse.redirect(
        new URL('/login?error=google_profile_failed', origin)
      );
    }

    // 3. Find or create user in MongoDB
    await dbConnect();
    const email = googleUser.email.toLowerCase();
    let user = await User.findOne({ email });

    if (user) {
      if (user.status !== 'active') {
        return NextResponse.redirect(
          new URL('/login?error=account_suspended', origin)
        );
      }
      if (!user.googleId) user.googleId = googleUser.sub;
      if (!user.avatar && googleUser.picture) user.avatar = googleUser.picture;
      user.lastLogin = new Date();
      await user.save();
    } else {
      user = await User.create({
        name: (googleUser.name || email.split('@')[0]).slice(0, 50),
        email,
        avatar: googleUser.picture || '',
        googleId: googleUser.sub,
        authProvider: 'google',
        role: 'customer',
        status: 'active',
        lastLogin: new Date(),
      });
    }

    // 4. Sign JWT & set httpOnly cookie
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      secret,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    const response = NextResponse.redirect(new URL('/', origin));
    response.cookies.set('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch (error) {
    console.error('Google OAuth callback error:', error);
    return NextResponse.redirect(
      new URL('/login?error=google_auth_failed', origin)
    );
  }
}
