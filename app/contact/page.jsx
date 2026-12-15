'use client';

import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { cleanWhatsAppNumber } from '@/lib/whatsapp';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    phone: '+880 1700-000000',
    whatsappNumber: '01700000000',
    email: 'support@singairmobilezone.com',
    address: 'Singair, Manikganj / Dhaka, Bangladesh',
    workingHours: '9:00 AM - 10:00 PM (Daily)',
  });

  useEffect(() => {
    async function loadContactSettings() {
      try {
        const res = await fetch('/api/contact/settings', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data?.settings) {
            setContactInfo({
              phone: data.settings.contactPhone || data.settings.whatsappNumber || '+880 1700-000000',
              whatsappNumber: data.settings.whatsappNumber || '01700000000',
              email: data.settings.contactEmail || 'support@singairmobilezone.com',
              address: data.settings.contactAddress || 'Singair, Manikganj / Dhaka, Bangladesh',
              workingHours: data.settings.workingHours || '9:00 AM - 10:00 PM (Daily)',
            });
          }
        }
      } catch (err) {
        console.warn('Could not load dynamic contact info:', err);
      }
    }
    loadContactSettings();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const phoneLink = `tel:${cleanWhatsAppNumber(contactInfo.phone || contactInfo.whatsappNumber)}`;

  return (
    <div className="min-h-screen py-10 md:py-14 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest mb-2 text-[#EF4A23]">
            We Are Here To Help
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#081621] mb-3">
            Contact &amp; Customer Support
          </h1>
          <p className="text-xs md:text-sm text-gray-600">
            Reach out to us for smartphone inquiries, order tracking, warranty support, or showroom directions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="bg-white rounded p-6 md:p-8 border border-gray-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-[#081621] pb-3 border-b border-gray-200">
              Contact Information
            </h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#FFF1ED] text-[#EF4A23]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-[#081621]">Hotline &amp; WhatsApp</h3>
                  <a href={phoneLink} className="text-sm text-[#3749BB] hover:underline mt-0.5 block font-semibold">
                    {contactInfo.phone}
                  </a>
                  <p className="text-[11px] text-gray-500 mt-0.5">{contactInfo.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#FFF1ED] text-[#EF4A23]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-[#081621]">Email Support</h3>
                  <a href={`mailto:${contactInfo.email}`} className="text-sm text-[#3749BB] hover:underline mt-0.5 block font-semibold">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-[#FFF1ED] text-[#EF4A23]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-[#081621]">Showroom Address</h3>
                  <p className="text-xs md:text-sm text-gray-600 mt-0.5">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded p-6 md:p-8 border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-[#081621] pb-3 border-b border-gray-200 mb-5">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="p-6 text-center bg-green-50 border border-green-200 rounded">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" />
                <p className="font-bold text-sm text-green-800">Message Received!</p>
                <p className="text-xs text-green-700 mt-1">
                  Thank you for contacting Singair Mobile Zone. We will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-sm focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">Phone or Email *</label>
                  <input
                    type="text"
                    required
                    placeholder="017XXXXXXXX or email@example.com"
                    className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-sm focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your question or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded border border-gray-300 bg-[#F9FAFB] text-sm focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded font-bold text-sm text-white bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
