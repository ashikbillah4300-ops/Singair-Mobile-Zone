'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Gift,
  BookOpen,
  ChevronDown,
  CheckCircle2,
  Shirt,
  Crown,
  Layers,
  CircleDot,
  MoonStar,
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

// ─── Star Tech-Style Featured Category Icon Grid ──────────────
const featuredCategories = [
  { nameBn: 'পাঞ্জাবি', nameEn: 'Panjabi', slug: 'panjabi', Icon: Shirt },
  { nameBn: 'আতর ও সুগন্ধি', nameEn: 'Attar', slug: 'attar', Icon: Sparkles },
  { nameBn: 'টুপি ও এক্সেসরিজ', nameEn: 'Topi', slug: 'topi', Icon: Crown },
  { nameBn: 'জায়নামাজ', nameEn: 'Prayer Mats', slug: 'prayer-mats', Icon: Layers },
  { nameBn: 'তসবিহ ও জিকির', nameEn: 'Tasbih', slug: 'tasbih', Icon: CircleDot },
  { nameBn: 'কুরআন ও বই', nameEn: 'Quran & Books', slug: 'quran-and-books', Icon: BookOpen },
  { nameBn: 'ইসলামিক উপহার', nameEn: 'Islamic Gifts', slug: 'islamic-gifts', Icon: Gift },
  { nameBn: 'রমজান ও ঈদ', nameEn: 'Ramadan & Eid', slug: 'ramadan-and-eid', Icon: MoonStar },
];

