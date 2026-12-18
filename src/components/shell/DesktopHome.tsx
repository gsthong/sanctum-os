import { ArrowDownRight, ArrowUpRight, FileText, Folder, Github, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { BLOG_POSTS } from '../../data/blog';
import { useOsStore } from '../../store/osStore';
import { WireframeScene } from '../bg/WireframeScene';

export function DesktopHome() {
  const openApp = useOsStore((s) => s.openApp);
  const workspace = useOsStore((s) => s.activeWorkspace);
  return (
    <main className="desktop-home" aria-label="Portfolio desktop">
      <div className="desktop-copy">
        <p className="eyebrow"><span className="status-dot" /> /home/hexx / workspace {String(workspace).padStart(2, '0')}</p>
        <h1>Hi, I'm Thong.<br /><span>Make yourself<br />at <em>~/home.</em></span></h1>
        <p className="desktop-description">Data science student. Building agent systems,<br className="desktop-break" /> simulations, and the occasional useful thing.</p>
        <div className="desktop-actions"><button className="primary-button" type="button" onClick={() => openApp('litany')}>Browse projects <ArrowDownRight size={16} /></button><button className="secondary-button" type="button" onClick={() => openApp('terminal')}><Terminal size={14} /> Open a terminal</button></div>
        <div className="desktop-links"><a href={PROFILE.links.github} target="_blank" rel="noreferrer"><Github size={12} /> github/gsthong <ArrowUpRight size={11} /></a><a href={`mailto:${PROFILE.links.email}`}>Say hello <ArrowUpRight size={11} /></a></div>
      </div>
      <figure className="desktop-render">
        <div className="render-heading"><span><span className="status-dot" /> live render</span><span>01 / orbital study</span></div>
        <WireframeScene />
        <figcaption><span>GL_LINES<br /><b>A small world, from a few lines.</b></span><span>WebGL / perspective<br />move slowly. look closer.</span></figcaption>
      </figure>
      <div className="desktop-files" aria-label="Desktop shortcuts">
        <button type="button" onClick={() => openApp('profile')}><FileText size={23} strokeWidth={1.2} /><span>about.md</span><small>start here</small></button>
        <button type="button" onClick={() => openApp('litany')}><Folder size={24} strokeWidth={1.2} /><span>projects/</span><small>{PROJECTS.length} repositories</small></button>
        <button type="button" onClick={() => openApp('blog')}><FileText size={23} strokeWidth={1.2} /><span>notes/</span><small>{BLOG_POSTS.length} things written down</small></button>
      </div>
      <p className="desktop-hint"><kbd>Ctrl K</kbd> find anything <span>/</span> <kbd>Alt Enter</kbd> terminal <span>/</span> a browser, not a real OS.</p>
    </main>
  );
}