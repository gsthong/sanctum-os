import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { CREATION_HANDS_ASCII } from '../../data/asciiArt';
import { PROFILE } from '../../data/profile';
import { useOsStore } from '../../store/osStore';

export function ResearchApp() {
  const triggerPortal = useOsStore((s) => s.triggerPortal);
  const openApp = useOsStore((s) => s.openApp);

  return (
    <div className="h-full overflow-y-auto sanctum-scroll bg-[var(--surface)]/75 p-4 md:p-6 space-y-5">
      <div className="border-b border-[var(--line)] pb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="text-[10px] tracking-[0.25em] text-[var(--gold)] uppercase">
            CODEX // RESEARCH &amp; LAB WORK
          </span>
          <h1 className="font-editorial text-xl md:text-2xl mt-1 text-[var(--text)]">
            Multi-Agent Systems &amp; Physical AI
          </h1>
          <p className="text-xs text-[var(--dim)] mt-1">
            iTwin Lab (UIT, VNU-HCM) · Advisor: Dr. Nguyen Tan Hoang Phuoc
          </p>
        </div>

        <button
          type="button"
          onClick={triggerPortal}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[11px] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] cursor-pointer transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Enter Cathedral Portal</span>
        </button>
      </div>

      {/* Mathematical Foundation Banner */}
      <div className="border border-[var(--line-strong)] bg-[#05070C] p-4 space-y-2">
        <div className="flex items-center justify-between text-[10px] text-[var(--warn)] tracking-widest">
          <span>CORE INQUIRY // BAYESIAN BELIEF DYNAMICS</span>
          <span>NCKH_V3 · ICAART 2027</span>
        </div>
        <div className="font-mono-tech text-xs md:text-sm text-[var(--ok)] bg-[#030408] border border-[var(--line)] p-3 overflow-x-auto">
          <div>observation != truth</div>
          <div className="mt-1">L_&#123;i,t+1&#125; = L_&#123;i,t&#125; + alpha * sum_&#123;j in N(i)&#125; w_&#123;ij&#125; * psi(m_&#123;j-&gt;i, t&#125;)</div>
        </div>
        <p className="text-xs text-[var(--dim)] leading-relaxed">
          Studying when plausible, epsilon-bounded strategic manipulators break collective Bayesian
          truth convergence across Erdos-Renyi, Scale-Free, Lattice, and Echo Chamber graphs—and
          extending embodied simulation rigor toward Physical AI.
        </p>
      </div>

      {/* Publications & Lab */}
      <div className="space-y-3">
        {PROFILE.research.map((r) => (
          <div
            key={r.id}
            className="border border-[var(--line-strong)] bg-[#07090F] p-4 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] px-2 py-0.5 border border-[var(--ok)]/50 text-[var(--ok)]">
                {r.status}
              </span>
              <span className="text-[11px] text-[var(--gold)] font-medium">{r.venue}</span>
            </div>
            <h2 className="font-editorial text-sm md:text-base text-[var(--text)]">{r.title}</h2>
            <div className="text-[11px] text-[var(--dim)]">
              {r.role}
              {r.collaborators ? ` · ${r.collaborators}` : ''}
              {r.location ? ` · ${r.location}` : ''}
            </div>
            <p className="text-xs text-[var(--text)]/85 leading-relaxed">{r.summary}</p>
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-1.5 py-0.5 border border-[var(--line)] text-[var(--dim)]"
                  >
                    +{t}
                  </span>
                ))}
              </div>
              {r.repoUrl && (
                <a
                  href={r.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[var(--neon)] hover:underline"
                >
                  <span>Inspect Simulation Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Physical AI & Ongoing */}
      <div className="border border-[var(--line)] bg-[#07090F] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 max-w-lg">
          <div className="inline-flex items-center gap-1.5 text-xs text-[var(--gold)]">
            <Compass className="w-3.5 h-3.5" />
            <span>Physical AI &amp; First-Principles Simulation</span>
          </div>
          <p className="text-[11px] text-[var(--dim)]">
            Building contact-accurate rigid-body dynamics (C++17 GJK+EPA, Sequential Impulse) and
            reading the accompanying Field Notes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openApp('blog', { blogSlug: 'gjk-epa-to-physical-ai' })}
          className="px-3 py-1.5 border border-[var(--line-strong)] hover:border-[var(--gold)] text-xs cursor-pointer"
        >
          Read Physical AI Note
        </button>
      </div>

      {/* Deep Scroll ASCII Motif */}
      <pre
        aria-hidden="true"
        className="text-[10px] leading-[1.2] text-[var(--dim)]/65 border-t border-[var(--line)] pt-4 overflow-x-auto"
      >
        {CREATION_HANDS_ASCII}
      </pre>
    </div>
  );
}
