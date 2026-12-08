import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  LayoutGrid,
  Move,
  Palette,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useOsStore } from '../../store/osStore';

interface WaybarProps {
  onOpenPlain: () => void;
}

const WORKSPACES: Array<{ id: 1 | 2 | 3; roman: string }> = [
  { id: 1, roman: 'I' },
  { id: 2, roman: 'II' },
  { id: 3, roman: 'III' },
];

export function Waybar({ onOpenPlain }: WaybarProps) {
  const activeWorkspace = useOsStore((s) => s.activeWorkspace);
  const setWorkspace = useOsStore((s) => s.setWorkspace);
  const focusedId = useOsStore((s) => s.focusedId);
  const windows = useOsStore((s) => s.windows);
  const tiling = useOsStore((s) => s.tiling);
  const toggleTiling = useOsStore((s) => s.toggleTiling);
  const rice = useOsStore((s) => s.rice);
  const switchRice = useOsStore((s) => s.switchRice);
  const soundEnabled = useOsStore((s) => s.soundEnabled);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const togglePalette = useOsStore((s) => s.togglePalette);
  const openApp = useOsStore((s) => s.openApp);

  const [now, setNow] = useState(() => new Date());
  const [riceMenuOpen, setRiceMenuOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const focusedWindow = focusedId ? windows[focusedId] : null;
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <header className="fixed top-0 inset-x-0 h-9 z-40 border-b border-[var(--line)] bg-[#06080E]/92 backdrop-blur-md px-2.5 flex items-center justify-between gap-2 text-[11px] select-none">
      {/* Left: Arch launcher + Workspaces */}
      <div className="flex items-center gap-1.5 min-w-0">
        <button
          type="button"
          onClick={() => togglePalette()}
          title="Command Palette (Ctrl+K)"
          className="inline-flex items-center gap-1.5 px-2 py-1 border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--gold)] text-[var(--gold)] cursor-pointer transition-colors"
        >
          {/* Minimal Arch Sigil SVG */}
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
            <path d="M8 1.2L5.3 7.3c.7.5 1.5.9 2.7 1.3-.9-.4-1.6-.9-2.2-1.4L8 2.7l2.2 4.5c-.6.5-1.3 1-2.2 1.4 1.2-.4 2-.8 2.7-1.3L8 1.2zm-3.2 7L2 14.5c1.5-.8 3-1.4 4.3-1.6-.2-.7-.3-1.4 0-2.1.4-.9 1.2-1.4 1.7-1.4s1.3.5 1.7 1.4c.3.7.2 1.4 0 2.1 1.3.2 2.8.8 4.3 1.6l-2.8-6.3c-1 .5-2.1.8-3.2.8s-2.2-.3-3.2-.8z" />
          </svg>
          <span className="hidden sm:inline font-semibold tracking-wider">ARCH</span>
        </button>

        <div className="flex items-center border border-[var(--line)] bg-[var(--surface)]">
          {WORKSPACES.map((ws) => {
            const active = activeWorkspace === ws.id;
            const hasWins = Object.values(windows).some((w) => w.workspace === ws.id && !w.minimized);
            return (
              <button
                key={ws.id}
                type="button"
                onClick={() => setWorkspace(ws.id)}
                title={`Workspace ${ws.roman} (Alt+${ws.id})`}
                className={`px-2.5 py-1 transition-colors cursor-pointer relative ${
                  active
                    ? 'bg-[var(--gold-soft)] text-[var(--gold)] font-semibold'
                    : 'text-[var(--dim)] hover:text-[var(--text)]'
                }`}
              >
                {ws.roman}
                {hasWins && !active && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--neon)]/70" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleTiling}
          title="Toggle Hyprland Tiling / Floating (Alt+T)"
          className={`hidden md:inline-flex items-center gap-1 px-2 py-1 border transition-colors cursor-pointer ${
            tiling
              ? 'border-[var(--neon)]/50 bg-[var(--neon-soft)] text-[var(--neon)]'
              : 'border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)]'
          }`}
        >
          {tiling ? <LayoutGrid className="w-3 h-3" /> : <Move className="w-3 h-3" />}
          <span>{tiling ? 'TILE' : 'FLOAT'}</span>
        </button>
      </div>

      {/* Center: Focused Window Title */}
      <div className="hidden lg:flex items-center gap-2 text-[var(--dim)] truncate max-w-[36vw]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ok)] shrink-0" />
        <span className="truncate text-[var(--text)]/90">
          {focusedWindow ? focusedWindow.title : 'sanctum-compositor // idle'}
        </span>
      </div>

      {/* Right: Rice selector, SFX, Telemetry, Clock, Plain CV */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setRiceMenuOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2 py-1 border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--gold)] text-[var(--text)] cursor-pointer"
          >
            <Palette className="w-3 h-3 text-[var(--gold)]" />
            <span className="hidden sm:inline text-[var(--dim)]">RICE:</span>
            <span className="text-[var(--gold)] uppercase">{rice}</span>
          </button>

          {riceMenuOpen && (
            <div
              className="absolute right-0 mt-1 w-56 border border-[var(--line-strong)] bg-[#080A10] shadow-2xl z-50 p-1"
              onMouseLeave={() => setRiceMenuOpen(false)}
            >
              {(['sanctum', 'ultrakill', 'specimen'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    switchRice(r);
                    setRiceMenuOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-[11px] hover:bg-[var(--surface-2)] cursor-pointer ${
                    rice === r ? 'text-[var(--gold)]' : 'text-[var(--dim)]'
                  }`}
                >
                  <span className="uppercase">{r}</span>
                  <span className="text-[10px]">
                    {r === 'sanctum' ? 'ACTIVE' : r === 'ultrakill' ? 'PHASE 2' : 'PHASE 3'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={toggleSound}
          title="Toggle Web Audio SFX"
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className={`inline-flex items-center gap-1 px-2 py-1 border cursor-pointer transition-colors ${
            soundEnabled
              ? 'border-[var(--ok)]/50 text-[var(--ok)] bg-[var(--ok)]/10'
              : 'border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)]'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
          <span className="hidden xl:inline">{soundEnabled ? 'SFX ON' : 'MUTED'}</span>
        </button>

        <button
          type="button"
          onClick={() => openApp('btop')}
          title="Open btop telemetry"
          className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 border border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--neon)]/50 cursor-pointer"
        >
          <Cpu className="w-3 h-3 text-[var(--neon)]" />
          <span>perag ●</span>
        </button>

        <button
          type="button"
          onClick={() => openApp('terminal')}
          title="Open Terminal (Alt+Enter)"
          className="hidden sm:inline-flex items-center gap-1 px-2 py-1 border border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--gold)] cursor-pointer"
        >
          <Terminal className="w-3 h-3 text-[var(--gold)]" />
        </button>

        <span className="hidden md:inline px-2 py-1 border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] tabular-nums">
          {timeStr}
        </span>

        <button
          type="button"
          onClick={onOpenPlain}
          className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] font-medium transition-colors cursor-pointer"
        >
          <span>PLAIN CV</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
    </header>
  );
}
