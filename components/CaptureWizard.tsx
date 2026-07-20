'use client';

import React, { useState } from 'react';
import { CameraCapture, CaptureAngle } from './CameraCapture';
import { UserPhotos } from '@/lib/db';
import { compressImage } from '@/lib/imageUtils';
import { Check, Sparkles, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';

interface CaptureWizardProps {
  onComplete: (photos: UserPhotos) => void;
}

const STEPS: { angle: CaptureAngle; label: string }[] = [
  { angle: 'front', label: 'Front' },
  { angle: 'left', label: 'Left ~45°' },
  { angle: 'right', label: 'Right ~45°' },
  { angle: 'back', label: 'Back' },
];

export function CaptureWizard({ onComplete }: CaptureWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [photos, setPhotos] = useState<Partial<UserPhotos>>({});
  const [isReviewing, setIsReviewing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const currentStep = STEPS[currentStepIndex];

  const handlePhotoCaptured = async (rawUrl: string) => {
    setIsProcessing(true);
    try {
      const compressed = await compressImage(rawUrl, 900, 0.85);
      const updatedPhotos = {
        ...photos,
        [currentStep.angle]: compressed,
      };
      setPhotos(updatedPhotos);

      if (currentStepIndex < STEPS.length - 1) {
        setCurrentStepIndex((prev) => prev + 1);
      } else {
        setIsReviewing(true);
      }
    } catch (err) {
      console.error('Failed to compress photo:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRetakeSingle = (index: number) => {
    setCurrentStepIndex(index);
    setIsReviewing(false);
  };

  const handleFinalSubmit = () => {
    if (photos.front && photos.left && photos.right && photos.back) {
      onComplete(photos as UserPhotos);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-4">
      {/* Progress Header */}
      <div className="space-y-4 text-center">
        <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
          {STEPS.map((step, idx) => {
            const isDone = Boolean(photos[step.angle]);
            const isCurrent = !isReviewing && idx === currentStepIndex;

            return (
              <React.Fragment key={step.angle}>
                <button
                  onClick={() => {
                    if (photos[step.angle] || isReviewing) {
                      setCurrentStepIndex(idx);
                      setIsReviewing(false);
                    }
                  }}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white shadow-md'
                      : isCurrent
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30 ring-4 ring-violet-100 dark:ring-violet-950'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                  title={step.label}
                >
                  {isDone ? <Check className="w-4 h-4" /> : idx + 1}
                </button>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      isDone ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
          {isReviewing ? 'Final Review' : `Step ${currentStepIndex + 1} of 4: ${currentStep.label}`}
        </p>
      </div>

      {/* Review Screen or Step Camera */}
      {isReviewing ? (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Review Your Photos</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Check all 4 angles to ensure good lighting and clear hair visibility before we run the AI analysis.
            </p>
          </div>

          {/* 4 Thumbnails Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STEPS.map((step, idx) => (
              <div
                key={step.angle}
                className="relative group rounded-2xl overflow-hidden bg-slate-900 aspect-[3/4] border border-slate-200 dark:border-slate-800 shadow-lg"
              >
                {photos[step.angle] ? (
                  <img
                    src={photos[step.angle]}
                    alt={step.label}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                    Missing
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-3">
                  <span className="text-xs font-bold text-white mb-1">{step.label}</span>
                  <button
                    onClick={() => handleRetakeSingle(idx)}
                    className="inline-flex items-center justify-center gap-1 py-1 px-2.5 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[11px] font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" /> Retake
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setCurrentStepIndex(0);
                setIsReviewing(false);
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Start Over
            </button>
            <button
              onClick={handleFinalSubmit}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-base shadow-xl shadow-violet-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              Looks Good, Analyze My Hair
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        /* Camera Capture Step */
        <div className="space-y-6">
          <CameraCapture
            angle={currentStep.angle}
            capturedPhoto={photos[currentStep.angle]}
            onPhotoCaptured={handlePhotoCaptured}
            onRetake={() => {
              setPhotos((prev) => ({ ...prev, [currentStep.angle]: undefined }));
            }}
          />

          {/* Manual Step Navigation Bar */}
          <div className="flex items-center justify-between max-w-md mx-auto pt-2">
            <button
              onClick={() => {
                if (currentStepIndex > 0) setCurrentStepIndex((prev) => prev - 1);
              }}
              disabled={currentStepIndex === 0}
              className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Previous Step
            </button>
            {photos[currentStep.angle] && (
              <button
                onClick={() => {
                  if (currentStepIndex < STEPS.length - 1) {
                    setCurrentStepIndex((prev) => prev + 1);
                  } else {
                    setIsReviewing(true);
                  }
                }}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold shadow-md hover:bg-violet-700 transition-all"
              >
                Next <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
