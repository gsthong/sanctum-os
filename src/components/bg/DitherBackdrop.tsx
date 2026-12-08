import { useEffect, useRef } from 'react';

/**
 * Low-resolution ordered Bayer 4x4 dither backdrop.
 * Uses pure arithmetic Bayer evaluation in GLSL (no dynamic array indexing)
 * with an automatic Canvas 2D fallback if WebGL is unavailable.
 */
export function DitherBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (gl) {
      const vsSource = `
        attribute vec2 aPos;
        void main() {
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;
      const fsSource = `
        precision mediump float;
        uniform vec2 uRes;
        uniform float uTime;

        float bayer4(vec2 p) {
          vec2 c = floor(mod(p, 4.0));
          float x = c.x;
          float y = c.y;
          // Pure arithmetic 4x4 Bayer matrix without dynamic indexing
          float b0 = mod(x, 2.0) * 2.0 + mod(y, 2.0);
          float b1 = floor(x / 2.0) * 2.0 + floor(y / 2.0);
          float idx =
            (b0 == 0.0 ? 0.0 : (b0 == 1.0 ? 2.0 : (b0 == 2.0 ? 3.0 : 1.0))) * 4.0 +
            (b1 == 0.0 ? 0.0 : (b1 == 1.0 ? 2.0 : (b1 == 2.0 ? 3.0 : 1.0)));
          return idx / 16.0;
        }

        void main() {
          vec2 cell = floor(gl_FragCoord.xy / 3.0);
          vec2 uv = gl_FragCoord.xy / uRes;

          vec2 goldPool = vec2(0.80 + sin(uTime * 0.14) * 0.05, 0.28 + cos(uTime * 0.11) * 0.05);
          vec2 cyanPool = vec2(0.18 + cos(uTime * 0.12) * 0.04, 0.78 + sin(uTime * 0.10) * 0.04);

          float dGold = smoothstep(0.58, 0.0, distance(uv, goldPool));
          float dCyan = smoothstep(0.52, 0.0, distance(uv, cyanPool));

          float threshold = bayer4(cell);
          float gMask = step(threshold, dGold * 0.28);
          float cMask = step(threshold, dCyan * 0.22);

          vec3 voidCol = vec3(0.0157, 0.0196, 0.0392);
          vec3 goldDot = vec3(0.24, 0.19, 0.09);
          vec3 cyanDot = vec3(0.02, 0.22, 0.27);

          vec3 col = voidCol;
          col = mix(col, goldDot, gMask * 0.55);
          col = mix(col, cyanDot, cMask * 0.45);
          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSource);
      const fs = compile(gl.FRAGMENT_SHADER, fsSource);
      if (vs && fs) {
        const prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW
            );
            const aPos = gl.getAttribLocation(prog, 'aPos');
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

            const uRes = gl.getUniformLocation(prog, 'uRes');
            const uTime = gl.getUniformLocation(prog, 'uTime');

            let raf = 0;
            const start = performance.now();

            const resize = () => {
              const scale = 0.45;
              canvas.width = Math.max(320, Math.floor(window.innerWidth * scale));
              canvas.height = Math.max(200, Math.floor(window.innerHeight * scale));
              gl.viewport(0, 0, canvas.width, canvas.height);
            };
            resize();
            window.addEventListener('resize', resize);

            const render = (now: number) => {
              if (!document.hidden) {
                const t = reducedMotion ? 0 : (now - start) / 1000;
                gl.uniform2f(uRes, canvas.width, canvas.height);
                gl.uniform1f(uTime, t);
                gl.drawArrays(gl.TRIANGLES, 0, 6);
              }
              if (!reducedMotion) {
                raf = requestAnimationFrame(render);
              }
            };

            render(start);
            return () => {
              cancelAnimationFrame(raf);
              window.removeEventListener('resize', resize);
            };
          }
        }
      }
    }

    // Canvas 2D fallback if WebGL is unavailable
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const drawFallback = () => {
      canvas.width = Math.max(320, Math.floor(window.innerWidth * 0.4));
      canvas.height = Math.max(200, Math.floor(window.innerHeight * 0.4));
      ctx.fillStyle = '#04050A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ];
      for (let y = 0; y < canvas.height; y += 3) {
        for (let x = 0; x < canvas.width; x += 3) {
          const u = x / canvas.width;
          const v = y / canvas.height;
          const distGold = Math.hypot(u - 0.8, v - 0.28);
          const distCyan = Math.hypot(u - 0.18, v - 0.78);
          const t = bayer[(y / 3) & 3][(x / 3) & 3] / 16;
          if (Math.max(0, 1 - distGold * 1.9) * 0.25 > t) {
            ctx.fillStyle = 'rgba(200,160,76,0.16)';
            ctx.fillRect(x, y, 2, 2);
          } else if (Math.max(0, 1 - distCyan * 2.0) * 0.2 > t) {
            ctx.fillStyle = 'rgba(0,229,255,0.12)';
            ctx.fillRect(x, y, 2, 2);
          }
        }
      }
    };
    drawFallback();
    window.addEventListener('resize', drawFallback);
    return () => window.removeEventListener('resize', drawFallback);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="absolute inset-0 sanctum-grain opacity-75" />
      <div className="absolute inset-0 sanctum-vignette" />
    </div>
  );
}
