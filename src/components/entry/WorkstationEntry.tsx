import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Pause, Play, Tv, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useOsStore } from '../../store/osStore';
import { WireframeScene } from '../bg/WireframeScene';

export function WorkstationEntry({ onOpenPlain }: { onOpenPlain: () => void }) {
  const unlockEntry = useOsStore((s) => s.unlockEntry);
  const skipToDesktop = useOsStore((s) => s.skipToDesktop);
  const soundEnabled = useOsStore((s) => s.soundEnabled);
  const toggleSound = useOsStore((s) => s.toggleSound);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);
  const toggleVhs = useOsStore((s) => s.toggleVhs);
  const [lines, setLines] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setLines(3); return; }
    const timers = [250, 650, 1100].map((delay, index) => setTimeout(() => setLines(index + 1), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest('button, a, input') || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') { event.preventDefault(); unlockEntry(); }
      if (event.key === 'Escape') skipToDesktop();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [skipToDesktop, unlockEntry]);

  return (
    <main className="workstation-entry">
      <header className="entry-header">
        <a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Sanctum OS home"><span className="status-dot" /> sanctum<span className="wordmark-os">/os</span></a>
        <span className="entry-header-note">a personal computing space</span>
        <div className="entry-header-actions">
          <button type="button" className="text-button" onClick={onOpenPlain}>Just the résumé <ArrowUpRight size={13} /></button>
          <button type="button" className="icon-button" onClick={toggleVhs} aria-pressed={vhsEnabled} aria-label={vhsEnabled ? 'Disable retro VHS CRT screen' : 'Enable retro VHS CRT screen'} title={vhsEnabled ? 'CRT/VHS: ON' : 'CRT/VHS: OFF'}><Tv size={15} /></button>
          <button type="button" className="icon-button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
          <button type="button" className="icon-button" onClick={toggleSound} aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}>
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </header>

      <div className="desk-scene">
        <div className="room-window" aria-hidden="true"><div /><div /><div /><div /></div>
        <div className="desk-lamp" aria-hidden="true"><div className="lamp-light" /><div className="lamp-shade" /><div className="lamp-arm" /><div className="lamp-base" /></div>
        <div className="wall-print" aria-hidden="true"><span>NOT EVERYTHING<br />NEEDS A GUI.</span><div className="print-grid" /><small>FIELD STUDY / 001</small></div>
        <div className="desk-surface" aria-hidden="true" />
        <div className="desk-books" aria-hidden="true"><span>THE UNIX PHILOSOPHY</span><span>NOTES ON SYSTEMS</span></div>
        <div className="desk-cup" aria-hidden="true"><i /></div>

        <section className="computer" aria-label="Retro computer running a portfolio terminal">
          <div className="monitor-case">
            <div className="monitor-bezel">
              <div className="crt-screen">
                <div className="screen-reflection" />
                <div className="screen-terminal">
                  <p className="terminal-muted">Arch Linux 6.12 · tty1</p>
                  <p className="terminal-prompt"><span>hexx@sanctum</span> <b>~</b> $ ./welcome</p>
                  <div className="screen-output" aria-live="polite">
                    {lines >= 1 && <p>Hi. I'm Thong<span className="terminal-muted">, or Hexx.</span></p>}
                    {lines >= 2 && <p className="terminal-muted">I build things. Then take them apart.</p>}
                    {lines >= 3 && <p className="terminal-success">{PROJECTS.length} projects mounted. A few ideas still compiling.</p>}
                  </div>
                </div>
                <WireframeScene className="screen-wireframe" paused={paused} />
                <div className="screen-bottom"><span>rendering a little world</span><span>GL_LINES / 0x01</span></div>
                <div className="crt-scanlines" />
              </div>
            </div>
            <div className="monitor-chin"><span className="monitor-badge">s<span>_</span></span><span className="monitor-model">SANCTUM / PERSONAL SYSTEM</span><span className="monitor-led" /><div className="floppy-slot" /></div>
          </div>
          <div className="monitor-foot" aria-hidden="true" />
          <div className="computer-keyboard" aria-hidden="true"><div className="keyboard-keys" /><div className="keyboard-space" /></div>
        </section>
        <span className="scene-coordinate" aria-hidden="true">10°52′ N / 106°48′ E<br />somewhere in ho chi minh city</span>
      </div>

      <footer className="entry-footer">
        <div><p className="eyebrow">VO HOANG THONG / HEXX</p><h1>A little less website.<br />A little more <em>computer.</em></h1></div>
        <div className="entry-intro"><p>Data science, agent systems, and things<br className="desktop-break" /> built late at night. Welcome to my desktop.</p><div className="entry-cta"><button type="button" onClick={unlockEntry} className="primary-button">Boot the system <ArrowDownRight size={17} /></button><span>or press <kbd>Enter</kbd></span></div></div>
        <div className="entry-footer-meta"><span className="status-dot" /> built on curiosity<br /><span>best explored, not scrolled.</span><button type="button" className="text-button" onClick={skipToDesktop}>Skip boot sequence ↗</button></div>
      </footer>
      <span className="sr-only">Portfolio of {PROFILE.name}. Use Boot the system to enter, or Just the résumé for a plain accessible version.</span>
    </main>
  );
}