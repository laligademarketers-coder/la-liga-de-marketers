import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { WaLink } from './ui';

const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const clamp = x => Math.min(1, Math.max(0, x));
const part = (p, a, b) => { const x = clamp((p - a) / (b - a)); return x * x * (3 - 2 * x); };
const mix = (a, b, x) => a + (b - a) * x;

const Half = ({ id, d, x1, x2 }) => (
  <svg className={`lo-half lo-${id}`} viewBox="0 0 500 500" aria-hidden="true">
    <defs><linearGradient id={`lo-g-${id}`} gradientUnits="userSpaceOnUse" x1={x1} x2={x2} y1="0" y2="0"><stop stopColor="#E08BD7" /><stop offset="1" stopColor="#4A1688" /></linearGradient></defs>
    <path d={d} fill={`url(#lo-g-${id})`} />
  </svg>
);

/**
 * Cierre de cada página: el logo se abre con el scroll y sale la pregunta; al juntarse
 * a la izquierda, la mitad derecha la va tapando y deja el nombre al costado.
 * Sin JS o con animaciones reducidas queda todo quieto y a la vista.
 */
export function LogoOutro() {
  const root = useRef(null);

  useIso(() => {
    const el = root.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const $ = s => el.querySelector(s);
    const L = $('.lo-l'), R = $('.lo-r'), ask = $('.lo-ask'), name = $('.lo-name'), cta = $('.lo-cta'), row = $('.lo-row');
    el.classList.add('is-live');
    let m, raf = 0;

    const measure = () => {
      const S = $('.lo-mark').offsetWidth, W = row.offsetWidth, nw = name.offsetWidth, gap = S * .1;
      const total = S * .96 + gap + nw;
      m = { S, W, qw: ask.offsetWidth, nw, fx: (W - total) / 2 + S * .48, tx: (W + total) / 2 - nw };
    };
    const draw = () => {
      raf = 0;
      const box = el.getBoundingClientRect(), run = box.height - innerHeight;
      const p = clamp(-box.top / run);
      const { S, W, qw, fx, tx } = m;
      const open = part(p, .06, .36), close = part(p, .58, .9);
      const d = open * (qw / 2 + S * .03);
      const xl = mix(W / 2 - d, fx, close), xr = mix(W / 2 + d, fx, close);
      const k = mix(1.18, 1, open);
      L.style.transform = `translate(${xl - S / 2}px,-50%) scale(${k})`;
      R.style.transform = `translate(${xr - S / 2}px,-50%) scale(${k})`;
      // la pregunta vive entre las dos mitades; el nombre, a la derecha de la mitad derecha
      const q0 = (W - qw) / 2, left = xl - S * .086 * k - q0, right = q0 + qw - (xr + S * .086 * k);
      ask.style.transform = `translate(${q0}px,-50%)`;
      ask.style.clipPath = `inset(-20% ${Math.max(-10, right)}px -20% ${Math.max(-10, left)}px)`;
      ask.style.opacity = part(open, 0, .15) * (1 - part(close, .75, .95));
      name.style.transform = `translate(${tx}px,-50%)`;
      name.style.clipPath = `inset(-20% -10px -20% ${Math.max(-10, xr + S * .5 - tx)}px)`;
      name.style.opacity = close > 0 ? 1 : 0;
      const c = part(p, .28, .4);
      cta.style.opacity = c;
      cta.style.transform = `translateY(${(1 - c) * 18}px)`;
      cta.style.visibility = c > 0 ? 'visible' : 'hidden';
    };
    const ask2draw = () => { raf = raf || requestAnimationFrame(draw); };
    const resize = () => { measure(); ask2draw(); };
    measure(); draw();
    document.fonts?.ready.then(resize);
    addEventListener('scroll', ask2draw, { passive: true });
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', ask2draw); removeEventListener('resize', resize); el.classList.remove('is-live'); };
  }, []);

  return (
    <section className="lo site-lo t-dark" ref={root} aria-labelledby="lo-title">
      <div className="lo-stage">
        <div className="lo-row">
          <h2 className="lo-ask" id="lo-title">¿Qué le falta <em>a tu negocio?</em></h2>
          <div className="lo-mark">
            <Half id="l" x1="10" x2="207" d="M207 40.4A210 210 0 0 0 207 459.6V375.3A126 126 0 0 1 207 124.7Z" />
            <Half id="r" x1="293" x2="490" d="M293 40.4A210 210 0 0 1 293 459.6V375.3A126 126 0 0 0 293 124.7Z" />
          </div>
          <p className="lo-name">La Liga de <span>Marketers</span></p>
        </div>
        <div className="lo-cta"><WaLink location="logo_outro" business className="btn-wa">Pedir diagnóstico sin costo</WaLink></div>
      </div>
    </section>
  );
}
