import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Box, Sparkles, ChevronRight, Eye } from 'lucide-react';
import { HERO_OUTFITS } from '../data/streetwearData';
import { ThreeCanvasProduct } from './ThreeCanvasProduct';

interface HeroSectionProps {
  onExploreClick: () => void;
  onQuickViewOutfit?: (title: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onQuickViewOutfit,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [viewMode, setViewMode] = useState<'editorial' | '3d'>('editorial');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  const activeOutfit = HERO_OUTFITS[activeIndex];

  // Automatic outfit transition every 4.5 seconds
  useEffect(() => {
    if (viewMode === '3d') return; // Pause auto-rotation when user is inspecting 3D

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_OUTFITS.length);
        setIsTransitioning(false);
      }, 500);
    }, 4800);

    return () => clearInterval(interval);
  }, [viewMode]);

  // Subtle mouse parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleSelectOutfit = (index: number) => {
    if (index === activeIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 400);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 overflow-hidden bg-[#0A0A0B] grain-overlay select-none"
    >
      {/* 1. Giant Background Typography "UNBORDERED" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <h1
          style={{
            transform: `translate(${mousePos.x * -18}px, ${mousePos.y * -14}px)`,
          }}
          className="font-display text-[15vw] leading-none font-black tracking-[-0.05em] uppercase text-stroke-white select-none opacity-40 transition-transform duration-700 ease-out text-center"
        >
          UNBORDERED
        </h1>
      </div>

      {/* Subtle top coordinates & editorial badges */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between text-[11px] font-mono tracking-[0.2em] text-white/50 border-b border-white/10 pb-3 gap-2">
        <div className="flex items-center gap-3">
          <span className="text-white/90">WINTER COLLECTION // 2026</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">DROP 01: ARMOR</span>
        </div>
        <div className="flex items-center gap-4">
          <span>LAT: 52.5200° N</span>
          <span>·</span>
          <span>SUB-ZERO THERMAL SHIELD</span>
        </div>
      </div>

      {/* 2. Main Hero Stage: Centered Model & Flanking Technical Modules */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col lg:flex-row items-center justify-between py-6 lg:py-0 gap-8">
        {/* Left Editorial Notes & Previews */}
        <div className="w-full lg:w-1/4 flex flex-col justify-center space-y-6 order-2 lg:order-1 text-left">
          {/* Active Product Specs */}
          <div className="space-y-2 border-l border-white/20 pl-4 transition-all duration-500">
            <span className="text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              {activeOutfit.specs.dropNumber}
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
              {activeOutfit.title}
            </h2>
            <p className="text-xs font-mono text-white/70">
              {activeOutfit.subheading}
            </p>
            <p className="text-xs text-white/60 leading-relaxed max-w-xs pt-1">
              {activeOutfit.tagline}
            </p>
          </div>

          {/* Quick Specs Pillbox */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono bg-white/[0.03] border border-white/10 p-3 rounded-sm max-w-xs">
            <div>
              <span className="text-white/40 block">FABRIC MASS</span>
              <span className="text-white font-medium">{activeOutfit.specs.weight}</span>
            </div>
            <div>
              <span className="text-white/40 block">SILHOUETTE</span>
              <span className="text-white font-medium">{activeOutfit.specs.silhouette}</span>
            </div>
          </div>

          {/* Side Thumbnail Previews */}
          <div className="space-y-2 pt-2">
            <span className="text-[9px] font-mono tracking-[0.2em] text-white/40 uppercase block">
              OUTFIT SELECTOR ({activeIndex + 1}/{HERO_OUTFITS.length})
            </span>
            <div className="flex items-center gap-2">
              {HERO_OUTFITS.map((outfit, idx) => (
                <button
                  key={outfit.id}
                  onClick={() => handleSelectOutfit(idx)}
                  className={`relative w-12 h-16 rounded-xs overflow-hidden border transition-all duration-300 cursor-pointer ${
                    activeIndex === idx
                      ? 'border-white scale-105 shadow-lg shadow-white/10'
                      : 'border-white/20 opacity-40 hover:opacity-80'
                  }`}
                >
                  <img
                    src={outfit.image}
                    alt={outfit.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale"
                  />
                  {activeIndex === idx && (
                    <div className="absolute inset-0 border border-white/80" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: The Mammoth Central Fashion Subject / 3D Canvas */}
        <div className="relative w-full lg:w-2/4 flex flex-col items-center justify-center order-1 lg:order-2 h-[480px] sm:h-[580px] lg:h-[650px]">
          {/* Mode Switcher Pill */}
          <div className="absolute top-2 z-20 flex items-center p-1 bg-black/60 border border-white/15 rounded-full backdrop-blur-md">
            <button
              onClick={() => setViewMode('editorial')}
              className={`flex items-center gap-1.5 px-3.5 py-1 text-[11px] font-mono uppercase rounded-full transition-all cursor-pointer ${
                viewMode === 'editorial'
                  ? 'bg-white text-black font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Eye className="w-3 h-3" />
              Editorial Model
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`flex items-center gap-1.5 px-3.5 py-1 text-[11px] font-mono uppercase rounded-full transition-all cursor-pointer ${
                viewMode === '3d'
                  ? 'bg-white text-black font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Box className="w-3 h-3" />
              3D Interactive Armor
            </button>
          </div>

          {/* Editorial Photographic Model View */}
          {viewMode === 'editorial' ? (
            <div
              style={{
                transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 10}px) scale(${
                  isTransitioning ? 0.96 : 1
                })`,
                filter: isTransitioning ? 'blur(6px)' : 'blur(0px)',
                opacity: isTransitioning ? 0.2 : 1,
              }}
              className="relative w-full max-w-[390px] sm:max-w-[450px] lg:max-w-[500px] h-full flex items-center justify-center transition-all duration-500 ease-out group"
            >
              {/* Subtle back illumination glow */}
              <div className="absolute inset-0 bg-radial from-white/10 to-transparent blur-3xl rounded-full pointer-events-none" />

              {/* Main Fashion Model Image */}
              <div className="relative w-full h-[92%] rounded-sm overflow-hidden border border-white/10 shadow-2xl shadow-black/80">
                <img
                  src={activeOutfit.image}
                  alt={activeOutfit.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top grayscale contrast-110 brightness-95 transition-transform duration-700 group-hover:scale-105"
                />
                {/* Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-black/30 pointer-events-none" />

                {/* Micro Price Watermark on Corner */}
                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md border border-white/20 px-3 py-1 font-mono text-xs text-white">
                  ${activeOutfit.price} USD
                </div>
              </div>
            </div>
          ) : (
            /* 3D WebGL Model View */
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <ThreeCanvasProduct
                type={activeIndex % 2 === 0 ? 'puffer' : 'hoodie'}
                colorHex={activeOutfit.colorTheme}
                autoRotate={true}
                enableInteractivity={true}
                className="w-full h-[520px]"
              />
              <span className="absolute bottom-4 font-mono text-[10px] tracking-widest text-white/50 uppercase bg-black/60 px-3 py-1 rounded-full border border-white/10 pointer-events-none">
                360° INTERACTIVE 3D MESH · DRAG TO ROTATE
              </span>
            </div>
          )}
        </div>

        {/* Right Editorial Call to Action & Collection Details */}
        <div className="w-full lg:w-1/4 flex flex-col justify-center items-start lg:items-end space-y-6 order-3 text-left lg:text-right">
          {/* Price & Status */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              VALUATION
            </span>
            <div className="text-3xl font-display font-extrabold text-white tracking-tight">
              ${activeOutfit.price} <span className="text-sm font-mono text-white/40">USD</span>
            </div>
            <span className="text-[11px] font-mono text-white/60 block">
              INTERNATIONAL FREE EXPRESS
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full max-w-xs">
            <button
              onClick={onExploreClick}
              className="group relative w-full py-3.5 px-6 bg-white text-black font-display font-bold text-xs uppercase tracking-[0.16em] hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-white/5 active:scale-98"
            >
              <span>EXPLORE COLLECTION</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {onQuickViewOutfit && (
              <button
                onClick={() => onQuickViewOutfit(activeOutfit.title)}
                className="w-full py-3 px-6 bg-transparent text-white font-mono text-xs uppercase tracking-[0.14em] border border-white/20 hover:border-white transition-colors duration-200 cursor-pointer"
              >
                VIEW TECHNICAL SPECS
              </button>
            )}
          </div>

          {/* Automatic Progression Progress Bar */}
          <div className="w-full max-w-xs space-y-1.5 pt-2">
            <div className="flex justify-between text-[9px] font-mono text-white/40">
              <span>LOOK {activeIndex + 1} OF {HERO_OUTFITS.length}</span>
              <span>4.8S ROTATION</span>
            </div>
            <div className="h-[2px] w-full bg-white/10 overflow-hidden">
              <div
                key={activeIndex}
                className="h-full bg-white animate-[progress_4.8s_linear]"
                style={{
                  animation: 'progressBar 4.8s linear infinite',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Indicator Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between text-xs font-mono text-white/40 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white/80" />
          <span className="tracking-wider">ENGINEERED IN KYOTO & MILAN</span>
        </div>

        {/* Scroll Down Cue */}
        <button
          onClick={onExploreClick}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">SCROLL TO ARMOR</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce group-hover:translate-y-1 transition-transform" />
        </button>

        <div className="hidden sm:block tracking-wider">
          EST. 2026 // MONOCHROME MONOLITH
        </div>
      </div>
    </section>
  );
};
