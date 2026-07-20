'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CaptureWizard } from '@/components/CaptureWizard';
import { UserPhotos } from '@/lib/db';
import { getStoredApiKey, ApiKeyModal } from '@/components/ApiKeyModal';
import { KeyRound, ShieldAlert } from 'lucide-react';

export default function CapturePage() {
  const router = useRouter();
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  useEffect(() => {
    const key = getStoredApiKey();
    const isSet = Boolean(key && key.trim());
    setHasApiKey(isSet);
    if (!isSet) {
      setIsKeyModalOpen(true);
    }
  }, []);

  const handleCaptureComplete = (photos: UserPhotos) => {
    // Store captured photos in sessionStorage for analyze page
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('current_photos', JSON.stringify(photos));
    }
    router.push('/analyze');
  };

  if (hasApiKey === null) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Non-blocking API key reminder banner if missing */}
      {!hasApiKey && (
        <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-2xl flex items-center justify-between gap-3 text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            Gemini API key is required to run the AI hairstyle analysis after photo capture.
          </div>
          <button
            onClick={() => setIsKeyModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-sm transition-colors shrink-0"
          >
            <KeyRound className="w-3.5 h-3.5" /> Set Key
          </button>
        </div>
      )}

      {/* Capture Wizard */}
      <CaptureWizard onComplete={handleCaptureComplete} />

      {/* Settings Modal */}
      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={(newKey) => {
          setHasApiKey(Boolean(newKey.trim()));
        }}
      />
    </div>
  );
}
