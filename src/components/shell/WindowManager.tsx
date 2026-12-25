import { useEffect, useMemo, useState } from 'react';
import { tileWindows } from '../../lib/windowLayout';
import { useOsStore, WindowState } from '../../store/osStore';
import { AwardsApp } from '../apps/AwardsApp';
import { BlogApp } from '../apps/BlogApp';
import { BtopApp } from '../apps/BtopApp';
import { CvApp } from '../apps/CvApp';
import { FilesApp } from '../apps/FilesApp';
import { ProfileApp } from '../apps/ProfileApp';
import { ProjectsApp } from '../apps/ProjectsApp';
import { ResearchApp } from '../apps/ResearchApp';
import { TerminalApp } from '../apps/TerminalApp';
import { WindowFrame } from './WindowFrame';

function renderAppContent(win: WindowState) {
  switch (win.appId) {
    case 'profile':
      return <ProfileApp />;
    case 'litany':
      return <ProjectsApp />;
    case 'codex':
      return <ResearchApp />;
    case 'blog':
      return <BlogApp />;
    case 'relics':
      return <AwardsApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'btop':
      return <BtopApp />;
    case 'files':
      return <FilesApp />;
    case 'cv':
      return <CvApp />;
    default:
      return null;
  }
}

export function WindowManager() {
  const windows = useOsStore((s) => s.windows);
  const activeWorkspace = useOsStore((s) => s.activeWorkspace);
  const focusedId = useOsStore((s) => s.focusedId);
  const tiling = useOsStore((s) => s.tiling);

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const visibleWins = useMemo(() => {
    return Object.values(windows)
      .filter((w) => w.workspace === activeWorkspace && !w.minimized)
      .sort((a, b) => a.id.localeCompare(b.id));
  }, [windows, activeWorkspace]);

  const tiledRects = useMemo(() => {
    if (!tiling) return {};
    return tileWindows(
      visibleWins.map((win) => win.id),
      viewport.w,
      viewport.h
    );
  }, [tiling, visibleWins, viewport.w, viewport.h]);

  if (visibleWins.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      {visibleWins.map((win) => (
        <div key={win.id} className="pointer-events-auto">
          <WindowFrame
            win={win}
            viewport={viewport}
            tiledRect={tiledRects[win.id]}
            focused={focusedId === win.id}
          >
            {renderAppContent(win)}
          </WindowFrame>
        </div>
      ))}
    </div>
  );
}
