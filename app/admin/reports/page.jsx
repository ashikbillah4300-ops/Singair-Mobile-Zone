'use client';

import { useState, useEffect } from 'react';
import {
  Download,
  FileText,
  BarChart3,
  TrendingUp,
  Calendar,
  RefreshCw,
} from 'lucide-react';

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('30');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [dateRange]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/overview?days=${dateRange}`, { cache: 'no-store' });
      if (res.ok) setData(await res.json());
    } catch (err) {
      console.error('Reports load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const downloadCsv = (type) => {
    if (!data) return;
    let rows = [];
    if (type === 'sales') {
      rows = [['Order Number', 'Status', 'Payment', 'Total (BDT)', 'City', 'Date']];
      for (const o of data.orders?.recent || []) {
        rows.push([
          o.orderNumber,
          o.orderStatus,
          o.paymentStatus,
          o.totalAmount,
          o.shippingCity || '',
          new Date(o.createdAt).toISOString(),
        ]);
      }
    } else if (type === 'customers') {
      rows = [['Name', 'Email', 'Provider', 'Status', 'Joined']];
      for (const u of data.users?.recent || []) {
        rows.push([u.name, u.email, u.authProvider || 'email', u.status, new Date(u.createdAt).toISOString()]);
      }
    } else {
      rows = [['Product Name', 'Units Sold', 'Revenue (BDT)']];
      for (const p of data.products?.topProducts || []) {
        rows.push([p.name, p.sales, p.revenue]);
      }
    }

    const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `singair-mobile-zone-${type}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const orders = data?.orders || { revenue: 0, total: 0, avgOrderValue: 0, conversionRate: 0 };

  const reportTypes = [
    { id: 'sales', name: 'Sales & Orders Report', icon: TrendingUp, description: 'Export real order history and revenue CSV' },
    { id: 'products', name: 'Product Sales Report', icon: BarChart3, description: 'Export top-selling phones & revenue CSV' },
    { id: 'customers', name: 'Customers Report', icon: FileText, description: 'Export Google & Email registered users CSV' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-gray-500 text-sm">Real MongoDB summaries and CSV exports</p>
        </div>
        <button
          onClick={fetchData}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex items-center gap-3">
        <Calendar className="w-5 h-5 text-gray-400" />
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {reportTypes.map((report) => (
          <div key={report.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
              <report.icon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-lg mb-1">{report.name}</h3>
            <p className="text-gray-500 text-sm mb-4">{report.description}</p>
            <button
              onClick={() => downloadCsv(report.id)}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Real Summary (Last {dateRange} days)</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">৳{orders.revenue.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold">{orders.total}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Average Order Value</p>
            <p className="text-2xl font-bold">৳{orders.avgOrderValue.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Conversion Rate</p>
            <p className="text-2xl font-bold">{orders.conversionRate}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
