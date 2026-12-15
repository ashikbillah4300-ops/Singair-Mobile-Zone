import Link from 'next/link';
import { Truck, ShieldCheck, HeartHandshake, Smartphone } from 'lucide-react';

export const metadata = {
  title: 'About Us — Singair Mobile Zone',
  description: 'Learn about Singair Mobile Zone — Official Smartphones & Mobile Accessories Online Store in Bangladesh.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-10 md:py-14 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold mb-3 uppercase tracking-wider text-white bg-[#EF4A23]">
            <Smartphone size={13} />
            <span>About Us</span>
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#081621] mb-3">
            Singair Mobile Zone — Trusted Smartphone &amp; Gadget Shop
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Official Samsung Galaxy, Honor, Apple iPhone, Xiaomi smartphones, and original mobile accessories delivered nationwide.
          </p>
        </div>

        <div className="bg-white rounded p-6 md:p-10 border border-gray-200 shadow-sm mb-8 space-y-4 text-xs md:text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-[#081621]">Our Mission</h2>
          <p className="text-gray-700">
            Singair Mobile Zone is dedicated to providing authentic, official-warranty smartphones and genuine mobile accessories across Bangladesh at fair, transparent prices.
          </p>
          <p className="text-gray-600">
            From flagship Samsung Galaxy S25 Ultra, Z Fold6, Honor Magic6 Pro, and Apple iPhone models to durable button phones, TWS earbuds, AMOLED smartwatches, GaN fast chargers, and power banks — every item is quality-checked before dispatch.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="p-6 rounded bg-white border border-gray-200 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#FFF1ED] flex items-center justify-center mx-auto mb-3 text-[#EF4A23]">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-sm text-[#081621] mb-1">100% Genuine Products</h3>
            <p className="text-xs text-gray-600">
              Authentic devices and accessories backed by official brand warranty.
            </p>
          </div>

          <div className="p-6 rounded bg-white border border-gray-200 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#FFF1ED] flex items-center justify-center mx-auto mb-3 text-[#EF4A23]">
              <Truck size={24} />
            </div>
            <h3 className="font-bold text-sm text-[#081621] mb-1">Nationwide Delivery</h3>
            <p className="text-xs text-gray-600">
              Fast Cash on Delivery across Singair, Dhaka, and all districts of Bangladesh.
            </p>
          </div>

          <div className="p-6 rounded bg-white border border-gray-200 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#FFF1ED] flex items-center justify-center mx-auto mb-3 text-[#EF4A23]">
              <HeartHandshake size={24} />
            </div>
            <h3 className="font-bold text-sm text-[#081621] mb-1">Dedicated Support</h3>
            <p className="text-xs text-gray-600">
              Friendly after-sales support and 7-day replacement on manufacturing defects.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 rounded font-bold text-xs md:text-sm text-white bg-[#EF4A23] hover:bg-[#D53E1B] shadow transition-colors"
          >
            <span>Browse All Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
