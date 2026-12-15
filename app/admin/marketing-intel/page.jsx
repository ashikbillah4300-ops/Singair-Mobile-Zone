'use client';

import { useState, useEffect } from 'react';
import {
  DollarSign,
  ShoppingCart,
  Target,
  BarChart3,
  RefreshCw,
  Tag,
} from 'lucide-react';

export default function MarketingIntelPage() {
  const [timeRange, setTimeRange] = useState('30');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/overview?days=${timeRange}`, { cache: 'no-store' });
      if (res.ok) {
        setData(await res.json());
      }
    } catch (err) {
      console.error('Marketing intel error:', err);
    } finally {
      setLoading(false);
    }
  };

  const orders = data?.orders || { revenue: 0, total: 0, avgOrderValue: 0, conversionRate: 0 };
  const topProducts = data?.products?.topProducts || [];
  const coupons = data?.coupons || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Marketing Intelligence</h1>
          <p className="text-gray-500 text-sm">Real sales revenue, conversion metrics &amp; active coupons</p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
          <button
            onClick={fetchData}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Real KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-green-100 rounded-lg w-fit mb-3">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="text-2xl font-bold">৳{orders.revenue.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-blue-100 rounded-lg w-fit mb-3">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="text-2xl font-bold">{orders.total.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-purple-100 rounded-lg w-fit mb-3">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-sm text-gray-500">Conversion Rate</p>
          <p className="text-2xl font-bold">{orders.conversionRate}%</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-orange-100 rounded-lg w-fit mb-3">
            <BarChart3 className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-sm text-gray-500">Avg Order Value</p>
          <p className="text-2xl font-bold">৳{orders.avgOrderValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Top Ordered Products</h2>
          </div>
          <div className="p-6">
            {topProducts.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No completed orders yet</p>
            ) : (
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.sales} units sold</p>
                    </div>
                    <span className="font-bold text-sm text-green-600">
                      ৳{p.revenue.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active Coupons */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Tag className="w-5 h-5 text-orange-600" />
              <span>Active Coupons</span>
            </h2>
          </div>
          <div className="p-6">
            {coupons.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No active coupons created yet</p>
            ) : (
              <div className="space-y-3">
                {coupons.map((c) => (
                  <div key={c._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-mono font-bold text-sm text-blue-700">{c.code}</p>
                      <p className="text-xs text-gray-500">
                        Used {c.usageCount || 0} times
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-green-100 text-green-800 text-xs font-bold">
                      {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `৳${c.discountValue} OFF`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
