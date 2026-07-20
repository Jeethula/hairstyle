'use client';

import React, { useState } from 'react';
import { Session, deleteSession } from '@/lib/db';
import { HistorySessionDetail } from './HistorySessionDetail';
import { Calendar, Trash2, Wand2, Eye, Sparkles, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface HistoryListProps {
  sessions: Session[];
  onRefresh: () => void;
}

export function HistoryList({ sessions, onRefresh }: HistoryListProps) {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this session from local history?')) {
      setDeletingId(id);
      await deleteSession(id);
      onRefresh();
      setDeletingId(null);
    }
  };

  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-sm space-y-4 max-w-md mx-auto">
        <div className="p-4 bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 rounded-2xl">
          <Sparkles className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Saved Sessions Yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Take 4 face photos and run your first AI hairstyle analysis to start building your style history.
          </p>
        </div>
        <Link
          href="/capture"
          className="px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-lg shadow-violet-500/25 transition-all"
        >
          Start New Analysis
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => {
          const dateFormatted = new Date(session.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return (
            <div
              key={session.id}
              onClick={() => setSelectedSession(session)}
              className="group relative flex flex-col justify-between p-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header & Date */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-violet-500" />
                    {dateFormatted}
                  </span>
                  <button
                    onClick={(e) => handleDelete(session.id, e)}
                    disabled={deletingId === session.id}
                    className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Delete session"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content Row: Front Photo + Summary */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-24 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0 shadow-inner">
                    <img
                      src={session.photos.front}
                      alt="Front capture"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="space-y-2 min-w-0">
                    {session.analysis ? (
                      <div className="space-y-1">
                        <div className="flex flex-wrap gap-1">
                          <span className="px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-950/60 text-[10px] font-bold text-violet-700 dark:text-violet-300 capitalize">
                            {session.analysis.faceShape} face
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-[10px] font-bold text-purple-700 dark:text-purple-300 capitalize">
                            {session.analysis.hairType}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 pt-1 font-medium">
                          {session.analysis.reasoning}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 italic">No analysis recorded</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Stat Row */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400">
                  <Wand2 className="w-3.5 h-3.5 text-amber-500" />
                  {session.generatedPreviews.length} styles generated
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  View Detail <Eye className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail View Modal */}
      {selectedSession && (
        <HistorySessionDetail
          session={selectedSession}
          onClose={() => setSelectedSession(null)}
        />
      )}
    </>
  );
}
