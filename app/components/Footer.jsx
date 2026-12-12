'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { ISLAMIC_CATEGORIES } from '@/lib/islamicCatalog';
import { cleanWhatsAppNumber } from '@/lib/whatsapp';

export default function Footer() {
  const [contactInfo, setContactInfo] = useState({
    phone: '+880 1700-000000',
    email: 'support@singairmobilezone.com',
    address: 'সিঙ্গাইর, মানিকগঞ্জ / ঢাকা, বাংলাদেশ',
  });

  useEffect(() => {
    let isMounted = true;
    async function fetchContact() {
      try {
        const res = await fetch('/api/contact/settings', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data?.settings && isMounted) {
            setContactInfo({
              phone: data.settings.contactPhone || data.settings.whatsappNumber || '+880 1700-000000',
              email: data.settings.contactEmail || 'support@singairmobilezone.com',
              address: data.settings.contactAddress || 'সিঙ্গাইর, মানিকগঞ্জ / ঢাকা, বাংলাদেশ',
            });
          }
        }
      } catch (e) {
        // Keep fallback
      }
    }
    fetchContact();

    const handleUpdate = (e) => {
      if (e?.detail) {
        setContactInfo((prev) => ({
          phone: e.detail.contactPhone || e.detail.whatsappNumber || prev.phone,
          email: e.detail.contactEmail || prev.email,
          address: e.detail.contactAddress || prev.address,
        }));
      } else {
        fetchContact();
      }
    };

    window.addEventListener('whatsapp-settings-updated', handleUpdate);
    window.addEventListener('storage', (e) => {
      if (e.key === 'whatsapp_settings_sync') fetchContact();
    });

    return () => {
      isMounted = false;
      window.removeEventListener('whatsapp-settings-updated', handleUpdate);
    };
  }, []);

  const phoneHref = `tel:${cleanWhatsAppNumber(contactInfo.phone)}`;

  return (
    <footer className="bg-[#081621] text-gray-300 mt-10">
      <div className="max-w-[1320px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* ── Support Column (Star Tech Pill Boxes) ───────────────── */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
              SUPPORT
            </h4>

            <div className="space-y-3">
              <a
                href={phoneHref}
                className="flex items-center gap-3.5 px-4 py-3 rounded-full border border-white/15 hover:border-[#EF4A23] transition-colors group"
              >
                <div className="pr-3 border-r border-white/15">
                  <Phone className="w-5 h-5 text-white group-hover:text-[#EF4A23] transition-colors" />
                </div>
                <div>
                  <span className="block text-[11px] text-gray-400">সকাল ৯টা - রাত ১০টা</span>
                  <span className="block text-sm font-bold text-[#EF4A23]">
                    {contactInfo.phone}
                  </span>
                </div>
              </a>

              <Link
                href="/contact"
                className="flex items-center gap-3.5 px-4 py-3 rounded-full border border-white/15 hover:border-[#EF4A23] transition-colors group"
              >
                <div className="pr-3 border-r border-white/15">
                  <MapPin className="w-5 h-5 text-white group-hover:text-[#EF4A23] transition-colors" />
                </div>
                <div>
                  <span className="block text-[11px] text-gray-400">Store Locator</span>
                  <span className="block text-sm font-bold text-[#EF4A23]">
                    আমাদের শোরুম ও যোগাযোগ
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* ── About Us / Quick Links (2 Columns) ─────────────────── */}
          <div className="md:col-span-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
              ABOUT US & CATEGORIES
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-[13px]">
              <Link href="/about" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                আমাদের সম্পর্কে
              </Link>
              <Link href="/shop" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                সকল পণ্য (Shop)
              </Link>
              <Link href="/orders" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                অর্ডার ট্র্যাকিং
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-[#EF4A23] transition-colors">
                রিটার্ন ও রিফান্ড পলিসি
              </Link>
              {ISLAMIC_CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="text-gray-400 hover:text-[#EF4A23] transition-colors"
                >
                  {cat.nameBn}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Stay Connected ─────────────────────────────────────── */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
              STAY CONNECTED
            </h4>
            <p className="text-sm font-bold text-white mb-1">Singair Mobile Zone</p>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              {contactInfo.address}
            </p>
            <p className="text-xs text-gray-400 mb-1">Email:</p>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-xs font-semibold text-[#EF4A23] hover:underline block mb-4"
            >
              {contactInfo.email}
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 mb-4">
              {[
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Youtube, href: '#', label: 'Youtube' },
              ].map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#EF4A23] text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 text-[10px]">
              {['Cash on Delivery', 'bKash', 'Nagad', 'Cards'].map((p, i) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded bg-white/10 text-gray-200 font-medium"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Copyright Bar ───────────────────────────────────── */}
      <div className="border-t border-white/10 bg-[#050E17]">
        <div className="max-w-[1320px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Singair Mobile Zone | All rights reserved</p>
          <p className="text-[11px]">Powered by Singair Mobile Zone</p>
        </div>
      </div>
    </footer>
  );
}
