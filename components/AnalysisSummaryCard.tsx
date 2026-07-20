'use client';

import React from 'react';
import { AnalysisResult } from '@/lib/db';
import { User, Sparkles, SlidersHorizontal, Layers, Crown } from 'lucide-react';

interface AnalysisSummaryCardProps {
  analysis: AnalysisResult;
}

export function AnalysisSummaryCard({ analysis }: AnalysisSummaryCardProps) {
  const items = [
    {
      label: 'Face Shape',
      value: analysis.faceShape,
      icon: User,
      color: 'from-violet-500 to-indigo-500',
    },
    {
      label: 'Hair Texture',
      value: analysis.hairType,
      icon: SlidersHorizontal,
      color: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Hair Density',
      value: analysis.hairDensity,
      icon: Layers,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Hairline',
      value: analysis.hairline || 'Normal',
      icon: Crown,
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="w-full p-6 bg-gradient-to-br from-white via-slate-50 to-violet-50/30 dark:from-slate-900 dark:via-slate-900/90 dark:to-violet-950/20 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800/80 pb-4">
        <div className="p-3 bg-violet-600 text-white rounded-2xl shadow-lg shadow-violet-500/20">
          <Sparkles className="w-5 h-5 text-amber-300" />
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Facial Morphology Analysis</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Powered by Gemini 2.5 Flash Multimodal AI</p>
        </div>
      </div>

      {/* Feature Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 shadow-sm space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg text-white bg-gradient-to-tr ${item.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {item.label}
                </span>
              </div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white capitalize pl-1">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Reasoning Box */}
      <div className="p-4 rounded-2xl bg-violet-50/80 dark:bg-violet-950/40 border border-violet-200/60 dark:border-violet-800/50 space-y-1.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          AI Stylist Recommendation Insights
        </h4>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
          &ldquo;{analysis.reasoning}&rdquo;
        </p>
      </div>
    </div>
  );
}
