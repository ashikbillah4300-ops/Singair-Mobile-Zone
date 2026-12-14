import mongoose from 'mongoose';
import Category from '@/models/Category';
import { ISLAMIC_CATEGORIES } from './islamicCatalog';

/**
 * Resolves a category input (ObjectId, string slug/id like 'cat-smartphones', or object)
 * to a valid MongoDB Category ObjectId, creating the Category document if needed.
 */
export async function resolveCategoryObjectId(categoryInput) {
  if (!categoryInput) return undefined;

  const rawId =
    typeof categoryInput === 'object'
      ? categoryInput._id || categoryInput.slug || categoryInput.name
      : categoryInput;

  if (!rawId) return undefined;

  if (mongoose.Types.ObjectId.isValid(rawId)) {
    return rawId;
  }

  const rawSlug = typeof categoryInput === 'object' ? categoryInput.slug : undefined;

  const catalogCat =
    ISLAMIC_CATEGORIES.find(
      (c) =>
        c._id === rawId ||
        c.slug === rawId ||
        c.slug === rawSlug ||
        c.name === rawId
    ) || null;

  const targetSlug = (catalogCat?.slug || rawSlug || String(rawId))
    .toLowerCase()
    .replace(/^cat-/, '');

  let dbCat = await Category.findOne({ slug: targetSlug });
  if (!dbCat) {
    dbCat = await Category.create({
      name: catalogCat?.name || (typeof categoryInput === 'object' ? categoryInput.name : targetSlug),
      nameBn: catalogCat?.nameBn || catalogCat?.name || targetSlug,
      slug: targetSlug,
      description: catalogCat?.description || '',
      icon: catalogCat?.icon || '',
      image: catalogCat?.image || '',
      isFeatured: catalogCat?.isFeatured ?? true,
      isActive: true,
      orderBy: catalogCat?.orderBy ?? 0,
    });
  }

  return dbCat._id;
}
