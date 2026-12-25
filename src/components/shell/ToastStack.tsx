import { X } from 'lucide-react';
import { useOsStore } from '../../store/osStore';

export function ToastStack() {
  const toasts = useOsStore((s) => s.toasts);
  const dismissToast = useOsStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-10 right-2.5 z-50 flex flex-col gap-1.5 w-72 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const accent =
          t.tone === 'ok'
            ? 'border-l-[var(--ok)]'
            : t.tone === 'warn'
              ? 'border-l-[var(--warn)]'
              : t.tone === 'neon'
                ? 'border-l-[var(--neon)]'
                : 'border-l-[var(--gold)]';

        return (
          <div
            key={t.id}
            className={`pointer-events-auto border border-[var(--line-strong)] border-l-2 ${accent} bg-[var(--bg-panel)]/95 backdrop-blur-md rounded-[2px] px-3 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex items-start justify-between gap-2`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[var(--text)] tracking-wide">
                {t.title}
              </div>
              {t.detail && (
                <div className="text-[10px] text-[var(--dim)] mt-0.5 leading-snug">
                  {t.detail}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="text-[var(--muted)] hover:text-[var(--text)] shrink-0 p-0.5"
            >
              <X size={12} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
