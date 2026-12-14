'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, UserPlus } from 'lucide-react';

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

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Registration successful! Please login.');
        window.location.href = '/login';
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-[#F2F4F8]">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-xl shadow-md p-8 border border-gray-200">
          <div className="text-center mb-6 flex flex-col items-center">
            <Link href="/" className="inline-block mb-3">
              <img
                src="/singair-mobile-zone-logo.png"
                alt="Singair Mobile Zone"
                className="w-24 h-auto object-contain"
              />
            </Link>
            <h1 className="text-xl font-extrabold text-[#081621]">Create Account</h1>
            <p className="text-sm text-[#666666] mt-1">Join Singair Mobile Zone for fast checkout &amp; order tracking</p>
          </div>

          {error && (
            <div className="mb-4 p-3 border border-red-300 bg-red-50 text-red-700 rounded text-xs sm:text-sm font-medium">
              {error}
            </div>
          )}

          {/* Continue with Google Button */}
          <a
            href="/api/auth/google"
            className="w-full py-3 px-4 rounded border border-gray-300 bg-white hover:bg-gray-50 text-[#111111] font-semibold text-sm flex items-center justify-center gap-3 shadow-sm transition-colors mb-5"
          >
            <GoogleIcon />
            <span>Continue with Google (Gmail)</span>
          </a>

          <div className="mb-5 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase mb-1 text-[#081621]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23] text-sm"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider uppercase mb-1 text-[#081621]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23] text-sm"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider uppercase mb-1 text-[#081621]">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23] text-sm"
                placeholder="01XXXXXXXXX"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider uppercase mb-1 text-[#081621]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23] text-sm pr-11"
                  placeholder="Minimum 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#111111]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider uppercase mb-1 text-[#081621]">
                Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23] text-sm"
                placeholder="Re-enter password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#EF4A23] hover:bg-[#D53E1B] text-white rounded font-bold text-sm flex items-center justify-center gap-2 shadow transition-colors disabled:opacity-50"
            >
              {loading ? (
                'Creating account...'
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-[#3749BB] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
