import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../../data/projects';
import { useOsStore } from '../../store/osStore';

const CATEGORIES: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: `ALL (${PROJECTS.length})` },
  { id: 'agentic-ai', label: 'AGENTIC AI' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'systems', label: 'SYSTEMS' },
  { id: 'data-mining', label: 'ANALYTICS' },
];

export function ProjectsApp() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const activeProjectId = useOsStore((s) => s.activeProjectId);
  const setActiveProjectId = useOsStore((s) => s.setActiveProjectId);
  const openApp = useOsStore((s) => s.openApp);

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (activeProjectId) setCategory('all');
  }, [activeProjectId]);

  useEffect(() => {
    if (!activeProjectId || category !== 'all') return;
    const timer = requestAnimationFrame(() =>
      cardRefs.current[activeProjectId]?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      })
    );
    return () => cancelAnimationFrame(timer);
  }, [activeProjectId, category]);

  const list = category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const jumpTo = (id: string) => {
    setActiveProjectId(id);
    cardRefs.current[id]?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="h-full flex flex-col bg-[var(--surface)] text-[var(--text)] font-mono-tech overflow-hidden">
      {/* Filter & Count Header */}
      <div className="px-3.5 py-2 border-b border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setActiveProjectId(null);
                }}
                className={`px-2 py-1 rounded-[2px] text-[10px] tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)] font-semibold'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--line-strong)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-[var(--muted)] tabular-nums">
          /home/hexx/litany · {list.length}/{PROJECTS.length}
        </span>
      </div>

      {/* Dense Scannable Index Strip */}
      <div className="px-3.5 py-1.5 border-b border-[var(--line)] bg-[var(--bg-code)] flex items-center gap-1.5 overflow-x-auto sanctum-scroll shrink-0">
        <span className="text-[9px] text-[var(--muted)] tracking-widest uppercase shrink-0 mr-1">
          IDX
        </span>
        {list.map((proj, i) => {
          const isCurrent = activeProjectId === proj.id;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => jumpTo(proj.id)}
              className={`px-1.5 py-0.5 rounded-[2px] border text-[10px] shrink-0 transition-colors cursor-pointer ${
                isCurrent
                  ? 'border-[var(--neon)] bg-[var(--neon-soft)] text-[var(--neon)]'
                  : 'border-[var(--line)] text-[var(--dim)] hover:text-[var(--text)] hover:border-[var(--line-strong)]'
              }`}
            >
              <span className="text-[var(--muted)] mr-1">0{i + 1}</span>
              {proj.id}
            </button>
          );
        })}
      </div>

      {/* Project Dossier Cards */}
      <div className="flex-1 overflow-y-auto sanctum-scroll p-3.5 space-y-3">
        {list.map((proj, idx) => {
          const highlighted = activeProjectId === proj.id;
          const indexNum = String(idx + 1).padStart(2, '0');
          return (
            <article
              key={proj.id}
              ref={(el) => {
                cardRefs.current[proj.id] = el;
              }}
              className={`border rounded-[2px] bg-[var(--bg-panel)] p-3.5 transition-colors ${
                highlighted
                  ? 'border-[var(--neon)] border-l-2 border-l-[var(--neon)]'
                  : 'border-[var(--line-strong)] hover:border-[var(--border-active)]'
              }`}
            >
              {/* Title + Action Row */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[10px]">
                    <span className="text-[var(--muted)] tabular-nums">{indexNum}</span>
                    <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--warn)]/60 text-[var(--warn)] tracking-wider font-semibold">
                      {proj.status}
                    </span>
                    <span className="text-[var(--dim)] tabular-nums">{proj.year}</span>
                    <span className="text-[var(--muted)] uppercase">{proj.category}</span>
                  </div>
                  <h2 className="font-editorial text-sm md:text-[15px] font-semibold text-[var(--text)] mt-1.5 leading-snug">
                    {proj.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {proj.blogSlug && (
                    <button
                      type="button"
                      onClick={() => openApp('blog', { blogSlug: proj.blogSlug })}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] text-[10px] text-[var(--gold)] hover:border-[var(--border-active)] cursor-pointer transition-colors"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>NOTE</span>
                    </button>
                  )}
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-[2px] border border-[var(--neon)]/60 bg-[var(--neon-soft)] text-[10px] text-[var(--neon)] hover:bg-[var(--neon)] hover:text-[var(--void)] transition-colors"
                    >
                      <span>REPO</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed mt-2">
                {proj.summary}
              </p>

              {/* Tabular Telemetry Metric Bar */}
              <div className="mt-3 border border-[var(--line)] bg-[var(--bg-code)] p-2.5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <span className="text-[var(--warn)] tracking-wider uppercase">
                    {proj.metricLabel}
                  </span>
                  <span className="text-[var(--ok)] font-medium">{proj.metricValue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[var(--surface-3)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--neon)]"
                      style={{ width: `${proj.metricPercent}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-[var(--muted)] tabular-nums w-8 text-right">
                    {proj.metricPercent}%
                  </span>
                </div>
              </div>

              {/* Technical Highlights */}
              <ul className="mt-2.5 space-y-1 text-[11px] text-[var(--dim)]">
                {proj.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[var(--gold)] shrink-0">›</span>
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

              {/* Crisp +tag Chips */}
              <div className="mt-3 pt-2 border-t border-[var(--line)] flex flex-wrap gap-1">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg-code)] text-[var(--dim)]"
                  >
                    +{tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
