import { useEffect, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Pause, Play, Tv, Volume2, VolumeX } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useOsStore } from '../../store/osStore';
import { WireframeScene } from '../bg/WireframeScene';

function formatClockParts(date: Date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const dd = String(date.getDate()).padStart(2, '0');
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return {
    hm: `${hh}:${mm}`,
    ss,
    dateLine: `${weekday} ${dd}.${mo}.${yyyy} // SESSION LOCKED`,
  };
}

export function WorkstationEntry({ onOpenPlain }: { onOpenPlain: () => void }) {
  const unlockEntry = useOsStore((s) => s.unlockEntry);
  const skipToDesktop = useOsStore((s) => s.skipToDesktop);
  const soundEnabled = useOsStore((s) => s.soundEnabled);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);
  const toggleVhs = useOsStore((s) => s.toggleVhs);

  const [lines, setLines] = useState(0);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLines(3);
      return;
    }
    const timers = [180, 460, 780].map((delay, index) =>
      setTimeout(() => setLines(index + 1), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.target as HTMLElement).closest('button, a, input') ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        unlockEntry();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        skipToDesktop();
      } else if (event.key.toLowerCase() === 'v') {
        event.preventDefault();
        toggleVhs();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [skipToDesktop, toggleVhs, unlockEntry]);

  const clock = formatClockParts(now);

  return (
    <main className="workstation-entry">
      {/* Ambient architectural dot-grid + live WebGL wireframe behind scrim */}
      <div className="entry-bg-layer" aria-hidden="true">
        <div className="entry-wireframe-wrap">
          <WireframeScene paused={paused} />
        </div>
        <div className="entry-scrim" />
      </div>

      {/* Top 32px Hyprlock / TTY1 status strip */}
      <header className="entry-topbar">
        <div className="entry-topbar-left">
          <a
            className="inline-flex items-center gap-2 text-[var(--text)] font-semibold tracking-wider no-underline"
            href={import.meta.env.BASE_URL}
            aria-label="Sanctum OS home"
          >
            <span className="status-dot" />
            <span>ARCH LINUX 6.12.1-arch1-1</span>
          </a>
          <span className="entry-topbar-subtitle text-[var(--muted)] truncate">
            // TTY1 · HYPRLAND · SANCTUM
          </span>
        </div>

        <div className="entry-topbar-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleVhs}
            aria-pressed={vhsEnabled}
            aria-label={vhsEnabled ? 'Disable retro VHS CRT screen' : 'Enable retro VHS CRT screen'}
            title={vhsEnabled ? 'CRT/VHS: ON' : 'CRT/VHS: OFF'}
          >
            <Tv size={12} />
            <span>CRT:{vhsEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            className="icon-button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
            title={paused ? 'Resume WebGL wireframe' : 'Pause WebGL wireframe'}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
            <span className="hidden sm:inline">3D:{paused ? 'PAUSE' : 'LIVE'}</span>
          </button>

          <button
            type="button"
            className="icon-button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            title={soundEnabled ? 'Mute Web Audio SFX' : 'Enable Web Audio SFX'}
          >
            {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
            <span className="hidden sm:inline">SFX</span>
          </button>

          <button
            type="button"
            className="bar-cv"
            onClick={onOpenPlain}
            aria-label="Open plain accessible CV"
          >
            <span>PLAIN CV</span>
            <ArrowUpRight size={11} />
          </button>
        </div>
      </header>

      {/* Center Hyprlock Clock + Greetd Session Auth Panel */}
      <section className="entry-stage" aria-label="Hyprlock session authentication">
        <div className="entry-clock-block">
          <time className="entry-clock-digits" dateTime={now.toISOString()}>
            {clock.hm}
            <span className="entry-clock-sec">:{clock.ss}</span>
          </time>
          <div className="entry-clock-rule" aria-hidden="true" />
          <p className="entry-clock-date">{clock.dateLine}</p>
          <p className="entry-operator">
            OPERATOR // <strong>VO HOANG THONG (HEXX)</strong> · UIT iTwin LAB
          </p>
        </div>

        <div className="greetd-card" role="region" aria-label="greetd wayland session login">
          <div className="greetd-head">
            <span>
              <strong>GREETD</strong> // WAYLAND SESSION
            </span>
            <span className="text-[var(--neon)]">USER: hexx (guest)</span>
          </div>

          <div className="greetd-body">
            <dl className="greetd-kv">
              <dt>session</dt>
              <dd>
                Hyprland <span className="text-[var(--muted)]">(sanctum-compositor)</span>
              </dd>
              <dt>shell</dt>
              <dd>
                <span className="text-[var(--neon)]">fish 4.0.0</span>{' '}
                <span className="text-[var(--muted)]">+ starship</span>
              </dd>
              <dt>profile</dt>
              <dd className="text-[var(--dim)]">
                Multi-Agent Systems · Physical AI · ICAART 2027 (1st)
              </dd>
            </dl>

            <div className="screen-output" aria-live="polite">
              {lines >= 1 && (
                <p>
                  <span className="text-[var(--ok)]">[ OK ]</span> mounted{' '}
                  <span className="text-[var(--text)]">/home/hexx</span>{' '}
                  <span className="text-[var(--muted)]">(arch 6.12.1)</span>
                </p>
              )}
              {lines >= 2 && (
                <p>
                  <span className="text-[var(--ok)]">[ OK ]</span> initialized{' '}
                  <span className="text-[var(--neon)]">hyprland</span> &amp;{' '}
                  <span className="text-[var(--gold)]">fish 4.0</span> session
                </p>
              )}
              {lines >= 3 && (
                <p>
                  <span className="text-[var(--ok)]">[ OK ]</span>{' '}
                  <span className="text-[var(--text)]">{PROJECTS.length} projects mounted</span> ·{' '}
                  {BLOG_POSTS.length} field notes · no password required
                </p>
              )}
            </div>

            <div className="greetd-actions">
              <button type="button" onClick={unlockEntry} className="primary-button">
                <span>UNLOCK SESSION</span>
                <CornerDownLeft size={13} />
              </button>
              <button
                type="button"
                onClick={skipToDesktop}
                className="secondary-button"
                aria-label="Skip boot sequence"
              >
                Skip boot <kbd>Esc</kbd>
              </button>
              <button
                type="button"
                onClick={onOpenPlain}
                className="text-button"
                aria-label="Open plain CV view"
              >
                /plain <ArrowUpRight size={11} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 28px greetd / hyprlock metadata footer */}
      <footer className="entry-bottombar">
        <span>greetd v0.10.3 · hyprlock · keymap: US</span>
        <span className="entry-bottombar-center">10°52′N 106°48′E · HCMC</span>
        <span className="hidden sm:inline">
          <kbd>↵</kbd> UNLOCK · <kbd>ESC</kbd> SKIP · <kbd>V</kbd> CRT
        </span>
      </footer>

      <span className="sr-only">
        Portfolio of {PROFILE.name} ({PROFILE.handle}). Use Unlock Session to enter SANCTUM OS, or
        Plain CV for a static accessible résumé.
      </span>
    </main>
  );
}
