import { Award, Users } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function AwardsApp() {
  return (
    <div className="h-full overflow-y-auto sanctum-scroll bg-[var(--surface)]/75 p-4 md:p-6 space-y-6">
      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-[var(--line)] pb-2.5">
          <Award className="w-4 h-4 text-[var(--gold)]" />
          <h1 className="font-editorial text-lg text-[var(--text)]">
            RELICS // HONORS &amp; AWARDS
          </h1>
        </div>

        <div className="space-y-2.5">
          {PROFILE.awards.map((a) => (
            <div
              key={`${a.year}-${a.title}`}
              className="border border-[var(--line-strong)] bg-[#07090F] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] tracking-widest text-[var(--warn)]">
                  {a.category}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 border border-[var(--gold)]/60 text-[var(--gold)]">
                  {a.year}
                </span>
              </div>
              <h2 className="text-xs md:text-sm font-semibold text-[var(--text)] mt-1.5">
                {a.title}
              </h2>
              <p className="text-[11px] text-[var(--dim)] mt-1">{a.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2 border-b border-[var(--line)] pb-2.5">
          <Users className="w-4 h-4 text-[var(--neon)]" />
          <h2 className="font-editorial text-lg text-[var(--text)]">
            LEADERSHIP &amp; MENTORING
          </h2>
        </div>

        <div className="space-y-2.5">
          {PROFILE.leadership.map((l) => (
            <div
              key={l.role}
              className="border border-[var(--line-strong)] bg-[#07090F] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text)]">{l.role}</span>
                <span className="text-[11px] text-[var(--dim)]">{l.period}</span>
              </div>
              <div className="text-[11px] text-[var(--gold)] mt-0.5">{l.organization}</div>
              <p className="text-[11px] text-[var(--dim)] mt-1.5">{l.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
