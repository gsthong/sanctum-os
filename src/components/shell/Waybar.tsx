import { useEffect, useState } from 'react';
import { ArrowUpRight, LayoutGrid, Move, Search, Tv, Volume2, VolumeX } from 'lucide-react';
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
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <header className="linux-bar">
      <div className="bar-left"><button type="button" className="bar-brand" onClick={() => togglePalette()} aria-label="Open application launcher"><span className="arch-mark">Λ</span> sanctum<span className="bar-version">/os</span></button><span className="bar-divider" /><nav className="workspaces" aria-label="Workspaces">{([1, 2, 3] as const).map((id) => <button key={id} type="button" aria-label={`Workspace ${id}`} aria-pressed={workspace === id} onClick={() => setWorkspace(id)}>{String(id).padStart(2, '0')}</button>)}</nav></div>
      <span className="bar-center">hexx@arch <span>~</span> / personal workspace</span>
      <div className="bar-right"><button type="button" className="bar-layout" onClick={toggleTiling} aria-label={tiling ? 'Switch to floating windows' : 'Switch to tiled windows'}>{tiling ? <LayoutGrid size={13} /> : <Move size={13} />} {tiling ? 'tiled' : 'floating'}</button><button type="button" onClick={toggleVhs} aria-pressed={vhsEnabled} aria-label="Toggle retro VHS CRT screen" title={vhsEnabled ? 'Disable VHS CRT mode' : 'Enable VHS CRT mode'}><Tv size={13} /> vhs</button><button type="button" onClick={() => togglePalette()} aria-label="Search applications"><Search size={14} /></button><button type="button" onClick={toggleSound} aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}>{soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}</button><time dateTime={now.toISOString()}>{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</time><button type="button" className="bar-cv" onClick={onOpenPlain}>Résumé <ArrowUpRight size={12} /></button></div>
    </header>
  );
}