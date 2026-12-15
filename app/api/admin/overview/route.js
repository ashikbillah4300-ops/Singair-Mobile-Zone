import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import {
  User,
  Product,
  Category,
  Order,
  Banner,
  Coupon,
  Analytics,
  ActivityLog,
  Setting,
} from '@/models';

export const dynamic = 'force-dynamic';

function isAdminAuthenticated() {
  const adminToken = cookies().get('adminToken')?.value;
  if (!adminToken) return false;
  try {
    const secret = process.env.JWT_SECRET || 'singair_mobile_zone_jwt_secret_2026';
    const decoded = jwt.verify(adminToken, secret);
    return decoded?.role === 'admin';
  } catch {
    return false;
  }
}

export async function GET(request) {
  try {
    if (!isAdminAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '30', 10);
    const exportType = searchParams.get('export');

    const t0 = Date.now();
    await dbConnect();
    const dbLatencyMs = Date.now() - t0;

    if (exportType === 'backup') {
      const [users, products, categories, orders, settings] = await Promise.all([
        User.find({}).select('-password -resetPasswordToken -resetPasswordExpire').lean(),
        Product.find({}).lean(),
        Category.find({}).lean(),
        Order.find({}).lean(),
        Setting.find({}).lean(),
      ]);

      return NextResponse.json({
        exportedAt: new Date().toISOString(),
        database: 'singair_mobile_zone',
        collections: { users, products, categories, orders, settings },
      });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [
      totalUsers,
      activeUsers,
      googleUsers,
      recentUsers,
      totalProducts,
      inStockProducts,
      outOfStockProducts,
      totalCategories,
      totalBanners,
      activeCoupons,
      allOrders,
      analyticsRecords,
      activityLogs,
      dbStatsRaw,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: 'active' }),
      User.countDocuments({ authProvider: 'google' }),
      User.find({})
        .select('name email phone authProvider role status lastLogin createdAt avatar')
        .sort({ lastLogin: -1, createdAt: -1 })
        .limit(15)
        .lean(),
      Product.countDocuments(),
      Product.countDocuments({ stockStatus: { $ne: 'out_of_stock' } }),
      Product.countDocuments({ stockStatus: 'out_of_stock' }),
      Category.countDocuments(),
      Banner.countDocuments(),
      Coupon.find({ isActive: true }).sort({ createdAt: -1 }).lean(),
      Order.find({ createdAt: { $gte: startDate } })
        .select('orderNumber totalAmount orderStatus paymentStatus items createdAt shippingCity')
        .sort({ createdAt: -1 })
        .lean(),
      Analytics.find({ date: { $gte: startDate } }).sort({ date: -1 }).lean(),
      ActivityLog.find({})
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(30)
        .lean(),
      mongoose.connection.db.stats().catch(() => null),
    ]);

    const totalRevenue = allOrders
      .filter((o) => o.orderStatus !== 'cancelled')
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const totalOrders = allOrders.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    // Aggregate top ordered products from real orders
    const productSalesMap = {};
    for (const order of allOrders) {
      if (order.orderStatus === 'cancelled') continue;
      for (const item of order.items || []) {
        const key = item.productName || 'Mobile Product';
        if (!productSalesMap[key]) {
          productSalesMap[key] = { name: key, sales: 0, revenue: 0 };
        }
        productSalesMap[key].sales += item.quantity || 1;
        productSalesMap[key].revenue += item.totalPrice || (item.unitPrice || 0) * (item.quantity || 1);
      }
    }
    const topProducts = Object.values(productSalesMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    // City breakdown from real orders
    const cityMap = {};
    for (const order of allOrders) {
      const city = order.shippingCity || 'Bangladesh';
      cityMap[city] = (cityMap[city] || 0) + 1;
    }
    const orderLocations = Object.entries(cityMap)
      .map(([city, count]) => ({
        city,
        orders: count,
        percentage: totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0,
      }))
      .sort((a, b) => b.orders - a.orders);

    const analyticsTotals = analyticsRecords.reduce(
      (acc, d) => ({
        pageViews: acc.pageViews + (d.pageViews || 0),
        uniqueVisitors: acc.uniqueVisitors + (d.uniqueVisitors || 0),
        sessions: acc.sessions + (d.sessions || 0),
        conversions: acc.conversions + (d.conversions || 0),
      }),
      { pageViews: 0, uniqueVisitors: 0, sessions: 0, conversions: 0 }
    );

    const conversionRate =
      analyticsTotals.sessions > 0
        ? Number(((totalOrders / analyticsTotals.sessions) * 100).toFixed(2))
        : 0;

    return NextResponse.json({
      days,
      users: {
        total: totalUsers,
        active: activeUsers,
        googleUsers,
        emailUsers: Math.max(0, totalUsers - googleUsers),
        recent: recentUsers,
      },
      products: {
        total: totalProducts,
        inStock: inStockProducts,
        outOfStock: outOfStockProducts,
        topProducts,
      },
      orders: {
        total: totalOrders,
        revenue: totalRevenue,
        avgOrderValue,
        conversionRate,
        locations: orderLocations,
        recent: allOrders.slice(0, 10),
      },
      coupons: activeCoupons,
      analytics: {
        totals: analyticsTotals,
        daily: analyticsRecords,
      },
      activityLogs,
      system: {
        dbConnected: mongoose.connection.readyState === 1,
        dbLatencyMs,
        dataSizeBytes: dbStatsRaw?.dataSize || 0,
        storageSizeBytes: dbStatsRaw?.storageSize || 0,
        collectionsCount: dbStatsRaw?.collections || 0,
        objectsCount: dbStatsRaw?.objects || 0,
        envConfigured: {
          mongodb: Boolean(process.env.MONGODB_URI),
          jwt: Boolean(process.env.JWT_SECRET),
          smtp: Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER),
          firebase: true,
        },
        collections: [
          { name: 'users', rows: totalUsers },
          { name: 'products', rows: totalProducts },
          { name: 'categories', rows: totalCategories },
          { name: 'orders', rows: totalOrders },
          { name: 'banners', rows: totalBanners },
          { name: 'coupons', rows: activeCoupons.length },
          { name: 'analytics', rows: analyticsRecords.length },
        ],
      },
    });
  } catch (error) {
    console.error('Admin overview error:', error);
    return NextResponse.json(
      { error: 'Failed to load admin overview: ' + error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    if (!isAdminAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    if (body.action === 'revalidate') {
      revalidatePath('/', 'layout');
      revalidatePath('/shop');
      revalidatePath('/categories');
      return NextResponse.json({
        success: true,
        message: 'Next.js application cache revalidated successfully.',
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
