import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1600; // 1.6s cinematic loading

    const updateCounter = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(updateCounter);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            onComplete();
          }, 600);
        }, 200);
      }
    };

    const frameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-[#0A0A0B] text-white flex flex-col justify-between p-8 sm:p-12 transition-all duration-700 ease-in-out ${
        isExiting ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-white/40 uppercase">
        <span>ARCHITECTURAL WINTER ARCHIVE</span>
        <span>ISSUE 01 // 2026</span>
      </div>

      {/* Center Branding & Live Percentage Counter */}
      <div className="space-y-6 text-center max-w-xl mx-auto my-auto w-full">
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-[-0.05em] uppercase text-white">
          UNBORDERED
        </h1>

        {/* Minimal Animated Loading Line */}
        <div className="h-[1px] w-full bg-white/10 overflow-hidden relative max-w-md mx-auto">
          <div
            className="h-full bg-white transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Numeric Counter & Loading Status */}
        <div className="flex items-center justify-between text-xs font-mono max-w-md mx-auto text-white/50 pt-1">
          <span>
            {progress < 40
              ? 'INITIALIZING 3D ENVIRONMENT...'
              : progress < 85
              ? 'CALIBRATING FABRIC MESH & PBR...'
              : 'ENTER UNBORDERED ARCHIVE'}
          </span>
          <span className="font-bold tabular-nums text-white">{progress}%</span>
        </div>
      </div>

      {/* Bottom Coordinates */}
      <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-white/30 uppercase">
        <span>EST. 2026 // MONOCHROME</span>
        <span>52.5200° N, 13.4050° E</span>
      </div>
    </div>
  );
};
