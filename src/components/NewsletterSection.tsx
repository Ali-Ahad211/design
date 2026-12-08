import React, { useState } from 'react';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';

interface NewsletterSectionProps {
  onSubscribe: (email: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onSubscribe }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please provide an email address.');
      return;
    }

    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email format.');
      return;
    }

    setStatus('success');
    setErrorMessage('');
    onSubscribe(email);
  };

  return (
    <section id="newsletter" className="relative py-24 px-4 sm:px-8 bg-[#0A0A0B] border-b border-white/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-3">
          <span className="text-[11px] font-mono tracking-[0.25em] text-white/50 uppercase block">
            PRIVATE DISPATCH // DROP ALERTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            STAY UNBORDERED.
          </h2>
          <p className="text-sm text-white/60 font-sans max-w-md mx-auto">
            Get early access to new drops, exclusive collections and brand updates.
          </p>
        </div>

        {/* Input Form with animated arrow */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
          <div className="relative flex items-center border border-white/20 focus-within:border-white bg-[#121214] transition-colors">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="ENTER YOUR EMAIL FOR EARLY ACCESS"
              className="w-full py-4 pl-4 pr-12 bg-transparent text-white placeholder-white/30 text-xs font-mono uppercase focus:outline-none"
              disabled={status === 'success'}
            />
            <button
              type="submit"
              disabled={status === 'success'}
              aria-label="Subscribe"
              className="absolute right-2 p-2 text-white hover:text-white/70 transition-transform hover:translate-x-1 cursor-pointer disabled:opacity-50"
            >
              {status === 'success' ? (
                <Check className="w-4 h-4 text-white" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Validation Messages */}
          {status === 'error' && (
            <div className="flex items-center justify-center gap-1.5 text-xs text-red-400 font-mono animate-in fade-in">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {status === 'success' && (
            <div className="text-xs text-white font-mono bg-white/10 border border-white/20 py-2 px-3 animate-in fade-in">
              CONFIRMED · YOU ARE ENROLLED IN THE UNBORDERED PRIVATE ARCHIVE.
            </div>
          )}
        </form>

        <div className="text-[10px] font-mono text-white/40">
          WE RESPECT DIGITAL PRIVACY. UNSUBSCRIBE ANYTIME WITH ONE CLICK.
        </div>
      </div>
    </section>
  );
};