const faqs = [
  {
    q: 'Singair Mobile Zone-এর আতর কি সম্পূর্ণ অ্যালকোহলমুক্ত?',
    a: 'হ্যাঁ, Singair Mobile Zone-এর প্রতিটি আতর শতভাগ অ্যালকোহলমুক্ত খাঁটি কনসেনট্রেটেড পারফিউম অয়েল (Concentrated Perfume Oil), যা নামাজ ও ইবাদতের জন্য সম্পূর্ণরূপে হালাল ও পবিত্র।',
  },
  {
    q: 'ডেলিভারি কত দিনের মধ্যে পাওয়া যায়?',
    a: 'ঢাকা সিটির মধ্যে ২৪ থেকে ৪৮ ঘণ্টার মধ্যে এবং ঢাকার বাইরে সারাদেশের যেকোনো জেলায় ২ থেকে ৩ কার্যদিবসের মধ্যে হোম ডেলিভারি পৌঁছে দেওয়া হয়।',
  },
  {
    q: 'ক্যাশ অন ডেলিভারি (COD) সুবিধা আছে কি?',
    a: 'হ্যাঁ, সারাদেশে পণ্য হাতে পেয়ে দেখে মূল্য পরিশোধের (Cash on Delivery) নির্ভরযোগ্য সুবিধা রয়েছে। এছাড়াও bKash, Nagad বা কার্ডের মাধ্যমে পেমেন্ট করতে পারবেন।',
  },
  {
    q: 'সাইজ না মিললে বা সমস্যা থাকলে কি পরিবর্তন (Exchange) সম্ভব?',
    a: 'হ্যাঁ, পণ্য পাওয়ার পর সাইজ সমস্যা হলে ৭ দিনের মধ্যে আমাদের কাস্টমার সার্ভিসের মাধ্যমে অতি সহজেই এক্সচেঞ্জ বা রিটার্ন করতে পারবেন।',
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState(getFeaturedIslamicProducts(10));
  const [newArrivals, setNewArrivals] = useState(getNewArrivalIslamicProducts(5));
  const [bestSellers, setBestSellers] = useState(getBestSellerIslamicProducts(5));
  const [giftProducts] = useState(
    ISLAMIC_PRODUCTS.filter((p) => p.category?.slug === 'islamic-gifts')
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
    setNewsletterStatus('Singair Mobile Zone নিউজলেটারে সফলভাবে সাবস্ক্রাইব করার জন্য ধন্যবাদ!');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#F2F4F8] min-h-screen text-[#111111]">
      {/* ── Hero Slider + Right Side Boxes + Notice Bar ─────────── */}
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
              আপনার পছন্দের ক্যাটাগরি থেকে প্রয়োজনীয় পণ্য বেছে নিন!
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
                  {cat.nameBn}
                </span>
                <span className="text-[10px] text-[#666666] mt-0.5">{cat.nameEn}</span>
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
              দেখে নিন আমাদের বাছাইকৃত সেরা ইসলামিক পণ্যসমূহ!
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
              <span>সকল পণ্য দেখুন (View All)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ─────────────────────────────────────────── */}
      <section className="py-6 md:py-10">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-300">
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#111111]">
                New Arrivals (নতুন কালেকশন)
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#3749BB] hover:text-[#EF4A23] transition-colors"
            >
              <span>আরও দেখুন</span>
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
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#111111]">
                Best Sellers (জনপ্রিয় পণ্য)
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-xs md:text-sm font-bold text-[#3749BB] hover:text-[#EF4A23] transition-colors"
            >
              <span>সব দেখুন</span>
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

      {/* ── Islamic Gift Collection (Dark Navy Highlight Strip) ──── */}
      {giftProducts.length > 0 && (
        <section className="py-10 bg-[#081621] text-white my-4">
          <div className="max-w-[1320px] mx-auto px-3 md:px-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#EF4A23] text-white mb-2">
                  GIFT COLLECTION
                </span>
                <h2 className="text-xl md:text-2xl font-extrabold text-white">
                  ইসলামিক গিফট বক্স ও উপহার সামগ্রী
                </h2>
              </div>
              <Link
                href="/category/islamic-gifts"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-bold bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors self-start sm:self-auto"
              >
                <span>সকল গিফট বক্স</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {giftProducts.slice(0, 3).map((product) => (
                <div
                  key={product._id || product.slug}
                  className="bg-[#0F2438] border border-white/10 rounded p-4 flex flex-col justify-between hover:border-[#EF4A23] transition-colors"
                >
                  <div className="relative aspect-video rounded overflow-hidden mb-3 bg-white">
                    <img
                      src={product.featuredImage}
                      alt={product.nameBn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-white mb-1">
                      {product.nameBn}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-2 mb-3">
                      {product.descriptionBn}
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

      {/* ── Star Tech-Style Store SEO Info & FAQ Block ───────────── */}
      <section className="py-8">
        <div className="max-w-[1320px] mx-auto px-3 md:px-4 space-y-6">
          {/* Info Box */}
          <div className="bg-white rounded border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg md:text-xl font-extrabold text-[#111111] mb-3">
              Singair Mobile Zone — বাংলাদেশে ইসলামিক পণ্যের বিশ্বস্ত অনলাইন শপ
            </h2>
            <p className="text-xs md:text-sm text-[#444444] leading-relaxed mb-3">
              সিঙ্গাইর মোবাইল জোন (Singair Mobile Zone) বাংলাদেশের মুসলিম ভাই-বোনদের জন্য তৈরি একটি নির্ভরযোগ্য ইসলামিক লাইফস্টাইল ও ফ্যাশন ই-কমার্স প্ল্যাটফর্ম।
              আমরা নিয়ে এসেছি ১০০% কম্বড সুতির শালীন পাঞ্জাবি ও জুব্বা, সম্পূর্ণ অ্যালকোহলমুক্ত খাঁটি আতর, তুরস্কের আরামদায়ক ভেলভেট জায়নামাজ, হস্তনির্মিত প্রাকৃতিক কাঠের তসবিহ, প্রামাণ্য ইসলামিক গ্রন্থাবলী এবং মার্জিত ইসলামিক উপহার সামগ্রী।
            </p>
            <p className="text-xs md:text-sm text-[#666666] leading-relaxed">
              আমাদের প্রতিটি পণ্য নির্বাচিত হয় মান, শালীনতা ও ব্যবহারিক উপযোগিতার মাপকাঠিতে। স্বচ্ছ কেনাকাটার নিশ্চয়তা ও সারাদেশে দ্রুত হোম ডেলিভারির মাধ্যমে আপনার ইসলামিক লাইফস্টাইলকে সুন্দর করে তোলাই আমাদের লক্ষ্য।
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-white rounded border border-gray-200 p-6 md:p-8 shadow-sm">
            <h3 className="text-base md:text-lg font-extrabold text-[#111111] mb-4">
              সাধারণ জিজ্ঞাসা (FAQ)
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

          {/* Newsletter Strip */}
          <div className="bg-[#0F2438] text-white rounded p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base md:text-lg font-extrabold text-white">
                নতুন কালেকশন ও স্পেশাল অফারের আপডেট পান
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                আপনার ইমেইল দিয়ে সাবস্ক্রাইব করুন—নতুন পণ্য ও ছাড়ের খবর সবার আগে জানতে পারবেন।
              </p>
            </div>
            <div className="w-full md:w-auto">
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="আপনার ইমেইল দিন..."
                  required
                  className="flex-1 md:w-64 px-3.5 py-2.5 rounded text-xs md:text-sm bg-white text-[#111111] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded text-xs md:text-sm font-bold bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors flex-shrink-0"
                >
                  সাবস্ক্রাইব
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
