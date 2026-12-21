import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { RUBIK as r, FACES, LAYERS, ANSWERS, QUESTIONS, PROFILE } from './rubik-content';
import { RUBIK_PATH } from '../shared/phases';
import { SERVICES_PATH } from './services-content';
import { initPageMotion } from './motion';
import { Icon, ShaderBg, Lines, RubikCube } from './bento/parts';
import { initTilt } from './bento/tilt';
import { pushEvent } from '../landing/tracking';
import { WA_NUMBER } from '../landing/data';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import './rubik.css';
import { watchTheme } from '../shared/theme';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FACE_POS = ['front', 'right', 'top', 'left', 'back', 'bottom']; // dónde va cada cara en el cubo 3D
const faceIdx = id => FACES.findIndex(f => f.id === id);

// Todas las preguntas en orden: primero el negocio (sin puntaje), después las 6 caras.
const P = PROFILE.length;
const ALL = [
  ...PROFILE.map(p => ({ ...p, type: 'profile' })),
  ...QUESTIONS.map(q => ({ ...q, type: 'score', options: ANSWERS.map(a => a.label) })),
];
const valueOf = (k, a) => (ALL[k].type === 'score' && a != null ? ANSWERS[a].v : null);

/** Puntaje de cada cara (0 a 6). */
function scoreFaces(answers) {
  return FACES.map(f => {
    let sum = 0;
    QUESTIONS.forEach((q, i) => { if (q.face === f.id && answers[P + i] != null) sum += valueOf(P + i, answers[P + i]); });
    return { ...f, sum, pct: Math.round((sum / 6) * 100) };
  });
}

/** Potencial como cliente según el perfil (solo para modo reunión y analítica). */
function fitOf(answers) {
  let pts = 0;
  PROFILE.forEach((p, k) => { if (p.fit && answers[k] != null) pts += p.fit[answers[k]]; });
  const budget = answers[PROFILE.findIndex(p => p.id === 'inversion')] ?? 0;
  return pts >= 9 && budget >= 2 ? 'Alto' : pts >= 5 && budget >= 1 ? 'Medio' : 'Bajo';
}

// Patrón real de armado (método por capas): primero la cara de arriba y su fila, después la capa del medio,
// al final la cara de abajo y la última fila. Caras: 0 frente, 1 derecha, 2 arriba, 3 izquierda, 4 atrás, 5 abajo.
const SIDES = [0, 1, 3, 4];
const TOP = 2, BOTTOM = 5;
const STAGES = [
  { name: 'La cruz de arriba', pieces: [...[1, 3, 5, 7].map(k => [TOP, k]), ...SIDES.map(f => [f, 1])] },
  { name: 'La primera capa', pieces: [...[0, 2, 6, 8].map(k => [TOP, k]), ...SIDES.flatMap(f => [[f, 0], [f, 2]])] },
  { name: 'La capa del medio', pieces: SIDES.flatMap(f => [[f, 3], [f, 5]]) },
  { name: 'La cruz de abajo', pieces: [1, 3, 5, 7].map(k => [BOTTOM, k]) },
  { name: 'Las esquinas de abajo', pieces: [0, 2, 6, 8].map(k => [BOTTOM, k]) },
  { name: 'La última capa', pieces: SIDES.flatMap(f => [[f, 6], [f, 8]]) },
  { name: 'El último giro', pieces: SIDES.map(f => [f, 7]) },
];
const PIECES = STAGES.flatMap((st, n) => st.pieces.map(([f, k]) => ({ f, k, n })));
const stageAt = progress => {
  const placed = Math.round(progress * PIECES.length);
  return placed >= PIECES.length ? STAGES.length : PIECES[placed].n;
};

