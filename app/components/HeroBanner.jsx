'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Search, ArrowRight, Flame } from 'lucide-react';

const heroSlides = [
  {
    id: 1,
    tag: 'Latest Samsung Flagship',
    title: 'Samsung Galaxy S25 Ultra &\nZ Fold6 Series Now Available',
    description: 'Experience Galaxy AI, 200MP Pro-grade Camera & Official Warranty at the best price in Bangladesh.',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1200&h=600&fit=crop&q=85',
    link: '/search?q=Samsung',
    ctaPrimary: 'Shop Samsung',
  },
  {
    id: 2,
    tag: 'Honor Magic & 200 Series',
    title: 'Honor Magic6 Pro, Magic V3 &\nHonor 200 Pro 5G',
    description: 'Studio-level Portrait Master, Ultra-Bounce Anti-Drop displays & massive Silicon-Carbon batteries.',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200&h=600&fit=crop&q=85',
    link: '/search?q=Honor',
    ctaPrimary: 'Shop Honor',
  },
  {
    id: 3,
    tag: 'Audio & Power Accessories',
    title: 'Original Earbuds, Smartwatches\n& GaN Fast Chargers',
    description: 'Apple AirPods Pro 2, Anker Soundcore, Amazfit & Xiaomi 50W Power Banks with nationwide delivery.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200&h=600&fit=crop&q=85',
    link: '/category/earbuds-audio',
    ctaPrimary: 'Explore Accessories',
  },
];

export default function HeroBanner({ autoPlayInterval = 5000 }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % heroSlides.length);
    }, autoPlayInterval);
    return () => clearInterval(t);
  }, [autoPlayInterval]);

  return (
    <section className="pt-4 pb-2 bg-[#F2F4F8]">
      <div className="max-w-[1320px] mx-auto px-3 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* ── Main Hero Slider ─────────────────────────────────── */}
          <div className="lg:col-span-9 relative h-[230px] sm:h-[340px] md:h-[400px] rounded overflow-hidden group shadow-sm bg-[#081621]">
            {heroSlides.map((banner, i) => (
              <div
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  i === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(8,22,33,0.92) 0%, rgba(8,22,33,0.65) 55%, rgba(8,22,33,0.20) 100%)',
                  }}
                />
                <div className="absolute inset-0 flex items-center">
                  <div className="p-5 sm:p-8 md:p-12 max-w-xl">
                    <span className="inline-block px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider bg-[#EF4A23] text-white mb-2.5">
                      {banner.tag}
                    </span>
                    <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white mb-2.5 leading-tight whitespace-pre-line">
                      {banner.title}
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-200 mb-5 line-clamp-2">
                      {banner.description}
                    </p>
                    <Link
                      href={banner.link}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs sm:text-sm font-bold bg-[#EF4A23] hover:bg-[#D53E1B] text-white transition-colors shadow"
                    >
                      <span>{banner.ctaPrimary}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() =>
                setCurrentSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#EF4A23] text-[#081621] hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((p) => (p + 1) % heroSlides.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#EF4A23] text-[#081621] hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide ? 'w-8 bg-[#EF4A23]' : 'w-3 bg-white/60'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* ── Right Side Boxes (Quick Phone Finder + Promo) ───────── */}
          <div className="lg:col-span-3 hidden lg:flex flex-col gap-4 h-[400px]">
            <div className="bg-[#FFE8A1] rounded p-5 flex flex-col justify-between shadow-sm border border-[#F5D67B]">
              <div>
                <h3 className="text-base font-extrabold text-[#081621] text-center mb-1">
                  Quick Phone Finder
                </h3>
                <p className="text-[11px] text-[#444] text-center mb-3">
                  Search by brand or model name
                </p>
                <form action="/search" method="GET" className="space-y-2.5">
                  <div className="relative">
                    <input
                      type="text"
                      name="q"
                      placeholder="Samsung, Honor, iPhone..."
                      className="w-full h-9 pl-3 pr-8 text-xs rounded bg-white border border-gray-300 text-[#111] focus:outline-none focus:border-[#3749BB]"
                    />
                    <Search className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-9 rounded text-xs font-bold text-white bg-[#3749BB] hover:bg-[#081621] transition-colors"
                  >
                    Find Product
                  </button>
                </form>
              </div>
            </div>

            <Link
              href="/search?q=Honor"
              className="relative flex-1 rounded overflow-hidden group shadow-sm border border-gray-200"
            >
              <img
                src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=400&fit=crop&q=80"
                alt="Honor & Smartwatches"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,22,33,0.15) 0%, rgba(8,22,33,0.88) 100%)',
                }}
              />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <span className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded text-[10px] font-bold bg-[#EF4A23] text-white mb-1.5">
                  <Flame className="w-3 h-3" /> HOT DEAL
                </span>
                <h4 className="text-sm font-bold text-white leading-snug">
                  Latest Honor 5G & Smartwatches
                </h4>
                <span className="text-[11px] text-gray-200 mt-0.5 group-hover:text-[#EF4A23] transition-colors">
                  Shop Now →
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* ── Notice Ticker Pill ───────────────────────────────────── */}
        <div className="mt-4 bg-white rounded-full px-4 py-2.5 shadow-sm border border-gray-200 flex items-center gap-3 overflow-hidden">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EF4A23] text-white text-[11px] font-bold flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Notice
          </span>
          <p className="text-xs md:text-[13px] font-medium text-[#111111] truncate">
            Welcome to Singair Mobile Zone! Latest Samsung Galaxy & Honor 5G Smartphones now in stock with fast nationwide Cash on Delivery.
          </p>
        </div>
      </div>
    </section>
  );
}
