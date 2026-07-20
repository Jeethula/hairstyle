'use client';

import React from 'react';
import { Session } from '@/lib/db';
import { AnalysisSummaryCard } from './AnalysisSummaryCard';
import { getHairstyleById } from '@/lib/hairstyles';
import { X, Calendar, Download, Image as ImageIcon, Sparkles, Wand2 } from 'lucide-react';

interface HistorySessionDetailProps {
  session: Session;
  onClose: () => void;
}

export function HistorySessionDetail({ session, onClose }: HistorySessionDetailProps) {
  const dateFormatted = new Date(session.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const photoAngles: { key: keyof typeof session.photos; label: string }[] = [
    { key: 'front', label: 'Front' },
    { key: 'left', label: 'Left ~45°' },
    { key: 'right', label: 'Right ~45°' },
    { key: 'back', label: 'Back' },
  ];

  const angleTitles = ['Straight Front Angle', '45° Side Profile Angle'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-5xl p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl space-y-8 my-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400">
            <Calendar className="w-4 h-4" /> {dateFormatted}
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Session Detail Breakdown</h2>
        </div>

        {/* 4 Input Photos */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 uppercase tracking-wider">
            <ImageIcon className="w-4 h-4 text-violet-500" /> Original 4-Angle Capture
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {photoAngles.map((angle) => (
              <div
                key={angle.key}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-md"
              >
                <img
                  src={session.photos[angle.key]}
                  alt={angle.label}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold">
                  {angle.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Card */}
        {session.analysis && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" /> Saved AI Analysis
            </h3>
            <AnalysisSummaryCard analysis={session.analysis} />
          </div>
        )}

        {/* Generated Previews Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 uppercase tracking-wider">
            <Wand2 className="w-4 h-4 text-violet-500" /> Generated Hairstyle Previews ({session.generatedPreviews.length})
          </h3>

          {session.generatedPreviews.length === 0 ? (
            <p className="text-xs text-slate-400 italic p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl">
              No hairstyle previews were generated during this session.
            </p>
          ) : (
            <div className="space-y-6">
              {session.generatedPreviews.map((preview) => {
                const styleInfo = getHairstyleById(preview.styleId);
                return (
                  <div
                    key={preview.styleId}
                    className="p-5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 rounded-3xl space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {styleInfo?.name || preview.styleId}
                      </h4>
                      <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
                        {preview.images.length} Angle Views
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {preview.images.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-700 shadow-sm"
                        >
                          <img
                            src={imgUrl}
                            alt={`Angle ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold">
                            {angleTitles[idx] || `Angle #${idx + 1}`}
                          </span>
                          <a
                            href={imgUrl}
                            download={`stylecut-${preview.styleId}-angle-${idx + 1}.jpg`}
                            className="absolute bottom-2 right-2 p-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                            title="Download image"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
