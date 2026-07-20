'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserPhotos, AnalysisResult, Session, saveSession } from '@/lib/db';
import { HAIRSTYLES, Hairstyle, getHairstyleById } from '@/lib/hairstyles';
import { analyzeFace, generateHairstylePreview, GeminiError } from '@/lib/gemini';
import { createHairstyleCanvasOverlay } from '@/lib/imageUtils';
import { getStoredApiKey, ApiKeyModal } from '@/components/ApiKeyModal';
import { AnalysisLoading } from '@/components/AnalysisLoading';
import { AnalysisSummaryCard } from '@/components/AnalysisSummaryCard';
import { StyleCard } from '@/components/StyleCard';
import { StyleCatalogGrid } from '@/components/StyleCatalogGrid';
import { PreviewGalleryModal } from '@/components/PreviewGalleryModal';
import { Toast, ToastMessage } from '@/components/Toast';
import { Sparkles, Camera, KeyRound, Wand2 } from 'lucide-react';

export default function AnalyzePage() {
  const router = useRouter();

  const [photos, setPhotos] = useState<UserPhotos | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Preview Modal state
  const [selectedStyle, setSelectedStyle] = useState<Hairstyle | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [quotaNotice, setQuotaNotice] = useState<string | null>(null);
  const [activePreviewImages, setActivePreviewImages] = useState<string[]>([]);

  // Load photos from sessionStorage & trigger initial analysis
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = sessionStorage.getItem('current_photos');
    if (!raw) {
      router.push('/capture');
      return;
    }

    try {
      const parsedPhotos: UserPhotos = JSON.parse(raw);
      setPhotos(parsedPhotos);

      const apiKey = getStoredApiKey();
      if (!apiKey || !apiKey.trim()) {
        setIsKeyModalOpen(true);
      } else {
        runAnalysis(apiKey, parsedPhotos);
      }
    } catch (err) {
      console.error('Error reading photos from session:', err);
      router.push('/capture');
    }
  }, [router]);

  const runAnalysis = async (apiKey: string, inputPhotos: UserPhotos) => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const result: AnalysisResult = await analyzeFace(apiKey, inputPhotos);

      const newSession: Session = {
        id: crypto.randomUUID ? crypto.randomUUID() : `session_${Date.now()}`,
        createdAt: Date.now(),
        photos: inputPhotos,
        analysis: result,
        generatedPreviews: [],
      };

      await saveSession(newSession);
      setSession(newSession);
    } catch (err: any) {
      console.warn('Analysis error handled:', err?.message || err);
      const msg = err.message || 'Failed to complete hairstyle analysis.';
      setAnalysisError(msg);

      if (err instanceof GeminiError && err.type === 'KEY_INVALID') {
        setIsKeyModalOpen(true);
      }

      setToast({
        id: 'analysis_error',
        type: 'error',
        title: 'Analysis Interrupted',
        message: msg,
        action:
          err instanceof GeminiError && err.type === 'KEY_INVALID'
            ? { label: 'Update API Key', onClick: () => setIsKeyModalOpen(true) }
            : undefined,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunDemoAnalysis = async () => {
    if (!photos) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    const demoResult: AnalysisResult = {
      faceShape: 'oval',
      hairType: 'wavy',
      hairDensity: 'thick',
      hairline: 'Natural framing hairline',
      recommendedStyleIds: ['textured-crop', 'modern-quiff', 'curtain-bangs-layers', 'wolf-cut'],
      reasoning: 'Oval facial contours complement both structured top volume and layered framing. Wavy texture adds natural flow to modern crops.',
    };

    const newSession: Session = {
      id: crypto.randomUUID ? crypto.randomUUID() : `session_${Date.now()}`,
      createdAt: Date.now(),
      photos: photos,
      analysis: demoResult,
      generatedPreviews: [],
    };

    await saveSession(newSession);
    setSession(newSession);
    setIsAnalyzing(false);
  };

  const handleGeneratePreview = async (style: Hairstyle) => {
    const apiKey = getStoredApiKey();
    if (!apiKey || !apiKey.trim()) {
      setIsKeyModalOpen(true);
      return;
    }

    setSelectedStyle(style);
    setIsPreviewModalOpen(true);

    // Check if we already have previews generated for this style in current session
    const existing = session?.generatedPreviews.find((p) => p.styleId === style.id);
    if (existing && existing.images.length > 0) {
      setActivePreviewImages(existing.images);
      setIsGeneratingPreview(false);
      setPreviewError(null);
      setQuotaNotice(null);
      return;
    }

    // Call Gemini Image model
    generateLook(apiKey, style);
  };

  const generateLook = async (apiKey: string, style: Hairstyle) => {
    if (!photos?.front) return;

    setIsGeneratingPreview(true);
    setPreviewError(null);
    setQuotaNotice(null);
    setActivePreviewImages([]);

    try {
      const result = await generateHairstylePreview(
        apiKey,
        photos.front,
        photos.left || photos.right,
        style
      );
      setActivePreviewImages(result.images);
      if (result.notice) {
        setQuotaNotice(result.notice);
      }

      // Auto-save previews into current session
      if (session) {
        const updatedPreviews = [
          ...session.generatedPreviews.filter((p) => p.styleId !== style.id),
          { styleId: style.id, images: result.images },
        ];
        const updatedSession: Session = {
          ...session,
          generatedPreviews: updatedPreviews,
        };
        await saveSession(updatedSession);
        setSession(updatedSession);
      }
    } catch (err: any) {
      console.warn('Image generation handled error:', err?.message || err);
      const msg = err.message || 'Failed to generate hairstyle preview.';
      setPreviewError(msg);

      if (err instanceof GeminiError && err.type === 'KEY_INVALID') {
        setIsKeyModalOpen(true);
      }
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  const handleGenerateDemoLook = async () => {
    if (!selectedStyle || !photos?.front) return;

    setIsGeneratingPreview(true);
    setPreviewError(null);
    setActivePreviewImages([]);

    try {
      const canvasImages = await Promise.all([
        createHairstyleCanvasOverlay(photos.front, selectedStyle.name, 0),
        createHairstyleCanvasOverlay(photos.left || photos.front, selectedStyle.name, 1),
      ]);

      setActivePreviewImages(canvasImages);

      if (session) {
        const updatedPreviews = [
          ...session.generatedPreviews.filter((p) => p.styleId !== selectedStyle.id),
          { styleId: selectedStyle.id, images: canvasImages },
        ];
        const updatedSession: Session = {
          ...session,
          generatedPreviews: updatedPreviews,
        };
        await saveSession(updatedSession);
        setSession(updatedSession);
      }
    } catch (err) {
      console.error('Failed to generate demo canvas preview:', err);
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  if (isAnalyzing) {
    return <AnalysisLoading />;
  }

  const recommendedStyles: Hairstyle[] = (session?.analysis?.recommendedStyleIds || [])
    .map((id) => getHairstyleById(id))
    .filter((h): h is Hairstyle => Boolean(h));

  const generatedStyleIds = (session?.generatedPreviews || []).map((p) => p.styleId);

  return (
    <div className="space-y-12 py-4">
      {/* Analysis Error Retry Screen */}
      {analysisError && !session?.analysis && (
        <div className="p-8 text-center bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-3xl space-y-4 max-w-xl mx-auto shadow-xl">
          <h3 className="text-xl font-bold text-rose-900 dark:text-rose-200">AI Analysis Interrupted</h3>
          <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">{analysisError}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => setIsKeyModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-400" /> Update Key Settings
            </button>
            <button
              onClick={handleRunDemoAnalysis}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md"
            >
              <Wand2 className="w-3.5 h-3.5 text-amber-300" /> Demo Analysis
            </button>
            <button
              onClick={() => photos && runAnalysis(getStoredApiKey(), photos)}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
            >
              Retry Live Analysis
            </button>
          </div>
        </div>
      )}

      {/* Analysis Summary */}
      {session?.analysis && (
        <section className="space-y-4">
          <AnalysisSummaryCard analysis={session.analysis} />
        </section>
      )}

      {/* Recommended Hairstyles Row */}
      {recommendedStyles.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Matched
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Recommended For You
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Selected by Gemini based on your unique facial morphology and hair characteristics
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedStyles.map((style) => (
              <StyleCard
                key={style.id}
                style={style}
                isRecommended={true}
                hasGeneratedPreview={generatedStyleIds.includes(style.id)}
                onGeneratePreview={handleGeneratePreview}
              />
            ))}
          </div>
        </section>
      )}

      {/* Full Catalog Section */}
      <section className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">
            Browse Full Hairstyle Catalog
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select any haircut from our catalog to generate an AI preview
          </p>
        </div>

        <StyleCatalogGrid
          recommendedIds={session?.analysis?.recommendedStyleIds || []}
          generatedStyleIds={generatedStyleIds}
          onSelectStyle={handleGeneratePreview}
        />
      </section>

      {/* Retake / New Session Footer */}
      <div className="flex justify-center pt-8 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => router.push('/capture')}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Camera className="w-4 h-4 text-violet-500" /> Start New 4-Angle Photo Capture
        </button>
      </div>

      {/* Preview Modal */}
      <PreviewGalleryModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        style={selectedStyle}
        images={activePreviewImages}
        isLoading={isGeneratingPreview}
        error={previewError}
        quotaNotice={quotaNotice}
        onRetry={() => {
          if (selectedStyle) generateLook(getStoredApiKey(), selectedStyle);
        }}
        onOpenKeyModal={() => setIsKeyModalOpen(true)}
      />

      {/* Key Modal */}
      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={(newKey) => {
          if (newKey && photos && !session?.analysis) {
            runAnalysis(newKey, photos);
          }
        }}
      />

      {/* Toast */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