// Geometría de cada cara (x derecha, y abajo, z hacia la pantalla): normal, eje de columnas y eje de filas.
// El orden coincide con FACE_POS: frente, derecha, arriba, izquierda, atrás, abajo.
const GEO = [
  { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
  { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] },
  { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
  { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
  { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] },
];
const rotate = ([x, y, z], rx, ry) => {
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  const x1 = cy * x + sy * z, z1 = -sy * x + cy * z;
  return [x1, cx * y - sx * z1, sx * y + cx * z1];
};

/** Cubo 3D dibujado en canvas (funciona igual en todos los navegadores): con cada respuesta se acomodan
 * piezas siguiendo el armado real, gira un cuarto por respuesta y al final queda armado. */
function Cube({ progress, turn = 0, spin }) {
  const ref = useRef(null);
  const state = useRef({});
  const placed = Math.round(progress * PIECES.length);
  const ok = new Set(PIECES.slice(0, placed).map(p => `${p.f}-${p.k}`));
  const stage = stageAt(progress);
  state.current.colors = FACES.map((f, fi) => Array.from({ length: 9 }, (_, k) =>
    k === 4 || ok.has(`${fi}-${k}`) ? f.color : FACES[(fi + 1 + ((k * 7 + fi * 3) % 5)) % 6].color));
  // Mira desde arriba mientras arma las primeras capas y desde abajo para la última.
  state.current.target = [stage >= 3 ? 26 : -26, -35 - turn * 90];
  state.current.spin = spin;

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = state.current;
    st.cur = st.cur || [...st.target];
    let raf, t0 = performance.now();
    const draw = now => {
      const W = cv.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(W * dpr)) { cv.width = cv.height = Math.round(W * dpr); }
      let [tx, ty] = st.target;
      if (st.spin) { const t = (now - t0) / 1000; tx = -27 + 3 * Math.sin(t * 0.9); ty = -45 + 17 * Math.sin(t * 0.5); }
      const k = still ? 1 : 0.08;
      st.cur[0] += (tx - st.cur[0]) * k; st.cur[1] += (ty - st.cur[1]) * k;
      const rx = st.cur[0] * Math.PI / 180, ry = st.cur[1] * Math.PI / 180;
      const S = (W * dpr) / 3.9, C = (W * dpr) / 2, D = 9;
      const proj = p => { const q = rotate(p, rx, ry); const f = D / (D - q[2]); return [C + q[0] * S * f, C + q[1] * S * f]; };
      const quad = (pts, fill) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
      ctx.clearRect(0, 0, cv.width, cv.height);
      GEO.map((g, fi) => ({ g, fi, z: rotate(g.n, rx, ry)[2] }))
        .filter(f => f.z > 0.001)
        .sort((a, b) => a.z - b.z)
        .forEach(({ g, fi, z }) => {
          const at = (a, b) => [0, 1, 2].map(i => g.n[i] + g.u[i] * a + g.v[i] * b);
          quad([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)].map(proj), '#0b0b0b');
          const cell = 2 / 3, gap = 0.07;
          for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
            const a0 = -1 + c * cell + gap, a1 = -1 + (c + 1) * cell - gap, b0 = -1 + r * cell + gap, b1 = -1 + (r + 1) * cell - gap;
            const pts = [at(a0, b0), at(a1, b0), at(a1, b1), at(a0, b1)].map(proj);
            quad(pts, st.colors[fi][r * 3 + c]);
            quad(pts, `rgba(0,0,0,${(0.32 * (1 - z)).toFixed(3)})`); // sombra según el ángulo
          }
        });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`rk-cube${progress >= 1 ? ' is-solved' : ''}`} aria-hidden="true">
      <canvas ref={ref} className="rk-cv" />
    </div>
  );
}

