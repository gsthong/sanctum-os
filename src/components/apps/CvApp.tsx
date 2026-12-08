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
    <div className="h-full flex flex-col bg-[var(--surface)]/80 overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--line)] bg-[#07090F] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <span className="text-[11px] text-[var(--gold)] tracking-wider">
          CURRICULUM VITAE // {PROFILE.name.toUpperCase()}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--line-strong)] text-[11px] text-[var(--text)] hover:border-[var(--gold)] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--gold)]" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={openPlain}
            className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[11px] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] cursor-pointer"
          >
            <span>Open /plain</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto sanctum-scroll p-5 md:p-6 space-y-5 text-xs">
        <header className="border-b border-[var(--line)] pb-3">
          <h1 className="font-editorial text-xl text-[var(--text)]">{PROFILE.name}</h1>
          <p className="text-[var(--gold)] mt-0.5">{PROFILE.tagline}</p>
          <p className="text-[11px] text-[var(--dim)] mt-1">
            {PROFILE.links.email} · github.com/gsthong · LinkedIn
          </p>
        </header>

        <section className="space-y-1.5">
          <h2 className="text-[11px] tracking-widest text-[var(--gold)] uppercase">Education</h2>
          {PROFILE.education.map((e) => (
            <div key={e.institution} className="flex flex-wrap justify-between gap-2">
              <div>
                <span className="font-semibold text-[var(--text)]">{e.institution}</span> — {e.degree} ({e.detail})
              </div>
              <span className="text-[var(--dim)]">{e.period}</span>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-[11px] tracking-widest text-[var(--gold)] uppercase">
            Research &amp; Publications
          </h2>
          {PROFILE.research.map((r) => (
            <div key={r.id}>
              <div className="font-semibold text-[var(--text)]">
                {r.venue} — {r.role}
              </div>
              <div className="text-[var(--dim)]">{r.title}</div>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-[11px] tracking-widest text-[var(--gold)] uppercase">
            Selected Projects
          </h2>
          {PROJECTS.slice(0, 6).map((p) => (
            <div key={p.id}>
              <div className="font-semibold text-[var(--text)]">
                {p.title} <span className="text-[var(--ok)] font-normal">({p.metricValue})</span>
              </div>
              <div className="text-[var(--dim)]">{p.summary}</div>
            </div>
          ))}
        </section>

        <section className="space-y-1.5">
          <h2 className="text-[11px] tracking-widest text-[var(--gold)] uppercase">
            Honors &amp; Leadership
          </h2>
          {PROFILE.awards.map((a) => (
            <div key={a.title} className="flex justify-between gap-2">
              <span className="text-[var(--text)]">{a.title}</span>
              <span className="text-[var(--gold)]">{a.year}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
