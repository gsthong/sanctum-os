import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatBytes, getNodeAt, listDirDetailed } from '../../data/vfs';
import { useOsStore } from '../../store/osStore';

function parentOf(absPath: string): string {
  if (absPath === '/' || !absPath) return '/';
  const parts = absPath.split('/').filter(Boolean);
  parts.pop();
  return '/' + parts.join('/');
}

function joinPath(dir: string, name: string): string {
  return dir === '/' ? `/${name}` : `${dir}/${name}`;
}

export function FilesApp() {
  const openApp = useOsStore((s) => s.openApp);

  const [currentDir, setCurrentDir] = useState('/home/hexx');
  const [selectedName, setSelectedName] = useState('about.md');
  const [showHidden, setShowHidden] = useState(false);

  const parentDir = parentOf(currentDir);
  const currentDirName = currentDir.split('/').filter(Boolean).pop() ?? '/';

  const parentEntries = useMemo(
    () => (currentDir === '/' ? [] : listDirDetailed(parentDir, showHidden)),
    [currentDir, parentDir, showHidden]
  );

  const currentEntries = useMemo(
    () => listDirDetailed(currentDir, showHidden),
    [currentDir, showHidden]
  );

  // Keep selection valid when changing directories or toggling hidden files
  useEffect(() => {
    if (currentEntries.length === 0) {
      setSelectedName('');
      return;
    }
    if (!currentEntries.some((e) => e.name === selectedName)) {
      setSelectedName(currentEntries[0].name);
    }
  }, [currentEntries, selectedName]);

  const selectedIdx = Math.max(
    0,
    currentEntries.findIndex((e) => e.name === selectedName)
  );
  const selectedEntry = currentEntries[selectedIdx] ?? null;
  const selectedFullPath = selectedEntry ? joinPath(currentDir, selectedEntry.name) : currentDir;
  const previewNode = selectedEntry ? getNodeAt(selectedFullPath) : null;
  const previewDirChildren = useMemo(
    () => (previewNode?.type === 'dir' ? listDirDetailed(selectedFullPath, showHidden) : []),
    [previewNode, selectedFullPath, showHidden]
  );

  const enterSelected = () => {
    if (!selectedEntry) return;
    if (selectedEntry.type === 'dir') {
      const nextDir = joinPath(currentDir, selectedEntry.name);
      const nextChildren = listDirDetailed(nextDir, showHidden);
      setCurrentDir(nextDir);
      setSelectedName(nextChildren[0]?.name ?? '');
    } else if (previewNode?.type === 'file' && previewNode.appLink) {
      const link = previewNode.appLink;
      if (link.appId === 'blog') openApp('blog', { blogSlug: link.itemId });
      else if (link.appId === 'litany') openApp('litany', { projectId: link.itemId });
      else openApp(link.appId);
    }
  };

  const goParent = () => {
    if (currentDir === '/' || currentDir === '/home') return;
    const prevName = currentDirName;
    const nextDir = parentDir;
    setCurrentDir(nextDir);
    setSelectedName(prevName);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'j' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentEntries.length === 0) return;
      const next = Math.min(currentEntries.length - 1, selectedIdx + 1);
      setSelectedName(currentEntries[next].name);
    } else if (e.key === 'k' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentEntries.length === 0) return;
      const next = Math.max(0, selectedIdx - 1);
      setSelectedName(currentEntries[next].name);
    } else if (e.key === 'h' || e.key === 'ArrowLeft') {
      e.preventDefault();
      goParent();
    } else if (e.key === 'l' || e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      enterSelected();
    } else if (e.key === '.') {
      e.preventDefault();
      setShowHidden((v) => !v);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Yazi 3-pane virtual file manager"
      className="h-full flex flex-col bg-[var(--bg-code)] text-[var(--text)] font-mono-tech text-[11px] overflow-hidden focus:outline-none"
    >
      {/* Top Yazi Header Strip */}
      <div className="px-3 py-1.5 border-b border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-2 shrink-0 text-[10px]">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[var(--gold)] font-semibold shrink-0">hexx@arch:</span>
          <span className="text-[var(--neon)] truncate">{currentDir}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {currentDir !== '/home' && currentDir !== '/' && (
            <button
              type="button"
              onClick={goParent}
              className="px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)] cursor-pointer"
            >
              ../
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowHidden((v) => !v)}
            className={`px-1.5 py-0.5 rounded-[2px] border cursor-pointer ${
              showHidden
                ? 'border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)]'
                : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            .dotfiles: {showHidden ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* 3-Column Yazi Miller Panes (18% | 32% | 50%) */}
      <div className="flex-1 min-h-0 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)] overflow-hidden">
        {/* Pane 1: Parent Directory (18%) */}
        <div className="hidden sm:flex sm:w-[19%] shrink-0 flex-col bg-[var(--bg-panel)] overflow-hidden">
          <div className="px-2 py-1 border-b border-[var(--line)] text-[9px] text-[var(--muted)] uppercase tracking-wider truncate">
            {parentDir}
          </div>
          <div className="flex-1 overflow-y-auto sanctum-scroll p-1 space-y-0.5">
            {parentEntries.map((entry) => {
              const isActiveParent = entry.name === currentDirName;
              return (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => {
                    if (entry.type === 'dir') {
                      const target = joinPath(parentDir, entry.name);
                      setCurrentDir(target);
                      setSelectedName(listDirDetailed(target, showHidden)[0]?.name ?? '');
                    }
                  }}
                  className={`w-full text-left px-2 py-1 rounded-[2px] truncate cursor-pointer transition-colors ${
                    isActiveParent
                      ? 'bg-[var(--surface-2)] text-[var(--gold)] font-semibold'
                      : 'text-[var(--muted)] hover:text-[var(--dim)] hover:bg-[var(--surface)]'
                  }`}
                >
                  {entry.name}
                  {entry.type === 'dir' ? '/' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pane 2: Current Directory (32%) */}
        <div className="sm:w-[32%] max-h-[38%] sm:max-h-none shrink-0 flex flex-col bg-[var(--surface)] overflow-hidden">
          <div className="px-2.5 py-1 border-b border-[var(--line)] flex items-center justify-between text-[9px] text-[var(--muted)] uppercase tracking-wider">
            <span>CURRENT</span>
            <span className="tabular-nums">{currentEntries.length} items</span>
          </div>
          <div className="flex-1 overflow-y-auto sanctum-scroll p-1 space-y-0.5">
            {currentEntries.map((entry) => {
              const selected = entry.name === selectedName;
              return (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => setSelectedName(entry.name)}
                  onDoubleClick={() => {
                    setSelectedName(entry.name);
                    if (entry.type === 'dir') {
                      const nextDir = joinPath(currentDir, entry.name);
                      setCurrentDir(nextDir);
                      setSelectedName(listDirDetailed(nextDir, showHidden)[0]?.name ?? '');
                    } else if (entry.appLink) {
                      if (entry.appLink.appId === 'blog')
                        openApp('blog', { blogSlug: entry.appLink.itemId });
                      else if (entry.appLink.appId === 'litany')
                        openApp('litany', { projectId: entry.appLink.itemId });
                      else openApp(entry.appLink.appId);
                    }
                  }}
                  className={`w-full text-left px-2 py-1 rounded-[2px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[var(--surface-3)] border-l-2 border-l-[var(--gold)] text-[var(--text)] font-medium'
                      : 'border-l-2 border-l-transparent text-[var(--dim)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="truncate">
                    <span
                      className={
                        entry.type === 'dir'
                          ? 'text-[var(--neon)] mr-1.5'
                          : 'text-[var(--muted)] mr-1.5'
                      }
                    >
                      {entry.type === 'dir' ? 'd' : '-'}
                    </span>
                    <span className={entry.type === 'dir' ? 'text-[var(--neon)]' : ''}>
                      {entry.name}
                      {entry.type === 'dir' ? '/' : ''}
                    </span>
                  </span>
                  <span className="text-[9.5px] text-[var(--muted)] tabular-nums shrink-0">
                    {entry.type === 'dir' ? `${entry.childCount ?? 0}` : formatBytes(entry.size)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pane 3: Live Preview (49%) */}
        <div className="flex-1 min-w-0 flex flex-col bg-[var(--bg-code)] overflow-hidden">
          <div className="px-3 py-1 border-b border-[var(--line)] bg-[var(--bg-panel)] flex items-center justify-between gap-2 text-[10px]">
            <span className="text-[var(--dim)] truncate">{selectedFullPath}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              {selectedEntry?.type === 'dir' && (
                <button
                  type="button"
                  onClick={enterSelected}
                  className="px-2 py-0.5 rounded-[2px] border border-[var(--line-strong)] text-[var(--neon)] hover:border-[var(--neon)] cursor-pointer"
                >
                  enter →
                </button>
              )}
              {previewNode?.type === 'file' && previewNode.appLink && (
                <button
                  type="button"
                  onClick={enterSelected}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] cursor-pointer transition-colors"
                >
                  <span>open in {previewNode.appLink.appId}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto sanctum-scroll p-3">
            {previewNode?.type === 'file' ? (
              <div className="space-y-0.5 text-[11px] leading-relaxed">
                {previewNode.content.split('\n').map((line, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="w-6 text-right text-[var(--muted)] select-none tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <span
                      className={`whitespace-pre-wrap break-words flex-1 min-w-0 ${
                        line.startsWith('#')
                          ? 'text-[var(--gold)] font-semibold'
                          : line.startsWith('  -') || line.startsWith('- ')
                            ? 'text-[var(--neon)]'
                            : 'text-[var(--text)]'
                      }`}
                    >
                      {line || ' '}
                    </span>
                  </div>
                ))}
              </div>
            ) : previewNode?.type === 'dir' ? (
              <div className="space-y-1 text-[11px]">
                <div className="text-[10px] text-[var(--muted)] pb-1 border-b border-[var(--line)]">
                  DIRECTORY PREVIEW ({previewDirChildren.length} entries)
                </div>
                {previewDirChildren.map((child) => (
                  <div
                    key={child.name}
                    className="flex items-center justify-between gap-2 py-0.5"
                  >
                    <span
                      className={
                        child.type === 'dir' ? 'text-[var(--neon)]' : 'text-[var(--dim)]'
                      }
                    >
                      {child.name}
                      {child.type === 'dir' ? '/' : ''}
                    </span>
                    <span className="text-[10px] text-[var(--muted)] tabular-nums">
                      {child.type === 'dir'
                        ? `${child.childCount ?? 0} itm`
                        : formatBytes(child.size)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-[var(--muted)]">Empty directory.</div>
            )}
          </div>
        </div>
      </div>

      {/* Authentic Yazi Bottom Mode & Statusline */}
      <div className="px-2.5 py-1 border-t border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-2 text-[10px] shrink-0 tabular-nums">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-1.5 py-0.5 rounded-[1px] bg-[var(--gold)] text-[var(--void)] font-bold">
            NOR
          </span>
          <span className="text-[var(--dim)] truncate">{selectedFullPath}</span>
          {selectedEntry && (
            <span className="hidden md:inline text-[var(--muted)]">
              {selectedEntry.permissions} · {selectedEntry.mtime}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-[var(--muted)]">
          <span className="text-[var(--text)]">
            {currentEntries.length ? `${selectedIdx + 1}/${currentEntries.length}` : '0/0'}
          </span>
          <span>│</span>
          <span className="hidden sm:inline">j/k nav · h/l dir · . hidden · ↵ open</span>
        </div>
      </div>
    </div>
  );
}