const scrollToTool = () => {
  const el = document.getElementById('diagnostico');
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90, duration: 0.9 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

/** El diagnóstico: intro → perfil + 18 preguntas → resultado (parte libre y mapa de pasos con email). */
function Diagnostic() {
  const [step, setStep] = useState('intro'); // intro | quiz | result
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(() => Array(ALL.length).fill(null)); // índice de la opción elegida
  const [notes, setNotes] = useState(() => Array(ALL.length).fill(''));
  const [meeting, setMeeting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [sub, setSub] = useState('idle'); // idle | sending | invalid | error

  // Modo reunión (?modo=reunion): notas por pregunta, potencial del cliente, plan sin email y nombre para el PDF.
  useEffect(() => {
    if (new URLSearchParams(location.search).get('modo') === 'reunion') { setMeeting(true); setUnlocked(true); }
  }, []);

  const faces = useMemo(() => scoreFaces(answers), [answers]);
  const scored = answers.slice(P);
  const total = Math.round((scored.reduce((a, v, k) => a + (valueOf(P + k, v) || 0), 0) / (QUESTIONS.length * 2)) * 100);
  const layerOf = fs => [1, 2, 3].find(n => !fs.filter(f => f.layer === n).every(f => f.sum >= 4)) || 4;
  const layer = layerOf(faces);
  const fixes = QUESTIONS.map((q, k) => ({ ...q, k: P + k, v: valueOf(P + k, answers[P + k]), layer: FACES[faceIdx(q.face)].layer }))
    .filter(x => x.v != null && x.v < 2)
    .sort((a, b) => a.layer - b.layer || a.v - b.v);
  const fit = fitOf(answers);
  const business = String(answers[0] || '').trim();
  const pick = id => { const k = PROFILE.findIndex(p => p.id === id); return answers[k] != null ? PROFILE[k].options[answers[k]] : null; };

  const q = ALL[i];
  const answered = answers.filter(a => a != null).length;
  const progress = step === 'result' ? 1 : answered / ALL.length;

  const start = () => { setStep('quiz'); setI(0); pushEvent('rubik_start', { mode: meeting ? 'reunion' : 'web' }); scrollToTool(); };
  const answer = n => {
    const next = answers.slice(); next[i] = n; setAnswers(next);
    if (i < ALL.length - 1) setTimeout(() => setI(i + 1), meeting ? 0 : 260);
    else {
      setStep('result');
      pushEvent('rubik_complete', {
        rubik_layer: layerOf(scoreFaces(next)), rubik_fit: fitOf(next),
        rubik_rubro: PROFILE[1].options[next[1]], rubik_inversion: next[PROFILE.findIndex(p => p.id === 'inversion')],
      }); // sin datos personales
      scrollToTool();
    }
  };
  const back = () => (i > 0 ? setI(i - 1) : setStep('intro'));
  const restart = () => { setAnswers(Array(ALL.length).fill(null)); setNotes(Array(ALL.length).fill('')); setI(0); setStep('intro'); scrollToTool(); };

  // Atajos de teclado: 1 a 9 eligen la opción, flecha izquierda vuelve.
  useEffect(() => {
    if (step !== 'quiz') return;
    const onKey = e => {
      if (/TEXTAREA|INPUT/.test(document.activeElement?.tagName)) return;
      const n = Number(e.key);
      if (!q.input && n >= 1 && n <= q.options.length) answer(n - 1);
      if (e.key === 'ArrowLeft') back();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const unlock = async e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get('email') || '').trim();
    if (!EMAIL.test(email)) { setSub('invalid'); return; }
    setSub('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: fd.get('name'), website: fd.get('website'), source: 'rubik' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { localStorage.setItem('llm_lead', 'done'); } catch { /* modo privado */ }
      setUnlocked(true); setSub('idle');
      pushEvent('generate_lead', { lead_source: 'metodo_rubik', location: 'rubik_resultado', rubik_fit: fit }); // sin datos personales
    } catch { setSub('error'); }
  };

  const L = LAYERS[Math.min(layer, 3) - 1];
  const rubro = pick('rubro');
  const waText = `Hola, hice el Método Rubik${business ? ` para ${business}` : ''}: mi cubo está armado en ${total}% y estoy en la capa ${Math.min(layer, 3)}.${rubro ? ` Mi rubro: ${rubro}.` : ''} Quiero revisarlo con ustedes.`;
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;
  const today = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
  const section = q && (q.type === 'score' ? FACES[faceIdx(q.face)].name : 'Tu negocio');

  return (
    <div className={`rk-tool rk-${step}`}>
      <div className="rk-stage">
        <Cube progress={progress} turn={answered} spin={step !== 'quiz'} />
        {step === 'quiz' && (
          <div className="rk-pieces">
            <span>Paso {Math.min(stageAt(progress) + 1, STAGES.length)} de {STAGES.length}</span>
            <b>{STAGES[Math.min(stageAt(progress), STAGES.length - 1)].name}</b>
            <div className="rk-steps">{STAGES.map((st, n) => <i key={n} className={n < stageAt(progress) ? 'is-done' : n === stageAt(progress) ? 'is-on' : ''} />)}</div>
          </div>
        )}
      </div>

      <div className="rk-panel">
        {step === 'intro' && (
          <div className="rk-intro">
            <h2>Armá tu <em>cubo</em></h2>
            <p>Primero contanos de tu negocio, después cómo funciona hoy. Con cada respuesta se acomodan piezas del cubo.</p>
            <ul className="rk-facts"><li><b>{ALL.length}</b> preguntas</li><li><b>7</b> minutos</li><li><b>0</b> datos para empezar</li></ul>
            <button type="button" className="bx-btn rk-go" onClick={start}>Empezar el diagnóstico <Icon name="arrow" size={18} /></button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="rk-quiz" key={i}>
            <div className="rk-progress">
              <span>{section}</span>
              <span>{i + 1} / {ALL.length}</span>
              <div className="rk-bar"><em style={{ width: `${(i / ALL.length) * 100}%` }} /></div>
            </div>
            <h3>{q.q}</h3>
            {q.input ? (
              <form className="rk-text" onSubmit={e => { e.preventDefault(); const v = new FormData(e.currentTarget).get('v').trim(); if (v) answer(v.slice(0, 80)); }}>
                <input name="v" defaultValue={answers[i] || ''} placeholder={q.placeholder} autoComplete="organization" aria-label={q.q} autoFocus />
                <button className="bx-btn">Siguiente <Icon name="arrow" size={18} /></button>
              </form>
            ) : (
            <div className={`rk-answers${q.options.length > 3 ? ' is-list' : ''}`}>
              {q.options.map((label, n) => (
                <button type="button" key={label} className={answers[i] === n ? 'is-on' : ''} onClick={() => answer(n)}>
                  <kbd>{n + 1}</kbd>{label}
                </button>
              ))}
            </div>
            )}
            {meeting && (
              <textarea className="rk-note" rows={3} placeholder="Notas de la reunión" value={notes[i]}
                onChange={e => { const n = notes.slice(); n[i] = e.target.value; setNotes(n); }} />
            )}
            <button type="button" className="rk-back" onClick={back}>← Volver</button>
          </div>
        )}

        {step === 'result' && (
          <div className="rk-result">
            <div className="rk-print-head">
              <img src="/imagenes/logo-icon.png" alt="" width="28" height="28" />
              <div><b>Método Rubik · {business || 'Diagnóstico'}</b><span>La Liga de Marketers · {today}</span></div>
            </div>
            <div className="rk-score">
              <b>{total}<small>%</small></b>
              <div>
                <h2>{layer > 3 ? 'Tus tres capas están en orden' : `Estás en la capa ${layer}`}</h2>
                <p>{layer > 3 ? 'Es momento de sumar inversión y canales para crecer.' : `${L.name}: ${L.text.charAt(0).toLowerCase()}${L.text.slice(1)}`}</p>
              </div>
            </div>
            <ul className="rk-faces">
              {faces.map(f => (
                <li key={f.id}>
                  <span><i style={{ background: f.color }} />{f.name}<b>{f.pct}%</b></span>
                  <div className="rk-bar"><em style={{ width: `${f.pct}%` }} /></div>
                </li>
              ))}
            </ul>

            {meeting && (
              <div className="rk-profile">
                <h3>Perfil del negocio <span className={`rk-fit is-${fit.toLowerCase()}`}>Potencial {fit.toLowerCase()}</span></h3>
                <dl>{PROFILE.map((p, k) => answers[k] != null && <div key={p.id}><dt>{p.q}</dt><dd>{p.input ? answers[k] : p.options[answers[k]]}</dd></div>)}</dl>
              </div>
            )}

            {!unlocked ? (
              <form className="rk-gate" onSubmit={unlock} noValidate>
                <h3>Te regalamos tu mapa de pasos</h3>
                <p>Dejanos tus datos y te mostramos las {fixes.length} piezas a acomodar en orden de prioridad: qué hacer primero, qué después y por qué fase conviene arrancar. Lo podés guardar en PDF.</p>
                <div className="rk-gate-row">
                  <input name="name" placeholder="Tu nombre" autoComplete="given-name" aria-label="Tu nombre" />
                  <input name="email" type="email" placeholder="Tu email" autoComplete="email" aria-label="Tu email" required />
                  <input name="website" tabIndex={-1} autoComplete="off" className="rk-hp" aria-hidden="true" />
                  <button className="bx-btn" disabled={sub === 'sending'}>{sub === 'sending' ? 'Enviando…' : 'Quiero mi mapa de pasos'} <Icon name="arrow" size={18} /></button>
                </div>
                {sub === 'invalid' && <p className="rk-err">Revisá el email.</p>}
                {sub === 'error' && <p className="rk-err">No pudimos guardarlo. Probá de nuevo en un minuto.</p>}
              </form>
            ) : (
              <div className="rk-plan">
                <h3>{fixes.length ? 'Tu mapa de pasos' : 'No encontramos piezas fuera de lugar'}</h3>
                {layer <= 3 && <p>Te conviene arrancar por la <a href={`${SERVICES_PATH}#planes`}>{L.phase}</a>. Resolvé estos pasos en orden:</p>}
                <ol>
                  {fixes.map(x => (
                    <li key={x.k}>
                      <span className="rk-tag">Capa {x.layer} · {FACES[faceIdx(x.face)].name}</span>
                      {x.fix}
                      {meeting && notes[x.k] && <em className="rk-note-out">{notes[x.k]}</em>}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="rk-actions">
              <a className="btn-wa lg" href={waHref} target="_blank" rel="noopener noreferrer"
                onClick={() => pushEvent('wa_click', { location: 'rubik_resultado' })}>Revisarlo con nosotros</a>
              {unlocked && <button type="button" className="rk-ghost" onClick={() => { pushEvent('rubik_print'); window.print(); }}>Guardar PDF</button>}
              <button type="button" className="rk-ghost" onClick={restart}>Volver a empezar</button>
            </div>

            {meeting && notes.some(Boolean) && (
              <div className="rk-print-notes">
                <h3>Notas de la reunión</h3>
                {ALL.map((qq, k) => notes[k] && <p key={k}><b>{qq.q}</b>{notes[k]}</p>)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/** Método Rubik: el diagnóstico de La Liga, para el visitante o para usar en una reunión. */
export default function RubikPage() {
  const root = useRef(null);

  useIsoLayoutEffect(() => {
    document.body.classList.add('is-landing');
    const destroy = initPageMotion(root.current);
    const unwatch = watchTheme(root.current);
    const untilt = initTilt(root.current);
    return () => { destroy(); unwatch(); untilt(); document.body.classList.remove('is-landing'); };
  }, []);

  return (
    <div className="site bx" ref={root}>
      <SiteHeader current={RUBIK_PATH} />
      <main>
        <section className="bx-hero bx-hero-big rk-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>{r.h1[0]}<em>{r.h1[1]}</em></h1>
              <p className="lead">{r.lead}</p>
              <div className="bx-ctas">
                <button type="button" className="bx-btn" onClick={scrollToTool}>Hacer el diagnóstico <Icon name="arrow" size={18} /></button>
                <WaLink business location="rubik_hero" className="bx-link">Hacerlo con nosotros</WaLink>
              </div>
            </div>
            <div className="rk-hero-cube rv"><RubikCube /></div>
          </div>
        </section>

        <section className="bx-sec t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>{r.layersTitle[0]}<em>{r.layersTitle[1]}</em></h2></div>
              <p>{r.layersText}</p>
            </div>
            <div className="bx-cards rk-layers rv-stagger" style={{ '--cols': 3 }}>
              {LAYERS.map(l => (
                <article className="bx-card bx-accent" key={l.n}>
                  <Lines />
                  <h3>Capa {l.n}: {l.name}</h3>
                  <p>{l.text}</p>
                  <ul className="rk-chips">
                    {FACES.filter(f => f.layer === l.n).map(f => <li key={f.id}><i style={{ background: f.color }} />{f.name}</li>)}
                  </ul>
                  <span className="rk-phase">{l.phase}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bx-sec rk-sec t-dark" id="diagnostico">
          <div className="bx-wrap">
            <div className="bx-card rk-card rv">
              <Diagnostic />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter popup={false} />
    </div>
  );
}
