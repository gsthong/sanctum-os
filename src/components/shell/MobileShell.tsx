import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  BookOpen,
  FileText,
  FolderTree,
  Home,
  Layers,
  MoreHorizontal,
  NotebookPen,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { AppId, useOsStore } from '../../store/osStore';
import { AwardsApp } from '../apps/AwardsApp';
import { BlogApp } from '../apps/BlogApp';
import { BtopApp } from '../apps/BtopApp';
import { CvApp } from '../apps/CvApp';
import { FilesApp } from '../apps/FilesApp';
import { ProfileApp } from '../apps/ProfileApp';
import { ProjectsApp } from '../apps/ProjectsApp';
import { ResearchApp } from '../apps/ResearchApp';
import { TerminalApp } from '../apps/TerminalApp';
import { DesktopHome } from './DesktopHome';

interface MobileShellProps {
  onOpenPlain: () => void;
}

const PRIMARY_TABS: Array<{ id: AppId | 'home'; label: string; icon: typeof User }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'litany', label: 'Projects', icon: Layers },
  { id: 'codex', label: 'Research', icon: BookOpen },
  { id: 'blog', label: 'Blog', icon: NotebookPen },
  { id: 'terminal', label: 'Term', icon: Terminal },
];

const MORE_APPS: Array<{ id: AppId; label: string; icon: typeof Award }> = [
  { id: 'profile', label: 'About / Vo Hoang Thong', icon: User },
  { id: 'relics', label: 'Awards & Leadership', icon: Award },
  { id: 'btop', label: 'btop Telemetry', icon: Activity },
  { id: 'files', label: 'Virtual Files (/home/hexx)', icon: FolderTree },
  { id: 'cv', label: 'CV Viewer', icon: FileText },
];

export function MobileShell({ onOpenPlain }: MobileShellProps) {
  const mobileTab = useOsStore((s) => s.mobileTab);
  const setMobileTab = useOsStore((s) => s.setMobileTab);
  const [moreOpen, setMoreOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (moreOpen && !menuRef.current?.open) menuRef.current?.showModal();
    if (!moreOpen) menuRef.current?.close();
  }, [moreOpen]);

  const renderMobileApp = () => {
    switch (mobileTab) {
      case 'home':
        return <div className="mobile-desktop"><DesktopHome /></div>;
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
        return <ProfileApp />;
    }
  };

  return (
    <div className="mobile-shell fixed inset-0 z-20 flex flex-col bg-[var(--void)]/95 overflow-hidden">
      {/* Compact Arch Mobile Header */}
      <header className="h-11 px-3 border-b border-[var(--line)] bg-[#06080E] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rotate-45 bg-[var(--gold)]" />
          <span className="text-xs font-semibold tracking-wider text-[var(--text)]">
            sanctum / {mobileTab === 'litany' ? 'projects' : mobileTab === 'codex' ? 'research' : mobileTab}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenPlain}
          className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[10px] text-[var(--gold)]"
        >
          <span>Résumé</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </header>

      {/* Active Full-Screen App */}
      <div className="flex-1 min-h-0 overflow-hidden relative" role="region" aria-label="Active application">
        {renderMobileApp()}

          <dialog
            ref={menuRef}
            className="mobile-app-menu"
            aria-label="More applications"
            onCancel={() => setMoreOpen(false)}
            onClick={(event) => { if (event.target === event.currentTarget) setMoreOpen(false); }}
          >
            <div
              className="w-full border-t border-[var(--gold)]/50 bg-[#080A10] p-3 space-y-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between text-[10px] tracking-widest text-[var(--gold)] px-2 pb-1"><span>MORE APPLICATIONS</span><button type="button" aria-label="Close more applications" onClick={() => setMoreOpen(false)}><X size={16} /></button></div>
              {MORE_APPS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMobileTab(id);
                    setMoreOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 border border-[var(--line)] bg-[var(--surface)] flex items-center gap-2.5 text-xs text-[var(--text)]"
                >
                  <Icon className="w-4 h-4 text-[var(--neon)]" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </dialog>
      </div>

      {/* Bottom Tab Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="h-14 border-t border-[var(--line)] bg-[#06080E] grid grid-cols-6 shrink-0"
      >
        {PRIMARY_TABS.map(({ id, label, icon: Icon }) => {
          const active = mobileTab === id && !moreOpen;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => {
                setMobileTab(id);
                setMoreOpen(false);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] ${
                active ? 'text-[var(--gold)] bg-[var(--gold-soft)]' : 'text-[var(--dim)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
        <button
          type="button"
          aria-expanded={moreOpen}
          aria-haspopup="dialog"
          onClick={() => setMoreOpen((v) => !v)}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] ${
            moreOpen ? 'text-[var(--neon)]' : 'text-[var(--dim)]'
          }`}
        >
          <MoreHorizontal className="w-4 h-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
