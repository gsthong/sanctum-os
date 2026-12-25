import { useEffect, useState } from 'react';
import { ArrowUpRight, LayoutGrid, Move, Tv, Volume2, VolumeX } from 'lucide-react';
import { useOsStore } from '../../store/osStore';

export function Waybar({ onOpenPlain }: { onOpenPlain: () => void }) {
  const workspace = useOsStore((s) => s.activeWorkspace);
  const setWorkspace = useOsStore((s) => s.setWorkspace);
  const togglePalette = useOsStore((s) => s.togglePalette);
  const tiling = useOsStore((s) => s.tiling);
  const toggleTiling = useOsStore((s) => s.toggleTiling);
  const soundEnabled = useOsStore((s) => s.soundEnabled);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);
  const toggleVhs = useOsStore((s) => s.toggleVhs);
  const windows = useOsStore((s) => s.windows);
  const focusedId = useOsStore((s) => s.focusedId);
  const openApp = useOsStore((s) => s.openApp);

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const focusedWindow = focusedId ? windows[focusedId] : null;
  const activeTitle =
    focusedWindow && !focusedWindow.minimized && focusedWindow.workspace === workspace
      ? focusedWindow.title
      : `hexx@arch :: ~/sanctum`;

  const workspaceHasWindow = (ws: 1 | 2 | 3) =>
    Object.values(windows).some((w) => w.workspace === ws);

  return (
    <header className="linux-bar">
      {/* Left: Arch Launcher + Hyprland Workspaces */}
      <div className="bar-left">
        <button
          type="button"
          className="bar-brand"
          onClick={() => togglePalette()}
          aria-label="Open application launcher"
          title="Rofi Launcher (Ctrl+K)"
        >
          <span className="arch-mark">Λ</span>
          <span>sanctum</span>
        </button>

        <span className="bar-divider" aria-hidden="true" />

        <nav className="workspaces" aria-label="Workspaces">
          {([1, 2, 3] as const).map((id) => {
            const occupied = workspaceHasWindow(id);
            return (
              <button
                key={id}
                type="button"
                aria-label={`Workspace ${id}`}
                aria-pressed={workspace === id}
                onClick={() => setWorkspace(id)}
              >
                {String(id).padStart(2, '0')}
                {occupied && <span className="ws-occupied-dot" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Center: Active Window Title / Wayland Session Status */}
      <div className="bar-center">
        <span className="bar-center-title">{activeTitle}</span>
        <span className="bar-center-meta hidden xl:inline">· wayland · fish 4.0</span>
      </div>

      {/* Right: Layout, CRT, SFX, Telemetry, Clock, Plain CV */}
      <div className="bar-right">
        <button
          type="button"
          className="bar-chip"
          onClick={toggleTiling}
          aria-pressed={tiling}
          aria-label={tiling ? 'Switch to floating windows' : 'Switch to tiled windows'}
          title="Toggle Hyprland Tiling (Alt+T)"
        >
          {tiling ? <LayoutGrid size={12} /> : <Move size={12} />}
          <span>{tiling ? '[TILE]' : '[FLOAT]'}</span>
        </button>

        <button
          type="button"
          className="bar-chip"
          onClick={toggleVhs}
          aria-pressed={vhsEnabled}
          aria-label="Toggle retro VHS CRT screen"
          title={vhsEnabled ? 'Disable CRT/VHS mode' : 'Enable CRT/VHS mode'}
        >
          <Tv size={12} />
          <span>CRT:{vhsEnabled ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          className="bar-chip"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
        >
          {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
        </button>

        <span className="bar-divider hidden lg:block" aria-hidden="true" />

        <button
          type="button"
          className="bar-stat hover:text-[var(--text)] transition-colors"
          onClick={() => openApp('btop')}
          title="Open btop telemetry"
        >
          CPU <strong>18%</strong> · MEM <strong>8.7G</strong>
        </button>

        <span className="bar-divider" aria-hidden="true" />

        <time className="bar-clock" dateTime={now.toISOString()}>
          {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
        </time>

        <button type="button" className="bar-cv" onClick={onOpenPlain}>
          <span>CV</span>
          <ArrowUpRight size={11} />
        </button>
      </div>
    </header>
  );
}
