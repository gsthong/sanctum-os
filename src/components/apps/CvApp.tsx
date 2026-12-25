import { ArrowUpRight, Printer } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';

export function CvApp() {
  const openPlain = () => {
    const baseRoot = import.meta.env.BASE_URL.replace(/\/+$/, '');
    window.history.pushState({}, '', `${baseRoot}/plain`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="h-full flex flex-col bg-[var(--surface)] text-[var(--text)] font-mono-tech overflow-hidden">
      {/* Top Action Toolbar */}
      <div className="no-print px-3.5 py-2 border-b border-[var(--line)] bg-[var(--bg-panel)] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <span className="text-[10px] text-[var(--gold)] tracking-[0.16em] uppercase font-semibold">
          CV // {PROFILE.name}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] border border-[var(--line-strong)] bg-[var(--surface)] text-[10px] text-[var(--text)] hover:border-[var(--border-active)] cursor-pointer transition-colors"
          >
            <Printer className="w-3 h-3 text-[var(--gold)]" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={openPlain}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[10px] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] cursor-pointer transition-colors"
          >
            <span>Open /plain</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Printable Typographic CV Document */}
      <div className="print-surface flex-1 overflow-y-auto sanctum-scroll p-5 md:p-6 space-y-5 text-xs">
        <header className="border-b border-[var(--line-strong)] pb-3.5 space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-editorial text-xl md:text-2xl font-semibold tracking-tight text-[var(--text)]">
              {PROFILE.name}
            </h1>
            <span className="text-[10px] text-[var(--muted)]">HCMC, Vietnam · IELTS 7.0</span>
          </div>
          <p className="text-xs text-[var(--gold)]">{PROFILE.tagline}</p>
          <p className="text-[11px] text-[var(--dim)] flex flex-wrap gap-x-3 gap-y-0.5 pt-0.5">
            <span>{PROFILE.links.email}</span>
            <span>github.com/gsthong</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--neon)] hover:underline"
            >
              LinkedIn
            </a>
          </p>
        </header>

        {/* Education */}
        <section className="space-y-2">
          <h2 className="text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase font-semibold border-b border-[var(--line)] pb-1">
            01 // Education
          </h2>
          <div className="space-y-2">
            {PROFILE.education.map((e) => (
              <div key={e.institution} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-editorial font-semibold text-[var(--text)]">
                    {e.institution}
                  </span>
                  <span className="text-[var(--dim)]"> — {e.degree}</span>
                  <div className="text-[11px] text-[var(--ok)]">{e.detail}</div>
                </div>
                <span className="text-[10px] text-[var(--muted)] tabular-nums">{e.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Research & Publications */}
        <section className="space-y-2">
          <h2 className="text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase font-semibold border-b border-[var(--line)] pb-1">
            02 // Research &amp; Publications
          </h2>
          <div className="space-y-2.5">
            {PROFILE.research.map((r) => (
              <div key={r.id} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-editorial font-semibold text-[var(--text)]">{r.title}</span>
                  <span className="text-[10px] text-[var(--neon)] shrink-0">{r.venue}</span>
                </div>
                <div className="text-[11px] text-[var(--dim)]">
                  {r.role}
                  {r.collaborators ? ` · ${r.collaborators}` : ''}
                  {r.location ? ` · ${r.location}` : ''}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-2">
          <h2 className="text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase font-semibold border-b border-[var(--line)] pb-1">
            03 // Selected Engineering &amp; Research Projects
          </h2>
          <div className="space-y-2.5">
            {PROJECTS.slice(0, 6).map((p) => (
              <div key={p.id} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-editorial font-semibold text-[var(--text)]">{p.title}</span>
                  <span className="text-[10px] text-[var(--ok)] shrink-0">{p.metricValue}</span>
                </div>
                <p className="font-editorial text-[11.5px] text-[var(--dim)] leading-relaxed">
                  {p.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section className="space-y-1.5">
          <h2 className="text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase font-semibold border-b border-[var(--line)] pb-1">
            04 // Technical Stack
          </h2>
          <div className="space-y-1 text-[11px]">
            {PROFILE.skills.map((group) => (
              <div key={group.label} className="flex flex-col sm:flex-row sm:gap-3">
                <span className="sm:w-36 shrink-0 text-[var(--gold)]">{group.label}</span>
                <span className="text-[var(--dim)]">{group.items.join(' · ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Honors & Leadership */}
        <section className="space-y-1.5">
          <h2 className="text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase font-semibold border-b border-[var(--line)] pb-1">
            05 // Honors &amp; Leadership
          </h2>
          <div className="space-y-1 text-[11px]">
            {PROFILE.awards.map((a) => (
              <div key={a.title} className="flex items-baseline justify-between gap-2">
                <span className="text-[var(--text)]">{a.title}</span>
                <span className="text-[var(--gold)] tabular-nums shrink-0">{a.year}</span>
              </div>
            ))}
            {PROFILE.leadership.map((l) => (
              <div key={l.role} className="flex items-baseline justify-between gap-2">
                <span className="text-[var(--dim)]">
                  {l.role} — {l.organization}
                </span>
                <span className="text-[var(--muted)] tabular-nums shrink-0">{l.period}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
