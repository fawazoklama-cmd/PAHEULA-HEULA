import React from 'react';
import { ToastMessage } from '../hooks/useGameSocket';
import { Info, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

interface ToastProps {
  toasts: ToastMessage[];
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border backdrop-blur-md transition-all duration-300 transform translate-y-0 ${
            t.type === 'success'
              ? 'bg-emerald-800/95 text-white border-emerald-600'
              : t.type === 'warning'
              ? 'bg-amber-800/95 text-white border-amber-600'
              : t.type === 'error'
              ? 'bg-rose-850/95 text-white border-rose-600'
              : 'bg-stone-900/95 text-white border-stone-700'
          }`}
        >
          {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-300 flex-shrink-0" />}
          {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-300 flex-shrink-0" />}
          {t.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-300 flex-shrink-0" />}
          {(!t.type || t.type === 'info') && <Info className="w-5 h-5 text-sky-300 flex-shrink-0" />}
          <span className="text-xs sm:text-sm font-medium">{t.text}</span>
        </div>
      ))}
    </div>
  );
};
