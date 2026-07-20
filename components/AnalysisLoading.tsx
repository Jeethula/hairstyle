'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Scan, Scissors, Wand2 } from 'lucide-react';

const MESSAGES = [
  'Studying your face shape contours...',
  'Reading your natural hair texture & wave pattern...',
  'Analyzing hair density & hairline structure...',
  'Cross-referencing 28+ classic & trending hairstyles...',
  'Scoring best matches for your facial geometry...',
  'Finalizing personalized AI style recommendations...',
];

export function AnalysisLoading() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2400);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[450px] p-8 text-center space-y-8 animate-in fade-in duration-300">
      {/* Animated Glowing Ring Icon */}
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing aura */}
        <div className="absolute w-36 h-36 rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 blur-xl opacity-40 animate-pulse" />
        <div className="relative w-28 h-28 rounded-3xl bg-slate-900 border border-violet-500/30 flex items-center justify-center shadow-2xl text-violet-400">
          <Scan className="w-12 h-12 animate-bounce opacity-80" />
          <Sparkles className="w-6 h-6 absolute top-3 right-3 text-amber-400 animate-spin" />
        </div>
      </div>

      {/* Rotating Message */}
      <div className="space-y-3 max-w-sm">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Wand2 className="w-5 h-5 text-violet-500 animate-pulse" />
          Analyzing Your Features
        </h3>
        <p className="text-sm font-medium text-violet-600 dark:text-violet-400 h-10 flex items-center justify-center transition-all">
          {MESSAGES[msgIndex]}
        </p>
      </div>

      {/* Progress Pill Bar */}
      <div className="w-48 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full animate-pulse w-3/4 transition-all duration-500" />
      </div>

      <p className="text-xs text-slate-400 max-w-xs">
        Gemini 2.5 Flash is processing all 4 camera angles directly in your browser.
      </p>
    </div>
  );
}
