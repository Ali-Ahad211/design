import React, { useState } from 'react';
import { CRAFTSMANSHIP_PILLARS } from '../data/streetwearData';
import { Layers, Box, Cpu, ArrowRight, ShieldCheck } from 'lucide-react';

export const CraftsmanshipSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const icons = [Layers, Box, Cpu];

  return (
    <section id="craftsmanship" className="relative py-28 px-4 sm:px-8 bg-[#070708] border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="text-[11px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              ENGINEERING // METICULOUS RIGOR
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white uppercase">
              CRAFTSMANSHIP STANDARDS
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {CRAFTSMANSHIP_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.number}
                onClick={() => setActiveTab(idx)}
                className={`px-3 py-1.5 font-mono text-xs uppercase border transition-all cursor-pointer ${
                  activeTab === idx
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-white/[0.03] text-white/50 border-white/10 hover:border-white/30'
                }`}
              >
                {pillar.number}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Main Features Grid / Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CRAFTSMANSHIP_PILLARS.map((pillar, index) => {
            const IconComponent = icons[index % icons.length];
            const isSelected = activeTab === index;

            return (
              <div
                key={pillar.number}
                onClick={() => setActiveTab(index)}
                className={`group relative bg-[#121214] border transition-all duration-500 p-8 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'border-white shadow-2xl shadow-white/5 scale-[1.02]'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Header: Large Number & Animated Icon */}
                <div className="flex items-start justify-between border-b border-white/10 pb-6">
                  <span className="font-display text-5xl sm:text-6xl font-black text-white/20 group-hover:text-white transition-colors">
                    {pillar.number}
                  </span>
                  <div className="p-3 bg-white/[0.05] border border-white/10 rounded-xs text-white/80 group-hover:text-white group-hover:scale-110 transition-all">
                    <IconComponent className="w-6 h-6 stroke-[1.5]" />
                  </div>
                </div>

                {/* Macro Detail Image */}
                <div className="my-6 aspect-[16/10] overflow-hidden rounded-xs border border-white/10 relative">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-120 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  <span className="absolute bottom-2 left-2 font-mono text-[9px] text-white/60 bg-black/70 px-2 py-0.5">
                    TECHNICAL ARCHIVE // {pillar.number}
                  </span>
                </div>

                {/* Content: Title & Narrative */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block">
                    {pillar.subtitle}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-white/60 font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Technical Bullet Spec Tags */}
                <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {pillar.specs.map((spec) => (
                    <span
                      key={spec}
                      className="text-[10px] font-mono text-white/70 bg-white/[0.04] px-2.5 py-1 border border-white/10"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
