import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Analytics from '@/models/Analytics';
import Order from '@/models/Order';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '30', 10);
    const date = searchParams.get('date');

    if (date) {
      const analytics = await Analytics.findOne({ date: new Date(date) });
      return NextResponse.json({ analytics });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [analytics, orders] = await Promise.all([
      Analytics.find({ date: { $gte: startDate } }).sort({ date: -1 }),
      Order.find({
        createdAt: { $gte: startDate },
        orderStatus: { $ne: 'cancelled' },
      })
        .select('totalAmount createdAt')
        .lean(),
    ]);

    const realConversions = orders.length;
    const realRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    const totals = analytics.reduce(
      (acc, item) => ({
        pageViews: acc.pageViews + (item.pageViews || 0),
        uniqueVisitors: acc.uniqueVisitors + (item.uniqueVisitors || 0),
        sessions: acc.sessions + (item.sessions || 0),
      }),
      { pageViews: 0, uniqueVisitors: 0, sessions: 0 }
    );

    return NextResponse.json({
      analytics,
      totals: {
        ...totals,
        conversions: realConversions,
        revenue: realRevenue,
      },
      days,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const data = await request.json();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let analytics = await Analytics.findOne({ date: today });

    if (analytics) {
      analytics.pageViews += data.pageViews || 0;
      analytics.uniqueVisitors += data.uniqueVisitors || 0;
      analytics.sessions += data.sessions || 0;
      await analytics.save();
    } else {
      analytics = await Analytics.create({
        date: today,
        pageViews: data.pageViews || 0,
        uniqueVisitors: data.uniqueVisitors || 0,
        sessions: data.sessions || 0,
      });
    }

    return NextResponse.json({ analytics }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
