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
  const dockLeft = 78;
  const barTop = 44;
  const gap = 10;
  const areaX = dockLeft + gap;
  const areaY = barTop + gap;
  const areaW = Math.max(400, vw - dockLeft - gap * 2);
  const areaH = Math.max(300, vh - barTop - gap * 2);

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
  const openApp = useOsStore((s) => s.openApp);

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
    return (
      <div className="fixed inset-0 pl-[78px] pt-10 flex items-center justify-center pointer-events-none z-10">
        <div className="pointer-events-auto border border-[var(--line)] bg-[var(--surface)]/85 backdrop-blur-md p-6 text-center max-w-md">
          <p className="text-xs tracking-[0.2em] text-[var(--gold)] uppercase">
            WORKSPACE {activeWorkspace === 1 ? 'I' : activeWorkspace === 2 ? 'II' : 'III'} // EMPTY
          </p>
          <p className="text-xs text-[var(--dim)] mt-2">
            Pick an app from the left dock, press <kbd className="px-1.5 py-0.5 border border-[var(--line-strong)] text-[var(--text)]">Ctrl+K</kbd>, or launch a shell.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => openApp('profile')}
              className="px-3 py-1.5 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] cursor-pointer"
            >
              Open Profile
            </button>
            <button
              type="button"
              onClick={() => openApp('terminal')}
              className="px-3 py-1.5 border border-[var(--line-strong)] text-[var(--text)] hover:border-[var(--neon)] cursor-pointer"
            >
              Open Terminal
            </button>
          </div>
        </div>
      </div>
    );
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
