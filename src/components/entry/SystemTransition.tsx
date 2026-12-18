import { useEffect } from 'react';
import { WireframeScene } from '../bg/WireframeScene';
import { useOsStore } from '../../store/osStore';

export function SystemTransition() {
  const setStage = useOsStore((s) => s.setStage);
  const returnToDesktop = useOsStore((s) => s.portalReturnToDesktop);
  useEffect(() => {
    const finish = () => setStage(returnToDesktop ? 'desktop' : 'boot');
    const timer = setTimeout(finish, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1250);
    return () => clearTimeout(timer);
  }, [returnToDesktop, setStage]);
  return <section className="system-transition" aria-label="Opening desktop"><WireframeScene /><p>connecting to /home/hexx<span className="cursor-block" /></p><button className="text-button" type="button" onClick={() => setStage('desktop')}>Skip animation</button></section>;
}