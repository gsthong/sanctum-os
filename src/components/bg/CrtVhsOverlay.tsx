import { useEffect, useState } from 'react';

function formatTapeTime(seconds: number): string {
  const h = Math.floor(seconds / 3600) % 100;
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

/**
 * Full-viewport convex bulging CRT tube + analog VHS tape overlay.
 * Pure pointer-events: none sibling layer so fixed positioning and
 * window drag/resize hit-testing remain completely untouched.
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

  return (
    <div className="crt-vhs-overlay no-print" aria-hidden="true">
      {/* Fine horizontal scanlines + subtle RGB phosphor aperture grille */}
      <div className="crt-scanlines-global" />

      {/* Slow analog VHS tracking distortion band (WCAG-safe, zero rapid flash) */}
      <div className="vhs-tracking-bar" />

      {/* Subtle static tape grain */}
      <div className="vhs-noise-layer" />

      {/* Convex glass dome specular highlight & barrel edge falloff */}
      <div className="crt-glass-bulge" />

      {/* Bulging convex CRT tube mask (bowed quadratic Bezier cutout) */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="crt-barrel-frame"
      >
        <path
          fillRule="evenodd"
          fill="#060807"
          d="M 0 0 H 1000 V 1000 H 0 Z M 24 14 Q 500 2 976 14 Q 992 22 992 40 Q 998 500 992 960 Q 992 978 976 986 Q 500 998 24 986 Q 8 978 8 960 Q 2 500 8 40 Q 8 22 24 14 Z"
        />
        {/* Recessed matte tube inner shadow lip */}
        <path
          fill="none"
          stroke="rgba(0,0,0,0.82)"
          strokeWidth="10"
          d="M 24 14 Q 500 2 976 14 Q 992 22 992 40 Q 998 500 992 960 Q 992 978 976 986 Q 500 998 24 986 Q 8 978 8 960 Q 2 500 8 40 Q 8 22 24 14 Z"
        />
        {/* Subtle curved glass rim reflection along top-left & bottom-right */}
        <path
          fill="none"
          stroke="rgba(210, 224, 185, 0.16)"
          strokeWidth="2.2"
          d="M 26 16 Q 500 4 974 16 Q 990 24 990 42 Q 996 500 990 958"
        />
        <path
          fill="none"
          stroke="rgba(165, 200, 175, 0.08)"
          strokeWidth="1.6"
          d="M 974 984 Q 500 996 26 984 Q 10 976 10 958 Q 4 500 10 42"
        />
      </svg>

      {/* Non-blocking vintage VCR / VHS OSD readout (desktop bottom-left corner) */}
      <div className="vhs-osd">
        <span className="vhs-osd-play">PLAY &#9654;</span>
        <span className="vhs-osd-mode">SP</span>
        <span className="vhs-osd-counter">{formatTapeTime(elapsed)}</span>
        <span className="vhs-osd-tag">VHS-CRT</span>
      </div>
    </div>
  );
}
