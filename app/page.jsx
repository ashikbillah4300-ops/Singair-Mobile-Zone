'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Smartphone,
  Phone,
  Headphones,
  Watch,
  Zap,
  BatteryCharging,
  Shield,
  Cpu,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import HeroBanner from './components/HeroBanner';
import Features from './components/Features';
import ProductCard from './components/ProductCard';
import {
  ISLAMIC_PRODUCTS,
  getFeaturedIslamicProducts,
  getNewArrivalIslamicProducts,
  getBestSellerIslamicProducts,
} from '@/lib/islamicCatalog';

const featuredCategories = [
  { name: 'Smartphones', slug: 'smartphones', Icon: Smartphone },
  { name: 'Button Phones', slug: 'feature-phones', Icon: Phone },
  { name: 'Earbuds & Audio', slug: 'earbuds-audio', Icon: Headphones },
  { name: 'Smartwatches', slug: 'smartwatches', Icon: Watch },
  { name: 'Chargers & Cables', slug: 'chargers-cables', Icon: Zap },
  { name: 'Power Banks', slug: 'power-banks', Icon: BatteryCharging },
  { name: 'Cases & Glass', slug: 'phone-cases-glass', Icon: Shield },
  { name: 'Accessories', slug: 'mobile-accessories', Icon: Cpu },
];

