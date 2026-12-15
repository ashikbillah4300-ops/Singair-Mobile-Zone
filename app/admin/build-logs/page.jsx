'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle } from 'lucide-react';

export default function BuildLogsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInfo();
  }, []);

  const fetchInfo = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (res.ok) setData(await res.json());
    } catch (err) {
      console.error('Build info error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">System &amp; Deployment Status</h1>
          <p className="text-gray-500 text-sm">Live runtime &amp; database verification</p>
        </div>
        <button
          onClick={fetchInfo}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3 text-green-700 bg-green-50 p-4 rounded-lg border border-green-200">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-semibold">
            Application is online · MongoDB {data?.system?.dbConnected ? 'Connected' : 'Checking...'} ({data?.system?.dbLatencyMs ?? '-'} ms)
          </span>
        </div>

        <div className="text-xs text-gray-600 space-y-1">
          <p><strong>Framework:</strong> Next.js 14.2.5 (App Router)</p>
          <p><strong>Database:</strong> MongoDB Atlas ({data?.system?.collectionsCount || 0} collections, {data?.system?.objectsCount || 0} documents)</p>
          <p><strong>Authentication:</strong> Firebase Google Sign-In + JWT Cookies</p>
        </div>
      </div>
    </div>
  );
}
