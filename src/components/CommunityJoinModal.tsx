import React, { useState } from 'react';
import { X, Sparkles, Check, Users, Palette } from 'lucide-react';

interface CommunityJoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoinSuccess: (name: string, role: string) => void;
}

export const CommunityJoinModal: React.FC<CommunityJoinModalProps> = ({
  isOpen,
  onClose,
  onJoinSuccess,
}) => {
  const [role, setRole] = useState<'collector' | 'creator'>('collector');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onJoinSuccess(name, role === 'collector' ? 'Collector' : 'Creator');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div 
        className="relative w-full max-w-lg bg-[#F8F5F1] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E7E2DA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close join modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#EFEAE2] text-[#121212] hover:bg-[#121212] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121212] text-[#D8FF54] text-xs font-mono mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>JOIN ARTIFY COMMUNITY</span>
        </div>

        <h3 className="font-display font-extrabold text-2xl text-[#121212]">
          Step into the Guild of Curators & Creators
        </h3>
        <p className="text-xs text-[#52525B] mt-1.5 mb-6">
          Connect with 250K+ passionate collectors, discover private auctions, and receive curated genesis drops.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('collector')}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                role === 'collector'
                  ? 'bg-[#121212] text-white border-[#121212]'
                  : 'bg-white text-[#121212] border-[#E7E2DA] hover:border-[#121212]'
              }`}
            >
              <Users className={`w-4 h-4 mb-1.5 ${role === 'collector' ? 'text-[#D8FF54]' : 'text-stone-500'}`} />
              <p className="font-display font-bold text-sm">I'm a Collector</p>
              <p className={`text-[11px] ${role === 'collector' ? 'text-stone-300' : 'text-[#71717A]'}`}>
                Acquire & collect original art
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRole('creator')}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                role === 'creator'
                  ? 'bg-[#121212] text-white border-[#121212]'
                  : 'bg-white text-[#121212] border-[#E7E2DA] hover:border-[#121212]'
              }`}
            >
              <Palette className={`w-4 h-4 mb-1.5 ${role === 'creator' ? 'text-[#D8FF54]' : 'text-stone-500'}`} />
              <p className="font-display font-bold text-sm">I'm a Creator</p>
              <p className={`text-[11px] ${role === 'creator' ? 'text-stone-300' : 'text-[#71717A]'}`}>
                Mint & curate original series
              </p>
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#121212] block mb-1">
              Full Name or Alias
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Elena Vance"
              className="w-full bg-white border border-[#D5CFCA] rounded-xl px-4 py-2.5 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#121212] block mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@studio.art"
              className="w-full bg-white border border-[#D5CFCA] rounded-xl px-4 py-2.5 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#121212] block mb-1">
              Social / Discord Handle <span className="text-[#71717A] font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@elenavance"
              className="w-full bg-white border border-[#D5CFCA] rounded-xl px-4 py-2.5 text-sm text-[#121212] focus:outline-none focus:border-[#121212]"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3.5 rounded-full bg-[#121212] text-white hover:bg-black font-semibold text-sm transition-all shadow cursor-pointer active:scale-95"
          >
            Join ARTIFY Community
          </button>
        </form>
      </div>
    </div>
  );
};
