import { useEffect } from 'react';
import { WireframeScene } from '../bg/WireframeScene';
import { useOsStore } from '../../store/osStore';

export function SystemTransition() {
  const setStage = useOsStore((s) => s.setStage);
  const returnToDesktop = useOsStore((s) => s.portalReturnToDesktop);

  useEffect(() => {
    const finish = () => setStage(returnToDesktop ? 'desktop' : 'boot');
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 950;
    const timer = setTimeout(finish, delay);
    return () => clearTimeout(timer);
  }, [returnToDesktop, setStage]);

  return (
    <section className="system-transition" aria-label="Starting Hyprland session">
      <WireframeScene />
      <p>
        exec hyprland // mounting /home/hexx
        <span className="cursor-block" />
      </p>
      <button
        className="secondary-button"
        type="button"
        onClick={() => setStage('desktop')}
      >
        [SKIP]
      </button>
    </section>
  );
}
