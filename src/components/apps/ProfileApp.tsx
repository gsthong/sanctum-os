import { useState } from 'react';
import { ArrowUpRight, BookOpen, FileText, Github, Layers, Linkedin, Mail, Terminal } from 'lucide-react';
import { WireframeScene } from '../bg/WireframeScene';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useOsStore } from '../../store/osStore';

type SectionId = 'overview' | 'education' | 'research' | 'skills' | 'links';

const NAV_ITEMS: Array<{ id: SectionId; num: string; label: string; code: string }> = [
  { id: 'overview', num: '01', label: 'overview', code: 'README' },
  { id: 'education', num: '02', label: 'education', code: 'EDU' },
  { id: 'research', num: '03', label: 'research', code: 'LAB' },
  { id: 'skills', num: '04', label: 'skills', code: 'STACK' },
  { id: 'links', num: '05', label: 'endpoints', code: 'NET' },
];

const SYSTEM_META = [
  { key: 'HOST', val: 'hexx@arch', tone: 'text-[var(--neon)]' },
  { key: 'WM', val: 'Hyprland', tone: 'text-[var(--text)]' },
  { key: 'SHELL', val: 'fish 4.0 + starship', tone: 'text-[var(--gold)]' },
  { key: 'LAB', val: 'iTwin Lab, UIT', tone: 'text-[var(--text)]' },
  { key: 'STATUS', val: 'ONLINE', tone: 'text-[var(--ok)]' },
];

