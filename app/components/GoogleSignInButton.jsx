'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup } from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '@/lib/firebaseClient';
import { useAuth } from '../context/AuthContext';

export function GoogleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export default function GoogleSignInButton({
  onError,
  label = 'Continue with Google (Gmail)',
  compact = false,
  className = '',
}) {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    if (onError) onError('');

    if (!isFirebaseConfigured()) {
      window.location.href = '/api/auth/google';
      return;
    }

    setLoading(true);
    try {
      const { auth, provider } = getFirebaseAuth();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();

      const res = await fetch('/api/auth/firebase-google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || 'Google sign-in failed.';
        if (onError) onError(msg);
        else alert(msg);
        return;
      }

      login(data.user);
      router.push('/');
    } catch (err) {
      let msg = err?.message || 'Google sign-in failed. Please try again.';
      if (err?.code === 'auth/popup-closed-by-user') {
        msg = 'Google sign-in popup was closed.';
      } else if (err?.code === 'auth/unauthorized-domain') {
        msg = 'Domain not authorized in Firebase Console (Authentication → Settings → Authorized domains).';
      }
      if (onError) onError(msg);
      else if (err?.code !== 'auth/popup-closed-by-user') alert(msg);
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
        className={
          className ||
          'inline-flex items-center gap-2 px-4 py-2 rounded bg-white hover:bg-gray-100 text-[#111111] font-bold text-xs shadow-sm transition-colors disabled:opacity-60 whitespace-nowrap'
        }
      >
        <GoogleIcon className="w-4 h-4" />
        <span>{loading ? 'Signing in...' : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      disabled={loading}
      className={
        className ||
        'w-full py-3 px-4 rounded border border-gray-300 bg-white hover:bg-gray-50 text-[#111111] font-semibold text-sm flex items-center justify-center gap-3 shadow-sm transition-colors disabled:opacity-60 mb-5'
      }
    >
      <GoogleIcon className="w-5 h-5" />
      <span>{loading ? 'Connecting with Google...' : label}</span>
    </button>
  );
}
