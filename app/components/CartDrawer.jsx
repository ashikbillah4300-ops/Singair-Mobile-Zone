'use client';

import Link from 'next/link';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  loading,
  updateQuantity,
  removeFromCart,
  clearCart,
}) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 transition-opacity duration-300 bg-[#081621]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md z-50 shadow-2xl flex flex-col bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-[#081621] text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded flex items-center justify-center bg-[#EF4A23]">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-base font-bold text-white">Shopping Cart</h2>
            {cart?.items?.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#EF4A23] text-white">
                {cart.items.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-white/10 text-white transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 bg-[#F2F4F8]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3">
              <div className="w-9 h-9 border-3 border-gray-300 border-t-[#EF4A23] rounded-full animate-spin" />
              <p className="text-sm font-medium text-gray-600">Loading your cart...</p>
            </div>
          ) : !cart?.items || cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-56 gap-3 text-center">
              <div className="w-16 h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-gray-400" />
              </div>
              <p className="font-bold text-[#081621]">Your cart is empty</p>
              <p className="text-xs text-gray-500">
                Add smartphones, earbuds, chargers, or accessories to your bag
              </p>
              <Link
                href="/shop"
                onClick={onClose}
                className="mt-2 px-5 py-2 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.items.map((item, index) => {
                const prod = item.product || {};
                const imgUrl =
                  prod.featuredImage ||
                  prod.images?.[0] ||
                  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80';
                const catLabel =
                  typeof prod.category === 'object'
                    ? prod.category?.name || prod.category?.nameBn || 'Mobile Store'
                    : prod.category || 'Singair Mobile Zone';
                const price = prod.sellingPrice || prod.price || 0;

                return (
                  <div
                    key={prod._id || item.productId || index}
                    className="flex gap-3 p-3 rounded bg-white border border-gray-200 shadow-sm"
                  >
                    <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-[#F9FAFB] border border-gray-100">
                      <img
                        src={imgUrl}
                        alt={prod.name || 'Product'}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold truncate text-[#111111]">
                        {prod.name || prod.nameBn || 'Product'}
                      </h3>
                      <p className="text-[11px] font-semibold text-[#3749BB] mt-0.5">
                        {catLabel}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              updateQuantity(prod._id || item.productId, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center rounded border border-gray-300 bg-[#F9FAFB] hover:bg-gray-200 disabled:opacity-40"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(prod._id || item.productId, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center rounded border border-gray-300 bg-[#F9FAFB] hover:bg-gray-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#EF4A23]">
                            ৳{(price * item.quantity).toLocaleString()}
                          </span>
                          <button
                            onClick={() => removeFromCart(prod._id || item.productId)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart?.items?.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-600">Subtotal:</span>
              <span className="text-lg font-extrabold text-[#EF4A23]">
                ৳{(cart.total || 0).toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/cart"
                onClick={onClose}
                className="py-2.5 px-4 rounded text-xs font-bold text-center border border-[#3749BB] text-[#3749BB] hover:bg-[#3749BB] hover:text-white transition-colors"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={onClose}
                className="py-2.5 px-4 rounded text-xs font-bold text-center text-white bg-[#EF4A23] hover:bg-[#D53E1B] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <button
              onClick={clearCart}
              className="w-full py-1.5 text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
