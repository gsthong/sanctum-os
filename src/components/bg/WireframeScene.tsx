import { useEffect, useRef } from 'react';
import { createWireframeGeometry, projectPoint, type WireframeStudy } from '../../lib/wireframe';

interface WireframeSceneProps {
  className?: string;
  floor?: boolean;
  study?: WireframeStudy;
  paused?: boolean;
}

export function WireframeScene({ className = '', floor = true, study = 'orbit', paused = false }: WireframeSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const pausedRef = useRef(paused);
  const playbackRef = useRef(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    playbackRef.current();
  }, [paused]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const geometry = createWireframeGeometry(study);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
    let draw: (time: number) => void;
    let dispose = () => {};
    let renderer = 'canvas';

    const initializeGL = () => {
      if (!gl) return false;
      const shaders: WebGLShader[] = [];
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        shaders.push(shader);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
      };
      const vertex = compile(gl.VERTEX_SHADER, `
        attribute vec3 position;
        attribute vec3 color;
        uniform float angle;
        uniform float aspect;
        varying vec4 tint;
        void main() {
          vec3 p = position;
          p.xz = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p.xz;
          p.yz = mat2(cos(-0.2), sin(-0.2), -sin(-0.2), cos(-0.2)) * p.yz;
          float depth = p.z + 6.0;
          gl_Position = vec4(p.x * 2.8 / aspect, p.y * 2.8, depth - 0.2, depth);
          tint = vec4(color, clamp(1.35 - depth * 0.105, 0.08, 0.85));
        }
      `);
      const fragment = compile(gl.FRAGMENT_SHADER, `
        precision mediump float;
        varying vec4 tint;
        void main() { gl_FragColor = tint; }
      `);
      const program = gl.createProgram();
      const buffer = gl.createBuffer();
      dispose = () => {
        shaders.forEach((shader) => gl.deleteShader(shader));
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      };
      if (!vertex || !fragment || !program || !buffer) return false;
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, geometry.vertices, gl.STATIC_DRAW);
      for (const [name, offset] of [['position', 0], ['color', 12]] as const) {
        const attribute = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(attribute);
        gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 24, offset);
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const angle = gl.getUniformLocation(program, 'angle');
      const aspect = gl.getUniformLocation(program, 'aspect');
      draw = (time) => {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(aspect, canvas.width / canvas.height);
        gl.uniform1f(angle, time * 0.00012 + 0.4);
        gl.drawArrays(gl.LINES, 0, geometry.objectVertices);
        if (floor) {
          gl.uniform1f(angle, 0);
          gl.drawArrays(gl.LINES, geometry.objectVertices, geometry.vertices.length / 6 - geometry.objectVertices);
        }
      };
      return true;
    };

    if (initializeGL()) {
      renderer = 'webgl';
    } else {
      dispose();
      // A canvas cannot switch context types after obtaining WebGL.
      const replacement = document.createElement('canvas');
      replacement.setAttribute('aria-hidden', 'true');
      canvas.replaceWith(replacement);
      canvas = replacement;
      const context = replacement.getContext('2d');
      draw = (time) => {
        if (!context) return;
        const { width, height } = replacement;
        context.clearRect(0, 0, width, height);
        const count = floor ? geometry.vertices.length : geometry.objectVertices * 6;
        for (let i = 0; i < count; i += 12) {
          const angle = i < geometry.objectVertices * 6 ? time * 0.00012 + 0.4 : 0;
          const a = projectPoint([geometry.vertices[i], geometry.vertices[i + 1], geometry.vertices[i + 2]], angle, width / height);
          const b = projectPoint([geometry.vertices[i + 6], geometry.vertices[i + 7], geometry.vertices[i + 8]], angle, width / height);
          if (a[2] <= 0.1 || b[2] <= 0.1) continue;
          context.strokeStyle = `rgba(${geometry.vertices[i + 3] * 255},${geometry.vertices[i + 4] * 255},${geometry.vertices[i + 5] * 255},0.5)`;
          context.beginPath();
          context.moveTo((a[0] + 1) * width / 2, (1 - a[1]) * height / 2);
          context.lineTo((b[0] + 1) * width / 2, (1 - b[1]) * height / 2);
          context.stroke();
        }
      };
    }
    host.dataset.renderer = renderer;
    host.dataset.study = study;
    let frame = 0;
    let last = 0;
    let visible = true;
    let contextLost = false;
    const render = (now: number) => {
      if (!last) last = now;
      if (now - last >= 40) {
        elapsedRef.current += now - last;
        draw(elapsedRef.current);
        last = now;
      }
      frame = requestAnimationFrame(render);
    };
    const resize = () => {
      const bounds = host.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(bounds.width * ratio));
      canvas.height = Math.max(1, Math.floor(bounds.height * ratio));
      if (!contextLost) draw(motion.matches ? 0 : elapsedRef.current);
    };
    const syncPlayback = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!contextLost) draw(motion.matches ? 0 : elapsedRef.current);
      if (!motion.matches && !pausedRef.current && !contextLost && visible && !document.hidden) frame = requestAnimationFrame(render);
    };
    playbackRef.current = syncPlayback;
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncPlayback(); });
    observer.observe(host);
    const onContextLost = (event: Event) => { event.preventDefault(); contextLost = true; cancelAnimationFrame(frame); host.dataset.renderer = 'unavailable'; };
    const onContextRestored = () => {
      if (initializeGL()) { contextLost = false; host.dataset.renderer = 'webgl'; resize(); syncPlayback(); }
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    motion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    resize();
    syncPlayback();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      motion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      dispose();
      playbackRef.current = () => {};
      host.replaceChildren();
    };
  }, [floor, study]);

  return <div ref={hostRef} className={`wireframe-scene ${className}`} aria-hidden="true" />;
}