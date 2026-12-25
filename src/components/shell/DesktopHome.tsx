import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  BookOpen,
  FileText,
  Folder,
  Github,
  Mail,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { WIREFRAME_STUDIES, type WireframeStudy } from '../../lib/wireframe';
import { type AppId, useOsStore } from '../../store/osStore';
import { WireframeScene } from '../bg/WireframeScene';

const DAEMON_SNAP = [
  { name: 'retainops-agent', cpu: '6.4%', mem: '2.1G', state: 'RUN' },
  { name: 'nckh-belief-sim', cpu: '8.2%', mem: '3.4G', state: 'RUN' },
  { name: 'simple-physics', cpu: '3.1%', mem: '1.2G', state: 'IDL' },
];

export function DesktopHome() {
  const openApp = useOsStore((s) => s.openApp);
  const workspace = useOsStore((s) => s.activeWorkspace);
  const [study, setStudy] = useState<WireframeStudy>('orbit');
  const [paused, setPaused] = useState(false);

  const selectedStudy = WIREFRAME_STUDIES.find((item) => item.id === study)!;

  const mountedNodes: Array<{
    id: AppId;
    path: string;
    meta: string;
    count?: string;
    icon: typeof FileText;
  }> = [
    { id: 'profile', path: 'about.md', meta: 'identity, education & stack', icon: FileText },
    {
      id: 'litany',
      path: 'projects/',
      meta: 'RetainOps, Legal IR, Traffic OJ',
      count: `[${PROJECTS.length}]`,
      icon: Folder,
    },
    {
      id: 'codex',
      path: 'research/',
      meta: 'iTwin Lab · ICAART 2027 · VANJ 2025',
      count: `[${PROFILE.research.length}]`,
      icon: BookOpen,
    },
    {
      id: 'blog',
      path: 'field-notes/',
      meta: 'belief networks, agents & physics',
      count: `[${BLOG_POSTS.length}]`,
      icon: FileText,
    },
    {
      id: 'relics',
      path: 'awards.md',
      meta: 'honors, competitions & mentoring',
      count: `[${PROFILE.awards.length}]`,
      icon: Award,
    },
    { id: 'cv', path: 'cv.pdf', meta: 'printable curriculum vitae', icon: FileText },
  ];

  return (
    <main className="desktop-home" aria-label="Hyprland portfolio workspace">
      {/* LEFT COLUMN: System Identity / Fastfetch + Mounted /home/hexx Tree */}
      <div className="desktop-col">
        <section className="hypr-panel shrink-0" aria-label="System identity and fastfetch">
          <div className="hypr-panel-head">
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              <strong>hexx@arch</strong>
              <span>// WORKSPACE {String(workspace).padStart(2, '0')}</span>
            </span>
            <span className="text-[var(--ok)]">ONLINE</span>
          </div>

          <div className="hypr-panel-body space-y-3">
            <div className="border-b border-[var(--line)] pb-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h1 className="font-editorial text-base font-semibold text-[var(--text)] tracking-tight">
                  {PROFILE.name}
                </h1>
                <span className="text-[10px] text-[var(--gold)] tracking-wider">
                  @{PROFILE.handle.toLowerCase()}
                </span>
              </div>
              <p className="text-[11px] text-[var(--dim)] mt-0.5 leading-relaxed">
                {PROFILE.tagline}
              </p>
            </div>

            <dl className="grid grid-cols-[74px_1fr] gap-y-1.5 gap-x-2 text-[11px]">
              <dt className="text-[var(--muted)] uppercase text-[10px]">focus</dt>
              <dd className="text-[var(--text)] m-0">Multi-Agent Systems · Physical AI</dd>

              <dt className="text-[var(--muted)] uppercase text-[10px]">lab</dt>
              <dd className="text-[var(--neon)] m-0">iTwin Lab, UIT (VNU-HCM)</dd>

              <dt className="text-[var(--muted)] uppercase text-[10px]">papers</dt>
              <dd className="text-[var(--gold)] m-0">ICAART 2027 (1st) · VANJ 2025</dd>

              <dt className="text-[var(--muted)] uppercase text-[10px]">shell</dt>
              <dd className="text-[var(--dim)] m-0">fish 4.0.0 + starship · Hyprland</dd>

              <dt className="text-[var(--muted)] uppercase text-[10px]">metrics</dt>
              <dd className="text-[var(--dim)] m-0 tabular-nums">CGPA 8.63/10 · IELTS 7.0</dd>
            </dl>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <button
                type="button"
                className="primary-button"
                onClick={() => openApp('litany')}
              >
                <span>❯ open projects</span>
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => openApp('terminal')}
              >
                <Terminal size={12} />
                <span>❯ fish</span>
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={() => openApp('cv')}
              >
                <span>❯ open cv</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--line)] text-[10px]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--dim)] hover:text-[var(--gold)] no-underline"
              >
                <Github size={11} />
                <span>github/gsthong</span>
                <ArrowUpRight size={10} />
              </a>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-1.5 text-[var(--dim)] hover:text-[var(--neon)] no-underline"
              >
                <Mail size={11} />
                <span>{PROFILE.links.email}</span>
                <ArrowUpRight size={10} />
              </a>
            </div>
          </div>
        </section>

        <section className="hypr-panel flex-1 min-h-0" aria-label="Mounted home directory tree">
          <div className="hypr-panel-head">
            <span>
              <strong>MOUNTED TREE</strong> // /home/hexx
            </span>
            <span className="text-[var(--muted)]">{mountedNodes.length} nodes</span>
          </div>

          <div className="hypr-panel-body sanctum-scroll p-0">
            <div className="divide-y divide-[var(--line)]/70">
              {mountedNodes.map(({ id, path, meta, count, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => openApp(id)}
                  className="w-full text-left px-3 py-2 flex items-center justify-between gap-2 hover:bg-[var(--surface-2)] transition-colors group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon
                      size={13}
                      className="text-[var(--neon)] group-hover:text-[var(--gold)] shrink-0"
                    />
                    <span className="text-[11px] font-medium text-[var(--text)] group-hover:text-[var(--gold)] shrink-0">
                      {path}
                    </span>
                    <span className="text-[10px] text-[var(--muted)] truncate">{meta}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {count && (
                      <span className="text-[10px] text-[var(--dim)] tabular-nums">{count}</span>
                    )}
                    <ArrowUpRight
                      size={11}
                      className="text-[var(--muted)] group-hover:text-[var(--gold)]"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT COLUMN: Live WebGL Wireframe Viewport + Telemetry/Index Split */}
      <div className="desktop-col">
        <section className="hypr-panel flex-[1.35] min-h-0" aria-label="Live wireframe viewport">
          <div className="hypr-panel-head">
            <span className="inline-flex items-center gap-2">
              <span
                className="status-dot"
                style={{ background: paused ? 'var(--warn)' : 'var(--ok)' }}
              />
              <strong>GL_LINES</strong>
              <span>// {selectedStudy.label.toUpperCase()}</span>
            </span>
            <span className="text-[var(--muted)]">{paused ? 'PAUSED' : 'WEBGL · 25FPS'}</span>
          </div>

          <figure className="desktop-render">
            <div className="desktop-render-viewport">
              <div className="render-heading">
                <span>{paused ? 'state: paused' : 'state: streaming'}</span>
                <span>{selectedStudy.id}</span>
              </div>
              <WireframeScene study={study} paused={paused} />
              <figcaption>
                <span>
                  <b>{selectedStudy.caption}</b>
                </span>
                <span>perspective / pure vertices</span>
              </figcaption>
            </div>

            <div className="render-controls" aria-label="Wireframe studies">
              <div role="group" aria-label="Choose a 3D study">
                {WIREFRAME_STUDIES.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={study === item.id}
                    onClick={() => setStudy(item.id)}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="render-pause"
                aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
                onClick={() => setPaused((v) => !v)}
              >
                {paused ? <Play size={11} /> : <Pause size={11} />}
                <span>{paused ? 'Play' : 'Pause'}</span>
              </button>
            </div>
          </figure>
        </section>

        <div className="desktop-bottom-split flex-1 min-h-0">
          {/* Telemetry Snapshot */}
          <section className="hypr-panel" aria-label="System telemetry snapshot">
            <div className="hypr-panel-head">
              <span className="inline-flex items-center gap-1.5">
                <Activity size={11} className="text-[var(--neon)]" />
                <strong>TELEMETRY</strong>
                <span>// BTOP</span>
              </span>
              <button
                type="button"
                onClick={() => openApp('btop')}
                className="text-[10px] text-[var(--dim)] hover:text-[var(--gold)]"
              >
                open ↗
              </button>
            </div>

            <div className="hypr-panel-body sanctum-scroll space-y-2.5 text-[10px]">
              <div className="space-y-1.5">
                <div>
                  <div className="flex justify-between text-[var(--dim)] mb-0.5 tabular-nums">
                    <span>CPU (8c)</span>
                    <span className="text-[var(--neon)]">18%</span>
                  </div>
                  <div className="h-1.5 bg-[var(--bg-code)] border border-[var(--line)]">
                    <div className="h-full w-[18%] bg-[var(--neon)]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[var(--dim)] mb-0.5 tabular-nums">
                    <span>MEM</span>
                    <span className="text-[var(--gold)]">8.7G / 16G</span>
                  </div>
                  <div className="h-1.5 bg-[var(--bg-code)] border border-[var(--line)]">
                    <div className="h-full w-[54%] bg-[var(--gold)]" />
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--line)] pt-2 space-y-1">
                <div className="grid grid-cols-[1fr_42px_42px_30px] text-[9px] text-[var(--muted)] uppercase">
                  <span>daemon</span>
                  <span className="text-right">cpu</span>
                  <span className="text-right">mem</span>
                  <span className="text-right">st</span>
                </div>
                {DAEMON_SNAP.map((proc) => (
                  <button
                    key={proc.name}
                    type="button"
                    onClick={() => openApp('btop')}
                    className="w-full grid grid-cols-[1fr_42px_42px_30px] py-0.5 text-left hover:bg-[var(--surface-2)] tabular-nums"
                  >
                    <span className="text-[var(--text)] truncate">{proc.name}</span>
                    <span className="text-right text-[var(--neon)]">{proc.cpu}</span>
                    <span className="text-right text-[var(--dim)]">{proc.mem}</span>
                    <span
                      className={`text-right ${
                        proc.state === 'RUN' ? 'text-[var(--ok)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {proc.state}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Recent Field Notes & Featured Repos */}
          <section className="hypr-panel" aria-label="Recent field notes and repositories">
            <div className="hypr-panel-head">
              <span>
                <strong>INDEX</strong> // NOTES &amp; REPOS
              </span>
              <span className="text-[var(--muted)]">
                {BLOG_POSTS.length}n · {PROJECTS.length}r
              </span>
            </div>

            <div className="hypr-panel-body sanctum-scroll p-0 divide-y divide-[var(--line)]/70">
              {BLOG_POSTS.slice(0, 2).map((post) => (
                <button
                  key={post.slug}
                  type="button"
                  onClick={() => openApp('blog', { blogSlug: post.slug })}
                  className="w-full text-left px-3 py-2 hover:bg-[var(--surface-2)] transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 text-[9px] text-[var(--muted)]">
                    <span className="text-[var(--gold)]">NOTE // {post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <div className="text-[11px] text-[var(--text)] group-hover:text-[var(--gold)] truncate mt-0.5">
                    {post.title}
                  </div>
                </button>
              ))}

              {PROJECTS.slice(0, 2).map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => openApp('litany', { projectId: proj.id })}
                  className="w-full text-left px-3 py-2 hover:bg-[var(--surface-2)] transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 text-[9px] text-[var(--muted)]">
                    <span className="text-[var(--neon)]">REPO // {proj.status}</span>
                    <span>{proj.year}</span>
                  </div>
                  <div className="text-[11px] text-[var(--text)] group-hover:text-[var(--neon)] truncate mt-0.5">
                    {proj.title}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
