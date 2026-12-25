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
    <footer aria-label="SANCTUM status and launcher bar" className="linux-dock">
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
              <Icon size={12} strokeWidth={1.6} />
              <span>{label}</span>
              {isOpen && <span className="dock-running-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="dock-right">
        <div className="dock-binds" aria-hidden="true">
          <span>
            <b>^K</b> rofi
          </span>
          <span>·</span>
          <span>
            <b>M-↵</b> fish
          </span>
          <span>·</span>
          <span>
            <b>M-t</b> tile
          </span>
          <span>·</span>
          <span>
            <b>M-1..3</b> ws
          </span>
        </div>

        <button
          type="button"
          onClick={() => togglePalette(true)}
          title="Rofi Command Palette (Ctrl+K)"
          aria-label="Open command palette"
          className="dock-search"
        >
          <Search size={11} />
          <span>ROFI ^K</span>
        </button>
      </div>
    </footer>
  );
}
