import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import { ChevronRight, ArrowLeft, Smartphone } from 'lucide-react';
import dbConnect from '@/lib/db';
import { Category, Product } from '@/models';
import {
  getIslamicCategoryBySlug,
  getIslamicProductsByCategory,
  ISLAMIC_CATEGORIES,
} from '@/lib/islamicCatalog';

export const dynamic = 'force-dynamic';

async function loadCategoryData(slug) {
  let category = null;
  let subcategories = [];
  let products = [];

  try {
    await dbConnect();
    const dbCat = await Category.findOne({ slug }).lean();
    if (dbCat) {
      category = dbCat;
      subcategories = await Category.find({ parentId: dbCat._id, isActive: true }).lean();
      const catIds = [dbCat._id, ...subcategories.map((s) => s._id)];
      products = await Product.find({ category: { $in: catIds }, isActive: true })
        .populate('category', 'name nameBn slug')
        .sort({ createdAt: -1 })
        .lean();
    }
  } catch (err) {
    console.warn('Category page DB fallback:', err.message);
  }

  if (!category) {
    category = getIslamicCategoryBySlug(slug);
    subcategories = category?.subcategories || [];
  }

  if (products.length === 0) {
    products = getIslamicProductsByCategory(slug);
  }

  // Serialize Mongo ObjectIds / Dates cleanly for Client ProductCard
  const safeProducts = JSON.parse(JSON.stringify(products));
  const safeCategory = category ? JSON.parse(JSON.stringify(category)) : null;
  const safeSubcategories = JSON.parse(JSON.stringify(subcategories));

  return { category: safeCategory, subcategories: safeSubcategories, products: safeProducts };
}

export async function generateMetadata({ params }) {
  const cat = getIslamicCategoryBySlug(params.slug);
  return {
    title: cat ? `${cat.name} — Singair Mobile Zone` : `${params.slug} — Singair Mobile Zone`,
    description: cat?.description || 'Explore official smartphones and mobile accessories at Singair Mobile Zone.',
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = params;
  const { category, subcategories, products } = await loadCategoryData(slug);

  const title = category?.name || slug.replace(/-/g, ' ');

  return (
    <div className="min-h-screen py-8 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4">
        {/* ── Breadcrumb ────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
          <Link href="/" className="hover:text-[#EF4A23]">Home</Link>
          <ChevronRight size={13} />
          <Link href="/categories" className="hover:text-[#EF4A23]">Categories</Link>
          <ChevronRight size={13} />
          <span className="text-[#081621] font-semibold capitalize">{title}</span>
        </div>

        {/* ── Category Header Banner ────────────────────────────────── */}
        <div className="rounded p-6 md:p-8 mb-6 bg-[#081621] text-white shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider bg-[#EF4A23] text-white mb-2.5">
              <Smartphone size={12} />
              <span>Singair Mobile Zone</span>
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold mb-2 text-white capitalize">
              {title}
            </h1>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
              {category?.description || 'Browse authentic smartphones and mobile accessories with official warranty.'}
            </p>
          </div>
        </div>

        {/* ── Subcategories Pills if available ───────────────────────── */}
        {subcategories && subcategories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
            <span className="text-xs font-bold text-gray-600 whitespace-nowrap mr-1">
              Subcategories:
            </span>
            {subcategories.map((sub) => (
              <Link
                key={sub._id || sub.name}
                href={sub.slug && sub.slug !== slug ? `/category/${sub.slug}` : `/search?q=${encodeURIComponent(sub.name)}`}
                className="px-3 py-1.5 rounded text-xs font-semibold bg-white border border-gray-200 text-[#081621] hover:border-[#EF4A23] hover:text-[#EF4A23] whitespace-nowrap shadow-xs transition-colors"
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}

        {/* ── Products Grid or Empty State ───────────────────────────── */}
        {products.length > 0 ? (
          <div>
            <div className="flex items-center justify-between mb-4 px-1">
              <p className="text-xs text-gray-600">
                Showing <span className="font-bold text-[#081621]">{products.length}</span> product(s)
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
              {products.map((product) => (
                <ProductCard key={product._id || product.slug} product={product} />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded p-10 md:p-14 text-center border border-gray-200 shadow-sm max-w-lg mx-auto">
            <p className="text-base font-bold text-[#081621] mb-2">
              No products found in this category yet.
            </p>
            <p className="text-xs text-gray-500 mb-6">
              Explore our other categories for the latest Samsung, Honor &amp; mobile accessories.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B]"
            >
              <ArrowLeft size={14} />
              <span>Browse All Products</span>
            </Link>
          </div>
        )}

        {/* ── Other Categories Strip ────────────────────────────────── */}
        <div className="mt-10 pt-8 border-t border-gray-300">
          <h3 className="text-sm font-bold text-[#081621] mb-3">Other Categories</h3>
          <div className="flex flex-wrap gap-2">
            {ISLAMIC_CATEGORIES.filter((c) => c.slug !== slug).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="px-3.5 py-2 rounded bg-white border border-gray-200 text-xs font-semibold text-[#111111] hover:border-[#EF4A23] hover:text-[#EF4A23] transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
