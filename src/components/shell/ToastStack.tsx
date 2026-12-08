import { X } from 'lucide-react';
import { useOsStore } from '../../store/osStore';

export function ToastStack() {
  const toasts = useOsStore((s) => s.toasts);
  const dismissToast = useOsStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-12 right-3 z-50 flex flex-col gap-2 w-72 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const accent =
          t.tone === 'ok'
            ? 'border-[var(--ok)]/60'
            : t.tone === 'warn'
              ? 'border-[var(--warn)]/60'
              : t.tone === 'neon'
                ? 'border-[var(--neon)]/60'
                : 'border-[var(--gold)]/60';
        return (
          <div
            key={t.id}
            className={`pointer-events-auto border ${accent} bg-[#080A10]/95 backdrop-blur-md px-3 py-2 shadow-xl flex items-start justify-between gap-2`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[var(--text)]">{t.title}</div>
              {t.detail && <div className="text-[10px] text-[var(--dim)] mt-0.5">{t.detail}</div>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="text-[var(--dim)] hover:text-[var(--text)] cursor-pointer shrink-0"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
