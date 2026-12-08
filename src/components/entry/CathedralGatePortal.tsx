import { useEffect, useState } from 'react';
import { useOsStore } from '../../store/osStore';

/**
 * Signature Cathedral Gate Portal transition:
 * A wireframe gothic archway approaches from afar in 3D perspective,
 * then swings its double doors open revealing a golden-cyan threshold.
 */
export function CathedralGatePortal() {
  const setStage = useOsStore((s) => s.setStage);
  const portalReturnToDesktop = useOsStore((s) => s.portalReturnToDesktop);
  const [phase, setPhase] = useState<'approach' | 'open' | 'fade'>('approach');

  useEffect(() => {
    const finish = () => {
      setStage(portalReturnToDesktop ? 'desktop' : 'boot');
    };

    const t1 = setTimeout(() => setPhase('open'), 380);
    const t2 = setTimeout(() => setPhase('fade'), 920);
    const t3 = setTimeout(finish, 1180);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', onKey);
    };
  }, [portalReturnToDesktop, setStage]);

  const skip = () => setStage(portalReturnToDesktop ? 'desktop' : 'boot');

  return (
    <div
      onClick={skip}
      className={`fixed inset-0 z-50 bg-[#030408] flex items-center justify-center overflow-hidden cursor-pointer transition-opacity duration-300 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ perspective: '1100px' }}
      role="presentation"
    >
      {/* Distant horizon grid lines */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(200,160,76,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Approaching gothic archway container */}
      <div
        className="relative w-[340px] h-[440px] sm:w-[420px] sm:h-[520px] transition-transform duration-700 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform:
            phase === 'approach'
              ? 'scale(0.38) translateZ(-120px)'
              : phase === 'open'
                ? 'scale(1.08) translateZ(40px)'
                : 'scale(1.45) translateZ(180px)',
        }}
      >
        {/* Inner threshold light slit revealed as doors swing */}
        <div
          className={`absolute inset-x-[20%] top-[24%] bottom-[8%] transition-opacity duration-500 ${
            phase === 'approach' ? 'opacity-15' : 'opacity-90'
          }`}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(200,160,76,0.42) 0%, rgba(0,229,255,0.16) 45%, transparent 78%)',
          }}
        />

        {/* Wireframe pointed cathedral arch SVG */}
        <svg
          viewBox="0 0 400 500"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          {/* Outer pointed arch */}
          <path
            d="M40 480 L40 205 Q40 85 200 24 Q360 85 360 205 L360 480"
            stroke="#C8A04C"
            strokeWidth="1.8"
          />
          <path
            d="M64 480 L64 212 Q64 112 200 52 Q336 112 336 212 L336 480"
            stroke="#E8E6DF"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          {/* Rose tracery oculus */}
          <circle cx="200" cy="148" r="34" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="200" cy="148" r="14" stroke="#C8A04C" strokeWidth="1.2" />
          <path
            d="M200 114 L200 182 M166 148 L234 148 M176 124 L224 172 M224 124 L176 172"
            stroke="#C8A04C"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          {/* Threshold floor line */}
          <line x1="20" y1="480" x2="380" y2="480" stroke="#C8A04C" strokeWidth="1.5" />
        </svg>

        {/* Left swinging door */}
        <div
          className="absolute left-[18%] right-[50%] top-[41%] bottom-[4%] border border-[#C8A04C]/80 bg-[#070910]/95 transition-transform duration-500 ease-in-out"
          style={{
            transformOrigin: 'left center',
            transform: phase === 'approach' ? 'rotateY(0deg)' : 'rotateY(-84deg)',
          }}
        >
          <div className="h-full w-full p-3 flex flex-col justify-between border border-[#E8E6DF]/15">
            <div className="h-12 border border-[#C8A04C]/35" />
            <div className="text-[10px] tracking-[0.3em] text-[#C8A04C]/70 text-right pr-1">I</div>
            <div className="h-24 border border-[#00E5FF]/25" />
          </div>
        </div>

        {/* Right swinging door */}
        <div
          className="absolute left-[50%] right-[18%] top-[41%] bottom-[4%] border border-[#C8A04C]/80 bg-[#070910]/95 transition-transform duration-500 ease-in-out"
          style={{
            transformOrigin: 'right center',
            transform: phase === 'approach' ? 'rotateY(0deg)' : 'rotateY(84deg)',
          }}
        >
          <div className="h-full w-full p-3 flex flex-col justify-between border border-[#E8E6DF]/15">
            <div className="h-12 border border-[#C8A04C]/35" />
            <div className="text-[10px] tracking-[0.3em] text-[#C8A04C]/70 pl-1">II</div>
            <div className="h-24 border border-[#00E5FF]/25" />
          </div>
        </div>
      </div>

      {/* Subtle caption + skip hint */}
      <div className="absolute bottom-8 inset-x-0 flex flex-col items-center gap-1.5 text-center px-4">
        <span className="font-editorial text-xs tracking-[0.32em] text-[var(--gold)] uppercase">
          SANCTUM THRESHOLD // ENTERING ARCH SHELL
        </span>
        <span className="text-[11px] text-[var(--dim)]">Click or press Esc to skip</span>
      </div>
    </div>
  );
}
