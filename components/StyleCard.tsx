'use client';

import React, { useState } from 'react';
import { Hairstyle } from '@/lib/hairstyles';
import { Sparkles, Wand2, CheckCircle2, Scissors } from 'lucide-react';

interface StyleCardProps {
  style: Hairstyle;
  isRecommended?: boolean;
  hasGeneratedPreview?: boolean;
  onGeneratePreview: (style: Hairstyle) => void;
}

export function StyleCard({
  style,
  isRecommended = false,
  hasGeneratedPreview = false,
  onGeneratePreview,
}: StyleCardProps) {
  const [imageError, setImageError] = useState(false);

  const genderColors = {
    male: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    female: 'bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300',
    unisex: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
  };

  return (
    <div
      className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-3xl transition-all duration-300 border ${
        isRecommended
          ? 'bg-gradient-to-b from-violet-50/90 via-white to-purple-50/50 dark:from-violet-950/40 dark:via-slate-900 dark:to-slate-900 border-violet-500/40 shadow-xl shadow-violet-500/10 ring-2 ring-violet-500/20'
          : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700'
      }`}
    >
      {/* Badges row */}
      <div className="flex items-center justify-between gap-2 mb-3 z-10">
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${genderColors[style.gender]}`}>
          {style.gender}
        </span>

        {isRecommended && (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-[11px] font-extrabold shadow-md shadow-violet-500/20">
            <Sparkles className="w-3 h-3 text-amber-300" /> AI Pick
          </span>
        )}
      </div>

      {/* Hairstyle Reference Image */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-800 shadow-inner group">
        {!imageError && style.imageUrl ? (
          <img
            src={style.imageUrl}
            alt={style.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-tr from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center flex-col gap-2 p-4 text-center">
            <Scissors className="w-8 h-8 text-violet-500/60" />
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {style.name}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <span className="text-[11px] font-bold text-white tracking-wide">
            Reference Look
          </span>
        </div>
      </div>

      {/* Main Info */}
      <div className="space-y-2 flex-1">
        <h4 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
          {style.name}
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium line-clamp-3">
          {style.description}
        </p>

        {/* Best For Tags */}
        <div className="pt-2 flex flex-wrap gap-1.5">
          {style.bestFor.faceShapes.slice(0, 3).map((fs) => (
            <span
              key={fs}
              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-400 capitalize"
            >
              {fs} face
            </span>
          ))}
          {style.bestFor.hairTypes.slice(0, 2).map((ht) => (
            <span
              key={ht}
              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-400 capitalize"
            >
              {ht}
            </span>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-4 mt-auto">
        <button
          onClick={() => onGeneratePreview(style)}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl font-bold text-xs transition-all shadow-md ${
            hasGeneratedPreview
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20'
              : isRecommended
              ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/25 hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white'
          }`}
        >
          {hasGeneratedPreview ? (
            <>
              <CheckCircle2 className="w-4 h-4" /> View Previews
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4 text-amber-300" /> Generate My Look
            </>
          )}
        </button>
      </div>
    </div>
  );
}
