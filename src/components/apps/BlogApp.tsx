import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { WINGED_ARCH_ASCII } from '../../data/asciiArt';
import { BLOG_POSTS } from '../../data/blog';
import { useOsStore } from '../../store/osStore';

export function BlogApp() {
  const activeBlogSlug = useOsStore((s) => s.activeBlogSlug);
  const setActiveBlogSlug = useOsStore((s) => s.setActiveBlogSlug);

  const activeIdx = Math.max(
    0,
    BLOG_POSTS.findIndex((p) => p.slug === activeBlogSlug)
  );
  const activePost = BLOG_POSTS[activeIdx] ?? BLOG_POSTS[0];
  const prevPost = activeIdx > 0 ? BLOG_POSTS[activeIdx - 1] : null;
  const nextPost = activeIdx < BLOG_POSTS.length - 1 ? BLOG_POSTS[activeIdx + 1] : null;

  return (
    <div className="h-full flex flex-col md:flex-row bg-[var(--surface)] text-[var(--text)] font-mono-tech overflow-hidden">
      {/* Left Post Index */}
      <aside className="md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[var(--line)] bg-[var(--bg-panel)] p-2.5 overflow-y-auto sanctum-scroll">
        <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[var(--gold)] uppercase pb-2 mb-2 border-b border-[var(--line)]">
          <span>FIELD NOTES ({BLOG_POSTS.length})</span>
          <span className="text-[var(--muted)]">~/blog</span>
        </div>

        <div className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible pb-1 md:pb-0">
          {BLOG_POSTS.map((post, idx) => {
            const selected = post.slug === activePost.slug;
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => setActiveBlogSlug(post.slug)}
                className={`text-left p-2.5 rounded-[2px] border min-w-[220px] md:min-w-0 transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--line-strong)] border-l-2 border-l-[var(--gold)] bg-[var(--surface-2)]'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-2)]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--muted)] tabular-nums">
                  <span className={selected ? 'text-[var(--gold)] font-semibold' : ''}>
                    0{idx + 1}
                  </span>
                  <span>{post.date}</span>
                </div>
                <div className="font-editorial text-xs font-medium text-[var(--text)] mt-1 line-clamp-2 leading-snug">
                  {post.title}
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[10px]">
                  <span className="text-[var(--neon)]">{post.readTime}</span>
                  <span className="text-[var(--muted)]">+{post.tags[0]}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Technical Reader */}
      <article className="flex-1 min-w-0 overflow-y-auto sanctum-scroll p-5 md:p-6 space-y-5">
        <header className="border-b border-[var(--line)] pb-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--dim)]">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3 h-3 text-[var(--gold)]" />
              <span>
                {activePost.date} · {activePost.readTime}
              </span>
              <span className="text-[var(--muted)] hidden sm:inline">
                · ~/blog/{activePost.slug}.md
              </span>
            </span>
            {activePost.repoUrl && (
              <a
                href={activePost.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] border border-[var(--neon)]/60 bg-[var(--neon-soft)] text-[var(--neon)] hover:bg-[var(--neon)] hover:text-[var(--void)] transition-colors"
              >
                <span>{activePost.repoLabel ?? 'GitHub'}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>

          <h1 className="font-editorial text-xl md:text-2xl font-semibold tracking-tight text-[var(--text)] leading-snug">
            {activePost.title}
          </h1>
          <p className="font-editorial text-xs text-[var(--gold)]">{activePost.subtitle}</p>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {activePost.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg-code)] text-[var(--dim)]"
              >
                +{t}
              </span>
            ))}
          </div>
        </header>

        {/* Abstract Callout */}
        <p className="font-editorial text-[13px] leading-relaxed text-[var(--text)] border-l-2 border-[var(--gold)] bg-[var(--bg-panel)] px-3.5 py-2.5">
          {activePost.summary}
        </p>

        {/* Body Sections */}
        <div className="space-y-5 max-w-[68ch]">
          {activePost.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[var(--gold)] uppercase border-b border-[var(--line)] pb-1">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="font-editorial text-[13px] leading-[1.7] text-[var(--dim)]"
                >
                  {p}
                </p>
              ))}
              {sec.codeOrMath && (
                <div className="border border-[var(--line-strong)] bg-[var(--bg-code)] overflow-x-auto">
                  <div className="px-3 py-1 border-b border-[var(--line)] text-[9px] tracking-widest text-[var(--muted)] uppercase">
                    FORMULATION / PIPELINE
                  </div>
                  <div className="p-3 text-[11px] leading-relaxed space-y-0.5">
                    {sec.codeOrMath.split('\n').map((line, li) => (
                      <div key={li} className="flex gap-3 whitespace-pre">
                        <span className="text-[var(--muted)] select-none tabular-nums w-4 text-right shrink-0">
                          {String(li + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[var(--ok)]">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Article navigation"
          className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-[11px]"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => setActiveBlogSlug(prevPost.slug)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--dim)] hover:text-[var(--gold)] hover:border-[var(--border-active)] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span className="truncate max-w-[200px]">{prevPost.title}</span>
            </button>
          ) : (
            <span />
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => setActiveBlogSlug(nextPost.slug)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--dim)] hover:text-[var(--gold)] hover:border-[var(--border-active)] cursor-pointer transition-colors"
            >
              <span className="truncate max-w-[200px]">{nextPost.title}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </nav>

        {/* Monospace Colophon */}
        <footer className="pt-4 border-t border-[var(--line)] flex justify-center">
          <pre
            aria-hidden="true"
            className="text-[10px] leading-[1.2] text-[var(--muted)] text-center select-none"
          >
            {WINGED_ARCH_ASCII}
          </pre>
        </footer>
      </article>
    </div>
  );
}
