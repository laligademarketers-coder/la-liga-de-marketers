import React, { useEffect, useState } from 'react';
import { STEPS, CONTEXT, picked, QUESTION_COUNT, areaScores, findings, recommend } from './questions';
import { PHASES } from '../shared/phases';
import { WhatsAppIcon } from '../shared/ui';
import { WA_NUMBER } from '../landing/data';
import { pushEvent } from '../landing/tracking';
import '../landing/landing.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './radiografia.css';

const KEY = 'radiografia-v1';
const COSTS = ['$', '$$', '$$$'];
const EMPTY = { step: -1, clinic: '', answers: {} };

function load() {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return EMPTY; }
}

const level = n => (n < 40 ? 'low' : n < 70 ? 'mid' : 'ok');

/** Diagnóstico en vivo con el cliente: preguntas por área → fase recomendada del Método Radiografía. */
export default function Radiografia() {
  // en el prerender arranca vacío; en el navegador retoma una radiografía a medias
  const [state, setState] = useState(EMPTY);
  useEffect(() => { setState(load()); }, []);
  useEffect(() => {
    if (state === EMPTY) return; // todavía no se cargó lo guardado: no pisarlo
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento: sigue en memoria */ }
  }, [state]);

  const { step, clinic, answers } = state;
  const set = patch => setState(s => ({ ...s, ...patch }));
  const go = n => { set({ step: n }); window.scrollTo({ top: 0 }); };
  const answer = (q, i) => setState(s => {
    if (!q.multi) return { ...s, answers: { ...s.answers, [q.id]: i } };
    const prev = picked(s.answers, q.id);
    const next = prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i].sort();
    const { [q.id]: _, ...rest } = s.answers;
    return { ...s, answers: next.length ? { ...rest, [q.id]: next } : rest };
  });
  const answered = Object.keys(answers).length;
  const done = step >= STEPS.length;

  useEffect(() => {
    if (done) pushEvent('radiografia_completa', { phase: recommend(answers).phase.n });
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="rx t-light">
      <header className="rx-top">
        <a className="brand" href="/"><img src="/imagenes/logo-icon.png" alt="" width="30" height="30" /><span>La Liga de Marketers</span></a>
        {step >= 0 && (
          <div className="rx-prog" aria-label={`${answered} de ${QUESTION_COUNT} preguntas respondidas`}>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.id} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <button type="button" onClick={() => go(i)}>{s.name}</button>
                </li>
              ))}
            </ol>
            <span className="bar"><i style={{ width: `${(answered / QUESTION_COUNT) * 100}%` }} /></span>
          </div>
        )}
      </header>

      <main className="rx-main">
        {step < 0 && <Intro clinic={clinic} onClinic={v => set({ clinic: v })} onStart={() => go(0)} resume={answered > 0} />}
        {step >= 0 && !done && (
          <Step s={STEPS[step]} n={step} answers={answers} onAnswer={answer}
            onBack={() => go(step - 1)} onNext={() => go(step + 1)} />
        )}
        {done && <Result clinic={clinic} answers={answers}
          onEdit={() => go(0)} onReset={() => setState({ ...EMPTY })} />}
      </main>
    </div>
  );
}

function Intro({ clinic, onClinic, onStart, resume }) {
  return (
    <section className="rx-intro">
      <p className="kicker">Diagnóstico gratis · Método Radiografía</p>
      <h1 className="display">Radiografía de tu clínica</h1>
      <p className="lead">{QUESTION_COUNT} preguntas, unos 10 minutos. Al final vemos en qué etapa está tu clínica y qué conviene hacer primero, sin gastar de más.</p>
      <form className="rx-start" onSubmit={e => { e.preventDefault(); onStart(); }}>
        <label>Nombre de la clínica o consultorio
          <input value={clinic} onChange={e => onClinic(e.target.value)} placeholder="Ej.: Clínica Dental Centro" autoComplete="organization" />
        </label>
        <button type="submit" className="rx-btn">{resume ? 'Seguir donde quedamos' : 'Empezar la radiografía'} →</button>
      </form>
      <ul className="rx-areas">
        {STEPS.map((s, i) => <li key={s.id}><b>{String(i + 1).padStart(2, '0')}</b>{s.name}</li>)}
      </ul>
    </section>
  );
}

