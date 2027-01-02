import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIsoLayoutEffect } from '../../shared/ui';
import { Icon } from './parts';

gsap.registerPlugin(ScrollTrigger);

const Lock = () => (
  <svg className="bx-path-lock" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/**
 * Los pasos unidos por un camino: la línea avanza con el scroll y desbloquea cada paso al llegar.
 * Sin JS o con animaciones reducidas se ven todos desbloqueados.
 */
export function StepsPath({ steps }) {
  const root = useRef(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    const svg = el.querySelector('svg.bx-path-line');
    const [base, line] = svg.querySelectorAll('path');
    const tip = svg.querySelector('circle');
    const items = [...el.querySelectorAll('.bx-path-step')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { p: still ? 1 : 0 };
    let total = 0, stops = [];

    const draw = () => {
      const at = state.p * total;
      line.style.strokeDashoffset = total - at;
      const pt = line.getPointAtLength(at);
      tip.setAttribute('cx', pt.x); tip.setAttribute('cy', pt.y);
      tip.style.opacity = state.p > 0.01 && state.p < 0.99 ? 1 : 0;
      items.forEach((it, i) => it.classList.toggle('is-locked', at < stops[i] - 24));
    };

    // el trazo se calcula con la posición real de cada paso: en zigzag de a dos, o recto si van en columna
    const measure = () => {
      const c = items.map(it => {
        const n = it.querySelector('.bx-path-node');
        return [n.offsetLeft + n.offsetWidth / 2, n.offsetTop + n.offsetHeight / 2]; // medido desde el panel
      });
      const r = 18, d = [`M${c[0]}`];
      for (let i = 1; i < c.length; i++) {
        const [x0, y0] = c[i - 1], [x, y] = c[i];
        if (Math.abs(y - y0) < 4 || Math.abs(x - x0) < 4) d.push(`L${x} ${y}`);
        else {
          const xr = el.clientWidth - 20, a = items[i - 1], m = (a.offsetTop + a.offsetHeight + items[i].offsetTop) / 2;
          d.push(`H${xr - r}Q${xr} ${y0} ${xr} ${y0 + r}V${m - r}Q${xr} ${m} ${xr - r} ${m}H${x + r}Q${x} ${m} ${x} ${m + r}V${y}`);
        }
      }
      stops = d.map((_, i) => { line.setAttribute('d', d.slice(0, i + 1).join('')); return i ? line.getTotalLength() : 0; });
      total = stops[stops.length - 1];
      base.setAttribute('d', d.join(''));
      line.style.strokeDasharray = total;
      draw();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const tween = still ? null : gsap.to(state, {
      p: 1, ease: 'none', onUpdate: draw,
      scrollTrigger: { trigger: el, start: 'top 72%', end: () => (el.offsetHeight > innerHeight * 0.8 ? 'bottom 72%' : 'center 52%'), scrub: 0.5, invalidateOnRefresh: true },
    });
    return () => { ro.disconnect(); tween?.scrollTrigger.kill(); tween?.kill(); };
  }, []);

  return (
    <div className="bx-path" ref={root}>
      <svg className="bx-path-line" aria-hidden="true"><path /><path /><circle r="5" /></svg>
      <ol>
        {steps.map(st => (
          <li className="bx-path-step" key={st.title}>
            <span className="bx-path-node"><Icon name={st.icon} /><Lock /></span>
            <span className="bx-step-n">{st.when}</span>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
