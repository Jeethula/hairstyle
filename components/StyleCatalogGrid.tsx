'use client';

import React, { useState, useMemo } from 'react';
import { HAIRSTYLES, Hairstyle } from '@/lib/hairstyles';
import { StyleCard } from './StyleCard';
import { Search, Filter, Sparkles } from 'lucide-react';

interface StyleCatalogGridProps {
  recommendedIds?: string[];
  generatedStyleIds?: string[];
  onSelectStyle: (style: Hairstyle) => void;
}

export function StyleCatalogGrid({
  recommendedIds = [],
  generatedStyleIds = [],
  onSelectStyle,
}: StyleCatalogGridProps) {
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female' | 'unisex'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStyles = useMemo(() => {
    return HAIRSTYLES.filter((style) => {
      const matchesGender = genderFilter === 'all' || style.gender === genderFilter || style.gender === 'unisex';
      const matchesQuery =
        searchQuery.trim() === '' ||
        style.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        style.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGender && matchesQuery;
    });
  }, [genderFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-3xl">
        {/* Gender Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/60 dark:bg-slate-800 rounded-2xl">
          {(['all', 'male', 'female', 'unisex'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setGenderFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                genderFilter === tab
                  ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hairstyles..."
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredStyles.length === 0 ? (
        <div className="p-12 text-center text-slate-500 space-y-2">
          <Filter className="w-8 h-8 mx-auto text-slate-400" />
          <p className="font-semibold text-sm">No hairstyles match your search filters.</p>
          <button
            onClick={() => {
              setGenderFilter('all');
              setSearchQuery('');
            }}
            className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              isRecommended={recommendedIds.includes(style.id)}
              hasGeneratedPreview={generatedStyleIds.includes(style.id)}
              onGeneratePreview={onSelectStyle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
