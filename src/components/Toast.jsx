import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-5 right-5 z-[60] flex max-w-sm items-start gap-3 rounded-2xl border border-[#0EA5E9]/35 bg-[#0B1F3A] p-4 text-white shadow-2xl shadow-[#061428]/40"
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
        <CheckCircle2 className="h-5 w-5" />
      </div>
      <div className="flex-1 pr-2">
        <p className="font-display text-sm font-bold text-white">{toast.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{toast.message}</p>
      </div>
      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
