'use client';

import React, { useState } from 'react';
import { Hairstyle } from '@/lib/hairstyles';
import { X, Download, Wand2, Sparkles, AlertCircle, RefreshCw, ZoomIn, KeyRound, Info } from 'lucide-react';

interface PreviewGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  style: Hairstyle | null;
  images: string[];
  isLoading: boolean;
  error: string | null;
  quotaNotice?: string | null;
  onRetry: () => void;
  onOpenKeyModal?: () => void;
}

export function PreviewGalleryModal({
  isOpen,
  onClose,
  style,
  images,
  isLoading,
  error,
  quotaNotice,
  onRetry,
  onOpenKeyModal,
}: PreviewGalleryModalProps) {
  const [activeZoomImage, setActiveZoomImage] = useState<string | null>(null);

  if (!isOpen || !style) return null;

  const handleDownload = (dataUrl: string, index: number) => {
    const angleName = index === 0 ? 'front-angle' : '45-degree-side';
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `stylecut-${style.id}-${angleName}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const angleTitles = ['Straight Front Angle', '45° Side Profile Angle'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Fixed Header Section */}
        <div className="relative shrink-0 pb-4 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-0 right-0 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Title */}
          <div className="flex items-center gap-3 pr-8">
            <div className="p-3 bg-violet-600 text-white rounded-2xl shadow-lg shadow-violet-500/20 shrink-0">
              <Wand2 className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                AI Hairstyle Preview: {style.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                2-Angle View: Straight Front &amp; 45° Side Profile
              </p>
            </div>
          </div>

          {/* Quota Notice Banner if free tier 429 rate limit fallback was used */}
          {quotaNotice && !isLoading && (
            <div className="p-3.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700/60 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-900 dark:text-amber-200 shadow-sm animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start gap-2.5 text-xs">
                <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-amber-900 dark:text-amber-100">Rate Limit Notice:</strong>{' '}
                  <span className="opacity-90">{quotaNotice}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={onRetry}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retry AI
                </button>
                {onOpenKeyModal && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenKeyModal();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    <KeyRound className="w-3.5 h-3.5 inline mr-1 text-amber-400" /> Key Settings
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Content Section */}
        <div className="flex-1 overflow-y-auto pt-4 space-y-6 pr-1">
          {isLoading ? (
            /* 2 Angle Loading Skeletons */
            <div className="space-y-4">
              <div className="text-center py-2 space-y-1">
                <p className="text-sm font-bold text-violet-600 dark:text-violet-400 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin text-amber-400" />
                  Generating 2-Angle Photorealistic Preview...
                </p>
                <p className="text-xs text-slate-400">
                  Rendering &ldquo;{style.name}&rdquo; on Front &amp; 45° Side angle
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {angleTitles.map((title, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-2xl bg-slate-100 dark:bg-slate-800/80 animate-pulse border border-slate-200 dark:border-slate-800 flex items-center justify-center relative overflow-hidden"
                  >
                    <div className="w-full h-full bg-gradient-to-tr from-slate-200/50 via-slate-100/50 to-slate-200/50 dark:from-slate-800/50 dark:via-slate-700/50 dark:to-slate-800/50 animate-pulse" />
                    <span className="absolute bottom-4 left-4 text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-900/40 backdrop-blur-md px-3 py-1 rounded-lg">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            /* Error State */
            <div className="p-8 text-center space-y-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-2xl">
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <div className="space-y-1.5 max-w-md mx-auto">
                <h4 className="font-bold text-base text-rose-900 dark:text-rose-200">
                  Gemini API Error
                </h4>
                <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                  {error}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {onOpenKeyModal && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenKeyModal();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-semibold shadow-md transition-colors"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-amber-400" /> Update Gemini Key
                  </button>
                )}
                <button
                  onClick={onRetry}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retry Gemini
                </button>
              </div>
            </div>
          ) : (
            /* 2 Angle Generated Image Grid */
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {images.slice(0, 2).map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between"
                  >
                    <img
                      src={imgUrl}
                      alt={angleTitles[idx] || `Angle ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Angle Title Pill */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-xs font-extrabold shadow-md border border-white/10">
                        {angleTitles[idx] || `Angle #${idx + 1}`}
                      </span>
                    </div>

                    {/* Overlay Controls */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                      <span className="text-xs font-bold text-white">
                        {angleTitles[idx] || `Angle #${idx + 1}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveZoomImage(imgUrl)}
                          className="p-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors"
                          title="Enlarge image"
                        >
                          <ZoomIn className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(imgUrl, idx)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" /> Save
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Buttons */}
              <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-4 pb-2">
                <p className="text-xs text-slate-400">Previews saved to your local session history.</p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
                >
                  Try Another Style
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {activeZoomImage && (
        <div
          onClick={() => setActiveZoomImage(null)}
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg animate-in fade-in"
        >
          <div className="relative max-w-3xl max-h-[90vh]">
            <img
              src={activeZoomImage}
              alt="Zoomed preview"
              className="max-w-full max-h-[85vh] rounded-3xl object-contain shadow-2xl border border-slate-800"
            />
            <button
              onClick={() => setActiveZoomImage(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
