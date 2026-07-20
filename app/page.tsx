'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Camera, Wand2, ShieldCheck, ArrowRight, Scissors, KeyRound } from 'lucide-react';
import { HAIRSTYLES } from '@/lib/hairstyles';
import { getStoredApiKey } from '@/components/ApiKeyModal';
import { ApiKeyModal } from '@/components/ApiKeyModal';

export default function LandingPage() {
  const [hasApiKey, setHasApiKey] = useState(true);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  useEffect(() => {
    setHasApiKey(Boolean(getStoredApiKey().trim()));
  }, []);

  const steps = [
    {
      number: '01',
      title: 'Guided 4-Angle Capture',
      desc: 'Snap 4 photos (Front, Left 45°, Right 45°, Back) with live face contour guides directly in your browser.',
      icon: Camera,
    },
    {
      number: '02',
      title: 'Gemini 3.5 Morph Analysis',
      desc: 'Multimodal AI evaluates your face shape, hairline structure, and natural hair texture in seconds.',
      icon: Sparkles,
    },
    {
      number: '03',
      title: 'Photorealistic AI Try-On',
      desc: 'Generate 4 photorealistic preview variations of top recommended hairstyles applied to your face.',
      icon: Wand2,
    },
  ];

  const featuredStyles = HAIRSTYLES.slice(0, 6);

  return (
    <div className="space-y-20 py-8">
      {/* Hero Section */}
      <section className="relative text-center space-y-8 max-w-4xl mx-auto pt-6">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-violet-600/30 via-purple-600/20 to-indigo-500/20 blur-3xl -z-10 rounded-full" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/80 text-violet-700 dark:text-violet-300 text-xs font-bold shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Powered by Gemini 3.5 Flash & 3.1 Flash Image
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
          Discover Your Perfect Haircut with{' '}
          <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-500 bg-clip-text text-transparent">
            Precision AI
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
          Upload 4 quick photos from your camera. Gemini analyzes your facial bone structure and texture to rank styles and generate 100% realistic previews.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/capture"
            className="flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-base font-bold shadow-xl shadow-violet-500/25 hover:scale-105 active:scale-95 transition-all"
          >
            <Scissors className="w-5 h-5 text-amber-300" />
            Try StyleCut AI Now
            <ArrowRight className="w-5 h-5" />
          </Link>

          {!hasApiKey && (
            <button
              onClick={() => setIsKeyModalOpen(true)}
              className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 text-sm font-bold shadow-md hover:bg-amber-100/60 transition-colors"
            >
              <KeyRound className="w-4 h-4 text-amber-500" />
              Add API Key to Unlock
            </button>
          )}
        </div>

        {/* Client-Side Security Assurance */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          100% Client-Side BYOK — Photos & keys never touch any external server.
        </div>
      </section>

      {/* 3-Step Workflow Strip */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            How StyleCut AI Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Three simple steps to your most flattering look
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-lg space-y-4 hover:border-violet-500/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-violet-100 dark:bg-violet-950/60 rounded-2xl text-violet-600 dark:text-violet-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-slate-200 dark:text-slate-800">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Catalog Showcase */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Curated Style Catalog
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              28+ expert cuts for all hair textures and face shapes
            </p>
          </div>
          <Link
            href="/capture"
            className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
          >
            Start your analysis <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredStyles.map((style) => (
            <div
              key={style.id}
              className="group overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-md space-y-3 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col"
            >
              {/* Reference Haircut Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={style.imageUrl}
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                    {style.gender}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 pt-1 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mb-1">
                    {style.name}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {style.description}
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-1">
                  {style.bestFor.faceShapes.map((fs) => (
                    <span
                      key={fs}
                      className="px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/40 text-[10px] font-medium text-violet-700 dark:text-violet-300 capitalize"
                    >
                      {fs} face
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Privacy Policy Banner */}
      <footer className="pt-10 border-t border-slate-200 dark:border-slate-800 text-center space-y-4">
        <div className="inline-flex items-center gap-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 max-w-xl">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
          <span>
            <strong>Privacy Guarantee:</strong> Photos captured during your session stay inside your browser and IndexedDB storage. They are sent directly to Google&apos;s Gemini API via HTTPS using your API key and are never stored on any server.
          </span>
        </div>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} StyleCut AI. All rights reserved.
        </p>
      </footer>

      {/* API Key Modal if needed */}
      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={() => setHasApiKey(Boolean(getStoredApiKey().trim()))}
      />
    </div>
  );
}
