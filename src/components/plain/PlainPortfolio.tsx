import { ArrowLeft, ArrowUpRight, Printer } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';

interface PlainPortfolioProps {
  onExitPlain: () => void;
}

export function PlainPortfolio({ onExitPlain }: PlainPortfolioProps) {
  return (
    <div className="min-h-screen bg-[var(--void)] text-[var(--text)] print:bg-white print:text-black">
      <header className="border-b border-[var(--line)] bg-[var(--bg-bar)] print:bg-white print:border-gray-300 sticky top-0 z-20 no-print">
        <div className="max-w-4xl mx-auto px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={onExitPlain}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] rounded-[2px] font-semibold tracking-wider transition-colors"
          >
            <ArrowLeft size={13} />
            <span>ENTER SANCTUM OS</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="text-[var(--muted)] text-[11px]">/plain · semantic cv &amp; notes</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--gold)] rounded-[2px]"
            >
              <Printer size={13} className="text-[var(--gold)]" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10 space-y-10 text-sm">
        {/* Identity */}
        <section className="border-b border-[var(--line)] print:border-gray-300 pb-6 space-y-2.5">
          <div className="text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] print:text-gray-500">
            CURRICULUM VITAE // {PROFILE.host}
          </div>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight">
            {PROFILE.name} ({PROFILE.handle})
          </h1>
          <p className="text-[var(--gold)] print:text-gray-700 font-medium text-xs uppercase tracking-wider">
            {PROFILE.tagline}
          </p>
          <p className="font-editorial text-[var(--text)]/85 print:text-gray-800 leading-relaxed max-w-3xl">
            {PROFILE.summary}
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="text-[var(--neon)] print:text-black underline underline-offset-4"
            >
              {PROFILE.links.email}
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--neon)] print:text-black underline underline-offset-4"
            >
              github.com/gsthong
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--neon)] print:text-black underline underline-offset-4"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
            01 // Education
          </h2>
          {PROFILE.education.map((e) => (
            <div key={e.institution} className="flex flex-wrap justify-between gap-2 text-xs">
              <div>
                <strong className="text-sm font-editorial">{e.institution}</strong> — {e.degree} (
                {e.detail})
              </div>
              <span className="text-[var(--dim)] print:text-gray-600 tabular-nums">{e.period}</span>
            </div>
          ))}
        </section>

        {/* Research */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
            02 // Research Experience &amp; Publications
          </h2>
          <div className="space-y-4">
            {PROFILE.research.map((r) => (
              <div
                key={r.id}
                className="space-y-1 text-xs border-l-2 border-[var(--line-strong)] print:border-gray-300 pl-3"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-sm font-editorial">
                    {r.venue} — {r.role}
                  </strong>
                  <span className="text-[var(--ok)] print:text-gray-700">[{r.status}]</span>
                </div>
                <div className="font-medium text-[var(--text)] print:text-black">{r.title}</div>
                <p className="text-[var(--dim)] print:text-gray-700 leading-relaxed">{r.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
            03 // Selected Projects ({PROJECTS.length})
          </h2>
          <div className="space-y-3">
            {PROJECTS.map((p) => (
              <article
                key={p.id}
                className="print-surface border border-[var(--line)] print:border-gray-300 bg-[var(--bg-panel)] print:bg-white rounded-[2px] p-4 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-editorial font-semibold text-sm">{p.title}</h3>
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--neon)] print:text-black underline underline-offset-4"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
                <div className="text-[var(--ok)] print:text-gray-700">
                  [{p.status}] {p.metricValue}
                </div>
                <p className="font-editorial leading-relaxed text-[var(--text)]/85 print:text-gray-800">
                  {p.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Field Notes / Blog */}
        <section className="space-y-4">
          <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
            04 // Technical Field Notes ({BLOG_POSTS.length})
          </h2>
          <div className="space-y-4">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="print-surface border border-[var(--line)] print:border-gray-300 bg-[var(--bg-panel)] print:bg-white rounded-[2px] p-4 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap justify-between gap-2 text-[var(--dim)] print:text-gray-600">
                  <span>
                    {post.date} · {post.readTime}
                  </span>
                  {post.repoUrl && (
                    <a
                      href={post.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--neon)] print:text-black underline underline-offset-4"
                    >
                      {post.repoLabel}
                    </a>
                  )}
                </div>
                <h3 className="font-editorial font-semibold text-base">{post.title}</h3>
                <p className="font-editorial text-[var(--text)]/85 print:text-gray-800 leading-relaxed">
                  {post.summary}
                </p>
                {post.sections.map((s) => (
                  <div key={s.heading} className="pt-1 space-y-1">
                    <div className="font-semibold text-[var(--gold)] print:text-black">
                      {s.heading}
                    </div>
                    {s.paragraphs.map((para, i) => (
                      <p
                        key={i}
                        className="font-editorial text-[var(--text)]/80 print:text-gray-700 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        {/* Awards & Skills */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="space-y-2">
            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
              05 // Honors &amp; Leadership
            </h2>
            {PROFILE.awards.map((a) => (
              <div key={a.title}>
                <strong className="text-[var(--neon)] print:text-black">[{a.year}]</strong>{' '}
                {a.title}
              </div>
            ))}
            {PROFILE.leadership.map((l) => (
              <div key={l.role} className="pt-1 text-[var(--dim)] print:text-gray-700">
                <strong className="text-[var(--text)] print:text-black">{l.role}</strong>,{' '}
                {l.organization} ({l.period}) — {l.detail}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--gold)] print:text-black border-b border-[var(--line)] print:border-gray-300 pb-1.5">
              06 // Technical Skills
            </h2>
            {PROFILE.skills.map((g) => (
              <div key={g.label} className="leading-relaxed">
                <strong className="text-[var(--text)] print:text-black">{g.label}:</strong>{' '}
                <span className="text-[var(--dim)] print:text-gray-700">{g.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
