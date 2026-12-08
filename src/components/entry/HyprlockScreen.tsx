import { useEffect, useState } from 'react';
import { ArrowUpRight, Lock, Terminal } from 'lucide-react';
import { HALO_SIGIL_ASCII } from '../../data/asciiArt';
import { PROFILE } from '../../data/profile';
import { useOsStore } from '../../store/osStore';

interface HyprlockScreenProps {
  onOpenPlain: () => void;
}

export function HyprlockScreen({ onOpenPlain }: HyprlockScreenProps) {
  const unlockEntry = useOsStore((s) => s.unlockEntry);
  const skipToDesktop = useOsStore((s) => s.skipToDesktop);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab' || e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') {
        return;
      }
      if (e.key === 'Escape') {
        skipToDesktop();
        return;
      }
      unlockEntry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [skipToDesktop, unlockEntry]);

  const timeStr = now.toLocaleTimeString('en-GB', { hour12: false });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 md:p-10 bg-[var(--void)]/85 backdrop-blur-sm select-none cursor-pointer"
      onClick={unlockEntry}
      role="dialog"
      aria-label="SANCTUM OS Lock Screen"
    >
      {/* Top minimal telemetry + immediate recruiter escape hatch */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider text-[var(--dim)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <Lock className="w-3.5 h-3.5 text-[var(--gold)]" />
          <span>HYPRLOCK // ARCH LINUX x86_64</span>
          <span className="hidden sm:inline text-[var(--line-strong)]">|</span>
          <span className="hidden sm:inline font-jp text-[11px] text-[var(--gold)]/80">聖域認証</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={skipToDesktop}
            className="px-2.5 py-1 border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--gold)] hover:text-[var(--text)] transition-colors cursor-pointer"
          >
            [SKIP TO DESKTOP]
          </button>
          <button
            type="button"
            onClick={onOpenPlain}
            className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] transition-colors cursor-pointer font-medium"
          >
            PLAIN CV <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center clock + identity + ASCII Halo */}
      <div className="my-auto flex flex-col items-center text-center max-w-2xl mx-auto">
        <div className="text-[clamp(3rem,8vw,5.25rem)] font-semibold tracking-tight leading-none text-[var(--text)] tabular-nums">
          {timeStr}
        </div>
        <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.26em] text-[var(--gold)]">
          {dateStr}
        </div>

        <pre
          className="mt-7 text-[11px] leading-[1.25] text-[var(--neon)]/80 font-mono-tech select-none"
          aria-hidden="true"
        >
          {HALO_SIGIL_ASCII}
        </pre>

        <h1 className="mt-5 font-editorial text-2xl md:text-3xl tracking-[0.14em] text-[var(--text)] uppercase">
          {PROFILE.name}
        </h1>
        <p className="mt-1.5 text-xs md:text-sm text-[var(--dim)] tracking-wide">
          {PROFILE.tagline}
        </p>

        <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2 border border-[var(--line-strong)] bg-[var(--surface)]/90 text-xs text-[var(--text)]">
          <Terminal className="w-3.5 h-3.5 text-[var(--neon)]" />
          <span>Press any key or click anywhere to enter</span>
          <span className="inline-block w-2 h-3.5 bg-[var(--gold)] animate-[pulse-subtle_1.2s_infinite]" />
        </div>
      </div>

      {/* Footer motto */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--dim)] border-t border-[var(--line)] pt-3">
        <span>{PROFILE.motto}</span>
        <span className="text-[var(--gold)]/90">observation != truth</span>
      </div>
    </div>
  );
}
