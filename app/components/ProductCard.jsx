'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingCart, Check } from 'lucide-react';

export default function ProductCard({ product }) {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const { addToCart } = useCart();

  const sellingPrice = product.sellingPrice || product.price || 0;
  const regularPrice = product.regularPrice || product.oldPrice || 0;
  const saveAmount = regularPrice > sellingPrice ? regularPrice - sellingPrice : 0;
  const productImage =
    product.featuredImage ||
    product.images?.[0] ||
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80';

  const stockQty = typeof product.stockQuantity === 'number' ? product.stockQuantity : 10;
  const inStock = stockQty > 0 && product.stockStatus !== 'out_of_stock';

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding || added || !inStock) return;
    setIsAdding(true);
    const result = await addToCart(product._id || product.id, 1);
    setIsAdding(false);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
  };

  return (
    <div className="product-card group flex flex-col bg-white rounded border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
      {/* ── Image Area with Star Tech "Save: ৳XXX" Purple Badge ── */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square bg-white p-3 border-b border-gray-100 block overflow-hidden"
      >
        {saveAmount > 0 && (
          <span className="absolute top-2.5 left-0 z-10 px-2.5 py-0.5 rounded-r bg-[#6E2594] text-white text-[11px] font-semibold shadow-sm">
            Save: ৳{saveAmount.toLocaleString()}
          </span>
        )}

        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 border border-gray-200 flex items-center justify-center hover:border-[#EF4A23] transition-colors"
          aria-label="Wishlist"
        >
          <Heart
            className="w-3.5 h-3.5"
            fill={wishlisted ? '#EF4A23' : 'none'}
            style={{ color: wishlisted ? '#EF4A23' : '#666666' }}
          />
        </button>

        <img
          src={productImage}
          alt={product.nameBn || product.name}
          className="w-full h-full object-cover rounded group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* ── Product Info ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-grow p-3.5">
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="text-[11px] font-semibold text-[#3749BB] truncate">
            {product.category?.nameBn || product.category?.name || 'ইসলামিক পণ্য'}
          </span>
          <span
            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
              inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}
          >
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3
            className="text-[13px] md:text-sm font-semibold text-[#111111] hover:text-[#EF4A23] hover:underline line-clamp-2 leading-snug mb-1.5 transition-colors"
            title={product.nameBn || product.name}
          >
            {product.nameBn || product.name}
          </h3>
        </Link>

        {product.nameBn && product.name && (
          <p className="text-[11px] text-[#666666] line-clamp-1 mb-2">
            {product.name}
          </p>
        )}

        {/* Price Row (Star Tech Signature Orange Price) */}
        <div className="flex items-baseline gap-2 mt-auto pt-2 border-t border-gray-100 mb-3">
          <span className="text-base md:text-[17px] font-bold text-[#EF4A23]">
            ৳{sellingPrice.toLocaleString()}
          </span>
          {saveAmount > 0 && (
            <span className="text-xs line-through text-[#666666]">
              ৳{regularPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Action Buttons (Star Tech Buy Now + Add to Cart) */}
        <div className="grid grid-cols-2 gap-1.5">
          {inStock ? (
            <button
              onClick={handleAddToCart}
              disabled={isAdding || added}
              className={`w-full text-[11px] md:text-xs font-semibold py-2 rounded transition-colors flex items-center justify-center gap-1 ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-[#F2F4F8] hover:bg-[#3749BB] text-[#3749BB] hover:text-white'
              }`}
            >
              {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
              <span>{isAdding ? '...' : added ? 'Added' : 'কার্টে যোগ'}</span>
            </button>
          ) : (
            <button
              disabled
              className="w-full py-2 text-[11px] font-semibold rounded bg-gray-100 text-gray-400 cursor-not-allowed"
            >
              স্টক শেষ
            </button>
          )}

          <Link
            href={`/product/${product.slug}`}
            className="w-full text-[11px] md:text-xs font-semibold py-2 rounded bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors flex items-center justify-center text-center"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
}
