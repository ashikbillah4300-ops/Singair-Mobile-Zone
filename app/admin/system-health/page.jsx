'use client';

import { useState, useEffect } from 'react';
import {
  Server,
  Database,
  Activity,
  CheckCircle,
  XCircle,
  RefreshCw,
} from 'lucide-react';

export default function SystemHealthPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [apiLatency, setApiLatency] = useState(0);

  useEffect(() => {
    fetchSystemStatus();
  }, []);

  const fetchSystemStatus = async () => {
    setLoading(true);
    const t0 = performance.now();
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      setApiLatency(Math.round(performance.now() - t0));
      if (res.ok) {
        setData(await res.json());
      }
    } catch (err) {
      console.error('System health error:', err);
    } finally {
      setLoading(false);
    }
  };

  const sys = data?.system;
  const dbSizeMb = sys ? (sys.dataSizeBytes / (1024 * 1024)).toFixed(2) : '0.00';

  const healthChecks = [
    {
      name: 'Next.js API Server',
      healthy: Boolean(data),
      details: `Response latency: ${apiLatency}ms`,
    },
    {
      name: 'MongoDB Atlas Connection',
      healthy: Boolean(sys?.dbConnected),
      details: sys?.dbConnected
        ? `Connected (${sys.dbLatencyMs}ms) · Data Size: ${dbSizeMb} MB`
        : 'Not connected',
    },
    {
      name: 'JWT Authentication',
      healthy: true,
      details: sys?.envConfigured?.jwt ? 'Configured via JWT_SECRET env' : 'Active with fallback secret',
    },
    {
      name: 'Firebase Google Sign-In',
      healthy: Boolean(sys?.envConfigured?.firebase),
      details: 'Project: singair-mobile-zone',
    },
    {
      name: 'SMTP Email Service',
      healthy: Boolean(sys?.envConfigured?.smtp),
      details: sys?.envConfigured?.smtp ? 'SMTP credentials configured' : 'Optional SMTP env not configured',
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">System Health</h1>
          <p className="text-gray-500 text-sm">Live MongoDB Atlas &amp; API diagnostics</p>
        </div>
        <button
          onClick={fetchSystemStatus}
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Server className="w-6 h-6 text-blue-600" />
            </div>
            {data ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
          </div>
          <p className="text-sm text-gray-500">API Latency</p>
          <p className="text-xl font-bold">{apiLatency} ms</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Database className="w-6 h-6 text-purple-600" />
            </div>
            {sys?.dbConnected ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
          </div>
          <p className="text-sm text-gray-500">MongoDB Atlas</p>
          <p className="text-xl font-bold">{sys?.dbConnected ? 'Connected' : 'Disconnected'}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-sm text-gray-500">Total MongoDB Objects</p>
          <p className="text-xl font-bold">{(sys?.objectsCount || 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Live Service Checks</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {healthChecks.map((check) => (
            <div key={check.name} className="p-4 px-6 flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm text-gray-900">{check.name}</p>
                <p className="text-xs text-gray-500">{check.details}</p>
              </div>
              {check.healthy ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" /> Healthy
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
                  Attention
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
