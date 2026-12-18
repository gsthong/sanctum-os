import { useEffect, useMemo, useState } from 'react';
import { useOsStore, WindowState } from '../../store/osStore';
import { WindowFrame } from './WindowFrame';
import { ProfileApp } from '../apps/ProfileApp';
import { ProjectsApp } from '../apps/ProjectsApp';
import { ResearchApp } from '../apps/ResearchApp';
import { BlogApp } from '../apps/BlogApp';
import { AwardsApp } from '../apps/AwardsApp';
import { TerminalApp } from '../apps/TerminalApp';
import { BtopApp } from '../apps/BtopApp';
import { FilesApp } from '../apps/FilesApp';
import { CvApp } from '../apps/CvApp';

function computeTiledRects(
  visibleWins: WindowState[],
  vw: number,
  vh: number
): Record<string, { x: number; y: number; w: number; h: number }> {
  const dockLeft = 10;
  const barTop = 58;
  const gap = 12;
  const areaX = dockLeft + gap;
  const areaY = barTop + gap;
  const areaW = Math.max(400, vw - dockLeft - gap * 2);
  const areaH = Math.max(220, vh - barTop - 112);

  const rects: Record<string, { x: number; y: number; w: number; h: number }> = {};
  if (visibleWins.length === 0) return rects;

  if (visibleWins.length === 1) {
    rects[visibleWins[0].id] = { x: areaX, y: areaY, w: areaW, h: areaH };
    return rects;
  }

  const masterW = Math.floor(areaW * (visibleWins.length === 2 ? 0.49 : 0.52));
  const stackW = areaW - masterW - gap;
  const master = visibleWins[0];
  rects[master.id] = { x: areaX, y: areaY, w: masterW, h: areaH };

  const stack = visibleWins.slice(1);
  const eachH = Math.floor((areaH - gap * (stack.length - 1)) / stack.length);

  stack.forEach((win, i) => {
    const isLast = i === stack.length - 1;
    const y = areaY + i * (eachH + gap);
    const h = isLast ? areaY + areaH - y : eachH;
    rects[win.id] = {
      x: areaX + masterW + gap,
      y,
      w: stackW,
      h: Math.max(160, h),
    };
  });

  return rects;
}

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
    return computeTiledRects(visibleWins, viewport.w, viewport.h);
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
