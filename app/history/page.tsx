'use client';

import React, { useEffect, useState } from 'react';
import { Session, getAllSessions } from '@/lib/db';
import { HistoryList } from '@/components/HistoryList';
import { History, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSessions = async () => {
    setIsLoading(true);
    try {
      const data = await getAllSessions();
      setSessions(data);
    } catch (err) {
      console.error('Error fetching sessions from IndexedDB:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  return (
    <div className="space-y-8 py-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400">
            <History className="w-4 h-4" /> Local IndexedDB Vault
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Your Style History</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
            Past captures, facial morphology analyses, and generated AI hairstyle previews saved privately in your browser.
          </p>
        </div>

        <Link
          href="/capture"
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-lg shadow-violet-500/25 transition-all"
        >
          <Sparkles className="w-4 h-4 text-amber-300" /> New Capture
        </Link>
      </div>

      {/* Main List */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <HistoryList sessions={sessions} onRefresh={fetchSessions} />
      )}
    </div>
  );
}
