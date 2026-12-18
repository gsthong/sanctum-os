import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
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
  const triggerPortal = useOsStore((s) => s.triggerPortal);

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const appActions: PaletteAction[] = (Object.keys(APP_META) as AppId[]).map((appId) => ({
      id: `app-${appId}`,
      group: 'APPS',
      title: `Open ${APP_META[appId].label}`,
      subtitle: APP_META[appId].title,
      run: () => openApp(appId),
    }));

    const projectActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'PROJECTS',
      title: p.title,
      subtitle: `${p.status} · ${p.metricValue}`,
      run: () => openApp('litany', { projectId: p.id }),
    }));

    const blogActions: PaletteAction[] = BLOG_POSTS.map((b) => ({
      id: `blog-${b.slug}`,
      group: 'FIELD NOTES // BLOG',
      title: b.title,
      subtitle: `${b.date} · ${b.readTime}`,
      run: () => openApp('blog', { blogSlug: b.slug }),
    }));

    const sysActions: PaletteAction[] = [
      {
        id: 'sys-tiling',
        group: 'SYSTEM',
        title: 'Toggle Hyprland Tiling / Floating',
        subtitle: 'Shortcut: Alt+T',
        run: () => {
          toggleTiling();
          togglePalette(false);
        },
      },
      {
        id: 'sys-portal',
        group: 'SYSTEM',
        title: 'Replay wireframe',
        subtitle: 'WebGL orbital study',
        run: () => {
          togglePalette(false);
          triggerPortal();
        },
      },
      {
        id: 'sys-sound',
        group: 'SYSTEM',
        title: 'Toggle Web Audio SFX',
        subtitle: 'Procedural sound synthesizer',
        run: () => {
          toggleSound();
          togglePalette(false);
        },
      },
      {
        id: 'sys-plain',
        group: 'SYSTEM',
        title: 'Switch to /plain Semantic CV & Blog',
        subtitle: 'Static high-contrast readable & printable view',
        run: () => {
          togglePalette(false);
          onOpenPlain();
        },
      },
    ];

    return [...appActions, ...sysActions, ...projectActions, ...blogActions];
  }, [onOpenPlain, openApp, togglePalette, toggleSound, toggleTiling, triggerPortal]);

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
    dialogRef.current?.querySelector(`[data-command-index="${selectedIdx}"]`)?.scrollIntoView({ block: 'nearest' });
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
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); if (previous?.isConnected) previous.focus(); };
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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-start justify-center pt-[12vh] px-4"
      onClick={() => togglePalette(false)}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl border border-[var(--gold)]/60 bg-[#080A10] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Rofi Command Palette"
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[var(--line)]">
          <Search className="w-4 h-4 text-[var(--gold)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="rofi // search apps, projects, blog posts, commands..."
            aria-label="Search applications, projects and notes"
            className="w-full bg-transparent text-xs md:text-sm text-[var(--text)] placeholder:text-[var(--dim)] focus:outline-none"
          />
          <span className="text-[10px] px-1.5 py-0.5 border border-[var(--line-strong)] text-[var(--dim)]">
            ESC
          </span>
        </div>

        <div className="max-h-[54vh] overflow-y-auto sanctum-scroll divide-y divide-[var(--line)]/50">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--dim)]">
              No matching command or entry for "{query}".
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
                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    active ? 'bg-[var(--gold-soft)]' : 'hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] tracking-widest px-1.5 py-0.5 border border-[var(--line-strong)] text-[var(--neon)]">
                        {item.group}
                      </span>
                      <span className="text-xs font-medium text-[var(--text)] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--dim)] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active ? 'text-[var(--gold)]' : 'text-[var(--dim)]/50'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="px-3.5 py-2 border-t border-[var(--line)] bg-[var(--void)] flex items-center justify-between text-[10px] text-[var(--dim)]">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[var(--gold)]" />
            <span>Shortcuts: Ctrl+K · Alt+Enter (Term) · Alt+T (Tile)</span>
          </span>
          <span>↑↓ Navigate · Enter Run</span>
        </div>
      </div>
    </div>
  );
}
