import { create } from 'zustand';
import { soundEngine } from '../lib/audio';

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
  profile: { title: 'about // NeurOmap — Vo Hoang Thong', label: 'profile', defaultW: 680, defaultH: 560 },
  litany: { title: 'litany // Selected Projects & Repos', label: 'litany', defaultW: 720, defaultH: 580 },
  codex: { title: 'codex // Research & iTwin Lab', label: 'codex', defaultW: 660, defaultH: 520 },
  blog: { title: 'field-notes // Technical Blog', label: 'blog', defaultW: 760, defaultH: 560 },
  relics: { title: 'relics // Honors & Leadership', label: 'relics', defaultW: 620, defaultH: 480 },
  terminal: { title: 'kitty // hexx@arch:~', label: 'terminal', defaultW: 700, defaultH: 500 },
  btop: { title: 'btop // sanctum-telemetry', label: 'btop', defaultW: 640, defaultH: 460 },
  files: { title: 'yazi // /home/hexx', label: 'files', defaultW: 680, defaultH: 480 },
  cv: { title: 'cv.pdf // Vo Hoang Thong', label: 'cv', defaultW: 680, defaultH: 580 },
};

function computeInitialWindows(): Record<string, WindowState> {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const dockOffset = 76;
  const topOffset = 46;
  const pad = 12;
  const usableW = Math.max(640, vw - dockOffset - pad * 2);
  const usableH = Math.max(420, vh - topOffset - pad * 2);
  const leftW = Math.floor(usableW * 0.48);
  const rightW = usableW - leftW - pad;

  return {
    profile: {
      id: 'profile',
      appId: 'profile',
      title: APP_META.profile.title,
      x: dockOffset + pad,
      y: topOffset + pad,
      w: leftW,
      h: usableH,
      zIndex: 10,
      minimized: false,
      maximized: false,
      workspace: 1,
    },
    litany: {
      id: 'litany',
      appId: 'litany',
      title: APP_META.litany.title,
      x: dockOffset + pad + leftW + pad,
      y: topOffset + pad,
      w: rightW,
      h: usableH,
      zIndex: 11,
      minimized: false,
      maximized: false,
      workspace: 1,
    },
  };
}

interface OsStore {
  stage: Stage;
  portalReturnToDesktop: boolean;
  rice: RiceMode;
  activeWorkspace: 1 | 2 | 3;
  tiling: boolean;
  paletteOpen: boolean;
  soundEnabled: boolean;
  windows: Record<string, WindowState>;
  focusedId: string | null;
  topZ: number;
  toasts: ToastItem[];
  activeBlogSlug: string;
  activeProjectId: string | null;
  mobileTab: AppId;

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
  switchRice: (rice: RiceMode) => void;
  setActiveBlogSlug: (slug: string) => void;
  setActiveProjectId: (id: string | null) => void;
  setMobileTab: (tab: AppId) => void;
  pushToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useOsStore = create<OsStore>((set, get) => ({
  stage: 'lock',
  portalReturnToDesktop: false,
  rice: 'sanctum',
  activeWorkspace: 1,
  tiling: true,
  paletteOpen: false,
  soundEnabled: false,
  windows: computeInitialWindows(),
  focusedId: 'litany',
  topZ: 12,
  toasts: [],
  activeBlogSlug: 'when-observation-neq-truth',
  activeProjectId: null,
  mobileTab: 'profile',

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
    set({ stage: 'portal', portalReturnToDesktop: true });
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
    const count = Object.keys(state.windows).length;
    const offset = (count % 5) * 26;
    const w = Math.min(meta.defaultW, Math.max(360, vw - 120));
    const h = Math.min(meta.defaultH, Math.max(320, vh - 90));
    const x = Math.min(Math.max(88, 120 + offset), Math.max(88, vw - w - 20));
    const y = Math.min(Math.max(48, 60 + offset), Math.max(48, vh - h - 20));

    set({
      ...updates,
      windows: {
        ...state.windows,
        [appId]: {
          id: appId,
          appId,
          title: meta.title,
          x,
          y,
          w,
          h,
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
    const remaining = Object.values(next).filter((w) => !w.minimized && w.workspace === state.activeWorkspace);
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

  switchRice: (rice) => {
    const state = get();
    soundEngine.click(state.soundEnabled);
    if (rice === 'sanctum') {
      document.documentElement.setAttribute('data-rice', 'sanctum');
      set({ rice: 'sanctum' });
      state.pushToast({ title: 'Rice: SANCTUM', detail: 'NeurOmap dark editorial active', tone: 'gold' });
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
