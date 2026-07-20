'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scissors, History, Sparkles, Settings, Key, KeyRound, Check } from 'lucide-react';
import { ApiKeyModal, getStoredApiKey } from './ApiKeyModal';

export function Header() {
  const pathname = usePathname();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const key = getStoredApiKey();
    setHasApiKey(Boolean(key && key.trim()));
  }, [isSettingsOpen]);

  const navLinks = [
    { href: '/', label: 'Home', icon: Sparkles },
    { href: '/capture', label: 'Try Now', icon: Scissors },
    { href: '/history', label: 'History', icon: History },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/60 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 via-violet-950 to-slate-800 dark:from-white dark:via-violet-200 dark:to-slate-200 bg-clip-text text-transparent">
                StyleCut<span className="text-violet-600 dark:text-violet-400">.AI</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-400 dark:text-slate-500 -mt-1">
                Hair Studio
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}

            {/* Divider */}
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1 sm:mx-2" />

            {/* Key Settings Button */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                hasApiKey
                  ? 'border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100/60 dark:hover:bg-emerald-950/60'
                  : 'border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100/60 dark:hover:bg-amber-950/60 animate-pulse'
              }`}
              title={hasApiKey ? 'Gemini API Key active' : 'Click to add your Gemini API key'}
            >
              {hasApiKey ? (
                <>
                  <Key className="w-4 h-4 text-emerald-500" />
                  <Check className="w-3 h-3 text-emerald-500 -ml-1" />
                  <span className="hidden sm:inline">Key Set</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 text-amber-500" />
                  <span>Add Key</span>
                </>
              )}
              <Settings className="w-3.5 h-3.5 ml-0.5 opacity-60" />
            </button>
          </nav>
        </div>
      </header>

      {/* ApiKey Modal */}
      <ApiKeyModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onKeySaved={() => {
          setHasApiKey(Boolean(getStoredApiKey()));
        }}
      />
    </>
  );
}
