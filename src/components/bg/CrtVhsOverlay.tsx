import { useEffect, useState } from 'react';

function formatTapeTime(seconds: number): string {
  const h = Math.floor(seconds / 3600) % 100;
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

/**
 * Full-viewport convex bulging CRT tube + analog VHS tape overlay.
 * Pure pointer-events: none sibling layer calibrated with a gentle barrel
 * curve so the 32px Waybar and 30px Bottom Footer are never clipped.
 */
export function CrtVhsOverlay() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) {
        setElapsed((s) => s + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const aperturePath =
    'M 14 8 Q 500 1 986 8 Q 995 14 995 26 Q 999 500 995 974 Q 995 986 986 992 Q 500 999 14 992 Q 5 986 5 974 Q 1 500 5 26 Q 5 14 14 8 Z';

  return (
    <div className="crt-vhs-overlay no-print" aria-hidden="true">
      {/* Crisp low-mud scanlines + subtle aperture grille */}
      <div className="crt-scanlines-global" />

      {/* Slow analog VHS tracking distortion band (WCAG-safe, zero rapid flash) */}
      <div className="vhs-tracking-bar" />

      {/* Subtle static tape grain */}
      <div className="vhs-noise-layer" />

      {/* Convex glass dome specular highlight & barrel edge falloff */}
      <div className="crt-glass-bulge" />

      {/* Neutral obsidian convex CRT tube mask */}
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="crt-barrel-frame">
        <path
          fillRule="evenodd"
          fill="#050507"
          d={`M 0 0 H 1000 V 1000 H 0 Z ${aperturePath}`}
        />
        {/* Recessed matte tube inner shadow lip */}
        <path fill="none" stroke="rgba(0,0,0,0.78)" strokeWidth="7" d={aperturePath} />
        {/* Subtle neutral glass rim specular reflections */}
        <path
          fill="none"
          stroke="rgba(230, 228, 221, 0.12)"
          strokeWidth="1.6"
          d="M 16 10 Q 500 3 984 10 Q 993 16 993 28 Q 997 500 993 972"
        />
        <path
          fill="none"
          stroke="rgba(126, 184, 168, 0.08)"
          strokeWidth="1.4"
          d="M 984 990 Q 500 997 16 990 Q 7 984 7 972 Q 3 500 7 28"
        />
      </svg>

      {/* Non-blocking vintage VCR / VHS OSD readout safely above the 30px footer */}
      <div className="vhs-osd">
        <span className="vhs-osd-play">PLAY &#9654;</span>
        <span className="vhs-osd-mode">SP</span>
        <span className="vhs-osd-counter">{formatTapeTime(elapsed)}</span>
        <span className="vhs-osd-tag">VHS-CRT</span>
      </div>
    </div>
  );
}
