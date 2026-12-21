import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { pushEvent } from '../landing/tracking';
import { WA_NUMBER } from '../landing/data';

// Regalo a cambio del email: checklist en PDF. Los emails se guardan en Perfit vía /api/subscribe.
export const GIFT_FILE = '/regalos/checklist-fugas.pdf';
export const OPEN_GIFT = 'llm:open-gift';
const KEY = 'llm_lead'; // 'seen' (cerró el pop up) | 'done' (dejó su email)
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DOC_ROWS = ['Respondés tarde', 'Sin seguimiento', 'Google incompleto', 'Publicidad a la home', 'No medís ventas'];
const WA_GIFT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hola, descargué el checklist de fugas y quiero un diagnóstico')}`;

const store = {
  get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
  set: v => { try { localStorage.setItem(KEY, v); } catch { /* modo privado */ } },
};

function useSubscribe(location) {
  const [state, setState] = useState('idle'); // idle | sending | done | invalid | error
  const submit = async e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get('email') || '').trim();
    if (!EMAIL.test(email)) { setState('invalid'); return; }
    setState('sending');
    try {
      const r = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: fd.get('name'), website: fd.get('website') }),
      });
      if (!r.ok) throw new Error(String(r.status));
      store.set('done');
      setState('done');
      pushEvent('generate_lead', { lead_source: 'checklist_fugas', location }); // sin datos personales
    } catch {
      setState('error');
    }
  };
  return [state, submit];
}

/** El "documento" del regalo: se inclina en 3D, tilda las fugas una a una y al suscribirse se da vuelta. */
function GiftDoc({ done }) {
  return (
    <div className={`gift-doc${done ? ' is-done' : ''}`} aria-hidden="true">
      <div className="gift-doc-inner">
        <div className="gift-face gift-front">
          <span className="gift-brand"><img src="/imagenes/logo-icon.png" alt="" width="18" height="18" />Checklist gratis</span>
          <b className="gift-title">Las 10 fugas que te hacen <em>perder clientes</em></b>
          <ul>{DOC_ROWS.map((r, i) => <li key={r} style={{ '--i': i }}><i />{r}</li>)}</ul>
          <span className="gift-meta">PDF · 4 páginas · 5 minutos</span>
          <span className="gift-shine" />
        </div>
        <div className="gift-face gift-back">
          <span className="gift-ok"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
          <b>¡Es tuyo!</b>
          <span>Descargalo y marcá tus fugas.</span>
        </div>
      </div>
      {done && <div className="gift-burst">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--a': `${i * 20}deg`, '--d': `${70 + (i % 3) * 28}px`, '--s': `${6 + (i % 4) * 2}px` }} />)}</div>}
    </div>
  );
}

function GiftForm({ state, submit, idPrefix }) {
  if (state === 'done') {
    return (
      <div className="gift-done" role="status">
        <a className="gift-btn" href={GIFT_FILE} download onClick={() => pushEvent('gift_download', { lead_source: 'checklist_fugas' })}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
          Descargar el checklist
        </a>
        <a className="gift-link" href={WA_GIFT} target="_blank" rel="noopener noreferrer" onClick={() => pushEvent('wa_click', { location: 'gift_done' })}>¿Lo vemos juntos? Pedí tu diagnóstico sin costo →</a>
      </div>
    );
  }
  return (
    <form className="gift-form" onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor={`${idPrefix}-name`}>Tu nombre</label>
      <input id={`${idPrefix}-name`} name="name" placeholder="Tu nombre" autoComplete="given-name" />
      <label className="sr-only" htmlFor={`${idPrefix}-email`}>Tu email</label>
      <input id={`${idPrefix}-email`} name="email" type="email" inputMode="email" placeholder="Tu email" autoComplete="email" required aria-invalid={state === 'invalid'} />
      <input className="gift-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="gift-btn" disabled={state === 'sending'}>{state === 'sending' ? 'Enviando…' : 'Quiero el checklist'}</button>
      {state === 'invalid' && <p className="gift-msg" role="alert">Revisá tu email.</p>}
      {state === 'error' && <p className="gift-msg" role="alert">No pudimos guardarlo. Probá de nuevo en un rato.</p>}
      <p className="gift-legal">Te mandamos ideas para conseguir clientes de vez en cuando. Te das de baja con un clic.</p>
    </form>
  );
}

/** Sección fija al final de cada página, antes del pie. */
export function LeadSection() {
  const [state, submit] = useSubscribe('footer_section');
  return (
    <section className="gift-sec t-dark" id="regalo" aria-labelledby="gift-sec-title">
      <div className="gift-card">
        <div className="gift-copy">
          <h2 id="gift-sec-title">Las 10 fugas que te hacen <em>perder clientes</em></h2>
          <p>Un checklist de 5 minutos para encontrar dónde se te escapan las consultas antes de invertir un peso más en publicidad. Gratis, en PDF.</p>
          <GiftForm state={state} submit={submit} idPrefix="gs" />
        </div>
        <GiftDoc done={state === 'done'} />
      </div>
    </section>
  );
}

/** Pop up: aparece a los 8 segundos, una sola vez por visitante. También se abre desde el botón del menú. */
export function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [state, submit] = useSubscribe('popup');
  const dialog = useRef(null);

  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener(OPEN_GIFT, show);
    const t = store.get() ? null : setTimeout(show, 8000);
    return () => { removeEventListener(OPEN_GIFT, show); clearTimeout(t); };
  }, []);

  useEffect(() => {
    if (!open) return;
    pushEvent('gift_popup_view');
    window.__lenis?.stop();
    const prev = document.activeElement;
    const focus = setTimeout(() => dialog.current?.querySelector('input[name="name"]')?.focus({ preventScroll: true }), 500);
    const onKey = e => e.key === 'Escape' && close();
    addEventListener('keydown', onKey);
    return () => { clearTimeout(focus); removeEventListener('keydown', onKey); window.__lenis?.start(); prev?.focus?.({ preventScroll: true }); };
  }, [open]);

  const close = () => { if (store.get() !== 'done') store.set('seen'); setOpen(false); };
  if (!open) return null;

  // portal al <body>: así ningún contenedor con transform rompe el position:fixed
  return createPortal(
    <div className="gift-pop" onMouseDown={e => e.target === e.currentTarget && close()}>
      <div className="gift-pop-card" role="dialog" aria-modal="true" aria-labelledby="gift-pop-title" ref={dialog}>
        <button type="button" className="gift-x" onClick={close} aria-label="Cerrar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <GiftDoc done={state === 'done'} />
        <div className="gift-copy">
          <h2 id="gift-pop-title">{state === 'done' ? <>Listo, <em>es tuyo</em></> : <>¿Dónde se te escapan <em>los clientes?</em></>}</h2>
          <p>{state === 'done' ? 'Descargalo ahora y marcá tus fugas.' : 'Descargá gratis el checklist de las 10 fugas y encontralas en 5 minutos.'}</p>
          <GiftForm state={state} submit={submit} idPrefix="gp" />
        </div>
      </div>
    </div>,
    document.body
  );
}

export const openGift = () => dispatchEvent(new Event(OPEN_GIFT));
