import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#121214]/95 border border-white/20 text-white p-4 shadow-2xl flex items-start justify-between gap-3 animate-in slide-in-from-bottom-3 duration-300 backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            {toast.type === 'success' && (
              <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
            )}
            {toast.type === 'info' && (
              <Info className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
            )}
            {toast.type === 'error' && (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-0.5">
              <h5 className="font-display font-bold text-xs uppercase tracking-tight">
                {toast.title}
              </h5>
              {toast.message && (
                <p className="text-[11px] font-mono text-white/60 leading-normal">
                  {toast.message}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => onDismiss(toast.id)}
            className="text-white/40 hover:text-white transition-colors cursor-pointer p-0.5"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
