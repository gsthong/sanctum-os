import { create } from 'zustand';
import { soundEngine } from '../lib/audio';
import { desktopBounds, fitWindow } from '../lib/windowLayout';

export type Stage = 'lock' | 'portal' | 'boot' | 'desktop';
export type RiceMode = 'sanctum' | 'ultrakill' | 'specimen';
export type AppId =
  | 'profile'
  | 'litany'
  | 'codex'
  | 'blog'
  | 'relics'
  | 'terminal'
  | 'btop'
  | 'files'
  | 'cv';

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  workspace: 1 | 2 | 3;
}

export interface ToastItem {
  id: string;
  title: string;
  detail?: string;
  tone?: 'gold' | 'neon' | 'ok' | 'warn';
}

export const APP_META: Record<
  AppId,
  { title: string; label: string; defaultW: number; defaultH: number }
> = {
  profile: { title: 'about.md - Vo Hoang Thong', label: 'about', defaultW: 760, defaultH: 560 },
  litany: { title: 'projects/ - Selected work', label: 'projects', defaultW: 820, defaultH: 580 },
  codex: { title: 'research/ - iTwin Lab', label: 'research', defaultW: 760, defaultH: 560 },
  blog: { title: 'field-notes // Technical Blog', label: 'blog', defaultW: 780, defaultH: 560 },
  relics: { title: 'awards.md - Honors & Leadership', label: 'awards', defaultW: 680, defaultH: 520 },
  terminal: { title: 'kitty // hexx@arch:~ (fish)', label: 'terminal', defaultW: 740, defaultH: 520 },
  btop: { title: 'btop // sanctum-telemetry', label: 'btop', defaultW: 680, defaultH: 480 },
  files: { title: 'yazi // /home/hexx', label: 'files', defaultW: 740, defaultH: 500 },
  cv: { title: 'cv.pdf // Vo Hoang Thong', label: 'cv', defaultW: 700, defaultH: 580 },
};

interface OsStore {
  stage: Stage;
  portalReturnToDesktop: boolean;
  rice: RiceMode;
  activeWorkspace: 1 | 2 | 3;
  tiling: boolean;
  paletteOpen: boolean;
  soundEnabled: boolean;
  vhsEnabled: boolean;
  windows: Record<string, WindowState>;
  focusedId: string | null;
  topZ: number;
  toasts: ToastItem[];
  activeBlogSlug: string;
  activeProjectId: string | null;
  mobileTab: AppId | 'home';

