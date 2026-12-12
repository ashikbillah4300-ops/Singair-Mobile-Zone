import { NextResponse } from 'next/server';

const SECRET = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';

function base64UrlToUint8Array(base64Url) {
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
  const binary = atob(base64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function verifyJwtEdge(token, secret) {
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Invalid token');
  const [headerB64, payloadB64, signatureB64] = parts;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const data = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const signature = base64UrlToUint8Array(signatureB64);
  const isValid = await crypto.subtle.verify('HMAC', key, signature, data);
  if (!isValid) throw new Error('Invalid signature');

  const payloadJson = new TextDecoder().decode(base64UrlToUint8Array(payloadB64));
  const payload = JSON.parse(payloadJson);

  if (payload.exp && Date.now() >= payload.exp * 1000) {
    throw new Error('Token expired');
  }
  return payload;
}

export async function middleware(request) {
  const adminToken = request.cookies.get('adminToken')?.value;

  const publicPaths = [
    '/',
    '/api/auth/login',
    '/api/auth/register',
    '/api/auth/logout',
    '/api/auth/admin-login',
    '/api/auth/admin-logout',
    '/api/auth/admin-me',
    '/api/products',
    '/api/categories',
    '/api/banners',
    '/login',
    '/register',
    '/admin-login',
    '/admin-login/',
  ];

  const path = request.nextUrl.pathname;
  const isPublicPath = publicPaths.some((p) =>
    p === '/' ? path === '/' : path.startsWith(p)
  );

  if (isPublicPath) {
    return NextResponse.next();
  }

  if (path.startsWith('/admin')) {
    if (!adminToken) {
      return NextResponse.redirect(new URL('/admin-login', request.url));
    }

    try {
      const decoded = await verifyJwtEdge(adminToken, SECRET);
      if (decoded.role !== 'admin') {
        return NextResponse.redirect(new URL('/', request.url));
      }
    } catch (error) {
      return NextResponse.redirect(new URL('/admin-login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
