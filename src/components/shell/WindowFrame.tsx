import { ReactNode, useRef } from 'react';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { WindowState, useOsStore } from '../../store/osStore';

interface WindowFrameProps {
  win: WindowState;
  tiledRect?: { x: number; y: number; w: number; h: number };
  focused: boolean;
  children: ReactNode;
}

export function WindowFrame({ win, tiledRect, focused, children }: WindowFrameProps) {
  const focusWindow = useOsStore((s) => s.focusWindow);
  const closeWindow = useOsStore((s) => s.closeWindow);
  const minimizeWindow = useOsStore((s) => s.minimizeWindow);
  const toggleMaximize = useOsStore((s) => s.toggleMaximize);
  const moveWindow = useOsStore((s) => s.moveWindow);
  const resizeWindow = useOsStore((s) => s.resizeWindow);
  const tiling = useOsStore((s) => s.tiling);

  const frameRef = useRef<HTMLDivElement | null>(null);

  const rect = win.maximized
    ? {
        x: 16,
        y: 62,
        w: Math.max(360, window.innerWidth - 32),
        h: Math.max(220, window.innerHeight - 168),
      }
    : tiling && tiledRect
      ? tiledRect
      : { x: win.x, y: win.y, w: win.w, h: win.h };

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.maximized || tiling) return;
    if ((e.target as HTMLElement).closest('button')) return;

    e.preventDefault();
    focusWindow(win.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.x;
    const origY = win.y;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const clampedX = Math.max(8, Math.min(window.innerWidth - 160, origX + dx));
      const clampedY = Math.max(60, Math.min(window.innerHeight - 130, origY + dy));
      moveWindow(win.id, clampedX, clampedY);
    };

    const onUp = () => {
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerup', onUp);
      target.removeEventListener('pointercancel', onUp);
    };

    target.addEventListener('pointermove', onMove);
    target.addEventListener('pointerup', onUp);
    target.addEventListener('pointercancel', onUp);
  };

  const startResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.maximized || tiling) return;
    e.preventDefault();
    e.stopPropagation();
    focusWindow(win.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = win.w;
    const origH = win.h;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const nextW = Math.max(360, Math.min(window.innerWidth - win.x - 10, origW + (ev.clientX - startX)));
      const nextH = Math.max(260, Math.min(window.innerHeight - win.y - 10, origH + (ev.clientY - startY)));
      resizeWindow(win.id, win.x, win.y, nextW, nextH);
    };

    const onUp = () => {
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerup', onUp);
      target.removeEventListener('pointercancel', onUp);
    };

    target.addEventListener('pointermove', onMove);
    target.addEventListener('pointerup', onUp);
    target.addEventListener('pointercancel', onUp);
  };

  return (
    <section
      ref={frameRef}
      onPointerDown={() => focusWindow(win.id)}
      style={{
        left: `${rect.x}px`,
        top: `${rect.y}px`,
        width: `${rect.w}px`,
        height: `${rect.h}px`,
        zIndex: win.maximized ? 35 : win.zIndex,
      }}
      className={`sanctum-window flex flex-col overflow-hidden ${
        focused ? 'sanctum-window--focused' : ''
      }`}
      aria-label={win.title}
    >
      {/* Sleek Dark Titlebar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => toggleMaximize(win.id)}
        className={`window-titlebar h-10 px-3 border-b flex items-center justify-between gap-2 shrink-0 select-none ${
          tiling || win.maximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        } ${
          focused
            ? 'bg-[#0E111A] border-[var(--gold)]/35'
            : 'bg-[#080A10] border-[var(--line)]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rotate-45 shrink-0 ${
              focused ? 'bg-[var(--gold)]' : 'bg-[var(--line-strong)]'
            }`}
          />
          <span className="text-[11px] tracking-wide truncate text-[var(--text)]/90">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => minimizeWindow(win.id)}
            aria-label={`Minimize ${win.title}`}
            className="p-1 text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => toggleMaximize(win.id)}
            aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            className="p-1 text-[var(--dim)] hover:text-[var(--neon)] hover:bg-[var(--surface-2)] cursor-pointer"
          >
            {win.maximized ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={() => closeWindow(win.id)}
            aria-label={`Close ${win.title}`}
            className="p-1 text-[var(--dim)] hover:text-[var(--danger)] hover:bg-[var(--surface-2)] cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* App Content */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[var(--surface)]/80">{children}</div>

      {/* Bottom-right resize grip in floating mode */}
      {!tiling && !win.maximized && (
        <div
          onPointerDown={startResize}
          title="Drag to resize"
          className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize flex items-end justify-end p-0.5 text-[var(--line-strong)] hover:text-[var(--gold)]"
        >
          <span className="block w-2 h-2 border-r border-b border-current" />
        </div>
      )}
    </section>
  );
}
