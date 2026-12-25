import { useEffect, useState } from 'react';
import { CrtVhsOverlay } from './components/bg/CrtVhsOverlay';
import { InvocationBoot } from './components/entry/InvocationBoot';
import { SystemTransition } from './components/entry/SystemTransition';
import { WorkstationEntry } from './components/entry/WorkstationEntry';
import { PlainPortfolio } from './components/plain/PlainPortfolio';
import { CommandPalette } from './components/shell/CommandPalette';
import { DesktopHome } from './components/shell/DesktopHome';
import { MobileShell } from './components/shell/MobileShell';
import { SanctumDock } from './components/shell/SanctumDock';
import { ToastStack } from './components/shell/ToastStack';
import { Waybar } from './components/shell/Waybar';
import { WindowManager } from './components/shell/WindowManager';
import { useOsStore } from './store/osStore';

const baseRoot = import.meta.env.BASE_URL.replace(/\/+$/, '');

function isPlainLocation() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const search = new URLSearchParams(window.location.search);
  return path === `${baseRoot}/plain` || path.endsWith('/plain') || search.get('plain') === '1';
}

export default function App() {
  const stage = useOsStore((s) => s.stage);
  const openApp = useOsStore((s) => s.openApp);
  const togglePalette = useOsStore((s) => s.togglePalette);
  const toggleTiling = useOsStore((s) => s.toggleTiling);
  const toggleVhs = useOsStore((s) => s.toggleVhs);
  const setWorkspace = useOsStore((s) => s.setWorkspace);
  const paletteOpen = useOsStore((s) => s.paletteOpen);
  const vhsEnabled = useOsStore((s) => s.vhsEnabled);

  const [plainMode, setPlainMode] = useState(isPlainLocation);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    document.documentElement.dataset.vhs = vhsEnabled && !plainMode ? 'on' : 'off';
  }, [vhsEnabled, plainMode]);

  useEffect(() => {
    const onPopState = () => setPlainMode(isPlainLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Global desktop keyboard shortcuts (Ctrl+K, Alt+Enter, Alt+T, Alt+V, Alt+1/2/3)
  useEffect(() => {
    if (plainMode || stage !== 'desktop') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePalette();
        return;
      }
      if (e.altKey && e.key === 'Enter') {
        e.preventDefault();
        openApp('terminal');
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        toggleTiling();
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        toggleVhs();
        return;
      }
      if (e.altKey && (e.key === '1' || e.key === '2' || e.key === '3')) {
        e.preventDefault();
        setWorkspace(Number(e.key) as 1 | 2 | 3);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openApp, plainMode, setWorkspace, stage, togglePalette, toggleTiling, toggleVhs]);

  const navigatePlain = (enable: boolean) => {
    const targetUrl = enable ? `${baseRoot}/plain` : `${baseRoot || ''}/`;
    window.history.pushState({}, '', targetUrl);
    setPlainMode(enable);
  };

  if (plainMode) {
    return <PlainPortfolio onExitPlain={() => navigatePlain(false)} />;
  }

  return (
    <div
      className={
        stage === 'lock'
          ? 'entry-root relative w-full min-h-full'
          : 'relative w-full h-full overflow-hidden'
      }
    >
      {stage === 'desktop' && <div className="desktop-backdrop" aria-hidden="true" />}

      {stage === 'lock' && <WorkstationEntry onOpenPlain={() => navigatePlain(true)} />}
      {stage === 'portal' && <SystemTransition />}
      {stage === 'boot' && <InvocationBoot />}

      {stage === 'desktop' && (
        <>
          <div inert={paletteOpen}>
            {isMobile ? (
              <MobileShell onOpenPlain={() => navigatePlain(true)} />
            ) : (
              <>
                <Waybar onOpenPlain={() => navigatePlain(true)} />
                <DesktopHome />
                <SanctumDock />
                <WindowManager />
              </>
            )}
          </div>
          <CommandPalette onOpenPlain={() => navigatePlain(true)} />
          <ToastStack />
        </>
      )}
      {vhsEnabled && <CrtVhsOverlay />}
    </div>
  );
}
