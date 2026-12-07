import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto bg-[#121212] text-white p-4 rounded-2xl shadow-2xl border border-stone-800 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {t.type === 'success' && (
            <CheckCircle2 className="w-5 h-5 text-[#D8FF54] shrink-0 mt-0.5" />
          )}
          {t.type === 'error' && (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          {t.type === 'info' && (
            <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          )}

          <div className="flex-1 min-w-0 pr-2">
            <p className="font-display font-bold text-sm text-white">{t.title}</p>
            {t.message && (
              <p className="text-xs text-stone-300 mt-0.5 leading-relaxed">{t.message}</p>
            )}
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="text-stone-400 hover:text-white transition-colors cursor-pointer p-0.5"
            aria-label="Dismiss toast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
