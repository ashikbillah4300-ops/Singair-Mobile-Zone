'use client';

import { useState, useEffect } from 'react';
import {
  Users,
  Eye,
  MapPin,
  RefreshCw,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';

export default function UserIntelligencePage() {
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
      console.error('User intelligence load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const users = data?.users || { total: 0, active: 0, googleUsers: 0, emailUsers: 0, recent: [] };
  const locations = data?.orders?.locations || [];
  const analytics = data?.analytics?.totals || { pageViews: 0, uniqueVisitors: 0, sessions: 0 };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">User Intelligence</h1>
          <p className="text-gray-500 text-sm">Real MongoDB users, Google logins &amp; order locations</p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none text-sm"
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

      {/* Real Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-blue-100 rounded-lg w-fit mb-3">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-sm text-gray-500">Total Registered Users</p>
          <p className="text-2xl font-bold">{users.total.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-green-100 rounded-lg w-fit mb-3">
            <UserCheck className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-sm text-gray-500">Active Accounts</p>
          <p className="text-2xl font-bold">{users.active.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-orange-100 rounded-lg w-fit mb-3">
            <ShieldCheck className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-sm text-gray-500">Google (Gmail) Users</p>
          <p className="text-2xl font-bold">{users.googleUsers.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="p-3 bg-purple-100 rounded-lg w-fit mb-3">
            <Eye className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-sm text-gray-500">Tracked Page Views</p>
          <p className="text-2xl font-bold">{analytics.pageViews.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Real Order Locations */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span>Customer Order Locations</span>
          </h2>
          {locations.length === 0 ? (
            <p className="text-sm text-gray-500 py-8 text-center">No order location data yet</p>
          ) : (
            <div className="space-y-3">
              {locations.map((loc) => (
                <div key={loc.city}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-800">{loc.city}</span>
                    <span className="text-gray-500">
                      {loc.orders} orders ({loc.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${loc.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Auth Breakdown */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Sign-In Method Breakdown</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Google (Gmail) Login</span>
                <span>{users.googleUsers} users</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-orange-500 h-2.5 rounded-full"
                  style={{
                    width: `${users.total > 0 ? Math.round((users.googleUsers / users.total) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">Email &amp; Password</span>
                <span>{users.emailUsers} users</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{
                    width: `${users.total > 0 ? Math.round((users.emailUsers / users.total) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Real Users */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Recent Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Last Active</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.recent.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">
                    <p className="font-medium text-sm text-gray-900">{u.name}</p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                  </td>
                  <td className="px-6 py-3 text-xs font-semibold">
                    {u.authProvider === 'google' ? 'Google (Gmail)' : 'Email'}
                  </td>
                  <td className="px-6 py-3 text-xs text-gray-500">
                    {u.lastLogin
                      ? new Date(u.lastLogin).toLocaleString()
                      : new Date(u.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-3">
                    <span className="px-2.5 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      {u.status || 'active'}
                    </span>
                  </td>
                </tr>
              ))}
              {users.recent.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500 text-sm">
                    No users registered yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