  setStage: (stage: Stage) => void;
  unlockEntry: () => void;
  skipToDesktop: () => void;
  triggerPortal: () => void;
  openApp: (appId: AppId, opts?: { blogSlug?: string; projectId?: string }) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, x: number, y: number, w: number, h: number) => void;
  toggleTiling: () => void;
  setWorkspace: (ws: 1 | 2 | 3) => void;
  togglePalette: (open?: boolean) => void;
  toggleSound: () => void;
  toggleVhs: () => void;
  switchRice: (rice: RiceMode) => void;
  setActiveBlogSlug: (slug: string) => void;
  setActiveProjectId: (id: string | null) => void;
  setMobileTab: (tab: AppId | 'home') => void;
  pushToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useOsStore = create<OsStore>((set, get) => ({
  stage: 'lock',
  portalReturnToDesktop: false,
  rice: 'sanctum',
  activeWorkspace: 1,
  tiling: false,
  paletteOpen: false,
  soundEnabled: false,
  vhsEnabled: true,
  windows: {},
  focusedId: null,
  topZ: 12,
  toasts: [],
  activeBlogSlug: 'when-observation-neq-truth',
  activeProjectId: null,
  mobileTab: 'home',

  setStage: (stage) => set({ stage }),

  unlockEntry: () => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    soundEngine.portalChime(get().soundEnabled);
    set({
      stage: reduced ? 'desktop' : 'portal',
      portalReturnToDesktop: false,
    });
  },

  skipToDesktop: () => {
    soundEngine.click(get().soundEnabled);
    set({ stage: 'desktop', portalReturnToDesktop: false });
  },

  triggerPortal: () => {
    soundEngine.portalChime(get().soundEnabled);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    set({ stage: reduced ? 'desktop' : 'portal', portalReturnToDesktop: true });
  },

  openApp: (appId, opts) => {
    const state = get();
    const nextZ = state.topZ + 1;
    const existing = state.windows[appId];
    soundEngine.windowOpen(state.soundEnabled);

    const updates: Partial<OsStore> = {
      focusedId: appId,
      topZ: nextZ,
      paletteOpen: false,
      mobileTab: appId,
    };
    if (opts?.blogSlug) updates.activeBlogSlug = opts.blogSlug;
    if (opts?.projectId !== undefined) updates.activeProjectId = opts.projectId;

    if (existing) {
      set({
        ...updates,
        activeWorkspace: existing.workspace,
        windows: {
          ...state.windows,
          [appId]: {
            ...existing,
            minimized: false,
            zIndex: nextZ,
          },
        },
      });
      return;
    }

    const meta = APP_META[appId];
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const area = desktopBounds(vw, vh);
    const count = Object.keys(state.windows).length;
    const offset = (count % 5) * 24;
    const fitted = fitWindow(
      {
        x: area.x + Math.max(0, (area.w - meta.defaultW) / 2) + offset,
        y: area.y + 18 + offset,
        w: meta.defaultW,
        h: meta.defaultH,
      },
      vw,
      vh
    );

    set({
      ...updates,
      windows: {
        ...state.windows,
        [appId]: {
          id: appId,
          appId,
          title: meta.title,
          x: fitted.x,
          y: fitted.y,
          w: fitted.w,
          h: fitted.h,
          zIndex: nextZ,
          minimized: false,
          maximized: false,
          workspace: state.activeWorkspace,
        },
      },
    });
  },

  closeWindow: (id) => {
    const state = get();
    soundEngine.windowClose(state.soundEnabled);
    const next = { ...state.windows };
    delete next[id];
    const remaining = Object.values(next).filter(
      (w) => !w.minimized && w.workspace === state.activeWorkspace
    );
    const nextFocus = remaining.sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null;
    set({ windows: next, focusedId: nextFocus });
  },

  focusWindow: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    if (state.focusedId === id && !win.minimized) return;
    const nextZ = state.topZ + 1;
    set({
      focusedId: id,
      topZ: nextZ,
      windows: {
        ...state.windows,
        [id]: { ...win, zIndex: nextZ, minimized: false },
      },
    });
  },

  minimizeWindow: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    soundEngine.click(state.soundEnabled);
    const nextWindows = {
      ...state.windows,
      [id]: { ...win, minimized: true },
    };
    const nextFocus =
      Object.values(nextWindows)
        .filter((w) => !w.minimized && w.workspace === state.activeWorkspace)
        .sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null;
    set({ windows: nextWindows, focusedId: nextFocus });
  },

  toggleMaximize: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    soundEngine.click(state.soundEnabled);
    const nextZ = state.topZ + 1;
    set({
      focusedId: id,
      topZ: nextZ,
      windows: {
        ...state.windows,
        [id]: { ...win, maximized: !win.maximized, zIndex: nextZ },
      },
    });
  },

  moveWindow: (id, x, y) => {
    const win = get().windows[id];
    if (!win) return;
    set({
      windows: {
        ...get().windows,
        [id]: { ...win, x, y },
      },
    });
  },

  resizeWindow: (id, x, y, w, h) => {
    const win = get().windows[id];
    if (!win) return;
    set({
      windows: {
        ...get().windows,
        [id]: { ...win, x, y, w, h },
      },
    });
  },

  toggleTiling: () => {
    const state = get();
    const next = !state.tiling;
    soundEngine.click(state.soundEnabled);
    set({ tiling: next });
    state.pushToast({
      title: `Layout: ${next ? 'Hyprland Tiling' : 'Floating'}`,
      detail: next ? 'Master-stack split active (Alt+T)' : 'Free pointer drag/resize (Alt+T)',
      tone: 'neon',
    });
  },

  setWorkspace: (ws) => {
    const state = get();
    soundEngine.click(state.soundEnabled);
    const topWin = Object.values(state.windows)
      .filter((w) => w.workspace === ws && !w.minimized)
      .sort((a, b) => b.zIndex - a.zIndex)[0];
    set({ activeWorkspace: ws, focusedId: topWin?.id ?? null });
  },

  togglePalette: (open) => {
    const state = get();
    const next = open ?? !state.paletteOpen;
    soundEngine.click(state.soundEnabled);
    set({ paletteOpen: next });
  },

  toggleSound: () => {
    const next = !get().soundEnabled;
    set({ soundEnabled: next });
    if (next) soundEngine.toast(true);
    get().pushToast({
      title: `Audio SFX ${next ? 'Enabled' : 'Muted'}`,
      detail: next ? 'Procedural Web Audio synthesizer active' : 'Zero audio output',
      tone: next ? 'ok' : 'gold',
    });
  },

  toggleVhs: () => {
    const next = !get().vhsEnabled;
    set({ vhsEnabled: next });
    soundEngine.click(get().soundEnabled);
    get().pushToast({
      title: next ? 'CRT / VHS Display: ON' : 'Flat Clean Mode',
      detail: next
        ? 'Convex tube mask, scanlines & tracking active'
        : 'Analog optical overlay disabled',
      tone: next ? 'neon' : 'gold',
    });
  },

  switchRice: (rice) => {
    const state = get();
    soundEngine.click(state.soundEnabled);
    if (rice === 'sanctum') {
      document.documentElement.setAttribute('data-rice', 'sanctum');
      set({ rice: 'sanctum' });
      state.pushToast({
        title: 'Theme: RYOKU-OBSIDIAN',
        detail: 'Matte obsidian, warm brass & sage-teal accents',
        tone: 'gold',
      });
      return;
    }
    state.pushToast({
      title: rice === 'ultrakill' ? 'Rice 2: ULTRAKILL // INSANE' : 'Rice 3: SPECIMEN',
      detail:
        rice === 'ultrakill'
          ? 'Scheduled for Phase 2 (style meter, flash budget & warning gate).'
          : 'Scheduled for Phase 3 (evidence board, cinema & music archive).',
      tone: 'warn',
    });
  },

  setActiveBlogSlug: (slug) => set({ activeBlogSlug: slug }),
  setActiveProjectId: (id) => set({ activeProjectId: id }),
  setMobileTab: (tab) => set({ mobileTab: tab }),

  pushToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((s) => ({ toasts: [...s.toasts.slice(-3), { ...toast, id }] }));
    setTimeout(() => {
      get().dismissToast(id);
    }, 3200);
  },

  dismissToast: (id) => {
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  },
}));
