'use client';

import { useState, useEffect } from 'react';
import { Eye, User, RefreshCw, Calendar } from 'lucide-react';

export default function PageLogsPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview?days=30', { cache: 'no-store' });
      if (res.ok) setData(await res.json());
    } catch (err) {
      console.error('Page logs error:', err);
    } finally {
      setLoading(false);
    }
  };

  const totals = data?.analytics?.totals || { pageViews: 0, uniqueVisitors: 0, sessions: 0 };
  const daily = data?.analytics?.daily || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Page &amp; Traffic Logs</h1>
          <p className="text-gray-500 text-sm">Real daily page views and unique visitor logs from MongoDB</p>
        </div>
        <button
          onClick={fetchLogs}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <Eye className="w-5 h-5 text-blue-500 mb-2" />
          <p className="text-sm text-gray-500">Total Views (30d)</p>
          <p className="text-2xl font-bold">{totals.pageViews.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <User className="w-5 h-5 text-green-500 mb-2" />
          <p className="text-sm text-gray-500">Unique Visitors (30d)</p>
          <p className="text-2xl font-bold">{totals.uniqueVisitors.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <Calendar className="w-5 h-5 text-purple-500 mb-2" />
          <p className="text-sm text-gray-500">Tracked Days</p>
          <p className="text-2xl font-bold">{daily.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Page Views</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Unique Visitors</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Sessions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {daily.map((row) => (
              <tr key={row._id} className="hover:bg-gray-50">
                <td className="px-6 py-3 text-sm font-medium text-gray-900">
                  {new Date(row.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-3 text-sm">{row.pageViews || 0}</td>
                <td className="px-6 py-3 text-sm">{row.uniqueVisitors || 0}</td>
                <td className="px-6 py-3 text-sm">{row.sessions || 0}</td>
              </tr>
            ))}
            {daily.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 text-sm">
                  No visitor logs recorded yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
