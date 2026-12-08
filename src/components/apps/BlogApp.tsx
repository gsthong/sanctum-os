import { ArrowUpRight, Clock } from 'lucide-react';
import { WINGED_ARCH_ASCII } from '../../data/asciiArt';
import { BLOG_POSTS } from '../../data/blog';
import { useOsStore } from '../../store/osStore';

export function BlogApp() {
  const activeBlogSlug = useOsStore((s) => s.activeBlogSlug);
  const setActiveBlogSlug = useOsStore((s) => s.setActiveBlogSlug);

  const activePost = BLOG_POSTS.find((p) => p.slug === activeBlogSlug) ?? BLOG_POSTS[0];

  return (
    <div className="h-full flex flex-col md:flex-row bg-[var(--surface)]/75 overflow-hidden">
      {/* Left Post Index */}
      <aside className="md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[var(--line)] bg-[#07090F] p-3 overflow-y-auto sanctum-scroll">
        <div className="text-[10px] tracking-[0.22em] text-[var(--gold)] uppercase pb-2.5 mb-2.5 border-b border-[var(--line)]">
          FIELD NOTES // BLOG ({BLOG_POSTS.length})
        </div>

        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0">
          {BLOG_POSTS.map((post, idx) => {
            const selected = post.slug === activePost.slug;
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => setActiveBlogSlug(post.slug)}
                className={`text-left p-2.5 border min-w-[210px] md:min-w-0 transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--gold)]/70 bg-[var(--gold-soft)]'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--dim)]">
                  <span>0{idx + 1}</span>
                  <span>{post.date}</span>
                </div>
                <div className="text-xs font-medium text-[var(--text)] mt-1 line-clamp-2">
                  {post.title}
                </div>
                <div className="text-[10px] text-[var(--neon)] mt-1">{post.readTime}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Article Reader */}
      <article className="flex-1 min-w-0 overflow-y-auto sanctum-scroll p-5 md:p-7 space-y-5">
        <header className="border-b border-[var(--line)] pb-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--dim)]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>
                {activePost.date} · {activePost.readTime}
              </span>
            </span>
            {activePost.repoUrl && (
              <a
                href={activePost.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--neon)]/50 text-[var(--neon)] hover:bg-[var(--neon-soft)]"
              >
                <span>{activePost.repoLabel ?? 'GitHub'}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>

          <h1 className="font-editorial text-xl md:text-2xl text-[var(--text)] leading-snug">
            {activePost.title}
          </h1>
          <p className="text-xs text-[var(--gold)]">{activePost.subtitle}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activePost.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] px-1.5 py-0.5 border border-[var(--line)] text-[var(--dim)]"
              >
                +{t}
              </span>
            ))}
          </div>
        </header>

        <p className="text-xs md:text-[13px] leading-relaxed text-[var(--text)]/90 border-l-2 border-[var(--gold)] pl-3">
          {activePost.summary}
        </p>

        <div className="space-y-5">
          {activePost.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-xs md:text-sm font-semibold tracking-wider text-[var(--gold)] uppercase">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-xs md:text-[13px] leading-relaxed text-[var(--text)]/85">
                  {p}
                </p>
              ))}
              {sec.codeOrMath && (
                <pre className="p-3 border border-[var(--line-strong)] bg-[#04050A] text-[11px] text-[var(--ok)] overflow-x-auto">
                  {sec.codeOrMath}
                </pre>
              )}
            </section>
          ))}
        </div>

        {/* Classical Winged Arch ASCII Divider at end of vertical read */}
        <footer className="pt-6 border-t border-[var(--line)] flex justify-center">
          <pre className="text-[10px] leading-[1.2] text-[var(--dim)]/75 text-center select-none">
            {WINGED_ARCH_ASCII}
          </pre>
        </footer>
      </article>
    </div>
  );
}
