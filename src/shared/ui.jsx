import React, { useEffect, useLayoutEffect, useState } from 'react';
import { WA_URL, WA_URL_BUSINESS, WA_NUMBER, WA_PHONE_LABEL, CHALLENGES, BUSINESS_CHALLENGES } from '../landing/data';
import { pushEvent } from '../landing/tracking';
import { PHASES, RX_PATH, AGENCY_PATH, DENTAL_PATH } from './phases';
import { SERVICES_PATH } from '../pages/services-content';

// useLayoutEffect en el navegador; en el prerender (Node) no hace nada y no emite avisos
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 2.163c5.514 0 9.98 4.466 9.98 9.98 0 5.515-4.466 9.98-9.98 9.98-1.733 0-3.363-.442-4.778-1.218L2 22l1.126-4.118A9.938 9.938 0 012.02 12.143C2.02 6.628 6.486 2.163 12 2.163z" />
  </svg>
);

export function WaLink({ location, className = 'btn-wa', business = false, icon = true, children }) {
  return (
    <a className={className} href={business ? WA_URL_BUSINESS : WA_URL} target="_blank" rel="noopener noreferrer"
      onClick={() => pushEvent('wa_click', { location })}>
      {icon && <WhatsAppIcon />}{children}
    </a>
  );
}

/** Formulario de contacto. `business` lo adapta a cualquier rubro (página de la agencia); por defecto es para clínicas. */
export function ContactForm({ business = false }) {
  const [form, setForm] = useState({ name: '', phone: '', clinic: '', challenge: '' });
  const [error, setError] = useState(false);
  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const onSubmit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) { setError(true); return; }
    setError(false);
    const msg = encodeURIComponent(
      `Hola, soy ${form.name}${form.clinic ? ` de ${form.clinic}` : ''}. Mi WhatsApp es ${form.phone}.${form.challenge ? ` Desafío: ${form.challenge}.` : ''} ${business ? 'Quiero un diagnóstico de mi negocio.' : 'Quiero hacer la radiografía de mi clínica.'}`
    );
    pushEvent('lead_form_submit', { user_name: form.name, lead_source: business ? 'agencia' : 'landing_dental', page: window.location.pathname });
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  };
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>Tu nombre<input name="name" value={form.name} onChange={onChange} placeholder={business ? 'Nombre y apellido' : 'Dr. / Dra. nombre'} autoComplete="name" required /></label>
      <label>WhatsApp<input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+54 9 351..." autoComplete="tel" required /></label>
      <label>{business ? 'Negocio / Empresa' : 'Clínica / Consultorio'}<input name="clinic" value={form.clinic} onChange={onChange} placeholder={business ? 'Nombre de tu negocio' : 'Nombre de tu clínica'} autoComplete="organization" /></label>
      <label>Principal desafío
        <select name="challenge" value={form.challenge} onChange={onChange}>
          <option value="">Seleccioná una opción</option>
          {(business ? BUSINESS_CHALLENGES : CHALLENGES).map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      {error && <p className="form-error" role="alert">Completá tu nombre y tu WhatsApp.</p>}
      <button type="submit">{business ? 'Pedir mi diagnóstico →' : 'Pedir mi radiografía →'}</button>
    </form>
  );
}

/** Encabezado fijo. En la home muestra el reloj de la historia; en el resto, solo el menú. */
export function SiteHeader({ current, clock = false }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <header className={`topbar ${open ? 'menu-open' : ''}`}>
      <a className="brand" href="/" aria-label="La Liga de Marketers, inicio">
        <img src="/imagenes/logo-icon.png" alt="" width="30" height="30" /><span>La Liga de Marketers</span>
      </a>
      <nav className="nav-links" aria-label="Secciones">
        <a href={AGENCY_PATH} aria-current={current === AGENCY_PATH ? 'page' : undefined}><small>Para negocios</small>La agencia</a>
        <a href={SERVICES_PATH} aria-current={current === SERVICES_PATH ? 'page' : undefined}><small>Qué hacemos</small>Servicios</a>
        <a href={DENTAL_PATH} aria-current={current === DENTAL_PATH ? 'page' : undefined}><small>Especialidad</small>Clínicas dentales</a>
        <a href={RX_PATH} className="nav-rx" aria-current={current === RX_PATH ? 'page' : undefined}><small>Gratis</small>Radiografía</a>
      </nav>
      <div className="top-right">
        {clock && <div className="clock" aria-hidden="true"><span className="clock-time">09:00</span><small>Martes</small></div>}
        <WaLink location="nav" business={current === '/' || current === AGENCY_PATH || current === SERVICES_PATH}>WhatsApp</WaLink>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-panel"
          onClick={() => setOpen(o => !o)}>
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span><i /><i />
        </button>
      </div>
      <div className="menu-panel" id="menu-panel" hidden={!open}>
        <a href="/" aria-current={current === '/' ? 'page' : undefined}>Inicio</a>
        <a href={AGENCY_PATH} aria-current={current === AGENCY_PATH ? 'page' : undefined}><small>Para cualquier negocio</small>La agencia</a>
        <a href={SERVICES_PATH} aria-current={current === SERVICES_PATH ? 'page' : undefined}><small>Qué hacemos</small>Servicios</a>
        <a href={DENTAL_PATH} aria-current={current === DENTAL_PATH ? 'page' : undefined}><small>Especialidad</small>Marketing para clínicas dentales</a>
        {PHASES.map(p => (
          <a key={p.n} href={p.path} aria-current={current === p.path ? 'page' : undefined}>
            <small>Fase {p.n}</small>{p.name} · {p.title}
          </a>
        ))}
        <a href={RX_PATH} aria-current={current === RX_PATH ? 'page' : undefined}><small>Gratis · 10 minutos</small>Radiografía de tu clínica</a>
      </div>
    </header>
  );
}

/** Botón flotante para volver arriba: aparece después de bajar un poco. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const up = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <button type="button" className={`to-top${show ? ' is-on' : ''}`} onClick={up} aria-label="Volver arriba" tabIndex={show ? 0 : -1}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer t-dark">
      <div className="f-brand">
        <a className="brand" href="/"><img src="/imagenes/logo-icon.png" alt="" width="30" height="30" /><span>La Liga de Marketers</span></a>
        <p>Agencia de marketing digital en Córdoba, Argentina.</p>
      </div>
      <nav aria-label="Fases">
        <p>Cómo trabajamos</p>
        <a href={AGENCY_PATH}>Agencia de marketing digital para negocios</a>
        <a href={SERVICES_PATH}>Servicios de marketing digital</a>
        <a href={DENTAL_PATH}>Marketing para clínicas dentales</a>
        {PHASES.map(p => <a key={p.n} href={p.path}>Fase {p.n} · {p.title}</a>)}
        <a href={RX_PATH}>Radiografía de tu clínica (gratis)</a>
      </nav>
      <div>
        <p>Contacto</p>
        <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"
          onClick={() => pushEvent('wa_click', { location: 'footer' })}>WhatsApp {WA_PHONE_LABEL}</a>
      </div>
      <BackToTop />
    </footer>
  );
}
