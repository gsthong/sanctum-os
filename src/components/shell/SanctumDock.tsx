import {
  Activity,
  Award,
  BookOpen,
  FileText,
  FolderTree,
  Layers,
  NotebookPen,
  Search,
  Terminal,
  User,
} from 'lucide-react';
import { AppId, useOsStore } from '../../store/osStore';

const DOCK_ITEMS: Array<{
  id: AppId;
  label: string;
  icon: typeof User;
}> = [
  { id: 'profile', label: 'about', icon: User },
  { id: 'litany', label: 'projects', icon: Layers },
  { id: 'codex', label: 'research', icon: BookOpen },
  { id: 'blog', label: 'blog', icon: NotebookPen },
  { id: 'relics', label: 'awards', icon: Award },
  { id: 'terminal', label: 'term', icon: Terminal },
  { id: 'btop', label: 'btop', icon: Activity },
  { id: 'files', label: 'files', icon: FolderTree },
  { id: 'cv', label: 'cv', icon: FileText },
];

export function SanctumDock() {
  const windows = useOsStore((s) => s.windows);
  const focusedId = useOsStore((s) => s.focusedId);
  const openApp = useOsStore((s) => s.openApp);
  const togglePalette = useOsStore((s) => s.togglePalette);

  return (
    <aside
      aria-label="SANCTUM Dock"
      className="linux-dock"
    >
      <div className="dock-apps">
        {DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
          const win = windows[id];
          const isFocused = focusedId === id && win && !win.minimized;
          const isOpen = Boolean(win);

          return (
            <button
              key={id}
              type="button"
              onClick={() => openApp(id)}
              title={`Open ${label}`}
              aria-label={`Open ${label}`}
              className={`dock-app ${
                isFocused
                  ? 'dock-app-focused'
                  : isOpen
                    ? 'dock-app-open'
                    : ''
              }`}
            >
              <Icon size={19} strokeWidth={1.4} />
              <span>{label}</span>
              {isOpen && (
                <span
                  className="dock-running-dot"
                />
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => togglePalette(true)}
        title="Command Palette (Ctrl+K)"
        aria-label="Open command palette"
        className="dock-search"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="text-[9px]">Ctrl+K</span>
      </button>
    </aside>
  );
}
