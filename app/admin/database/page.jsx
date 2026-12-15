'use client';

import { useState, useEffect } from 'react';
import {
  Database,
  RefreshCw,
  Download,
  CheckCircle,
  Server,
  HardDrive,
} from 'lucide-react';

export default function DatabasePage() {
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDbInfo();
  }, []);

  const fetchDbInfo = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (res.ok) setData(await res.json());
    } catch (err) {
      console.error('Database fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedCatalog = async () => {
    setSeeding(true);
    setSeedMessage('');
    try {
      const res = await fetch('/api/seed/products', { cache: 'no-store' });
      const json = await res.json();
      setSeedMessage(json.message || json.error || 'Done');
      fetchDbInfo();
    } catch (err) {
      setSeedMessage('Failed to seed catalog: ' + err.message);
    } finally {
      setSeeding(false);
    }
  };

  const handleDownloadBackup = async () => {
    try {
      const res = await fetch('/api/admin/overview?export=backup', { cache: 'no-store' });
      const json = await res.json();
      const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `singair-mobile-zone-db-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to download backup');
    }
  };

  const sys = data?.system;
  const storageUsedMb = sys ? (sys.storageSizeBytes / (1024 * 1024)).toFixed(2) : '0.00';

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Database Management</h1>
          <p className="text-gray-500 text-sm">Real-time MongoDB Atlas collection metrics &amp; seeding</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDownloadBackup}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
          >
            <Download className="w-4 h-4" />
            Export JSON
          </button>
          <button
            onClick={handleSeedCatalog}
            disabled={seeding}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />
            {seeding ? 'Syncing...' : 'Sync Mobile Catalog to DB'}
          </button>
        </div>
      </div>

      {seedMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-800">
          {seedMessage}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Server className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Database</p>
            <p className="font-semibold">MongoDB Atlas</p>
          </div>
          {sys?.dbConnected && <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-lg">
            <HardDrive className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Storage Used</p>
            <p className="font-semibold">{storageUsedMb} MB / 512 MB</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-lg">
            <Database className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Documents</p>
            <p className="font-semibold">{(sys?.objectsCount || 0).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Live Collections</h2>
          <button onClick={fetchDbInfo} className="text-sm text-blue-600 hover:underline">
            Refresh
          </button>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Collection Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Document Count</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={2} className="px-6 py-8 text-center text-gray-500 text-sm">
                  Loading collections...
                </td>
              </tr>
            ) : (
              (sys?.collections || []).map((col) => (
                <tr key={col.name} className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-sm font-medium text-gray-900">
                    {col.name}
                  </td>
                  <td className="px-6 py-3 text-sm font-semibold text-blue-600">
                    {col.rows.toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
