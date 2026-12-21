import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { RUBIK as r, FACES, LAYERS, ANSWERS, QUESTIONS } from './rubik-content';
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
const VIEW = { front: [-18, -28], right: [-18, -62], top: [-62, -28], left: [-18, 62], back: [-18, 152], bottom: [58, -28] };
const ORDER = [0, 8, 2, 6, 1, 7, 3, 5]; // orden en que se acomodan las piezas de cada cara
const faceIdx = id => FACES.findIndex(f => f.id === id);

/** Puntaje de cada cara (0 a 6) y si ya se respondió alguna de sus preguntas. */
function scoreFaces(answers) {
  return FACES.map(f => {
    let sum = 0, done = 0;
    QUESTIONS.forEach((q, i) => { if (q.face === f.id && answers[i] != null) { sum += answers[i]; done++; } });
    return { ...f, sum, done, pct: Math.round((sum / 6) * 100) };
  });
}

/** Cubo 3D en CSS: cada cara tiene 8 piezas que pasan de "mezcladas" a su color a medida que se arma. */
function Cube({ faces, view, spin }) {
  const [rx, ry] = VIEW[view] || VIEW.front;
  return (
    <div className={`rk-cube${spin ? ' is-spin' : ''}`} aria-hidden="true">
      <div className="rk-cube-in" style={spin ? undefined : { transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }}>
        {faces.map((f, fi) => {
          const solved = f.done ? Math.round((f.sum / 6) * 8) : 0;
          return (
            <div className={`rk-face rk-${FACE_POS[fi]}`} key={f.id}>
              {Array.from({ length: 9 }, (_, k) => {
                const ok = k === 4 || ORDER.indexOf(k) < solved;
                const mix = FACES[(fi + 1 + ((k * 7 + fi * 3) % 5)) % 6].color; // nunca su propio color
                return <i key={k} style={{ background: ok ? f.color : mix, transitionDelay: `${ORDER.indexOf(k) * 60}ms` }} />;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const scrollToTool = () => {
  const el = document.getElementById('diagnostico');
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -90, duration: 0.9 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

/** El diagnóstico: intro → 18 preguntas → resultado (parte libre y plan completo con email). */
function Diagnostic() {
  const [step, setStep] = useState('intro'); // intro | quiz | result
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(() => Array(QUESTIONS.length).fill(null));
  const [notes, setNotes] = useState(() => Array(QUESTIONS.length).fill(''));
  const [meeting, setMeeting] = useState(false);
  const [business, setBusiness] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [sub, setSub] = useState('idle'); // idle | sending | invalid | error

  // Modo reunión (?modo=reunion): notas por pregunta, plan sin email y nombre del negocio para el PDF.
  useEffect(() => {
    if (new URLSearchParams(location.search).get('modo') === 'reunion') { setMeeting(true); setUnlocked(true); }
  }, []);

  const faces = useMemo(() => scoreFaces(answers), [answers]);
  const total = Math.round((answers.reduce((a, v) => a + (v || 0), 0) / (QUESTIONS.length * 2)) * 100);
  const layerDone = n => faces.filter(f => f.layer === n).every(f => f.sum >= 4);
  const layer = [1, 2, 3].find(n => !layerDone(n)) || 4;
  const fixes = QUESTIONS.map((q, k) => ({ ...q, k, a: answers[k], layer: FACES[faceIdx(q.face)].layer }))
    .filter(x => x.a != null && x.a < 2)
    .sort((a, b) => a.layer - b.layer || a.a - b.a);

  const q = QUESTIONS[i];
  const view = step === 'quiz' ? FACE_POS[faceIdx(q.face)] : 'front';

  const start = () => { setStep('quiz'); setI(0); pushEvent('rubik_start', { mode: meeting ? 'reunion' : 'web' }); scrollToTool(); };
  const answer = v => {
    const next = answers.slice(); next[i] = v; setAnswers(next);
    if (i < QUESTIONS.length - 1) setTimeout(() => setI(i + 1), meeting ? 0 : 260);
    else {
      setStep('result');
      const done = scoreFaces(next);
      const l = [1, 2, 3].find(n => !done.filter(f => f.layer === n).every(f => f.sum >= 4)) || 4;
      pushEvent('rubik_complete', { rubik_layer: l, rubik_score: Math.round((next.reduce((a, b) => a + b, 0) / 36) * 100) });
      scrollToTool();
    }
  };
  const back = () => (i > 0 ? setI(i - 1) : setStep('intro'));
  const restart = () => { setAnswers(Array(QUESTIONS.length).fill(null)); setNotes(Array(QUESTIONS.length).fill('')); setI(0); setStep('intro'); scrollToTool(); };

  // Atajos de teclado: 1 Sí, 2 A medias, 3 No, flecha izquierda vuelve.
  useEffect(() => {
    if (step !== 'quiz') return;
    const onKey = e => {
      if (/TEXTAREA|INPUT/.test(document.activeElement?.tagName)) return;
      if (e.key === '1' || e.key === '2' || e.key === '3') answer(ANSWERS[Number(e.key) - 1].v);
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
      pushEvent('generate_lead', { lead_source: 'metodo_rubik', location: 'rubik_resultado' }); // sin datos personales
    } catch { setSub('error'); }
  };

  const L = LAYERS[Math.min(layer, 3) - 1];
  const waText = `Hola, hice el Método Rubik: mi cubo está armado en ${total}% y estoy en la capa ${Math.min(layer, 3)}. Quiero revisarlo con ustedes.`;
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;
  const today = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className={`rk-tool rk-${step}`}>
      <div className="rk-stage">
        <Cube faces={faces} view={view} spin={step !== 'quiz'} />
        {step === 'quiz' && (
          <ul className="rk-legend">
            {faces.map(f => (
              <li key={f.id} className={f.id === q.face ? 'is-on' : ''}><i style={{ background: f.color }} />{f.name}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="rk-panel">
        {step === 'intro' && (
          <div className="rk-intro">
            <h2>Armá tu <em>cubo</em></h2>
            <p>Respondé con lo que pasa hoy en tu negocio, no con lo que te gustaría. Cada respuesta acomoda piezas del cubo.</p>
            <ul className="rk-facts"><li><b>18</b> preguntas</li><li><b>5</b> minutos</li><li><b>0</b> datos para empezar</li></ul>
            {meeting && (
              <label className="rk-field">Negocio
                <input value={business} onChange={e => setBusiness(e.target.value)} placeholder="Nombre del negocio" />
              </label>
            )}
            <button type="button" className="bx-btn rk-go" onClick={start}>Empezar el diagnóstico <Icon name="arrow" size={18} /></button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="rk-quiz" key={i}>
            <div className="rk-progress">
              <span>{FACES[faceIdx(q.face)].name}</span>
              <span>{i + 1} / {QUESTIONS.length}</span>
              <div className="rk-bar"><em style={{ width: `${((i) / QUESTIONS.length) * 100}%` }} /></div>
            </div>
            <h3>{q.q}</h3>
            <div className="rk-answers">
              {ANSWERS.map((a, n) => (
                <button type="button" key={a.v} className={answers[i] === a.v ? 'is-on' : ''} onClick={() => answer(a.v)}>
                  <kbd>{n + 1}</kbd>{a.label}
                </button>
              ))}
            </div>
            {meeting && (
              <textarea className="rk-note" rows={3} placeholder="Notas de la reunión" value={notes[i]}
                onChange={e => { const n = notes.slice(); n[i] = e.target.value; setNotes(n); }} />
            )}
            <button type="button" className="rk-back" onClick={back}>← Volver</button>
          </div>
        )}

        {step === 'result' && (
          <div className="rk-result">
            <div className="rk-score">
              <b>{total}<small>%</small></b>
              <div>
                <h2>{layer > 3 ? 'Tu cubo está armado' : `Estás en la capa ${layer}`}</h2>
                <p>{layer > 3 ? 'Las tres capas están en orden: es momento de sumar inversión y canales.' : `${L.name}: ${L.text.charAt(0).toLowerCase()}${L.text.slice(1)}`}</p>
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

            {!unlocked ? (
              <form className="rk-gate" onSubmit={unlock} noValidate>
                <h3>Tu plan: {fixes.length} {fixes.length === 1 ? 'pieza' : 'piezas'} para acomodar</h3>
                <p>Te mostramos qué resolver primero, en orden, y podés guardarlo en PDF.</p>
                <div className="rk-gate-row">
                  <input name="name" placeholder="Tu nombre" autoComplete="given-name" aria-label="Tu nombre" />
                  <input name="email" type="email" placeholder="Tu email" autoComplete="email" aria-label="Tu email" required />
                  <input name="website" tabIndex={-1} autoComplete="off" className="rk-hp" aria-hidden="true" />
                  <button className="bx-btn" disabled={sub === 'sending'}>{sub === 'sending' ? 'Enviando…' : 'Ver mi plan'}</button>
                </div>
                {sub === 'invalid' && <p className="rk-err">Revisá el email.</p>}
                {sub === 'error' && <p className="rk-err">No pudimos guardarlo. Probá de nuevo en un minuto.</p>}
              </form>
            ) : (
              <div className="rk-plan">
                <h3>{fixes.length ? 'Por dónde empezar' : 'No encontramos piezas fuera de lugar'}</h3>
                {layer <= 3 && <p>Te conviene arrancar por la <a href={`${SERVICES_PATH}#planes`}>{L.phase}</a>.</p>}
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

            {/* Solo para imprimir: encabezado y notas de todas las preguntas en modo reunión */}
            <div className="rk-print-head">
              <img src="/imagenes/logo-icon.png" alt="" width="28" height="28" />
              <div><b>Método Rubik · {business || 'Diagnóstico'}</b><span>La Liga de Marketers · {today}</span></div>
            </div>
            {meeting && notes.some(Boolean) && (
              <div className="rk-print-notes">
                <h3>Notas de la reunión</h3>
                {QUESTIONS.map((qq, k) => notes[k] && <p key={k}><b>{qq.q}</b>{notes[k]}</p>)}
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
                <article className={`bx-card${l.n === 1 ? ' bx-accent' : ''}`} key={l.n}>
                  {l.n === 1 && <Lines />}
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
