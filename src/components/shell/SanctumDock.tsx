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
  { id: 'litany', label: 'litany', icon: Layers },
  { id: 'codex', label: 'codex', icon: BookOpen },
  { id: 'blog', label: 'blog', icon: NotebookPen },
  { id: 'relics', label: 'relics', icon: Award },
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
      className="fixed left-2 top-11 bottom-2 w-[66px] z-30 border border-[var(--line)] bg-[#06080E]/88 backdrop-blur-md flex flex-col items-center justify-between py-2.5 select-none"
    >
      <div className="flex flex-col items-center gap-1 w-full px-1 overflow-y-auto sanctum-scroll">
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
              className={`relative w-full py-1.5 flex flex-col items-center justify-center gap-0.5 border transition-colors cursor-pointer ${
                isFocused
                  ? 'border-[var(--gold)]/70 bg-[var(--gold-soft)] text-[var(--gold)]'
                  : isOpen
                    ? 'border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--neon)]/60'
                    : 'border-transparent text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[9px] tracking-wider uppercase">{label}</span>
              {isOpen && (
                <span
                  className={`absolute left-0.5 top-1/2 -translate-y-1/2 w-1 h-2.5 ${
                    isFocused ? 'bg-[var(--gold)]' : 'bg-[var(--neon)]/70'
                  }`}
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
        className="w-[54px] py-1.5 border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--neon)] text-[var(--dim)] hover:text-[var(--neon)] flex flex-col items-center gap-0.5 cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="text-[9px]">Ctrl+K</span>
      </button>
    </aside>
  );
}
