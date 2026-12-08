import { useState } from 'react';
import { ArrowUpRight, BookOpen, Github, Layers, Linkedin, Mail, Terminal } from 'lucide-react';
import { CREATION_HANDS_ASCII } from '../../data/asciiArt';
import { PROFILE } from '../../data/profile';
import { useOsStore } from '../../store/osStore';

type SectionId = 'overview' | 'education' | 'research' | 'skills' | 'links';

const NAV_ITEMS: Array<{ id: SectionId; num: string; label: string; jp: string }> = [
  { id: 'overview', num: '01', label: 'OVERVIEW', jp: '概要' },
  { id: 'education', num: '02', label: 'EDUCATION', jp: '学歴' },
  { id: 'research', num: '03', label: 'RESEARCH', jp: '研究' },
  { id: 'skills', num: '04', label: 'SKILLS', jp: '技術' },
  { id: 'links', num: '05', label: 'LINKS', jp: '接続' },
];

export function ProfileApp() {
  const [section, setSection] = useState<SectionId>('overview');
  const openApp = useOsStore((s) => s.openApp);

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[var(--surface)]/75 text-[var(--text)] overflow-hidden">
      {/* NeurOmap Left Index Rail */}
      <nav
        aria-label="Profile Sections"
        className="sm:w-44 shrink-0 border-b sm:border-b-0 sm:border-r border-[var(--line)] bg-[#07090F] p-3 flex sm:flex-col justify-between gap-2 overflow-x-auto sm:overflow-y-auto sanctum-scroll"
      >
        <div>
          <div className="hidden sm:block pb-3 mb-3 border-b border-[var(--line)]">
            <div className="text-[10px] tracking-[0.22em] text-[var(--gold)]">HEXX // ARCH</div>
            <div className="text-[11px] text-[var(--dim)] mt-0.5">//PROFILE_SPEC</div>
          </div>

          <div className="flex sm:flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`text-left px-2.5 py-1.5 border text-[11px] flex items-center justify-between gap-2 shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--text)]'
                      : 'border-transparent text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <span>
                    <span className="text-[var(--gold)] mr-1.5">{item.num}</span>
                    {item.label}
                  </span>
                  <span className="hidden sm:inline font-jp text-[10px] text-[var(--dim)]">
                    {item.jp}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inverted status footer strip */}
        <div className="hidden sm:block pt-3 border-t border-[var(--line)] text-[10px] text-[var(--dim)] space-y-1">
          <div className="flex justify-between">
            <span>STATUS</span>
            <span className="text-[var(--ok)]">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span>LAB</span>
            <span className="text-[var(--text)]">iTwin UIT</span>
          </div>
        </div>
      </nav>

      {/* NeurOmap Main Content Canvas */}
      <div className="flex-1 min-w-0 overflow-y-auto sanctum-scroll p-4 md:p-6 relative">
        {/* Faint Kanji Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-4 top-2 font-jp text-[110px] leading-none font-bold text-[var(--text)]/[0.03]"
        >
          聖
        </div>

        {/* Top Header + Motto */}
        <div className="relative z-10 border-b border-[var(--line)] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] tracking-[0.25em] text-[var(--gold)] uppercase">
              // NEUR0MAP SPECIMEN · DATA SCIENCE &amp; AGENTIC SYSTEMS
            </span>
            <span className="text-[10px] px-2 py-0.5 bg-[var(--text)] text-[#04050A] font-semibold">
              hexx@arch
            </span>
          </div>

          <h1 className="font-editorial text-2xl md:text-3xl tracking-[0.06em] mt-2 text-[var(--text)]">
            {PROFILE.name}
          </h1>
          <p className="text-xs text-[var(--dim)] mt-1">{PROFILE.tagline}</p>

          {/* Telemetry Ribbon */}
          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-2">
            {PROFILE.telemetry.map((t) => (
              <div
                key={t.label}
                className="border border-[var(--line)] bg-[#07090F] px-2.5 py-2"
              >
                <div className="text-[9px] tracking-widest text-[var(--dim)]">{t.label}</div>
                <div
                  className={`text-xs font-semibold mt-0.5 ${
                    t.status === 'gold'
                      ? 'text-[var(--gold)]'
                      : t.status === 'neon'
                        ? 'text-[var(--neon)]'
                        : 'text-[var(--ok)]'
                  }`}
                >
                  {t.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Body */}
        <div className="relative z-10 mt-4 space-y-5">
          {section === 'overview' && (
            <>
              <p className="text-xs md:text-[13px] leading-relaxed text-[var(--text)]/90">
                {PROFILE.summary}
              </p>

              {/* Michelangelo Creation of Adam ASCII centerpiece with callout frame */}
              <div className="border border-[var(--line-strong)] bg-[#05070C] p-3.5 overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] text-[var(--dim)] mb-2">
                  <span className="text-[var(--gold)]">FIG 01 // REACHING THRESHOLD</span>
                  <span>MULTI-AGENT · PHYSICAL AI</span>
                </div>
                <pre className="text-[10px] md:text-[11px] leading-[1.2] text-[var(--text)]/85 font-mono-tech whitespace-pre">
                  {CREATION_HANDS_ASCII}
                </pre>
                <div className="mt-2 pt-2 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--dim)]">
                  <span>{PROFILE.motto}</span>
                  <span className="text-[var(--neon)]">{PROFILE.formula}</span>
                </div>
              </div>

              {/* Quick Navigation Actions */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openApp('litany')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--gold)]/70 bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#04050A] text-xs cursor-pointer transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Explore 9 Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp('codex')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--line-strong)] bg-[#080A10] hover:border-[var(--neon)] text-xs cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[var(--neon)]" />
                  <span>Research Codex</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp('blog')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--line-strong)] bg-[#080A10] hover:border-[var(--gold)] text-xs cursor-pointer"
                >
                  <span>Read Field Notes</span>
                </button>
                <button
                  type="button"
                  onClick={() => openApp('terminal')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--line-strong)] bg-[#080A10] hover:border-[var(--neon)] text-xs cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5 text-[var(--gold)]" />
                  <span>Open Terminal</span>
                </button>
              </div>
            </>
          )}

          {section === 'education' && (
            <div className="space-y-3">
              {PROFILE.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border border-[var(--line-strong)] bg-[#07090F] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-editorial text-sm md:text-base text-[var(--gold)]">
                      {edu.institution}
                    </h2>
                    <span className="text-[11px] text-[var(--dim)]">{edu.period}</span>
                  </div>
                  <div className="text-xs font-medium text-[var(--text)] mt-1">{edu.degree}</div>
                  <div className="text-xs text-[var(--ok)] mt-1">{edu.detail}</div>
                </div>
              ))}
            </div>
          )}

          {section === 'research' && (
            <div className="space-y-3">
              {PROFILE.research.map((item) => (
                <div
                  key={item.id}
                  className="border border-[var(--line-strong)] bg-[#07090F] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 border border-[var(--gold)]/60 text-[var(--gold)]">
                      {item.status}
                    </span>
                    <span className="text-[11px] text-[var(--neon)]">{item.venue}</span>
                  </div>
                  <h2 className="text-xs md:text-sm font-semibold text-[var(--text)]">
                    {item.title}
                  </h2>
                  <p className="text-[11px] text-[var(--dim)]">
                    {item.role}
                    {item.collaborators ? ` · ${item.collaborators}` : ''}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <p className="text-xs text-[var(--text)]/85 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          )}

          {section === 'skills' && (
            <div className="space-y-3">
              {PROFILE.skills.map((group) => (
                <div
                  key={group.label}
                  className="border border-[var(--line)] bg-[#07090F] p-3.5"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-[var(--gold)] uppercase tracking-wider">
                      {group.label}
                    </span>
                    <span className="font-jp text-[11px] text-[var(--dim)]">{group.jpLabel}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] px-2 py-0.5 border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--text)]"
                      >
                        +{skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === 'links' && (
            <div className="space-y-2.5">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="flex items-center justify-between border border-[var(--line-strong)] bg-[#07090F] p-3.5 hover:border-[var(--gold)] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-xs">
                  <Mail className="w-4 h-4 text-[var(--gold)]" />
                  <span>{PROFILE.links.email}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-[var(--line-strong)] bg-[#07090F] p-3.5 hover:border-[var(--neon)] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-xs">
                  <Github className="w-4 h-4 text-[var(--neon)]" />
                  <span>github.com/gsthong</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-[var(--line-strong)] bg-[#07090F] p-3.5 hover:border-[var(--gold)] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-xs">
                  <Linkedin className="w-4 h-4 text-[var(--gold)]" />
                  <span>LinkedIn // Vo Hoang Thong</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
