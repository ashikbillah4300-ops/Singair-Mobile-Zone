import Link from 'next/link';
import { ArrowRight, Smartphone } from 'lucide-react';
import { ISLAMIC_CATEGORIES } from '@/lib/islamicCatalog';

export const metadata = {
  title: 'All Categories — Singair Mobile Zone',
  description: 'Browse all smartphone and mobile accessory categories at Singair Mobile Zone.',
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen py-8 md:py-12 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold mb-3 uppercase tracking-wider text-white bg-[#EF4A23]">
            <Smartphone size={13} />
            <span>Mobile &amp; Accessories</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-[#081621]">
            All Product Categories
          </h1>
          <p className="text-xs md:text-sm text-gray-600">
            Select a category below to explore smartphones, earbuds, smartwatches, chargers, and accessories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {ISLAMIC_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group bg-white rounded p-4 border border-gray-200 shadow-sm hover:shadow-lg hover:border-[#EF4A23] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] rounded overflow-hidden mb-3 bg-[#F9FAFB]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-base text-[#081621] group-hover:text-[#EF4A23] transition-colors mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#3749BB] group-hover:text-[#EF4A23]">
                <span>{cat.subcategories?.length || 0} Subcategories</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
