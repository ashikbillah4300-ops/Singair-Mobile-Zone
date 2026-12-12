'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { X, Smartphone } from 'lucide-react';
import { useCategories } from '../context/CategoryContext';
import CategoryItem from './CategoryItem';
import { ISLAMIC_CATEGORIES } from '@/lib/islamicCatalog';

export default function CategoryMenu() {
  const [categories, setCategories] = useState(ISLAMIC_CATEGORIES);
  const { isSidebarOpen, closeSidebar } = useCategories();
  const sidebarRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories?nested=true', { cache: 'no-store' });
        const data = await res.json();
        if (data.categories && data.categories.length > 0) {
          setCategories(data.categories);
        }
      } catch (err) {
        // Fallback already set to ISLAMIC_CATEGORIES
      }
    };
    fetchCategories();
  }, []);

  if (!isSidebarOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] md:hidden">
      <div className="fixed inset-0 backdrop" onClick={closeSidebar} />

      <div
        ref={sidebarRef}
        className="sidebar flex flex-col justify-between overflow-hidden bg-white border-r border-gray-200"
      >
        <div>
          <div className="flex items-center justify-between p-4 bg-[#081621] text-white">
            <div className="flex items-center gap-2">
              <img
                src="/singair-mobile-zone-logo.png"
                alt="Singair Mobile Zone"
                className="h-6 w-auto object-contain rounded bg-white p-0.5"
              />
              <span className="text-xs text-[#EF4A23] font-bold uppercase tracking-wider">
                Categories
              </span>
            </div>
            <button
              onClick={closeSidebar}
              className="p-1 rounded text-white hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-3 overflow-y-auto max-h-[calc(100vh-140px)] space-y-1">
            <Link
              href="/shop"
              onClick={closeSidebar}
              className="flex items-center gap-2 px-3 py-2.5 rounded font-bold text-sm text-white mb-2 bg-[#EF4A23]"
            >
              <Smartphone size={16} />
              <span>All Phones & Accessories</span>
            </Link>

            {categories.map((cat) => (
              <CategoryItem key={cat._id || cat.slug} category={cat} level={0} />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 text-center text-xs bg-[#F2F4F8] text-[#666666]">
          <p className="font-bold text-[#081621]">Singair Mobile Zone</p>
          <p className="text-[10px] mt-0.5">Official Smartphones & Accessories</p>
        </div>
      </div>
    </div>
  );
}
