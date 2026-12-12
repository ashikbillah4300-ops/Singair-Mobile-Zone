'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, X, Filter } from 'lucide-react';
import { ISLAMIC_CATEGORIES, ISLAMIC_PRODUCTS } from '@/lib/islamicCatalog';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [products, setProducts] = useState(ISLAMIC_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [priceFilter, setPriceFilter] = useState('all');
  const [stockOnly, setStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchApiProducts = async () => {
      try {
        const res = await fetch('/api/products?limit=50');
        const data = await res.json();
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (e) {
        // Fallback to ISLAMIC_PRODUCTS
      }
    };
    fetchApiProducts();
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => {
        const catSlug = p.category?.slug || p.category;
        return catSlug === selectedCategory;
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => {
        const nameMatch = p.name && p.name.toLowerCase().includes(q);
        const nameBnMatch = p.nameBn && p.nameBn.toLowerCase().includes(q);
        const descMatch = p.description && p.description.toLowerCase().includes(q);
        const tagMatch = p.tags && p.tags.some((t) => t.toLowerCase().includes(q));
        return nameMatch || nameBnMatch || descMatch || tagMatch;
      });
    }

    if (priceFilter === 'under-5000') {
      list = list.filter((p) => (p.sellingPrice || 0) < 5000);
    } else if (priceFilter === '5000-50000') {
      list = list.filter((p) => (p.sellingPrice || 0) >= 5000 && (p.sellingPrice || 0) <= 50000);
    } else if (priceFilter === 'above-50000') {
      list = list.filter((p) => (p.sellingPrice || 0) > 50000);
    }

    if (stockOnly) {
      list = list.filter((p) => (p.stockQuantity || 10) > 0 && p.stockStatus !== 'out_of_stock');
    }

    if (sortBy === 'price-low') {
      list.sort((a, b) => (a.sellingPrice || 0) - (b.sellingPrice || 0));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => (b.sellingPrice || 0) - (a.sellingPrice || 0));
    }

    return list;
  }, [products, selectedCategory, searchQuery, priceFilter, stockOnly, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceFilter('all');
    setStockOnly(false);
    setSortBy('newest');
  };

  return (
    <div className="min-h-screen bg-[#F2F4F8] text-[#111111]">
      {/* ── Page Header Strip ─────────────────────────────────────── */}
      <div className="py-8 md:py-10 bg-[#081621] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-widest font-bold mb-1.5 text-[#EF4A23]">
            Singair Mobile Zone Official Catalog
          </p>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-2">
            All Smartphones &amp; Accessories
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto">
            Browse the latest Samsung Galaxy, Honor, Apple iPhone, Earbuds, Smartwatches, Chargers &amp; Power Banks.
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-4 py-6">
        {/* ── Controls Bar ────────────────────────────────────────── */}
        <div className="bg-white rounded p-4 border border-gray-200 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Samsung, Honor, iPhone, Charger..."
                className="w-full pl-9 pr-8 py-2 text-xs md:text-sm rounded border border-gray-300 bg-[#F9FAFB] text-[#111111] focus:outline-none focus:border-[#EF4A23]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 justify-between md:justify-end">
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold border border-gray-300 bg-[#F9FAFB]"
              >
                <Filter size={14} />
                <span>Filters</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500 hidden sm:inline">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 text-xs md:text-sm rounded border border-gray-300 bg-[#F9FAFB] focus:outline-none font-medium cursor-pointer"
                >
                  <option value="newest">Default (Newest)</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 mt-3 border-t border-gray-200">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#081621] text-white'
                  : 'bg-[#F2F4F8] text-[#111111] hover:bg-[#EF4A23] hover:text-white'
              }`}
            >
              All ({products.length})
            </button>
            {ISLAMIC_CATEGORIES.map((cat) => {
              const count = products.filter(
                (p) => (p.category?.slug || p.category) === cat.slug
              ).length;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                    selectedCategory === cat.slug
                      ? 'bg-[#EF4A23] text-white'
                      : 'bg-[#F2F4F8] text-[#111111] hover:bg-[#081621] hover:text-white'
                  }`}
                >
                  <span>{cat.name}</span>
                  {count > 0 && <span className="opacity-75 text-[10px]">({count})</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Main Layout: Sidebar Filters + Products Grid ────────── */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-start">
          <aside
            className={`${
              mobileFilterOpen ? 'block' : 'hidden'
            } md:block md:col-span-1 bg-white rounded p-5 border border-gray-200 shadow-sm space-y-5 md:sticky md:top-28`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5">
                <SlidersHorizontal size={15} className="text-[#EF4A23]" />
                <span>Filter Options</span>
              </h3>
              {(selectedCategory !== 'all' || priceFilter !== 'all' || stockOnly || searchQuery) && (
                <button
                  onClick={resetFilters}
                  className="text-[11px] text-[#EF4A23] font-bold hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                Category
              </h4>
              <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors ${
                    selectedCategory === 'all'
                      ? 'font-bold bg-[#FFF1ED] text-[#EF4A23] border-l-2 border-[#EF4A23]'
                      : 'text-gray-600 hover:text-[#111111]'
                  }`}
                >
                  All Categories
                </button>
                {ISLAMIC_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors truncate block ${
                      selectedCategory === cat.slug
                        ? 'font-bold bg-[#FFF1ED] text-[#EF4A23] border-l-2 border-[#EF4A23]'
                        : 'text-gray-600 hover:text-[#111111]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                Price Range (৳ BDT)
              </h4>
              <div className="space-y-2 text-xs">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under-5000', label: 'Under ৳5,000' },
                  { id: '5000-50000', label: '৳5,000 – ৳50,000' },
                  { id: 'above-50000', label: 'Above ৳50,000' },
                ].map((p) => (
                  <label key={p.id} className="flex items-center gap-2 cursor-pointer text-[#111111]">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={priceFilter === p.id}
                      onChange={() => setPriceFilter(p.id)}
                      className="accent-[#EF4A23]"
                    />
                    <span>{p.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                Availability
              </h4>
              <label className="flex items-center gap-2 cursor-pointer text-xs text-[#111111]">
                <input
                  type="checkbox"
                  checked={stockOnly}
                  onChange={(e) => setStockOnly(e.target.checked)}
                  className="accent-[#EF4A23] rounded"
                />
                <span>In Stock Only</span>
              </label>
            </div>
          </aside>

          <main className="md:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded p-8 md:p-12 text-center border border-gray-200 shadow-sm">
                <p className="text-gray-600 text-base mb-4">No products matched your filters.</p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4 px-1">
                  <p className="text-xs text-gray-600">
                    Showing <span className="font-bold text-[#111111]">{filteredProducts.length}</span> product(s)
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product._id || product.slug} product={product} />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
