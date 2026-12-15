'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  ChevronRight,
  ArrowLeft,
  Smartphone,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard';
import { getIslamicProductBySlug, ISLAMIC_PRODUCTS } from '@/lib/islamicCatalog';

export default function ProductDetailPage({ params }) {
  const { slug } = params;
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      const localProduct = getIslamicProductBySlug(slug);
      if (localProduct) {
        setProduct(localProduct);
        if (localProduct.sizes?.length) setSelectedSize(localProduct.sizes[0]);
        if (localProduct.colors?.length) setSelectedColor(localProduct.colors[0]);
      }

      try {
        const res = await fetch(`/api/products?slug=${encodeURIComponent(slug)}`, { cache: 'no-store' });
        const data = await res.json();
        if (data.products?.[0]) {
          const p = data.products[0];
          setProduct(p);
          if (p.sizes?.length) setSelectedSize(p.sizes[0]);
          if (p.colors?.length) setSelectedColor(p.colors[0]);
        }
      } catch (e) {
        // Fallback to localProduct
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 bg-[#F2F4F8]">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-[#EF4A23] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-gray-600 font-bold">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-[#F2F4F8]">
        <div className="bg-white rounded p-8 md:p-12 text-center border border-gray-200 max-w-md w-full shadow-sm">
          <div className="w-14 h-14 bg-[#FFF1ED] rounded-full flex items-center justify-center mx-auto mb-4 text-[#EF4A23]">
            <Smartphone size={24} />
          </div>
          <h1 className="text-xl font-bold text-[#081621] mb-2">Product Not Found</h1>
          <p className="text-xs text-gray-600 mb-6">
            Sorry, the product you are looking for is unavailable or removed.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B]"
          >
            <ArrowLeft size={14} />
            <span>Browse All Products</span>
          </Link>
        </div>
      </div>
    );
  }

  const allImages =
    product.images?.length > 0
      ? product.images
      : product.featuredImage
      ? [product.featuredImage]
      : ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'];

  const currentImage = allImages[selectedImage] || allImages[0];
  const sellingPrice = product.sellingPrice || product.price || 0;
  const regularPrice = product.regularPrice || product.oldPrice || 0;
  const saveAmount = regularPrice > sellingPrice ? regularPrice - sellingPrice : 0;
  const stockQty = typeof product.stockQuantity === 'number' ? product.stockQuantity : 10;
  const inStock = stockQty > 0 && product.stockStatus !== 'out_of_stock';

  const catSlug = product.category?.slug || product.category || 'smartphones';
  const catName = product.category?.name || product.category?.nameBn || 'Smartphones & Accessories';

  const relatedProducts = ISLAMIC_PRODUCTS.filter(
    (p) => p.category?.slug === catSlug && p.slug !== product.slug
  ).slice(0, 5);

  const handleAddToCart = async () => {
    if (isAdding || added || !inStock) return;
    setIsAdding(true);
    const result = await addToCart(product._id || product.id, quantity);
    setIsAdding(false);
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const handleBuyNow = async () => {
    if (!inStock) return;
    await addToCart(product._id || product.id, quantity);
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen py-6 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4">
        {/* ── Breadcrumb ────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-5 overflow-x-auto no-scrollbar">
          <Link href="/" className="hover:text-[#EF4A23] whitespace-nowrap">Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-[#EF4A23] whitespace-nowrap">Products</Link>
          <ChevronRight size={12} />
          <Link href={`/category/${catSlug}`} className="hover:text-[#EF4A23] whitespace-nowrap">
            {catName}
          </Link>
          <ChevronRight size={12} />
          <span className="text-[#081621] font-semibold truncate max-w-[220px]">
            {product.name || product.nameBn}
          </span>
        </div>

        {/* ── Main Product Grid ─────────────────────────────────────── */}
        <div className="bg-white rounded border border-gray-200 p-5 md:p-8 shadow-sm mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Left: Images */}
            <div>
              <div className="relative aspect-square rounded overflow-hidden mb-3 bg-white border border-gray-200">
                {saveAmount > 0 && (
                  <span className="absolute top-3 left-0 z-10 px-3 py-1 rounded-r bg-[#6E2594] text-white text-xs font-bold shadow-sm">
                    Save: ৳{saveAmount.toLocaleString()}
                  </span>
                )}
                <button
                  onClick={() => setWishlisted(!wishlisted)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm hover:border-[#EF4A23] transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart
                    className="w-4 h-4"
                    fill={wishlisted ? '#EF4A23' : 'none'}
                    style={{ color: wishlisted ? '#EF4A23' : '#666666' }}
                  />
                </button>
                <img
                  src={currentImage}
                  alt={product.name || product.nameBn}
                  className="w-full h-full object-cover"
                />
              </div>

              {allImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-16 h-16 rounded overflow-hidden border-2 flex-shrink-0 transition-all ${
                        selectedImage === idx ? 'border-[#EF4A23]' : 'border-gray-200 opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3749BB]">
                    {catName}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                      inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                    }`}
                  >
                    {inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                <h1 className="text-xl md:text-3xl font-extrabold mb-3 leading-snug text-[#081621]">
                  {product.name || product.nameBn}
                </h1>

                {product.brand && (
                  <p className="text-xs text-gray-500 mb-3">
                    Brand: <span className="font-semibold text-[#081621]">{product.brand}</span>
                  </p>
                )}

                {/* Price Box */}
                <div className="flex items-baseline gap-3 mb-6 p-4 rounded bg-[#F2F4F8] border border-gray-200">
                  <span className="text-2xl md:text-3xl font-extrabold text-[#EF4A23]">
                    ৳{sellingPrice.toLocaleString()}
                  </span>
                  {saveAmount > 0 && (
                    <span className="text-sm line-through text-gray-500 font-medium">
                      ৳{regularPrice.toLocaleString()}
                    </span>
                  )}
                  {saveAmount > 0 && (
                    <span className="text-xs font-bold text-[#6E2594] ml-auto">
                      Save ৳{saveAmount.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Storage / Model Variants */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mb-5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#081621] mb-2">
                      Storage / Variant:
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-3.5 py-1.5 rounded text-xs font-bold border transition-all ${
                            selectedSize === s
                              ? 'bg-[#081621] text-white border-[#081621]'
                              : 'bg-white text-[#111111] border-gray-300 hover:border-[#EF4A23]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Selector */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mb-5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#081621] mb-2">
                      Color:
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => setSelectedColor(c)}
                          className={`px-3 py-1.5 rounded text-xs font-semibold border transition-all ${
                            selectedColor === c
                              ? 'bg-[#3749BB] text-white border-[#3749BB]'
                              : 'bg-white text-[#111111] border-gray-300 hover:border-[#3749BB]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#081621]">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-gray-300 rounded bg-[#F9FAFB]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-[#081621] hover:bg-gray-200 rounded-l"
                      disabled={quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-bold text-sm text-[#081621]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-[#081621] hover:bg-gray-200 rounded-r"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdding || added || !inStock}
                    className={`w-full py-3 rounded font-bold text-xs md:text-sm border transition-all flex items-center justify-center gap-2 ${
                      added
                        ? 'bg-green-600 text-white border-green-600'
                        : 'bg-[#F2F4F8] hover:bg-[#3749BB] text-[#3749BB] hover:text-white border-[#3749BB]'
                    }`}
                  >
                    <ShoppingCart size={16} />
                    <span>{isAdding ? 'Adding...' : added ? 'Added to Cart' : 'Add to Cart'}</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={!inStock}
                    className="w-full py-3 rounded font-bold text-xs md:text-sm text-white bg-[#EF4A23] hover:bg-[#D53E1B] shadow transition-colors flex items-center justify-center"
                  >
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <Truck size={15} className="text-[#EF4A23]" />
                  <span>Fast nationwide delivery (Cash on Delivery available)</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw size={15} className="text-[#EF4A23]" />
                  <span>7-day easy replacement warranty on manufacturing defects</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-[#EF4A23]" />
                  <span>100% genuine products with official warranty support</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Product Tabs ──────────────────────────────────────────── */}
        <div className="bg-white rounded border border-gray-200 p-5 md:p-8 shadow-sm mb-10">
          <div className="flex border-b border-gray-200 gap-6 mb-5 overflow-x-auto no-scrollbar">
            {[
              { id: 'description', label: 'Description' },
              { id: 'specifications', label: 'Specifications' },
              { id: 'delivery', label: 'Delivery & Warranty' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-xs md:text-sm font-bold border-b-2 whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'border-[#EF4A23] text-[#EF4A23]'
                    : 'border-transparent text-gray-500 hover:text-[#081621]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="text-xs md:text-sm leading-relaxed space-y-3 text-gray-700">
              <p>{product.description || product.descriptionBn || 'Official product at Singair Mobile Zone.'}</p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="text-xs md:text-sm">
              <div className="p-4 rounded bg-[#F9FAFB] border border-gray-200">
                <p className="font-semibold text-[#081621] mb-1">Key Specifications:</p>
                <p className="text-gray-700 leading-relaxed">
                  {product.specification || product.specificationBn || '100% Genuine Official Product'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="text-xs md:text-sm space-y-3 text-gray-700">
              <div className="p-4 rounded bg-[#F9FAFB] border border-gray-200 space-y-2">
                <p className="font-bold text-[#081621]">Delivery Charges &amp; Timeline:</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  <li>Singair &amp; Dhaka City: ৳60 Home Delivery (24–48 hours)</li>
                  <li>Outside Dhaka: ৳120 Nationwide Courier (2–3 business days)</li>
                  <li>Cash on Delivery (COD) supported across Bangladesh</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* ── Related Products ──────────────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg md:text-xl font-extrabold text-[#081621]">
                Related Products
              </h2>
              <Link
                href={`/category/${catSlug}`}
                className="text-xs font-bold text-[#3749BB] hover:text-[#EF4A23]"
              >
                View More →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id || p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
