'use client';

import { useEffect, useState } from 'react';
import type { HealthCheckResponse, AppConfig } from '@lawya/interfaces';

export default function Home() {
  const [apiStatus, setApiStatus] = useState<HealthCheckResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [config, setConfig] = useState<Partial<AppConfig> | null>(null);

  useEffect(() => {
    const fetchHealthCheck = async () => {
      try {
        setLoading(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
        const response = await fetch(`${apiUrl}/health`);
        const data = await response.json();
        setApiStatus(data);
        
        // Load config values from environment
        setConfig({
          environment: (process.env.NEXT_PUBLIC_ENVIRONMENT || 'development') as any,
          supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
          supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 10) + '...',
          wasabiRegion: process.env.NEXT_PUBLIC_WASABI_REGION,
          wasabiEndpoint: process.env.NEXT_PUBLIC_WASABI_ENDPOINT,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch health check');
      } finally {
        setLoading(false);
      }
    };

    fetchHealthCheck();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-2">Lawya</h1>
            <p className="text-xl text-slate-300">Platform Scaffold</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
            {/* API Status Card */}
            <div className="bg-slate-700 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-4">API Status</h2>
              {loading ? (
                <div className="text-slate-300">Loading...</div>
              ) : error ? (
                <div className="text-red-400">Error: {error}</div>
              ) : apiStatus ? (
                <div className="space-y-2 text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    <span className="text-green-400 font-semibold">Status: {apiStatus.status}</span>
                  </div>
                  <p className="text-sm">Environment: {apiStatus.environment}</p>
                  <p className="text-sm">Version: {apiStatus.version}</p>
                  <p className="text-sm">Time: {new Date(apiStatus.timestamp).toLocaleString()}</p>
                </div>
              ) : null}
            </div>

            {/* Configuration Card */}
            <div className="bg-slate-700 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Configuration</h2>
              {config ? (
                <div className="space-y-2 text-slate-300 text-sm">
                  <div><span className="font-semibold">Environment:</span> {config.environment}</div>
                  <div><span className="font-semibold">Supabase:</span> {config.supabaseUrl ? '✓' : '✗'}</div>
                  <div><span className="font-semibold">Wasabi Region:</span> {config.wasabiRegion}</div>
                  <div><span className="font-semibold">Wasabi Endpoint:</span> {config.wasabiEndpoint}</div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="text-center text-slate-400 text-sm mt-8">
            <p>Frontend running on Next.js 14 with TypeScript and Tailwind CSS</p>
            <p>Connected to API at: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