function Step({ s, n, answers, onAnswer, onBack, onNext }) {
  const complete = s.questions.every(q => answers[q.id] !== undefined);
  return (
    <section className="rx-step">
      <p className="kicker">Paso {n + 1} de {STEPS.length} · {s.name}</p>
      <h2 className="display">{s.title}</h2>
      {s.questions.map((q, qi) => (
        <fieldset key={q.id} className="rx-q">
          <legend><span>{qi + 1}</span>{q.q}{q.multi && <small>Podés elegir varias</small>}</legend>
          <div className="rx-opts">
            {q.options.map((o, i) => {
              const sel = picked(answers, q.id).includes(i);
              return (
                <button type="button" key={o.label} aria-pressed={sel} className={sel ? 'sel' : ''} onClick={() => onAnswer(q, i)}>
                  {o.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <nav className="rx-nav">
        {n > 0 ? <button type="button" className="rx-ghost" onClick={onBack}>← Atrás</button> : <span />}
        <button type="button" className="rx-btn" disabled={!complete} onClick={onNext}>
          {n === STEPS.length - 1 ? 'Ver la radiografía' : 'Siguiente'} →
        </button>
      </nav>
      {!complete && <p className="rx-hint">Respondé las {s.questions.length} preguntas para seguir.</p>}
    </section>
  );
}

function Result({ clinic, answers, onEdit, onReset }) {
  const scores = areaScores(answers);
  const found = findings(answers).slice(0, 6);
  const { phase, why, ready, notes } = recommend(answers);
  const ctx = CONTEXT.questions
    .map(q => ({ q: q.q, a: picked(answers, q.id).map(i => q.options[i]?.label).filter(Boolean).join(', ') }))
    .filter(c => c.a);
  const name = clinic.trim() || 'tu clínica';
  const date = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

  const summary = [
    `Radiografía de ${name} (${date})`,
    ...scores.map(s => `• ${s.name}: ${s.score}%`),
    `Preparada para recibir pacientes: ${ready}%`,
    ...(ctx[0] ? [`Tratamientos a hacer crecer: ${ctx[0].a}`] : []),
    '',
    `Recomendación: Fase ${phase.n} · ${phase.name} (${phase.title})`,
    why,
    '',
    'Lo que encontramos:',
    ...found.slice(0, 4).map(f => `• ${f.text}`),
    '',
    'La Liga de Marketers · laligademarketers.com',
  ].join('\n');

  return (
    <section className="rx-result">
      <p className="kicker">Radiografía de {name} · {date}</p>

      <div className="rx-verdict">
        <p className="rx-label">Tu clínica está en</p>
        <h1 className="display">Fase {phase.n} · {phase.name}</h1>
        <p className="rx-ptitle">{phase.title}</p>
        <p className="rx-why">{why}</p>
        {notes.map(t => <p key={t} className="rx-note">{t}</p>)}
      </div>

      <div className="rx-grid">
        <div className="rx-card">
          <h2>Cómo está hoy</h2>
          <ul className="rx-scores">
            {scores.map(s => (
              <li key={s.id} className={level(s.score)}>
                <span>{s.name}</span><b>{s.score}%</b>
                <i><em style={{ width: `${s.score}%` }} /></i>
              </li>
            ))}
          </ul>
          <p className={`rx-ready ${level(ready)}`}>Preparada para recibir pacientes nuevos: <b>{ready}%</b></p>
        </div>
        <div className="rx-card">
          <h2>Lo que encontramos</h2>
          {found.length ? (
            <ul className="rx-found">{found.map(f => <li key={f.text}><small>{f.area}</small>{f.text}</li>)}</ul>
          ) : <p className="rx-why">No encontramos problemas graves: la clínica está lista para escalar.</p>}
        </div>
      </div>

      <div className="rx-card">
        <h2>El camino, de lo más barato a lo más caro</h2>
        <ol className="rx-path">
          {PHASES.map((p, i) => (
            <li key={p.n} className={p.n === phase.n ? 'on' : p.n < phase.n ? 'done' : ''}>
              <a href={p.path} target="_blank" rel="noopener noreferrer">
                <small>Fase {p.n} · {COSTS[i]}</small>
                <b>{p.title}</b>
                {p.n === phase.n && <span className="tag">Empezamos acá</span>}
                {p.n < phase.n && <span className="tag soft">Ya está resuelto</span>}
              </a>
            </li>
          ))}
        </ol>
      </div>

      {ctx.length > 0 && (
        <dl className="rx-ctx">
          {ctx.map(c => <div key={c.q}><dt>{c.q}</dt><dd>{c.a}</dd></div>)}
        </dl>
      )}

      <div className="rx-actions">
        <a className="btn-wa lg" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hola, hice la radiografía de mi clínica.

${summary}`)}`}
          target="_blank" rel="noopener noreferrer"
          onClick={() => pushEvent('lead_form_submit', { lead_source: 'radiografia', phase: phase.n, page: window.location.pathname })}>
          <WhatsAppIcon />Enviar mi radiografía a La Liga
        </a>
        <a className="rx-ghost" href={`https://wa.me/?text=${encodeURIComponent(summary)}`} target="_blank" rel="noopener noreferrer"
          onClick={() => pushEvent('radiografia_compartir', { phase: phase.n })}>Compartir por WhatsApp</a>
        <button type="button" className="rx-ghost" onClick={() => window.print()}>Guardar PDF</button>
        <button type="button" className="rx-ghost" onClick={onEdit}>Editar respuestas</button>
        <button type="button" className="rx-ghost" onClick={() => { if (confirm('¿Empezar una radiografía nueva? Se borran estas respuestas.')) onReset(); }}>Nueva radiografía</button>
      </div>
    </section>
  );
}

