import { useEffect, useState } from 'react';
import { useOsStore } from '../../store/osStore';

const BOOT_LINES = [
  { status: 'OK', text: 'Mounted /home/hexx (Arch Linux x86_64)' },
  { status: 'OK', text: 'Started sanctum-compositor.service (Hyprland tiling)' },
  { status: 'OK', text: 'Loaded codex.target — ICAART 2027 · VANJ 2025 · iTwin Lab' },
  { status: 'OK', text: 'Indexed 9 litany repositories & 4 technical field notes' },
  { status: 'WARN', text: 'taste.service: unusually opinionated (rice: sanctum)' },
  { status: 'OK', text: 'Reached target SANCTUM Desktop — welcome, visitor' },
];

export function InvocationBoot() {
  const skipToDesktop = useOsStore((s) => s.skipToDesktop);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx > 0) {
        timers.push(setTimeout(() => setVisibleCount(idx + 1), idx * 145));
      }
    });
    const doneTimer = setTimeout(() => skipToDesktop(), 1120);
    timers.push(doneTimer);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        skipToDesktop();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
  }, [skipToDesktop]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#04050A] flex items-center justify-center p-6 cursor-pointer"
      onClick={skipToDesktop}
      role="status"
      aria-label="System boot sequence"
    >
      <div className="w-full max-w-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4">
          <span className="text-xs tracking-[0.22em] text-[var(--gold)] uppercase">
            INVOCATION // SYSTEMD BOOT
          </span>
          <button
            type="button"
            onClick={skipToDesktop}
            className="text-[11px] px-2 py-0.5 border border-[var(--line-strong)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--gold)] cursor-pointer"
          >
            [SKIP]
          </button>
        </div>

        <div className="space-y-1.5 font-mono-tech text-xs md:text-sm">
          {BOOT_LINES.slice(0, visibleCount).map((line, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span
                className={
                  line.status === 'WARN'
                    ? 'text-[var(--warn)] shrink-0'
                    : 'text-[var(--ok)] shrink-0'
                }
              >
                [{line.status === 'OK' ? '  OK  ' : ' WARN '}]
              </span>
              <span className="text-[var(--text)]">{line.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
