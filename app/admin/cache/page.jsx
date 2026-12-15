'use client';

import { useState } from 'react';
import { RefreshCw, CheckCircle, Zap } from 'lucide-react';

export default function CachePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const revalidateSiteCache = async () => {
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/admin/overview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'revalidate' }),
      });
      const data = await res.json();
      setResult(data.message || data.error || 'Cache revalidated');
    } catch (err) {
      setResult('Failed to revalidate cache');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Cache Management</h1>
          <p className="text-gray-500 text-sm">Revalidate Next.js server cache across storefront pages</p>
        </div>
        <button
          onClick={revalidateSiteCache}
          disabled={loading}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 text-sm disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Revalidating...' : 'Revalidate Site Cache'}
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1">Next.js On-Demand Revalidation</h2>
            <p className="text-sm text-gray-600">
              Triggers real <code>revalidatePath</code> on <code>/</code>, <code>/shop</code>, and <code>/categories</code> so updated products and settings appear immediately.
            </p>
          </div>
        </div>

        {result && (
          <div className="mt-5 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-sm text-green-800">
            <CheckCircle className="w-5 h-5" />
            <span>{result}</span>
          </div>
        )}
      </div>
    </div>
  );
}