export function ProfileApp() {
  const [section, setSection] = useState<SectionId>('overview');
  const openApp = useOsStore((s) => s.openApp);

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[var(--surface)] text-[var(--text)] font-mono-tech overflow-hidden">
      {/* Left Dossier Sidebar */}
      <nav
        aria-label="Profile Sections"
        className="sm:w-48 shrink-0 border-b sm:border-b-0 sm:border-r border-[var(--line)] bg-[var(--bg-panel)] p-2.5 flex sm:flex-col justify-between gap-2 overflow-x-auto sm:overflow-y-auto sanctum-scroll"
      >
        <div className="flex sm:flex-col gap-2 min-w-0">
          <div className="hidden sm:block pb-2.5 mb-1 border-b border-[var(--line)]">
            <div className="text-[10px] tracking-[0.18em] text-[var(--gold)] font-semibold">
              HEXX // DOSSIER
            </div>
            <div className="text-[10px] text-[var(--muted)] mt-0.5">/home/hexx/about.md</div>
          </div>

          <div className="flex sm:flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`text-left px-2 py-1.5 rounded-[2px] border text-[11px] flex items-center justify-between gap-2 shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--line-strong)] border-l-2 border-l-[var(--gold)] bg-[var(--surface-2)] text-[var(--text)] font-medium'
                      : 'border-transparent text-[var(--dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className={active ? 'text-[var(--gold)]' : 'text-[var(--muted)]'}>
                      {item.num}
                    </span>
                    <span className="uppercase tracking-wider text-[10px]">{item.label}</span>
                  </span>
                  <span className="hidden sm:inline text-[9px] text-[var(--muted)]">
                    {item.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dotfiles & System Metadata Footer */}
        <div className="hidden sm:block pt-2.5 border-t border-[var(--line)] text-[10px] space-y-1">
          {SYSTEM_META.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-2">
              <span className="text-[var(--muted)]">{row.key}</span>
              <span className={`${row.tone} truncate`}>{row.val}</span>
            </div>
          ))}
        </div>
      </nav>

      {/* Main Content Pane */}
      <div className="flex-1 min-w-0 overflow-y-auto sanctum-scroll p-4 md:p-5 space-y-4">
        {/* Top Identity Header */}
        <header className="border-b border-[var(--line)] pb-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <span className="tracking-[0.18em] text-[var(--muted)] uppercase">
              /home/hexx/about.md
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)] font-semibold">
              {PROFILE.host} · {PROFILE.handle}
            </span>
          </div>

          <div>
            <h1 className="font-editorial text-xl md:text-2xl font-semibold tracking-tight text-[var(--text)]">
              {PROFILE.name}
            </h1>
            <p className="text-xs text-[var(--dim)] mt-0.5">{PROFILE.tagline}</p>
          </div>

          {/* Dense Tabular Telemetry Ribbon */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--line)] bg-[var(--bg-panel)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--line)]">
            {PROFILE.telemetry.map((t) => (
              <div key={t.label} className="px-2.5 py-2">
                <div className="text-[9px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  {t.label}
                </div>
                <div
                  className={`text-[11px] font-semibold mt-0.5 tabular-nums ${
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
        </header>

        {/* Active Section Body */}
        {section === 'overview' && (
          <div className="space-y-4">
            <p className="font-editorial text-[13px] leading-relaxed text-[var(--text)]">
              {PROFILE.summary}
            </p>

            {/* Key-Value Technical Spec Table */}
            <div className="border border-[var(--line)] bg-[var(--bg-code)] text-[11px]">
              <div className="px-3 py-1.5 border-b border-[var(--line)] bg-[var(--bg-panel)] flex items-center justify-between text-[10px] text-[var(--muted)]">
                <span>SPEC // OPERATOR METADATA</span>
                <span>ARCH LINUX · HYPRLAND</span>
              </div>
              <div className="divide-y divide-[var(--line)]">
                {[
                  { k: 'FOCUS', v: 'Multi-Agent Systems · Physical AI · Agentic Engineering' },
                  { k: 'THESIS', v: PROFILE.formula },
                  { k: 'ARCHIVE', v: `${PROJECTS.length} projects · ${BLOG_POSTS.length} field notes · 2 conference papers` },
                  { k: 'DOTFILES', v: '~/.config/{fish,starship,fastfetch,hypr}' },
                  { k: 'CONTACT', v: `${PROFILE.links.email} · github.com/gsthong` },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="px-3 py-1.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <span className="w-24 shrink-0 text-[10px] text-[var(--gold)]">{row.k}</span>
                    <span className="text-[var(--dim)] break-words">{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Wireframe Study Strip */}
            <figure className="profile-study border border-[var(--line)] bg-[var(--bg-code)] rounded-[2px]">
              <WireframeScene floor={false} />
              <figcaption>
                Thinking in systems.
                <span>{PROFILE.motto}</span>
              </figcaption>
            </figure>

            {/* Sharp Command Cross-Links */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => openApp('litany')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--border-active)] bg-[var(--gold-soft)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--void)] text-[11px] font-medium cursor-pointer transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>projects ({PROJECTS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('codex')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--text)] hover:border-[var(--neon)] text-[11px] cursor-pointer transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[var(--neon)]" />
                <span>research</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('blog')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--text)] hover:border-[var(--gold)] text-[11px] cursor-pointer transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span>field-notes ({BLOG_POSTS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => openApp('terminal')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-panel)] text-[var(--text)] hover:border-[var(--neon)] text-[11px] cursor-pointer transition-colors"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--neon)]" />
                <span>fish shell</span>
              </button>
            </div>
          </div>
        )}

        {section === 'education' && (
          <div className="border border-[var(--line)] bg-[var(--bg-panel)] divide-y divide-[var(--line)]">
            {PROFILE.education.map((edu, idx) => (
              <div key={edu.institution} className="p-3.5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] text-[var(--muted)] tabular-nums">
                    0{idx + 1} // ACADEMIC RECORD
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line-strong)] text-[var(--dim)] tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <h2 className="font-editorial text-sm font-semibold text-[var(--gold)]">
                  {edu.institution}
                </h2>
                <div className="text-xs text-[var(--text)]">{edu.degree}</div>
                <div className="text-[11px] text-[var(--ok)]">{edu.detail}</div>
              </div>
            ))}
          </div>
        )}

        {section === 'research' && (
          <div className="space-y-2.5">
            {PROFILE.research.map((item) => (
              <div
                key={item.id}
                className="border border-[var(--line-strong)] bg-[var(--bg-panel)] p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--gold)]/60 bg-[var(--gold-soft)] text-[var(--gold)] font-semibold">
                    {item.status}
                  </span>
                  <span className="text-[11px] text-[var(--neon)]">{item.venue}</span>
                </div>
                <h2 className="font-editorial text-sm font-semibold text-[var(--text)]">
                  {item.title}
                </h2>
                <p className="text-[11px] text-[var(--dim)]">
                  {item.role}
                  {item.collaborators ? ` · ${item.collaborators}` : ''}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                <p className="font-editorial text-xs text-[var(--dim)] leading-relaxed">
                  {item.summary}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-1.5 py-0.5 rounded-[2px] border border-[var(--line)] bg-[var(--bg-code)] text-[var(--dim)]"
                      >
                        +{tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openApp('codex')}
                    className="text-[10px] text-[var(--neon)] hover:underline cursor-pointer"
                  >
                    open codex →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === 'skills' && (
          <div className="space-y-2.5">
            {PROFILE.skills.map((group, idx) => (
              <div
                key={group.label}
                className="border border-[var(--line)] bg-[var(--bg-panel)] p-3.5"
              >
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-2 mb-2.5">
                  <span className="text-[11px] font-semibold text-[var(--gold)] uppercase tracking-wider">
                    0{idx + 1} // {group.label}
                  </span>
                  <span className="text-[10px] text-[var(--muted)] tabular-nums">
                    {group.items.length} modules
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded-[2px] border border-[var(--line-strong)] bg-[var(--bg-code)] text-[var(--text)]"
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
          <div className="border border-[var(--line)] bg-[var(--bg-panel)] divide-y divide-[var(--line)]">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="flex items-center justify-between p-3.5 hover:bg-[var(--surface-2)] transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-xs">
                <Mail className="w-4 h-4 text-[var(--gold)] shrink-0" />
                <span>
                  <span className="block text-[9px] text-[var(--muted)]">SMTP // DIRECT</span>
                  <span className="text-[var(--text)]">{PROFILE.links.email}</span>
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 hover:bg-[var(--surface-2)] transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-xs">
                <Github className="w-4 h-4 text-[var(--neon)] shrink-0" />
                <span>
                  <span className="block text-[9px] text-[var(--muted)]">GIT // REPOSITORIES</span>
                  <span className="text-[var(--text)]">github.com/gsthong</span>
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3.5 hover:bg-[var(--surface-2)] transition-colors"
            >
              <span className="inline-flex items-center gap-3 text-xs">
                <Linkedin className="w-4 h-4 text-[var(--gold)] shrink-0" />
                <span>
                  <span className="block text-[9px] text-[var(--muted)]">PROFILE // NETWORK</span>
                  <span className="text-[var(--text)]">LinkedIn // Vo Hoang Thong</span>
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--dim)]" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
