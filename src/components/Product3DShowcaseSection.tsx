import React, { useState } from 'react';
import { ThreeCanvasProduct } from './ThreeCanvasProduct';
import { Product } from '../types';
import { ShoppingBag, ChevronDown, ChevronUp, RotateCw, Layers, ShieldCheck, Sparkles } from 'lucide-react';

interface Product3DShowcaseSectionProps {
  onAddToCart: (product: Product, colorHex: string, colorName: string) => void;
  featuredProduct: Product;
}

const COLOR_OPTIONS = [
  { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
  { name: 'Concrete Gray', hex: '#636569', code: 'GRY-02' },
  { name: 'Bone White', hex: '#E5E4E2', code: 'WHT-03' },
  { name: 'Dark Charcoal', hex: '#26272B', code: 'CHR-04' },
];

export const Product3DShowcaseSection: React.FC<Product3DShowcaseSectionProps> = ({
  onAddToCart,
  featuredProduct,
}) => {
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);
  const [garmentType, setGarmentType] = useState<'puffer' | 'hoodie'>('puffer');
  const [isHudCollapsed, setIsHudCollapsed] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <section
      id="3d-showcase"
      className="relative w-full min-h-[850px] bg-[#0A0A0B] border-b border-white/10 flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Header Strip */}
      <div className="relative z-20 max-w-7xl mx-auto w-full pt-12 px-6 flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <span className="text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase block">
            INTERACTIVE REAL-TIME INSPECTION // WEBGL
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight uppercase">
            3D PRODUCT SHOWCASE
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-white/60">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 border rounded-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
              autoRotate ? 'border-white text-white bg-white/10' : 'border-white/20 text-white/40'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AUTO SPIN:</span> {autoRotate ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* 100% Unobstructed Central 3D Viewport */}
      <div className="relative flex-1 w-full h-[620px] flex items-center justify-center">
        <ThreeCanvasProduct
          type={garmentType}
          colorHex={selectedColor.hex}
          autoRotate={autoRotate}
          enableInteractivity={true}
          className="w-full h-full"
        />

        {/* Ambient watermark behind the 3D subject */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <span className="font-display font-black text-[22vw] leading-none text-white uppercase">
            360°
          </span>
        </div>
      </div>

      {/* Ergonomic Collapsible Bottom Control Dock (Following Three.js skill guidelines) */}
      <div className="relative z-20 max-w-4xl mx-auto w-full px-4 pb-8 flex flex-col items-center">
        {/* Toggle Collapse/Expand Button */}
        <button
          onClick={() => setIsHudCollapsed(!isHudCollapsed)}
          className="flex items-center gap-1.5 px-4 py-1 bg-black/80 hover:bg-black text-white/70 hover:text-white font-mono text-[11px] uppercase tracking-widest border border-white/15 rounded-t-sm backdrop-blur-md cursor-pointer transition-all -mb-px"
        >
          {isHudCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{isHudCollapsed ? 'SHOW CONTROLS & SPECIFICATION' : 'CINEMA VIEW / HIDE CONTROLS'}</span>
        </button>

        {/* Unified Bottom Dock */}
        <div
          className={`w-full bg-[#121214]/90 border border-white/15 backdrop-blur-md p-5 rounded-b-sm shadow-2xl transition-all duration-300 ${
            isHudCollapsed ? 'opacity-0 translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Garment Silhouette Selector */}
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                SILHOUETTE MESH
              </span>
              <div className="flex items-center gap-1 bg-black/50 p-1 border border-white/10 rounded-xs">
                <button
                  onClick={() => setGarmentType('puffer')}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase rounded-xs transition-colors cursor-pointer ${
                    garmentType === 'puffer'
                      ? 'bg-white text-black font-bold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  TITAN PUFFER
                </button>
                <button
                  onClick={() => setGarmentType('hoodie')}
                  className={`px-3.5 py-1.5 text-xs font-mono uppercase rounded-xs transition-colors cursor-pointer ${
                    garmentType === 'hoodie'
                      ? 'bg-white text-black font-bold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  ARCH-01 HOODIE
                </button>
              </div>
            </div>

            {/* Color Swatch Selector */}
            <div className="space-y-1.5 text-center">
              <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                TEXTURE COLOR: <span className="text-white font-bold">{selectedColor.name}</span>
              </span>
              <div className="flex items-center justify-center gap-3">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    aria-label={`Select ${c.name}`}
                    className={`group relative w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
                      selectedColor.code === c.code
                        ? 'border-white scale-110 shadow-lg shadow-white/20'
                        : 'border-white/20 hover:border-white/60'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {selectedColor.code === c.code && (
                      <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white/70" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Price & Add to Cart Action */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                  DROP 01
                </span>
                <span className="text-xl font-display font-bold text-white tabular-nums">
                  ${garmentType === 'puffer' ? '680' : '340'} USD
                </span>
              </div>
              <button
                onClick={() =>
                  onAddToCart(
                    {
                      ...featuredProduct,
                      name: garmentType === 'puffer' ? 'TITAN QUILTED DOWN PUFFER' : 'ARCH-01 OVERSIZED HOODIE',
                      price: garmentType === 'puffer' ? 680 : 340,
                    },
                    selectedColor.hex,
                    selectedColor.name
                  )
                }
                className="py-3 px-6 bg-white hover:bg-neutral-200 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ORDER CUSTOM ARMOR</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
