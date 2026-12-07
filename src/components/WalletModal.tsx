import React, { useState } from 'react';
import { X, Check, Copy, ExternalLink, LogOut, Wallet } from 'lucide-react';
import { WalletState } from '../types';

interface WalletModalProps {
  isOpen: boolean;
  wallet: WalletState;
  onClose: () => void;
  onConnect: (provider: 'MetaMask' | 'Coinbase' | 'Phantom' | 'WalletConnect') => void;
  onDisconnect: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  wallet,
  onClose,
  onConnect,
  onDisconnect,
}) => {
  const [copied, setCopied] = useState(false);
  const [connectingProvider, setConnectingProvider] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(wallet.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConnectProvider = (provider: 'MetaMask' | 'Coinbase' | 'Phantom' | 'WalletConnect') => {
    setConnectingProvider(provider);
    setTimeout(() => {
      onConnect(provider);
      setConnectingProvider(null);
      onClose();
    }, 600);
  };

  const providers = [
    {
      name: 'MetaMask',
      type: 'MetaMask' as const,
      color: 'bg-amber-500/10 text-amber-600',
      description: 'Desktop browser extension & mobile app',
      popular: true,
    },
    {
      name: 'Coinbase Wallet',
      type: 'Coinbase' as const,
      color: 'bg-blue-500/10 text-blue-600',
      description: 'Official Coinbase self-custody wallet',
      popular: false,
    },
    {
      name: 'Phantom',
      type: 'Phantom' as const,
      color: 'bg-purple-500/10 text-purple-600',
      description: 'Multi-chain Web3 wallet for Ethereum & Solana',
      popular: false,
    },
    {
      name: 'WalletConnect',
      type: 'WalletConnect' as const,
      color: 'bg-sky-500/10 text-sky-600',
      description: 'Scan QR code with 100+ supported wallets',
      popular: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div 
        className="relative w-full max-w-md bg-[#F8F5F1] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E7E2DA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E7E2DA]">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#121212] text-[#D8FF54] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
            <h3 className="font-display font-extrabold text-xl text-[#121212]">
              {wallet.isConnected ? 'Connected Account' : 'Connect Wallet'}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close wallet modal"
            className="w-8 h-8 rounded-full bg-[#EFEAE2] text-[#121212] hover:bg-[#121212] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* If Connected */}
        {wallet.isConnected ? (
          <div>
            <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E3DDD4] mb-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block">
                Total Balance
              </span>
              <p className="font-display font-extrabold text-3xl text-[#121212] tabular-nums mt-1">
                {wallet.balanceEth.toFixed(4)} ETH
              </p>
              <p className="text-xs text-[#71717A] mt-0.5">
                ≈ ${(wallet.balanceEth * 3300).toLocaleString()} USD
              </p>

              <div className="mt-4 pt-3 border-t border-[#D5CFCA] flex items-center justify-between text-xs font-mono">
                <span className="text-[#121212] font-semibold">
                  {wallet.address.slice(0, 10)}...{wallet.address.slice(-6)}
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[#71717A] hover:text-[#121212] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  onDisconnect();
                  onClose();
                }}
                className="w-full py-3 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 font-semibold text-xs hover:bg-rose-100 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Disconnect</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl bg-[#121212] text-white font-semibold text-xs hover:bg-black transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* If Not Connected: Wallet Options */
          <div>
            <p className="text-xs text-[#52525B] mb-5 leading-relaxed">
              Connect your decentralized Web3 wallet to place bids, buy unique artworks, and support digital creators on ARTIFY.
            </p>

            <div className="space-y-3 mb-6">
              {providers.map((p) => (
                <button
                  key={p.type}
                  disabled={connectingProvider !== null}
                  onClick={() => handleConnectProvider(p.type)}
                  className="w-full p-3.5 rounded-2xl bg-white border border-[#E7E2DA] hover:border-[#121212] hover:shadow-md transition-all flex items-center justify-between text-left group cursor-pointer disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${p.color}`}>
                      {p.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-sm text-[#121212]">
                          {p.name}
                        </span>
                        {p.popular && (
                          <span className="text-[10px] font-mono bg-[#D8FF54] text-[#121212] px-2 py-0.5 rounded-full font-bold">
                            POPULAR
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#71717A] mt-0.5">{p.description}</p>
                    </div>
                  </div>

                  {connectingProvider === p.type ? (
                    <span className="w-4 h-4 rounded-full border-2 border-stone-300 border-t-[#121212] animate-spin" />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-[#EFEAE2] group-hover:bg-[#121212] group-hover:text-white flex items-center justify-center transition-colors">
                      →
                    </span>
                  )}
                </button>
              ))}
            </div>

            <p className="text-[11px] text-center text-[#71717A]">
              By connecting, you accept ARTIFY's Terms of Service and Verified Provenance Protocol.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
