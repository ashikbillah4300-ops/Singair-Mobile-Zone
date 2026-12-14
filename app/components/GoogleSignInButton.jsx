'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup } from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '@/lib/firebaseClient';
import { useAuth } from '../context/AuthContext';

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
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

export default function GoogleSignInButton({ onError }) {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    if (onError) onError('');

    // Use Firebase Auth popup if Firebase Web config is set; otherwise fallback to Google OAuth route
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
        if (onError) onError(data.error || 'Google sign-in failed.');
        return;
      }

      login(data.user);
      router.push('/');
    } catch (err) {
      if (err?.code === 'auth/popup-closed-by-user') {
        if (onError) onError('Google sign-in popup was closed.');
      } else if (err?.code === 'auth/unauthorized-domain') {
        if (onError) {
          onError(
            'This domain is not authorized in Firebase. Add your domain in Firebase Console → Authentication → Settings → Authorized domains.'
          );
        }
      } else {
        if (onError) onError(err?.message || 'Google sign-in failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      disabled={loading}
      className="w-full py-3 px-4 rounded border border-gray-300 bg-white hover:bg-gray-50 text-[#111111] font-semibold text-sm flex items-center justify-center gap-3 shadow-sm transition-colors disabled:opacity-60 mb-5"
    >
      <GoogleIcon />
      <span>{loading ? 'Connecting with Google...' : 'Continue with Google (Gmail)'}</span>
    </button>
  );
}
