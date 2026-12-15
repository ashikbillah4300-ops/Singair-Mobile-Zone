'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, loading, updateQuantity, removeFromCart, clearCart, cartCount } = useCart();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F2F4F8]">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-[#EF4A23] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold text-gray-600">Loading Cart...</p>
        </div>
      </div>
    );
  }

  const subtotal = cart?.total || 0;

  return (
    <div className="min-h-screen py-8 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#EF4A23]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#EF4A23]">Shop</Link>
          <span>/</span>
          <span className="text-[#081621] font-semibold">Shopping Cart ({cartCount})</span>
        </div>

        <div className="rounded p-6 mb-6 bg-[#081621] text-white shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">Your Shopping Cart</h1>
            <p className="text-xs text-gray-300 mt-1">
              {cartCount} item(s) currently in your bag
            </p>
          </div>
          <div className="w-12 h-12 rounded bg-white/10 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-[#EF4A23]" />
          </div>
        </div>

        {!cart?.items || cart.items.length === 0 ? (
          <div className="bg-white rounded p-10 md:p-14 text-center border border-gray-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#F2F4F8] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-[#081621] mb-2">Your cart is empty</h2>
            <p className="text-xs md:text-sm text-gray-500 mb-6">
              Browse Samsung, Honor, Apple smartphones &amp; accessories to add items to your cart.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-white text-xs md:text-sm font-bold rounded bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
            >
              <span>Browse Products</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded overflow-hidden border border-gray-200 shadow-sm divide-y divide-gray-200">
              {cart.items.map((item) => {
                const prod = item.product || {};
                const prodImg =
                  prod.featuredImage ||
                  prod.images?.[0] ||
                  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80';
                const price = prod.sellingPrice || prod.price || 0;

                return (
                  <div key={prod._id || item.productId} className="p-4 md:p-5 flex gap-4 items-center">
                    <div className="w-20 h-20 rounded overflow-hidden bg-[#F9FAFB] border border-gray-200 flex-shrink-0">
                      <img src={prodImg} alt={prod.name || 'Product'} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xs md:text-sm text-[#081621] line-clamp-1 mb-1">
                        {prod.name || prod.nameBn}
                      </h3>
                      <p className="text-sm font-bold text-[#EF4A23]">
                        ৳{price.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(prod._id || item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-7 h-7 flex items-center justify-center rounded border border-gray-300 bg-[#F9FAFB] disabled:opacity-40"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(prod._id || item.productId, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded border border-gray-300 bg-[#F9FAFB]"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(prod._id || item.productId)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded p-6 border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500">Subtotal</p>
                <p className="text-2xl font-extrabold text-[#EF4A23]">৳{subtotal.toLocaleString()}</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={clearCart}
                  className="px-4 py-2.5 rounded border border-gray-300 text-xs font-bold text-gray-600 hover:bg-gray-50"
                >
                  Clear Cart
                </button>
                <Link
                  href="/checkout"
                  className="flex-1 sm:flex-initial px-6 py-2.5 rounded bg-[#EF4A23] hover:bg-[#D53E1B] text-white text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
