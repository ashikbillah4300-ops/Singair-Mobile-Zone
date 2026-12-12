'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';
import { ISLAMIC_PRODUCTS } from '@/lib/islamicCatalog';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const lowerQuery = query.toLowerCase();

  const matchingProducts = !query
    ? []
    : ISLAMIC_PRODUCTS.filter((p) => {
        const nameMatch = p.name && p.name.toLowerCase().includes(lowerQuery);
        const nameBnMatch = p.nameBn && p.nameBn.toLowerCase().includes(lowerQuery);
        const descMatch = p.description && p.description.toLowerCase().includes(lowerQuery);
        const catMatch = p.category?.name && p.category.name.toLowerCase().includes(lowerQuery);
        const tagMatch = p.tags && p.tags.some((t) => t.toLowerCase().includes(lowerQuery));
        return nameMatch || nameBnMatch || descMatch || catMatch || tagMatch;
      });

  return (
    <div className="min-h-screen py-8 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-2">
            <Link href="/" className="hover:text-[#EF4A23]">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#EF4A23]">All Products</Link>
            <span>/</span>
            <span className="text-[#111111] font-semibold">Search Results</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-[#111111]">
            {query ? `Search Results for "${query}"` : 'Search Products'}
          </h1>
          {query && (
            <p className="text-xs md:text-sm text-[#666666] mt-1">
              Found {matchingProducts.length} matching product(s)
            </p>
          )}
        </div>

        {!query ? (
          <div className="bg-white rounded p-10 text-center border border-gray-200">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-[#666666]">Enter a phone brand, model, or accessory name above to search.</p>
          </div>
        ) : matchingProducts.length === 0 ? (
          <div className="bg-white rounded p-10 text-center border border-gray-200 max-w-xl mx-auto">
            <p className="text-base font-bold text-[#111111] mb-2">
              Sorry, no products found for &quot;{query}&quot;.
            </p>
            <p className="text-xs text-[#666666] mb-5">
              Please check the spelling or browse all available smartphones and accessories.
            </p>
            <Link
              href="/shop"
              className="inline-block px-5 py-2.5 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B]"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {matchingProducts.map((p) => (
              <ProductCard key={p._id || p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
