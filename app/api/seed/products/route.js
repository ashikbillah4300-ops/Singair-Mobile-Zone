import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import Category from '@/models/Category';
import { ISLAMIC_CATEGORIES, ISLAMIC_PRODUCTS } from '@/lib/islamicCatalog';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();

    // 1. Remove any legacy clothing/non-phone categories
    const oldClothingSlugs = [
      'panjabi',
      'attar',
      'topi',
      'prayer-mats',
      'tasbih',
      'quran-and-books',
      'islamic-gifts',
      'ramadan-and-eid',
    ];
    const oldCats = await Category.find({ slug: { $in: oldClothingSlugs } }).select('_id');
    const oldCatIds = oldCats.map((c) => c._id);
    if (oldCatIds.length > 0) {
      await Product.deleteMany({ category: { $in: oldCatIds } });
    }
    await Category.deleteMany({ slug: { $in: oldClothingSlugs } });

    // 2. Ensure all Mobile Phone & Accessories categories exist
    const categoryMap = {};
    for (const cat of ISLAMIC_CATEGORIES) {
      let existingCat = await Category.findOne({ slug: cat.slug });
      if (!existingCat) {
        existingCat = await Category.create({
          name: cat.name,
          nameBn: cat.nameBn,
          slug: cat.slug,
          icon: cat.icon,
          image: cat.image,
          description: cat.description,
          isFeatured: cat.isFeatured,
          orderBy: cat.orderBy,
          isActive: true,
        });
      }
      categoryMap[cat.slug] = existingCat._id;

      if (cat.subcategories && cat.subcategories.length > 0) {
        for (const sub of cat.subcategories) {
          const subSlug = `${cat.slug}-${sub.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          const existingSub = await Category.findOne({ slug: subSlug });
          if (!existingSub) {
            await Category.create({
              name: sub.name,
              nameBn: sub.nameBn,
              slug: subSlug,
              parentId: existingCat._id,
              isActive: true,
            });
          }
        }
      }
    }

    // 3. Seed Mobile Phones & Accessories Products
    let seededCount = 0;
    for (const prod of ISLAMIC_PRODUCTS) {
      const existing = await Product.findOne({ slug: prod.slug });
      const catId = categoryMap[prod.category?.slug] || null;

      if (!existing && catId) {
        await Product.create({
          name: prod.name,
          nameBn: prod.nameBn,
          slug: prod.slug,
          category: catId,
          regularPrice: prod.regularPrice,
          sellingPrice: prod.sellingPrice,
          stockQuantity: prod.stockQuantity,
          stockStatus: prod.stockStatus,
          featuredImage: prod.featuredImage,
          images: prod.images,
          sizes: prod.sizes || [],
          colors: prod.colors || [],
          description: prod.description,
          descriptionBn: prod.descriptionBn,
          specification: prod.specification,
          isFeatured: prod.isFeatured,
          isNewArrival: prod.isNewArrival,
          isBestSeller: prod.isBestSeller,
          isActive: true,
          tags: prod.tags,
        });
        seededCount++;
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Singair Mobile Zone Smartphones & Accessories catalog seeded to MongoDB!',
      categoriesCount: ISLAMIC_CATEGORIES.length,
      productsSeeded: seededCount,
      totalCatalogSize: ISLAMIC_PRODUCTS.length,
    });
  } catch (error) {
    console.error('Seed products error:', error);
    return NextResponse.json({ error: 'Seeding failed: ' + error.message }, { status: 500 });
  }
}
