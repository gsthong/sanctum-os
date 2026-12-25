import { ReactNode, useRef } from 'react';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { desktopBounds, fitWindow } from '../../lib/windowLayout';
import { WindowState, useOsStore } from '../../store/osStore';

interface WindowFrameProps {
  win: WindowState;
  tiledRect?: { x: number; y: number; w: number; h: number };
  focused: boolean;
  children: ReactNode;
  viewport: { w: number; h: number };
}

export function WindowFrame({ win, tiledRect, focused, children, viewport }: WindowFrameProps) {
  const focusWindow = useOsStore((s) => s.focusWindow);
  const closeWindow = useOsStore((s) => s.closeWindow);
  const minimizeWindow = useOsStore((s) => s.minimizeWindow);
  const toggleMaximize = useOsStore((s) => s.toggleMaximize);
  const moveWindow = useOsStore((s) => s.moveWindow);
  const resizeWindow = useOsStore((s) => s.resizeWindow);
  const tiling = useOsStore((s) => s.tiling);

  const frameRef = useRef<HTMLDivElement | null>(null);

  const rect = win.maximized
    ? desktopBounds(viewport.w, viewport.h)
    : tiling && tiledRect
      ? tiledRect
      : fitWindow(win, viewport.w, viewport.h);

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.maximized || tiling) return;
    if ((e.target as HTMLElement).closest('button')) return;

    e.preventDefault();
    focusWindow(win.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = rect.x;
    const origY = rect.y;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const next = fitWindow(
        { ...rect, x: origX + dx, y: origY + dy },
        window.innerWidth,
        window.innerHeight
      );
      moveWindow(win.id, next.x, next.y);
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

  const startResize = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || win.maximized || tiling) return;
    e.preventDefault();
    e.stopPropagation();
    focusWindow(win.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = rect.w;
    const origH = rect.h;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const area = desktopBounds(window.innerWidth, window.innerHeight);
      const next = fitWindow(
        {
          ...rect,
          w: Math.min(area.x + area.w - rect.x, origW + ev.clientX - startX),
          h: Math.min(area.y + area.h - rect.y, origH + ev.clientY - startY),
        },
        window.innerWidth,
        window.innerHeight
      );
      resizeWindow(win.id, next.x, next.y, next.w, next.h);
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
        zIndex: win.zIndex,
      }}
      className={`sanctum-window flex flex-col overflow-hidden ${
        focused ? 'sanctum-window--focused' : ''
      }`}
      aria-label={win.title}
      onFocusCapture={() => focusWindow(win.id)}
    >
      {/* Slim 30px Hyprland / Quickshell Titlebar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => toggleMaximize(win.id)}
        tabIndex={0}
        aria-label={`Move ${win.title}; use Alt and arrow keys`}
        onKeyDown={(event) => {
          if (!event.altKey || !event.key.startsWith('Arrow') || tiling || win.maximized) return;
          event.preventDefault();
          const next = fitWindow(
            {
              ...rect,
              x: rect.x + (event.key === 'ArrowRight' ? 20 : event.key === 'ArrowLeft' ? -20 : 0),
              y: rect.y + (event.key === 'ArrowDown' ? 20 : event.key === 'ArrowUp' ? -20 : 0),
            },
            viewport.w,
            viewport.h
          );
          moveWindow(win.id, next.x, next.y);
        }}
        className={`window-titlebar h-[30px] px-2.5 border-b flex items-center justify-between gap-2 shrink-0 select-none ${
          tiling || win.maximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        } ${
          focused
            ? 'bg-[var(--surface-2)] border-[var(--line-strong)]'
            : 'bg-[var(--bg-panel)] border-[var(--line)]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-1.5 h-1.5 shrink-0 ${
              focused ? 'bg-[var(--gold)]' : 'bg-[var(--muted)]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`text-[11px] tracking-wide truncate ${
              focused ? 'text-[var(--text)] font-medium' : 'text-[var(--dim)]'
            }`}
          >
            {win.title}
          </span>
          {tiling && !win.maximized && (
            <span className="text-[9px] text-[var(--muted)] uppercase tracking-wider shrink-0">
              [tiled]
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => minimizeWindow(win.id)}
            aria-label={`Minimize ${win.title}`}
            className="w-6 h-5 flex items-center justify-center rounded-[2px] text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]"
          >
            <Minus size={11} />
          </button>
          <button
            type="button"
            onClick={() => toggleMaximize(win.id)}
            aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            className="w-6 h-5 flex items-center justify-center rounded-[2px] text-[var(--dim)] hover:text-[var(--neon)] hover:bg-[var(--surface-3)]"
          >
            {win.maximized ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
          </button>
          <button
            type="button"
            onClick={() => closeWindow(win.id)}
            aria-label={`Close ${win.title}`}
            className="w-6 h-5 flex items-center justify-center rounded-[2px] text-[var(--dim)] hover:text-[var(--danger)] hover:bg-[var(--surface-3)]"
          >
            <X size={11} />
          </button>
        </div>
      </div>

      {/* App Content Surface */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[var(--surface)]">{children}</div>

      {/* Bottom-right resize grip in floating mode */}
      {!tiling && !win.maximized && (
        <button
          type="button"
          onPointerDown={startResize}
          aria-label={`Resize ${win.title}; use arrow keys`}
          onKeyDown={(event) => {
            if (!event.key.startsWith('Arrow')) return;
            event.preventDefault();
            const next = fitWindow(
              {
                ...rect,
                w: rect.w + (event.key === 'ArrowRight' ? 20 : event.key === 'ArrowLeft' ? -20 : 0),
                h: rect.h + (event.key === 'ArrowDown' ? 20 : event.key === 'ArrowUp' ? -20 : 0),
              },
              viewport.w,
              viewport.h
            );
            resizeWindow(win.id, next.x, next.y, next.w, next.h);
          }}
          title="Drag to resize"
          className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize flex items-end justify-end p-0.5 text-[var(--line-strong)] hover:text-[var(--gold)]"
        >
          <span className="block w-2 h-2 border-r border-b border-current" />
        </button>
      )}
    </section>
  );
}
