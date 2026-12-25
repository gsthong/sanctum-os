import { Award, Users } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function AwardsApp() {
  return (
    <div className="h-full overflow-y-auto sanctum-scroll bg-[var(--surface)] text-[var(--text)] font-mono-tech p-4 md:p-5 space-y-5">
      {/* Honors & Competitive Results */}
      <section className="space-y-2.5">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[var(--gold)]" />
            <h1 className="font-editorial text-lg font-semibold text-[var(--text)]">
              Honors &amp; Competitive Recognition
            </h1>
          </div>
          <span className="text-[10px] text-[var(--muted)] tabular-nums">
            /home/hexx/relics/awards.md · {PROFILE.awards.length} RECORDS
          </span>
        </header>

        <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] divide-y divide-[var(--line)]">
          {PROFILE.awards.map((a, idx) => (
            <div key={`${a.year}-${a.title}`} className="p-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)] tabular-nums">0{idx + 1}</span>
                  <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--warn)]/60 text-[var(--warn)] tracking-wider font-semibold">
                    {a.category}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)] font-semibold tabular-nums">
                  {a.year}
                </span>
              </div>
              <h2 className="font-editorial text-sm font-semibold text-[var(--text)]">
                {a.title}
              </h2>
              <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed">{a.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Academic Mentoring */}
      <section className="space-y-2.5">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--neon)]" />
            <h2 className="font-editorial text-lg font-semibold text-[var(--text)]">
              Leadership &amp; Mentoring
            </h2>
          </div>
          <span className="text-[10px] text-[var(--muted)] tabular-nums">
            {PROFILE.leadership.length} ROLES
          </span>
        </header>

        <div className="border border-[var(--line-strong)] bg-[var(--bg-panel)] divide-y divide-[var(--line)]">
          {PROFILE.leadership.map((l) => (
            <div key={l.role} className="p-3.5 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-editorial text-sm font-semibold text-[var(--text)]">
                  {l.role}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line-strong)] text-[var(--dim)] tabular-nums">
                  {l.period}
                </span>
              </div>
              <div className="text-[11px] text-[var(--gold)]">{l.organization}</div>
              <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed pt-0.5">
                {l.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
