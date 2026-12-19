import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, Folder, Github, Pause, Play, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { BLOG_POSTS } from '../../data/blog';
import { useOsStore } from '../../store/osStore';
import { WireframeScene } from '../bg/WireframeScene';
import { WIREFRAME_STUDIES, type WireframeStudy } from '../../lib/wireframe';

export function DesktopHome() {
  const openApp = useOsStore((s) => s.openApp);
  const workspace = useOsStore((s) => s.activeWorkspace);
  const [study, setStudy] = useState<WireframeStudy>('orbit');
  const [paused, setPaused] = useState(false);
  const selectedStudy = WIREFRAME_STUDIES.find((item) => item.id === study)!;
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
        <div className="render-heading"><span><span className="status-dot" /> {paused ? 'paused' : 'live render'}</span><span>{selectedStudy.label.toLowerCase()}</span></div>
        <WireframeScene study={study} paused={paused} />
        <figcaption><span>GL_LINES<br /><b>{selectedStudy.caption}</b></span><span>WebGL / perspective<br />no models. just vertices.</span></figcaption>
      </figure>
      <div className="render-controls" aria-label="Wireframe studies">
        <div role="group" aria-label="Choose a 3D study">{WIREFRAME_STUDIES.map((item, index) => <button key={item.id} type="button" aria-pressed={study === item.id} onClick={() => setStudy(item.id)}><span>{String(index + 1).padStart(2, '0')}</span> {item.label}</button>)}</div>
        <button type="button" className="render-pause" aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={12} /> : <Pause size={12} />}<span>{paused ? 'Play' : 'Pause'}</span></button>
      </div>
      <div className="desktop-files" aria-label="Desktop shortcuts">
        <button type="button" onClick={() => openApp('profile')}><FileText size={23} strokeWidth={1.2} /><span>about.md</span><small>start here</small></button>
        <button type="button" onClick={() => openApp('litany')}><Folder size={24} strokeWidth={1.2} /><span>projects/</span><small>{PROJECTS.length} repositories</small></button>
        <button type="button" onClick={() => openApp('blog')}><FileText size={23} strokeWidth={1.2} /><span>notes/</span><small>{BLOG_POSTS.length} things written down</small></button>
      </div>
      <p className="desktop-hint"><kbd>Ctrl K</kbd> find anything <span>/</span> <kbd>Alt Enter</kbd> terminal <span>/</span> a browser, not a real OS.</p>
    </main>
  );
}