import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../../data/projects';
import { useOsStore } from '../../store/osStore';

const CATEGORIES: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'ALL (9)' },
  { id: 'agentic-ai', label: 'AGENTIC AI' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'systems', label: 'SYSTEMS / PHYS' },
  { id: 'data-mining', label: 'ANALYTICS' },
];

export function ProjectsApp() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const activeProjectId = useOsStore((s) => s.activeProjectId);
  const setActiveProjectId = useOsStore((s) => s.setActiveProjectId);
  const openApp = useOsStore((s) => s.openApp);

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (activeProjectId && cardRefs.current[activeProjectId]) {
      setCategory('all');
      cardRefs.current[activeProjectId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeProjectId]);

  const list =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <div className="h-full flex flex-col bg-[var(--surface)]/75 overflow-hidden">
      {/* Filter Header */}
      <div className="px-4 py-2.5 border-b border-[var(--line)] bg-[#07090F] flex flex-wrap items-center justify-between gap-2 shrink-0">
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
                className={`px-2 py-1 text-[10px] tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--gold)] font-semibold'
                    : 'border-[var(--line)] text-[var(--dim)] hover:text-[var(--text)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-[var(--dim)]">LITANY // GITHUB + CV</span>
      </div>

      {/* Vertical Project List */}
      <div className="flex-1 overflow-y-auto sanctum-scroll p-4 space-y-4">
        {list.map((proj) => {
          const highlighted = activeProjectId === proj.id;
          return (
            <article
              key={proj.id}
              ref={(el) => {
                cardRefs.current[proj.id] = el;
              }}
              className={`border bg-[#07090F] p-4 transition-colors ${
                highlighted
                  ? 'border-[var(--neon)]'
                  : 'border-[var(--line-strong)] hover:border-[var(--gold)]/60'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 border border-[var(--warn)]/60 text-[var(--warn)] tracking-wider font-semibold">
                      {proj.status}
                    </span>
                    <span className="text-[10px] text-[var(--dim)]">{proj.year}</span>
                  </div>
                  <h2 className="font-editorial text-sm md:text-base text-[var(--text)] mt-1.5">
                    {proj.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {proj.blogSlug && (
                    <button
                      type="button"
                      onClick={() => openApp('blog', { blogSlug: proj.blogSlug })}
                      className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--line-strong)] text-[10px] text-[var(--gold)] hover:border-[var(--gold)] cursor-pointer"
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
                      className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--neon)]/50 bg-[var(--neon-soft)] text-[10px] text-[var(--neon)] hover:bg-[var(--neon)] hover:text-[#04050A] transition-colors"
                    >
                      <span>REPO</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-xs text-[var(--text)]/85 leading-relaxed mt-2.5">{proj.summary}</p>

              {/* NERV / TS.AI.OS1 Horizontal Metric Bar */}
              <div className="mt-3 border border-[var(--line)] bg-[#04050A] p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] mb-1.5">
                  <span className="text-[var(--warn)] tracking-wider">{proj.metricLabel}</span>
                  <span className="text-[var(--ok)] font-medium">{proj.metricValue}</span>
                </div>
                <div className="h-1.5 w-full bg-[var(--line)] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--ok)]"
                    style={{ width: `${proj.metricPercent}%` }}
                  />
                </div>
              </div>

              {/* Highlights */}
              <ul className="mt-3 space-y-1 text-[11px] text-[var(--dim)]">
                {proj.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[var(--gold)] shrink-0">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* +tag chips (ref1 inspiration) */}
              <div className="mt-3 pt-2.5 border-t border-[var(--line)] flex flex-wrap gap-1.5">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-1.5 py-0.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--dim)]"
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
