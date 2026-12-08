import { ArrowLeft, ArrowUpRight, Printer } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';

interface PlainPortfolioProps {
  onExitPlain: () => void;
}

export function PlainPortfolio({ onExitPlain }: PlainPortfolioProps) {
  return (
    <div className="min-h-screen bg-[#07090F] text-[#E8E6DF] print:bg-white print:text-black">
      <header className="border-b border-[#1E2230] bg-[#04050A] print:bg-white print:border-gray-300 sticky top-0 z-20 no-print">
        <div className="max-w-4xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={onExitPlain}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#C8A04C]/60 bg-[#C8A04C]/10 text-[#C8A04C] hover:bg-[#C8A04C] hover:text-[#04050A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ENTER SANCTUM OS</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[#7E8496]">/plain · accessible semantic view</span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#2E3448] hover:border-[#C8A04C] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#C8A04C]" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10 space-y-10 text-sm">
        {/* Identity */}
        <section className="border-b border-[#1E2230] print:border-gray-300 pb-6 space-y-2">
          <h1 className="font-editorial text-3xl tracking-wide">{PROFILE.name} (Hexx)</h1>
          <p className="text-[#C8A04C] print:text-gray-700 font-medium">{PROFILE.tagline}</p>
          <p className="text-[#E8E6DF]/85 print:text-gray-800 leading-relaxed max-w-3xl">
            {PROFILE.summary}
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs">
            <a href={`mailto:${PROFILE.links.email}`} className="text-[#00E5FF] print:text-black underline">
              {PROFILE.links.email}
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#00E5FF] print:text-black underline"
            >
              github.com/gsthong
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[#00E5FF] print:text-black underline"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
            Education
          </h2>
          {PROFILE.education.map((e) => (
            <div key={e.institution} className="flex flex-wrap justify-between gap-2 text-xs">
              <div>
                <strong className="text-sm">{e.institution}</strong> — {e.degree} ({e.detail})
              </div>
              <span className="text-[#7E8496] print:text-gray-600">{e.period}</span>
            </div>
          ))}
        </section>

        {/* Research */}
        <section className="space-y-3">
          <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
            Research Experience &amp; Publications
          </h2>
          <div className="space-y-4">
            {PROFILE.research.map((r) => (
              <div key={r.id} className="space-y-1 text-xs">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-sm">{r.venue} — {r.role}</strong>
                  <span className="text-[#34F5A0] print:text-gray-700">[{r.status}]</span>
                </div>
                <div className="font-medium">{r.title}</div>
                <p className="text-[#7E8496] print:text-gray-700 leading-relaxed">{r.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
            Selected Projects ({PROJECTS.length})
          </h2>
          <div className="space-y-4">
            {PROJECTS.map((p) => (
              <article
                key={p.id}
                className="border border-[#1E2230] print:border-gray-300 bg-[#0A0C12] print:bg-white p-4 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm">{p.title}</h3>
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#00E5FF] print:text-black underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <div className="text-[#34F5A0] print:text-gray-700">
                  [{p.status}] {p.metricValue}
                </div>
                <p className="leading-relaxed text-[#E8E6DF]/85 print:text-gray-800">{p.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Field Notes / Blog */}
        <section className="space-y-4">
          <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
            Technical Field Notes (Blog)
          </h2>
          <div className="space-y-5">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="border border-[#1E2230] print:border-gray-300 bg-[#0A0C12] print:bg-white p-4 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap justify-between gap-2 text-[#7E8496] print:text-gray-600">
                  <span>{post.date} · {post.readTime}</span>
                  {post.repoUrl && (
                    <a
                      href={post.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#00E5FF] print:text-black underline"
                    >
                      {post.repoLabel}
                    </a>
                  )}
                </div>
                <h3 className="font-editorial text-base">{post.title}</h3>
                <p className="text-[#E8E6DF]/85 print:text-gray-800 leading-relaxed">{post.summary}</p>
                {post.sections.map((s) => (
                  <div key={s.heading} className="pt-1 space-y-1">
                    <div className="font-semibold text-[#C8A04C] print:text-black">{s.heading}</div>
                    {s.paragraphs.map((para, i) => (
                      <p key={i} className="text-[#E8E6DF]/80 print:text-gray-700 leading-relaxed">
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
            <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
              Honors &amp; Leadership
            </h2>
            {PROFILE.awards.map((a) => (
              <div key={a.title}>
                <strong>[{a.year}]</strong> {a.title}
              </div>
            ))}
            {PROFILE.leadership.map((l) => (
              <div key={l.role} className="pt-1">
                <strong>{l.role}</strong>, {l.organization} ({l.period}) — {l.detail}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial text-lg text-[#C8A04C] print:text-black border-b border-[#1E2230] print:border-gray-300 pb-1.5">
              Technical Skills
            </h2>
            {PROFILE.skills.map((g) => (
              <div key={g.label}>
                <strong>{g.label}:</strong> {g.items.join(', ')}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
