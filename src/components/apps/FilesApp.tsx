import { useState } from 'react';
import { ArrowUpRight, FileText, Folder } from 'lucide-react';
import { getNodeAt, listDir } from '../../data/vfs';
import { useOsStore } from '../../store/osStore';

export function FilesApp() {
  const [currentDir, setCurrentDir] = useState('/home/hexx');
  const [selectedFile, setSelectedFile] = useState('/home/hexx/about.md');
  const openApp = useOsStore((s) => s.openApp);

  const entries = listDir(currentDir, false);
  const previewNode = getNodeAt(selectedFile);

  const goParent = () => {
    if (currentDir === '/home/hexx') return;
    const parts = currentDir.split('/').filter(Boolean);
    parts.pop();
    setCurrentDir('/' + parts.join('/'));
  };

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[#05070C] text-xs overflow-hidden">
      {/* Left Directory Listing */}
      <div className="sm:w-64 shrink-0 border-b sm:border-b-0 sm:border-r border-[var(--line)] bg-[#07090F] flex flex-col overflow-hidden">
        <div className="px-3 py-2 border-b border-[var(--line)] flex items-center justify-between text-[11px]">
          <span className="text-[var(--gold)] truncate">{currentDir}</span>
          {currentDir !== '/home/hexx' && (
            <button
              type="button"
              onClick={goParent}
              className="px-1.5 py-0.5 border border-[var(--line-strong)] text-[10px] text-[var(--dim)] hover:text-[var(--text)] cursor-pointer"
            >
              ..
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto sanctum-scroll p-1.5 space-y-0.5">
          {entries.map((entry) => {
            const fullPath = `${currentDir}/${entry.name}`;
            const active = selectedFile === fullPath;
            return (
              <button
                key={entry.name}
                type="button"
                onClick={() => {
                  if (entry.type === 'dir') {
                    setCurrentDir(fullPath);
                    const firstChild = listDir(fullPath, false)[0];
                    if (firstChild && firstChild.type === 'file') {
                      setSelectedFile(`${fullPath}/${firstChild.name}`);
                    }
                  } else {
                    setSelectedFile(fullPath);
                  }
                }}
                className={`w-full text-left px-2.5 py-1.5 flex items-center gap-2 border cursor-pointer transition-colors ${
                  active
                    ? 'border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--text)]'
                    : 'border-transparent text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
                }`}
              >
                {entry.type === 'dir' ? (
                  <Folder className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-[var(--neon)] shrink-0" />
                )}
                <span className="truncate">
                  {entry.name}
                  {entry.type === 'dir' ? '/' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right File Preview */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <div className="px-4 py-2 border-b border-[var(--line)] bg-[#080A10] flex items-center justify-between gap-2">
          <span className="text-[11px] text-[var(--dim)] truncate">{selectedFile}</span>
          {previewNode?.type === 'file' && previewNode.appLink && (
            <button
              type="button"
              onClick={() => {
                const link = previewNode.appLink!;
                if (link.appId === 'blog') openApp('blog', { blogSlug: link.itemId });
                else if (link.appId === 'litany') openApp('litany', { projectId: link.itemId });
                else openApp(link.appId);
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--gold)]/60 text-[10px] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] cursor-pointer shrink-0"
            >
              <span>Open in {previewNode.appLink.appId}</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto sanctum-scroll p-4">
          {previewNode?.type === 'file' ? (
            <pre className="whitespace-pre-wrap break-words text-xs leading-relaxed text-[var(--text)]/90 font-mono-tech">
              {previewNode.content}
            </pre>
          ) : (
            <p className="text-[var(--dim)]">Select a file to preview its virtual contents.</p>
          )}
        </div>
      </div>
    </div>
  );
}
