import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { PROJECTS } from '../../data/projects';
import { APP_META, AppId, useOsStore } from '../../store/osStore';

interface CommandPaletteProps {
  onOpenPlain: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  run: () => void;
}

export function CommandPalette({ onOpenPlain }: CommandPaletteProps) {
  const paletteOpen = useOsStore((s) => s.paletteOpen);
  const togglePalette = useOsStore((s) => s.togglePalette);
  const openApp = useOsStore((s) => s.openApp);
  const toggleTiling = useOsStore((s) => s.toggleTiling);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const toggleVhs = useOsStore((s) => s.toggleVhs);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);
  const triggerPortal = useOsStore((s) => s.triggerPortal);

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const appActions: PaletteAction[] = (Object.keys(APP_META) as AppId[]).map((appId) => ({
      id: `app-${appId}`,
      group: 'APP',
      title: `open ${APP_META[appId].label}`,
      subtitle: APP_META[appId].title,
      run: () => openApp(appId),
    }));

    const projectActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'PROJ',
      title: p.title,
      subtitle: `${p.status} · ${p.metricValue}`,
      run: () => openApp('litany', { projectId: p.id }),
    }));

    const blogActions: PaletteAction[] = BLOG_POSTS.map((b) => ({
      id: `blog-${b.slug}`,
      group: 'NOTE',
      title: b.title,
      subtitle: `${b.date} · ${b.readTime}`,
      run: () => openApp('blog', { blogSlug: b.slug }),
    }));

    const sysActions: PaletteAction[] = [
      {
        id: 'sys-tiling',
        group: 'HYPR',
        title: 'Toggle Hyprland Tiling / Floating',
        subtitle: 'hyprctl dispatch togglefloating · Alt+T',
        run: () => {
          toggleTiling();
          togglePalette(false);
        },
      },
      {
        id: 'sys-crt',
        group: 'DISP',
        title: vhsEnabled ? 'Disable CRT / VHS Optical Layer' : 'Enable CRT / VHS Optical Layer',
        subtitle: 'Convex glass mask, scanlines & tracking roll',
        run: () => {
          toggleVhs();
          togglePalette(false);
        },
      },
      {
        id: 'sys-sound',
        group: 'AUDIO',
        title: 'Toggle Web Audio SFX',
        subtitle: 'Procedural Web Audio synthesizer',
        run: () => {
          toggleSound();
          togglePalette(false);
        },
      },
      {
        id: 'sys-portal',
        group: 'SYS',
        title: 'Replay Wireframe Transition',
        subtitle: 'GL_LINES perspective orbital study',
        run: () => {
          togglePalette(false);
          triggerPortal();
        },
      },
      {
        id: 'sys-plain',
        group: 'CV',
        title: 'Switch to /plain Semantic CV & Notes',
        subtitle: 'Static high-contrast readable & printable view',
        run: () => {
          togglePalette(false);
          onOpenPlain();
        },
      },
    ];

    return [...appActions, ...sysActions, ...projectActions, ...blogActions];
  }, [onOpenPlain, openApp, togglePalette, toggleSound, toggleTiling, toggleVhs, triggerPortal, vhsEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 14);
    return actions
      .filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q) ||
          a.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [actions, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, paletteOpen]);

  useEffect(() => {
    dialogRef.current
      ?.querySelector(`[data-command-index="${selectedIdx}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [selectedIdx]);

  useEffect(() => {
    if (!paletteOpen) setQuery('');
  }, [paletteOpen]);

  useEffect(() => {
    if (!paletteOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') togglePalette(false);
      if (event.key !== 'Tab') return;
      const elements = dialogRef.current?.querySelectorAll<HTMLElement>('input, button');
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (previous?.isConnected) previous.focus();
    };
  }, [paletteOpen, togglePalette]);

  if (!paletteOpen) return null;

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      togglePalette(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-[3px] flex items-start justify-center pt-[12vh] px-4"
      onClick={() => togglePalette(false)}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl border border-[var(--gold)] bg-[var(--bg-panel)] rounded-[2px] shadow-[0_24px_64px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Rofi Command Palette"
      >
        {/* Fuzzel / Rofi Input Row */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 border-b border-[var(--line)] bg-[var(--surface)]">
          <span className="text-xs font-bold text-[var(--gold)] shrink-0 select-none">
            drun &gt;
          </span>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="apps, projects, field notes, hyprctl..."
            aria-label="Search applications, projects and notes"
            className="w-full bg-transparent text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <span className="text-[10px] px-1.5 py-0.5 border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--dim)] rounded-[2px] shrink-0">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="max-h-[52vh] overflow-y-auto sanctum-scroll divide-y divide-[var(--line)]/60">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--muted)]">
              no matching entry for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  data-command-index={idx}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.run}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between gap-3 transition-colors border-l-2 ${
                    active
                      ? 'bg-[var(--surface-2)] border-l-[var(--gold)]'
                      : 'border-l-transparent hover:bg-[var(--surface)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[9px] tracking-widest px-1.5 py-0.5 border rounded-[2px] shrink-0 ${
                          active
                            ? 'border-[var(--gold)]/50 text-[var(--gold)] bg-[var(--gold-soft)]'
                            : 'border-[var(--line-strong)] text-[var(--neon)] bg-[var(--bg-code)]'
                        }`}
                      >
                        {item.group}
                      </span>
                      <span className="text-xs font-medium text-[var(--text)] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--dim)] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    size={13}
                    className={`shrink-0 ${
                      active ? 'text-[var(--gold)]' : 'text-[var(--muted)]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Rofi Status Footer */}
        <div className="px-3 py-1.5 border-t border-[var(--line)] bg-[var(--bg-code)] flex items-center justify-between text-[10px] text-[var(--muted)]">
          <span>
            rofi // <strong className="text-[var(--dim)] font-normal">{filtered.length}</strong>{' '}
            entries
          </span>
          <span>↑↓ select · ↵ run · ^K close</span>
        </div>
      </div>
    </div>
  );
}
