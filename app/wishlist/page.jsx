'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  return (
    <div className="min-h-screen py-10 md:py-14 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#EF4A23]">Home</Link>
          <span>/</span>
          <span className="text-[#081621] font-semibold">Wishlist</span>
        </div>

        <div className="rounded p-6 mb-6 bg-[#081621] text-white shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">My Wishlist</h1>
            <p className="text-xs text-gray-300 mt-1">
              Save your favorite smartphones &amp; accessories for later
            </p>
          </div>
          <div className="w-12 h-12 rounded bg-white/10 flex items-center justify-center">
            <Heart className="w-6 h-6 text-[#EF4A23]" />
          </div>
        </div>

        <div className="bg-white rounded p-10 md:p-14 text-center border border-gray-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#F2F4F8] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-[#081621] mb-2">Your wishlist is currently empty</h2>
          <p className="text-xs md:text-sm text-gray-500 mb-6">
            Click the heart icon on any Samsung, Honor, or mobile accessory product card to save it here.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-white text-xs md:text-sm font-bold rounded bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
          >
            <span>Start Shopping</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
