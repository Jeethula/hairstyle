'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, SwitchCamera, AlertTriangle, Check, RotateCcw } from 'lucide-react';

export type CaptureAngle = 'front' | 'left' | 'right' | 'back';

interface CameraCaptureProps {
  angle: CaptureAngle;
  onPhotoCaptured: (dataUrl: string) => void;
  capturedPhoto?: string;
  onRetake?: () => void;
}

const ANGLE_INFO: Record<
  CaptureAngle,
  { title: string; subtitle: string; instruction: string }
> = {
  front: {
    title: 'Front Facing',
    subtitle: 'Look straight at the camera',
    instruction: 'Center your face inside the oval frame with good lighting.',
  },
  left: {
    title: 'Left Angled Profile',
    subtitle: 'Turn head ~45° to your right (showing your left cheek & side)',
    instruction: 'Turn your head slightly so your left ear and cheek profile are visible.',
  },
  right: {
    title: 'Right Angled Profile',
    subtitle: 'Turn head ~45° to your left (showing your right cheek & side)',
    instruction: 'Turn your head slightly so your right ear and cheek profile are visible.',
  },
  back: {
    title: 'Back of Head',
    subtitle: 'Show the back of your head and hair length',
    instruction: 'Position the camera or turn around to capture your hair length and crown texture.',
  },
};

export function CameraCapture({
  angle,
  onPhotoCaptured,
  capturedPhoto,
  onRetake,
}: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const info = ANGLE_INFO[angle];

  // Start camera stream
  const startCamera = async () => {
    setCameraError(null);
    setIsStreaming(false);

    // Stop current stream if active
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Camera API (getUserMedia) is not supported on this browser or device.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setIsStreaming(true);
        };
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError('Camera access denied. Please allow camera permissions in your browser settings to continue.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError('No camera device found on your system.');
      } else {
        setCameraError('Could not connect to camera: ' + (err.message || 'Unknown error'));
      }
    }
  };

  useEffect(() => {
    if (!capturedPhoto) {
      startCamera();
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [angle, facingMode, capturedPhoto]);

  // Capture frame
  const handleTakeSnap = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Flip horizontally if front facing camera for natural mirror effect
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    onPhotoCaptured(dataUrl);
  };

  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  // SVG guide overlays per angle
  const renderOverlay = () => {
    return (
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none stroke-violet-400/80 dark:stroke-violet-400/90"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {angle === 'front' && (
          <>
            {/* Oval Face Contour */}
            <ellipse
              cx="50"
              cy="48"
              rx="22"
              ry="32"
              fill="none"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            {/* Eye Line */}
            <line x1="34" y1="42" x2="66" y2="42" strokeWidth="0.5" strokeDasharray="1 1" opacity="0.6" />
            {/* Hair Crown Guide */}
            <path
              d="M 28 32 C 35 18, 65 18, 72 32"
              fill="none"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
          </>
        )}
        {angle === 'left' && (
          <>
            {/* 45deg Left Head Contour */}
            <path
              d="M 58 18 C 40 18, 30 35, 36 60 C 40 75, 55 80, 68 76"
              fill="none"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            {/* Nose & Jaw direction arrow */}
            <path d="M 32 45 L 24 50 L 32 55" fill="none" strokeWidth="0.8" />
          </>
        )}
        {angle === 'right' && (
          <>
            {/* 45deg Right Head Contour */}
            <path
              d="M 42 18 C 60 18, 70 35, 64 60 C 60 75, 45 80, 32 76"
              fill="none"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            {/* Nose direction arrow */}
            <path d="M 68 45 L 76 50 L 68 55" fill="none" strokeWidth="0.8" />
          </>
        )}
        {angle === 'back' && (
          <>
            {/* Back of Head Contour */}
            <ellipse
              cx="50"
              cy="46"
              rx="24"
              ry="30"
              fill="none"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
            />
            {/* Neck line guide */}
            <path d="M 38 72 L 38 88 M 62 72 L 62 88" fill="none" strokeWidth="0.8" strokeDasharray="1 1" />
          </>
        )}
      </svg>
    );
  };

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto w-full space-y-4">
      {/* Title & Instruction Banner */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">{info.title}</h2>
        <p className="text-sm font-medium text-violet-600 dark:text-violet-400">{info.subtitle}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto pt-1">
          {info.instruction}
        </p>
      </div>

      {/* Video / Photo Preview Container */}
      <div className="relative w-full aspect-[4/3] max-w-md bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center">
        {capturedPhoto ? (
          /* Static Captured Photo */
          <div className="relative w-full h-full">
            <img
              src={capturedPhoto}
              alt={info.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end justify-between p-4">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/90 text-white text-xs font-bold shadow-md">
                <Check className="w-4 h-4" /> Captured
              </span>
              {onRetake && (
                <button
                  onClick={onRetake}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-xs font-semibold hover:bg-slate-800 transition-colors border border-slate-700 shadow-md"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake
                </button>
              )}
            </div>
          </div>
        ) : cameraError ? (
          /* Error State */
          <div className="p-6 text-center space-y-4 text-slate-300">
            <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-bold text-base text-white">Camera Access Error</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{cameraError}</p>
            </div>
            <button
              onClick={startCamera}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
          </div>
        ) : (
          /* Live Camera Stream */
          <div className="relative w-full h-full flex items-center justify-center">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`w-full h-full object-cover ${
                facingMode === 'user' ? '-scale-x-100' : ''
              }`}
            />
            {/* SVG Guide Overlay */}
            {renderOverlay()}

            {/* Switch Camera Button */}
            <button
              onClick={toggleFacingMode}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 backdrop-blur-md transition-colors border border-slate-700/60 shadow-lg"
              title="Switch camera"
            >
              <SwitchCamera className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      {!capturedPhoto && !cameraError && (
        <div className="pt-2">
          <button
            onClick={handleTakeSnap}
            disabled={!isStreaming}
            className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 text-white shadow-xl shadow-violet-600/30 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
          >
            <div className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center">
              <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
