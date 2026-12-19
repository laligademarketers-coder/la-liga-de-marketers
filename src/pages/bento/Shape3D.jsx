import { useEffect, useRef } from 'react';

// Icosaedro 3D en canvas, sin librerías: caras con sombreado violeta y bordes con brillo.
// Gira lento; con "reducir movimiento" queda quieto. Solo corre en el navegador (useEffect).
const P = (1 + Math.sqrt(5)) / 2;
const V = [[-1,P,0],[1,P,0],[-1,-P,0],[1,-P,0],[0,-1,P],[0,1,P],[0,-1,-P],[0,1,-P],[P,0,-1],[P,0,1],[-P,0,-1],[-P,0,1]];
const F = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];

export default function Shape3D({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, t = 0.6, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== w * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const s = Math.min(w, h) * 0.24, cx = w / 2, cy = h / 2;
      const ay = t, ax = 0.45 + Math.sin(t * 0.6) * 0.15;
      const R = V.map(([x, y, z]) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
        const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        return [x1, y2, z2];
      });
      const faces = F.map(f => {
        const [a, b, c] = f.map(i => R[i]);
        const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], v = [c[0]-a[0], c[1]-a[1], c[2]-a[2]];
        const n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
        const len = Math.hypot(...n); const nz = n[2] / len;
        const light = Math.max(0, (n[0] * -0.4 + n[1] * -0.6 + n[2] * 0.7) / len);
        return { f, z: (a[2] + b[2] + c[2]) / 3, nz, light };
      }).sort((p, q) => p.z - q.z);
      for (const { f, nz, light } of faces) {
        if (nz < 0) continue;
        ctx.beginPath();
        f.forEach((i, k) => { const [x, y, z] = R[i]; const k2 = 1 + z * 0.08; const px = cx + x * s * k2, py = cy + y * s * k2; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
        ctx.closePath();
        const l = 18 + light * 52;
        ctx.fillStyle = `hsl(278 62% ${l}%)`; ctx.fill();
        ctx.strokeStyle = `rgba(214,170,255,${0.25 + light * 0.55})`; ctx.lineWidth = 1.2; ctx.stroke();
      }
    };
    const loop = () => { if (visible) { t += 0.004; draw(); } raf = requestAnimationFrame(loop); };
    draw(); if (!still) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={`bx-shape ${className}`} aria-hidden="true" />;
}
