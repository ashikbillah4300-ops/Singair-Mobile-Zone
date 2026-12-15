import mongoose from 'mongoose';
import Product from '@/models/Product';
import { ISLAMIC_PRODUCTS } from './islamicCatalog';
import { resolveCategoryObjectId } from './resolveCategory';

/**
 * Resolves a product ID or slug (including catalog IDs like 'prod-samsung-s25-ultra')
 * to a real MongoDB Product ObjectId, creating/upserting the product in DB if needed.
 */
export async function resolveProductObjectId(productIdOrSlug) {
  if (!productIdOrSlug) return null;

  const str = String(productIdOrSlug).trim();
  if (mongoose.Types.ObjectId.isValid(str)) {
    return new mongoose.Types.ObjectId(str);
  }

  // Try finding in MongoDB by slug first
  const catalogItem = ISLAMIC_PRODUCTS.find(
    (p) => p._id === str || p.slug === str
  );
  const targetSlug = catalogItem?.slug || str;

  let dbProd = await Product.findOne({ slug: targetSlug }).select('_id');
  if (dbProd) {
    return dbProd._id;
  }

  if (!catalogItem) {
    return null;
  }

  const { _id, ...rest } = catalogItem;
  const resolvedCatId = await resolveCategoryObjectId(catalogItem.category);

  dbProd = await Product.findOneAndUpdate(
    { slug: catalogItem.slug },
    {
      ...rest,
      category: resolvedCatId,
      isActive: true,
    },
    { upsert: true, new: true }
  ).select('_id');

  return dbProd?._id || null;
}
