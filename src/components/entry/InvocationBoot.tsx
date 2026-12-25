import { useEffect, useState } from 'react';
import { useOsStore } from '../../store/osStore';

const BOOT_LINES = [
  { status: 'OK', text: 'Mounted /home/hexx (Arch Linux 6.12.1-arch1-1 x86_64)' },
  { status: 'OK', text: 'Started sanctum-compositor.service (Hyprland tiling WM)' },
  { status: 'OK', text: 'Initialized fish 4.0.0 shell & starship prompt telemetry' },
  { status: 'OK', text: 'Mounted projects/, research/, field-notes/, and cv.pdf' },
  { status: 'OK', text: 'Started GL_LINES wireframe compositor daemon' },
  { status: 'OK', text: 'Reached target graphical-session.target — hexx@arch ready' },
];

export function InvocationBoot() {
  const skipToDesktop = useOsStore((s) => s.skipToDesktop);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx > 0) {
        timers.push(setTimeout(() => setVisibleCount(idx + 1), idx * 125));
      }
    });
    const doneTimer = setTimeout(() => skipToDesktop(), 980);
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
      className="fixed inset-0 z-50 bg-[var(--void)] flex items-center justify-center p-4 cursor-pointer"
      onClick={skipToDesktop}
      role="status"
      aria-label="System boot sequence"
    >
      <div className="w-full max-w-2xl border border-[var(--line-strong)] border-l-[3px] border-l-[var(--gold)] bg-[var(--bg-panel)] rounded-[2px]">
        <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface)] px-3 py-2">
          <span className="text-[10px] tracking-[0.16em] text-[var(--gold)] uppercase font-semibold">
            systemd-journald // sanctum-boot.log
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              skipToDesktop();
            }}
            className="text-[10px] px-2 py-0.5 border border-[var(--line-strong)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--gold)] rounded-[2px]"
          >
            [SKIP]
          </button>
        </div>

        <div className="p-4 space-y-1.5 font-mono-tech text-[11px] md:text-xs bg-[var(--bg-code)]">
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
