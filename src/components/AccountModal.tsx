import React, { useState } from 'react';
import { X, User, Shield, Package, CreditCard, Sparkles, LogOut } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>('orders');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <div className="relative w-full max-w-xl bg-[#121214] border border-white/20 shadow-2xl text-white overflow-hidden z-10">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-mono font-bold text-white">
              UN
            </div>
            <div>
              <h3 className="font-display font-bold text-base uppercase">
                ALEXANDER VANE
              </h3>
              <span className="text-[10px] font-mono text-white/50">
                VIP TIER: MONOLITH MEMBER · CLIENT #8820
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/60 hover:text-white border border-white/10 text-xs font-mono uppercase"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 bg-black/40 text-xs font-mono">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'border-b-2 border-white text-white font-bold bg-white/[0.04]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>DISPATCH ARCHIVE (2)</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'border-b-2 border-white text-white font-bold bg-white/[0.04]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>PREFERENCES</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'orders' ? (
            <div className="space-y-4">
              <div className="p-4 bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-white font-bold">ORDER #UNB-7749</span>
                  <span className="text-white/60 bg-white/10 px-2 py-0.5">IN TRANSIT // FEDEX EXPRESS</span>
                </div>
                <div className="text-xs font-sans text-white/80">
                  TITAN QUILTED DOWN PUFFER JACKET (Size: L · Obsidian Black)
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                  <span>DISPATCHED: NOV 24, 2026</span>
                  <span className="text-white font-bold">$680 USD</span>
                </div>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-white font-bold">ORDER #UNB-6201</span>
                  <span className="text-white/40">DELIVERED</span>
                </div>
                <div className="text-xs font-sans text-white/80">
                  ARCH-01 OVERSIZED HOODIE (Size: M · Concrete Gray)
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                  <span>DISPATCHED: OCT 12, 2026</span>
                  <span className="text-white font-bold">$340 USD</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-white/40 uppercase block">PRIMARY DESTINATION</span>
                <p className="text-white font-sans text-sm">
                  1044 Architectural Way, Suite 400<br />
                  Berlin, 10115 Germany
                </p>
              </div>
              <div className="space-y-1 pt-3 border-t border-white/10">
                <span className="text-white/40 uppercase block">DROP PREFERENCES</span>
                <p className="text-white/70">
                  Instant SMS alerts enabled for limited edition winter outer drop launches.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-black/60 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/40">
          <span>SECURE MONOCHROME CLIENT PORTAL</span>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white cursor-pointer"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};
