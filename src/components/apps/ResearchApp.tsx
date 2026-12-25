import { ArrowUpRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { CREATION_HANDS_ASCII } from '../../data/asciiArt';
import { PROFILE } from '../../data/profile';
import { useOsStore } from '../../store/osStore';

const TOPOLOGIES = [
  { name: 'Erdos-Renyi', metric: 'Uniform mixing · baseline p_c' },
  { name: 'Scale-Free', metric: 'Hub amplification · low collapse threshold' },
  { name: '2D Lattice', metric: 'Localized wavefront propagation' },
  { name: 'Echo Chamber', metric: 'Clustered polarization · stalled consensus' },
];

export function ResearchApp() {
  const triggerPortal = useOsStore((s) => s.triggerPortal);
  const openApp = useOsStore((s) => s.openApp);

  return (
    <div className="h-full overflow-y-auto sanctum-scroll bg-[var(--surface)] text-[var(--text)] font-mono-tech p-4 md:p-5 space-y-4">
      {/* Header Strip */}
      <header className="border-b border-[var(--line)] pb-3.5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
            /home/hexx/codex · research dossier
          </div>
          <h1 className="font-editorial text-xl md:text-2xl font-semibold tracking-tight mt-1 text-[var(--text)]">
            Multi-Agent Systems &amp; Physical AI
          </h1>
          <p className="text-[11px] text-[var(--dim)] mt-0.5">
            iTwin Lab (UIT, VNU-HCM) · Advisor: Dr. Nguyen Tan Hoang Phuoc
          </p>
        </div>

        <button
          type="button"
          onClick={triggerPortal}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[10px] tracking-wider uppercase text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] cursor-pointer transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Replay Wireframe</span>
        </button>
      </header>

      {/* Core Mathematical Formulation Well */}
      <section className="border border-[var(--line-strong)] border-l-2 border-l-[var(--gold)] bg-[var(--bg-panel)]">
        <div className="px-3.5 py-2 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <span className="text-[var(--gold)] tracking-[0.16em] font-semibold">
            FORMULATION // BAYESIAN BELIEF DYNAMICS
          </span>
          <span className="text-[var(--neon)]">NCKH_V3 · ICAART 2027</span>
        </div>

        <div className="p-3.5 space-y-3">
          <div className="bg-[var(--bg-code)] border border-[var(--line)] p-3 text-[11px] leading-relaxed overflow-x-auto space-y-1">
            <div className="flex gap-3">
              <span className="text-[var(--muted)] select-none">01</span>
              <span className="text-[var(--warn)]">observation != truth</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[var(--muted)] select-none">02</span>
              <span className="text-[var(--ok)]">
                L_&#123;i,t+1&#125; = L_&#123;i,t&#125; + alpha * sum_&#123;j in N(i)&#125; w_&#123;ij&#125; * psi(m_&#123;j-&gt;i, t&#125;)
              </span>
            </div>
            <div className="flex gap-3">
              <span className="text-[var(--muted)] select-none">03</span>
              <span className="text-[var(--neon)]">
                m*_&#123;j-&gt;i&#125; = argmin_&#123;m in [q_j - eps, q_j + eps]&#125; MI_proxy(m, honest_neighbors)
              </span>
            </div>
          </div>

          <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed">
            Characterizes how epsilon-bounded strategic manipulators break collective Bayesian truth
            convergence without tripping naive outlier filters, mapping critical collapse thresholds
            (p_c), entropy, and KL divergence across four graph families.
          </p>

          {/* 4-Topology Sweep Table */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--line)] bg-[var(--bg-code)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)]">
            {TOPOLOGIES.map((topo) => (
              <div key={topo.name} className="px-2.5 py-2">
                <div className="text-[10px] font-semibold text-[var(--text)]">{topo.name}</div>
                <div className="text-[10px] text-[var(--muted)] mt-0.5">{topo.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications & Active Lab Index */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between text-[10px] text-[var(--muted)] uppercase tracking-[0.16em]">
          <span>INDEX // LAB &amp; PUBLICATIONS</span>
          <span className="tabular-nums">{PROFILE.research.length} RECORDS</span>
        </div>

        {PROFILE.research.map((r, idx) => (
          <article
            key={r.id}
            className="border border-[var(--line-strong)] bg-[var(--bg-panel)] p-3.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--muted)] tabular-nums">0{idx + 1}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-[2px] border font-semibold ${
                    r.status === 'ACCEPTED'
                      ? 'border-[var(--ok)]/60 text-[var(--ok)]'
                      : r.status === 'ACTIVE LAB'
                        ? 'border-[var(--neon)]/60 text-[var(--neon)]'
                        : 'border-[var(--gold)]/60 text-[var(--gold)]'
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <span className="text-[11px] text-[var(--gold)] font-medium">{r.venue}</span>
            </div>

            <h2 className="font-editorial text-sm md:text-[15px] font-semibold text-[var(--text)] leading-snug">
              {r.title}
            </h2>

            <div className="text-[11px] text-[var(--dim)]">
              {r.role}
              {r.collaborators ? ` · ${r.collaborators}` : ''}
              {r.location ? ` · ${r.location}` : ''}
            </div>

            <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed">{r.summary}</p>

            <div className="pt-2 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg-code)] text-[var(--dim)]"
                  >
                    +{t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {r.id === 'icaart-2027' && (
                  <button
                    type="button"
                    onClick={() => openApp('blog', { blogSlug: 'when-observation-neq-truth' })}
                    className="inline-flex items-center gap-1 text-[10px] text-[var(--gold)] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>Field Note</span>
                  </button>
                )}
                {r.repoUrl && (
                  <a
                    href={r.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-[var(--neon)] hover:underline"
                  >
                    <span>github/nckh_v3</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Physical AI & First-Principles Simulation Strip */}
      <section className="border border-[var(--line)] bg-[var(--bg-panel)] p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--gold)]">
            <Compass className="w-3.5 h-3.5" />
            <span>PHYSICAL AI // RIGID-BODY SIMULATION</span>
          </div>
          <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed">
            First-principles contact mechanics in C++17: Dynamic AABB Tree broadphase, Minkowski
            GJK+EPA narrowphase, and Sequential Impulse solver with warm starting &amp; Baumgarte
            stabilization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => openApp('litany', { projectId: 'physics-engine' })}
            className="px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-code)] text-[10px] text-[var(--text)] hover:border-[var(--neon)] cursor-pointer transition-colors"
          >
            Inspect Engine
          </button>
          <button
            type="button"
            onClick={() => openApp('blog', { blogSlug: 'gjk-epa-to-physical-ai' })}
            className="px-2.5 py-1.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[10px] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] cursor-pointer transition-colors"
          >
            Read Note →
          </button>
        </div>
      </section>

      {/* Monospace ASCII Footer Motif */}
      <pre
        aria-hidden="true"
        className="text-[10px] leading-[1.22] text-[var(--muted)] border border-[var(--line)] bg-[var(--bg-code)] p-3 overflow-x-auto select-none"
      >
        {CREATION_HANDS_ASCII}
      </pre>
    </div>
  );
}