const faqs = [
  {
    q: 'Are all Samsung and Honor phones at Singair Mobile Zone 100% original?',
    a: 'Yes! Every smartphone, button phone, and accessory at Singair Mobile Zone is 100% genuine and comes with official/brand warranty support.',
  },
  {
    q: 'How fast is home delivery across Bangladesh?',
    a: 'We deliver within 24–48 hours inside Singair & Dhaka City, and within 2–3 business days anywhere else in Bangladesh.',
  },
  {
    q: 'Do you offer Cash on Delivery (COD)?',
    a: 'Yes, Cash on Delivery is available nationwide. You can also pay securely via bKash, Nagad, or Credit/Debit Cards.',
  },
  {
    q: 'What is your warranty and replacement policy?',
    a: 'If any product has a manufacturing defect, we provide a hassle-free 7-day replacement along with official brand warranty coverage.',
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState(getFeaturedIslamicProducts(10));
  const [newArrivals, setNewArrivals] = useState(getNewArrivalIslamicProducts(5));
  const [bestSellers, setBestSellers] = useState(getBestSellerIslamicProducts(5));
  const [samsungHonorFlagships] = useState(
    ISLAMIC_PRODUCTS.filter(
      (p) =>
        p.category?.slug === 'smartphones' &&
        (p.name.toLowerCase().includes('samsung') || p.name.toLowerCase().includes('honor'))
    )
  );
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const [fRes, nRes] = await Promise.all([
        fetch('/api/products?featured=true&limit=10'),
        fetch('/api/products?isNewArrival=true&limit=5'),
      ]);
      const [fData, nData] = await Promise.all([fRes.json(), nRes.json()]);

      if (fData.products && fData.products.length > 0) {
        setFeaturedProducts(fData.products);
      }
      if (nData.products && nData.products.length > 0) {
        setNewArrivals(nData.products);
      }
    } catch (e) {
      // Fallback already initialized from lib/islamicCatalog
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus('Thank you for subscribing to Singair Mobile Zone updates!');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#F2F4F8] min-h-screen text-[#111111]">
      {/* ── Hero Slider + Quick Finder + Notice Bar ─────────────── */}
      <HeroBanner />

      {/* ── 4-Column Features Info Strip ─────────────────────────── */}
      <Features />

      {/* ── Star Tech-Style Featured Category Icon Grid ──────────── */}
      <section className="py-8 md:py-10">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#111111]">
              Featured Category
            </h2>
            <p className="text-xs md:text-sm text-[#666666] mt-1">
              Get your desired phone &amp; accessories from Featured Category!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-white rounded-xl p-4 flex flex-col items-center justify-center text-center border border-gray-200 shadow-sm hover:border-[#EF4A23] hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#F2F4F8] group-hover:bg-[#FFF1ED] flex items-center justify-center mb-2.5 transition-colors">
                  <cat.Icon className="w-6 h-6 text-[#081621] group-hover:text-[#EF4A23] transition-colors" />
                </div>
                <span className="text-xs md:text-[13px] font-bold text-[#111111] group-hover:text-[#EF4A23] transition-colors leading-snug">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products (5-Column Star Tech Grid) ──────────── */}
      <section className="py-6 md:py-10">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-[#111111]">
              Featured Products
            </h2>
            <p className="text-xs md:text-sm text-[#666666] mt-1">
              Check &amp; Get Your Desired Smartphone or Gadget!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {featuredProducts.slice(0, 10).map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-xs md:text-sm font-bold bg-[#3749BB] hover:bg-[#081621] text-white transition-colors shadow-sm"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ─────────────────────────────────────────── */}
      <section className="py-6 md:py-10">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-300">
            <h2 className="text-lg md:text-xl font-extrabold text-[#111111]">
              New Arrivals (Latest Samsung &amp; Honor)
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#3749BB] hover:text-[#EF4A23] transition-colors"
            >
              <span>See More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {newArrivals.slice(0, 5).map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────────────────────── */}
      <section className="py-6 md:py-10">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-300">
            <h2 className="text-lg md:text-xl font-extrabold text-[#111111]">
              Best Sellers
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#3749BB] hover:text-[#EF4A23] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {bestSellers.slice(0, 5).map((product) => (
              <ProductCard key={product._id || product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Samsung & Honor Flagship Highlight Strip ─────────────── */}
      {samsungHonorFlagships.length > 0 && (
        <section className="py-10 bg-[#081621] text-white my-4">
          <div className="max-w-[1320px] mx-auto px-3 md:px-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#EF4A23] text-white mb-2">
                  SAMSUNG &amp; HONOR FLAGSHIP ZONE
                </span>
                <h2 className="text-xl md:text-2xl font-extrabold text-white">
                  Latest Samsung Galaxy &amp; Honor 5G Smartphones
                </h2>
              </div>
              <Link
                href="/category/smartphones"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-bold bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors self-start sm:self-auto"
              >
                <span>All Smartphones</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {samsungHonorFlagships.slice(0, 3).map((product) => (
                <div
                  key={product._id || product.slug}
                  className="bg-[#0F2438] border border-white/10 rounded p-4 flex flex-col justify-between hover:border-[#EF4A23] transition-colors"
                >
                  <div className="relative aspect-video rounded overflow-hidden mb-3 bg-white">
                    <img
                      src={product.featuredImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-white mb-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-2 mb-3">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-lg font-extrabold text-[#EF4A23]">
                        ৳{product.sellingPrice.toLocaleString()}
                      </span>
                      <Link
                        href={`/product/${product.slug}`}
                        className="px-3.5 py-1.5 rounded text-xs font-bold bg-[#3749BB] hover:bg-[#EF4A23] text-white transition-colors"
                      >
                        Buy Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Store SEO Info & FAQ Block ───────────────────────────── */}
      <section className="py-8">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4 space-y-6">
          <div className="bg-white rounded border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg md:text-xl font-extrabold text-[#111111] mb-3">
              Singair Mobile Zone — Leading Smartphone &amp; Accessories Shop in Bangladesh
            </h2>
            <p className="text-xs md:text-sm text-[#444444] leading-relaxed mb-3">
              Singair Mobile Zone is your trusted online destination for official smartphones and mobile accessories in Bangladesh.
              Explore the latest Samsung Galaxy S25 Ultra, Z Fold6, Z Flip6, Honor Magic6 Pro, Magic V3, Honor 200 Pro, Apple iPhone 15 Pro Max, along with genuine TWS earbuds, AMOLED smartwatches, GaN fast chargers, power banks, and protective cases.
            </p>
            <p className="text-xs md:text-sm text-[#666666] leading-relaxed">
              Every product is 100% authentic with official warranty coverage, transparent pricing, nationwide Cash on Delivery, and fast shipping to your doorstep.
            </p>
          </div>

          <div className="bg-white rounded border border-gray-200 p-6 md:p-8 shadow-sm">
            <h3 className="text-base md:text-lg font-extrabold text-[#111111] mb-4">
              Frequently Asked Questions (FAQ)
            </h3>
            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-3.5 md:p-4 text-left font-bold text-xs md:text-sm flex items-center justify-between gap-4 bg-[#F9FAFB] hover:bg-[#F2F4F8] text-[#111111]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform flex-shrink-0 text-[#EF4A23] ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-3.5 md:p-4 text-xs md:text-sm text-[#444444] leading-relaxed border-t border-gray-200 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0F2438] text-white rounded p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base md:text-lg font-extrabold text-white">
                Subscribe for New Phone Launches &amp; Special Deals
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                Enter your email to get instant updates on latest Samsung, Honor &amp; gadget offers.
              </p>
            </div>
            <div className="w-full md:w-auto">
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="flex-1 md:w-64 px-3.5 py-2.5 rounded text-xs md:text-sm bg-white text-[#111111] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded text-xs md:text-sm font-bold bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors flex-shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {newsletterStatus && (
                <p className="mt-2 text-xs text-green-400 flex items-center gap-1">
                  <CheckCircle2 size={13} />
                  <span>{newsletterStatus}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
