'use client';

import { useState } from 'react';
import { Download, HardDrive, RefreshCw, CheckCircle } from 'lucide-react';

export default function BackupPage() {
  const [loading, setLoading] = useState(false);
  const [lastExport, setLastExport] = useState(null);

  const exportRealBackup = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview?export=backup', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Backup export failed');
        return;
      }

      const jsonText = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonText], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `singair-mobile-zone-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);

      setLastExport({
        time: new Date().toLocaleString(),
        users: data.collections?.users?.length || 0,
        products: data.collections?.products?.length || 0,
        orders: data.collections?.orders?.length || 0,
      });
    } catch (err) {
      alert('Failed to download backup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Backup &amp; Export</h1>
          <p className="text-gray-500 text-sm">Download a real JSON backup of your MongoDB collections</p>
        </div>
        <button
          onClick={exportRealBackup}
          disabled={loading}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm font-medium disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          {loading ? 'Exporting...' : 'Download Full DB Backup (JSON)'}
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <HardDrive className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1">Live MongoDB Atlas Export</h2>
            <p className="text-sm text-gray-600">
              Exports real Users, Products, Categories, Orders, and Site Settings directly from MongoDB Atlas into a downloadable JSON file.
            </p>
          </div>
        </div>

        {lastExport && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-sm text-green-800">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>
              Backup exported at {lastExport.time} ({lastExport.users} users, {lastExport.products} products, {lastExport.orders} orders).
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
