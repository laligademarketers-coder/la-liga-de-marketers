import { useEffect, useRef } from 'react';

// Cubo Rubik 3D en canvas, sin librerías. Representa que sabemos resolver problemas (Lucas arma cubos). Se desarma con movimientos al azar y después
// se arma solo deshaciéndolos, en bucle. Con "reducir movimiento" queda armado y quieto.
// Solo corre en el navegador (useEffect).

// Seis tonos del violeta de la marca (#6A2696), del más claro al más oscuro.
const COLORS = { py: '#f4ecfb', px: '#d6b8f0', pz: '#b07fdd', nx: '#8a45b8', nz: '#6A2696', ny: '#43166a' };
const DIRS = [[1,0,0,'px'],[-1,0,0,'nx'],[0,1,0,'py'],[0,-1,0,'ny'],[0,0,1,'pz'],[0,0,-1,'nz']];
const ID = [[1,0,0],[0,1,0],[0,0,1]];

const mul = (a, b) => a.map(r => [0,1,2].map(j => r[0]*b[0][j] + r[1]*b[1][j] + r[2]*b[2][j]));
const apply = (m, v) => [m[0][0]*v[0]+m[0][1]*v[1]+m[0][2]*v[2], m[1][0]*v[0]+m[1][1]*v[1]+m[1][2]*v[2], m[2][0]*v[0]+m[2][1]*v[1]+m[2][2]*v[2]];
function rot(axis, a) {
  const c = Math.cos(a), s = Math.sin(a);
  if (axis === 0) return [[1,0,0],[0,c,-s],[0,s,c]];
  if (axis === 1) return [[c,0,s],[0,1,0],[-s,0,c]];
  return [[c,-s,0],[s,c,0],[0,0,1]];
}
const round = m => m.map(r => r.map(Math.round));

function makeCube() {
  const cubies = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    // Qué caras de esta pieza tienen color (las que dan hacia afuera en el cubo armado).
    const faces = DIRS.map(([dx, dy, dz, k]) => ({ n: [dx, dy, dz], color: (dx && dx === x) || (dy && dy === y) || (dz && dz === z) ? COLORS[k] : null }));
    cubies.push({ pos: [x, y, z], R: ID, faces });
  }
  return cubies;
}

export default function RubikCube({ className = '', solve = true }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cubies = makeCube();
    let raf, visible = true, yaw = 0.7;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);

    // Secuencia: desarmar (rápido) → pausa → armar (deshaciendo) → pausa → repetir.
    let queue = [], history = [], current = null, phase = 'solved', wait = 90;
    const randomMove = (prev) => {
      let m; do { m = { axis: Math.floor(Math.random() * 3), layer: Math.floor(Math.random() * 3) - 1, dir: Math.random() < 0.5 ? 1 : -1 }; }
      while (prev && prev.axis === m.axis && prev.layer === m.layer);
      return m;
    };
    const nextPhase = () => {
      if (phase === 'solved') {
        phase = 'scramble'; history = [];
        let prev = null; for (let i = 0; i < 12; i++) { prev = randomMove(prev); queue.push({ ...prev, speed: 0.16 }); history.push(prev); }
      } else if (phase === 'scramble') {
        phase = 'pause'; wait = 50;
      } else if (phase === 'pause') {
        phase = 'solve';
        for (let i = history.length - 1; i >= 0; i--) queue.push({ ...history[i], dir: -history[i].dir, speed: 0.075 });
      } else { phase = 'solved'; wait = 120; }
    };
    const commit = (m) => {
      const r = round(rot(m.axis, m.dir * Math.PI / 2));
      for (const c of cubies) if (c.pos[m.axis] === m.layer) { c.pos = apply(r, c.pos).map(Math.round); c.R = round(mul(r, c.R)); }
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const S = Math.min(w, h) * 0.17, cx = w / 2, cy = h / 2 + S * 0.1;
      const view = mul(rot(0, -0.55), rot(1, yaw));
      const quads = [];
      for (const c of cubies) {
        let R = c.R, P = c.pos;
        if (current && c.pos[current.axis] === current.layer) {
          const a = rot(current.axis, current.dir * current.t * Math.PI / 2);
          R = mul(a, R); P = apply(a, P);
        }
        for (const f of c.faces) {
          const n = apply(view, apply(R, f.n));
          if (n[2] <= 0.02) continue;
          // dos ejes del plano de la cara
          const u0 = Math.abs(f.n[0]) ? [0,1,0] : [1,0,0];
          const v0 = [f.n[1]*u0[2]-f.n[2]*u0[1], f.n[2]*u0[0]-f.n[0]*u0[2], f.n[0]*u0[1]-f.n[1]*u0[0]];
          const ctr = apply(view, P.map((p, i) => p + apply(R, f.n)[i] * 0.5));
          const U = apply(view, apply(R, u0)), V = apply(view, apply(R, v0));
          const corners = (k) => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a, b]) => ctr.map((q, i) => q + (U[i]*a + V[i]*b) * 0.5 * k));
          quads.push({ z: ctr[2], n, base: corners(0.98), sticker: f.color && corners(0.8), color: f.color });
        }
      }
      quads.sort((a, b) => a.z - b.z);
      const proj = ([x, y, z]) => { const k = 7 / (7 - z); return [cx + x * S * k, cy - y * S * k]; };
      const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => { const [X, Y] = proj(p); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); };
      for (const q of quads) {
        const shade = 0.55 + 0.45 * q.n[2];
        poly(q.base); ctx.fillStyle = '#121014'; ctx.fill();
        if (q.sticker) {
          poly(q.sticker); ctx.fillStyle = q.color; ctx.globalAlpha = 1; ctx.fill();
          ctx.fillStyle = `rgba(0,0,0,${(1 - shade) * 0.9})`; ctx.fill();
        }
      }
    };

    const step = () => {
      if (!visible) return;
      yaw += 0.003;
      if (current) {
        current.t += current.speed;
        if (current.t >= 1) { commit(current); current = null; }
      } else if (queue.length) {
        current = { ...queue.shift(), t: 0 };
      } else if (wait > 0) wait--;
      else if (solve) nextPhase();
      draw();
    };
    const loop = () => { step(); raf = requestAnimationFrame(loop); };
    draw();
    if (!still) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [solve]);
  return <canvas ref={ref} className={`bx-shape ${className}`} aria-hidden="true" />;
}
