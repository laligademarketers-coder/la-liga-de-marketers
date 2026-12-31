import React, { useEffect, useLayoutEffect, useState } from 'react';
import { WA_URL, WA_URL_BUSINESS, WA_NUMBER, WA_PHONE_LABEL } from '../landing/data';
import { pushEvent } from '../landing/tracking';
import { AGENCY_PATH, DENTAL_PATH, RUBIK_PATH } from './phases';
import { LeadSection, LeadPopup, openGift } from './LeadMagnet';
import { SERVICES_PATH } from '../pages/services-content';
import { BLOG_PATH } from '../pages/blog-content';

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

const NAV = [
  { href: '/', label: 'Inicio' },
  { href: AGENCY_PATH, label: 'La agencia' },
  { href: RUBIK_PATH, label: 'Método Rubik' },
  { href: SERVICES_PATH, label: 'Servicios' },
  { href: DENTAL_PATH, label: 'Clínicas dentales' },
  { href: BLOG_PATH, label: 'Blog' },
];

const GiftIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" /></svg>
);

/** Encabezado fijo: logo, menú y contacto. Al bajar se vuelve una barra de vidrio. */
export function SiteHeader({ current, clock = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  const business = current !== DENTAL_PATH;
  const gift = () => { setOpen(false); openGift(); };
  return (
    <header className={`topbar${open ? ' menu-open' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="/" aria-label="La Liga de Marketers, inicio">
        <img src="/imagenes/logo-icon.png" alt="" width="30" height="30" /><span>La Liga de Marketers</span>
      </a>
      <nav className="nav-links" aria-label="Principal">
        {NAV.slice(1).map(n => <a key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>)}
      </nav>
      <div className="top-right">
        {clock && <div className="clock" aria-hidden="true"><span className="clock-time">09:00</span><small>Martes</small></div>}
        <button type="button" className="nav-gift" onClick={gift}><GiftIcon /><span>Checklist gratis</span></button>
        <WaLink location="nav" business={business}>WhatsApp</WaLink>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-panel"
          onClick={() => setOpen(o => !o)}>
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span><i /><i />
        </button>
      </div>
      <div className="menu-panel" id="menu-panel" hidden={!open}>
        {NAV.map(n => <a key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}>{n.label}<i aria-hidden="true">→</i></a>)}
        <button type="button" className="menu-gift" onClick={gift}><GiftIcon />Checklist gratis: las 10 fugas</button>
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

/** Redes de la agencia. Al sumar una, agregarla también en "sameAs" de index.html. */
const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/laligademarketers/',
    icon: <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.2 6.8h.01" /> },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61565595736679',
    icon: <path fill="currentColor" d="M13.6 21.5v-8.2h2.8l.5-3.4h-3.3V7.8c0-1 .4-1.7 1.8-1.7H17V3.1c-.4 0-1.3-.1-2.3-.1-2.600 0-4.300 1.600-4.300 4.400v2.500H7.500v3.400h2.900v8.200Z" /> },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/la-liga-de-marketers/',
    icon: <path fill="currentColor" d="M4.2 9.200h3.400V20.500H4.200ZM5.900 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM9.900 9.200h3.200v1.600c.500-.900 1.700-1.900 3.400-1.900 3.500 0 4.200 2.300 4.200 5.300v6.300h-3.400v-5.600c0-1.300 0-3-1.900-3s-2.100 1.400-2.100 2.900v5.700H9.900Z" /> },
  { name: 'X', href: 'https://x.com/laligamarketers',
    icon: <path fill="currentColor" d="M17.750 3.500h2.900l-6.350 7.250 7.450 9.750h-5.850l-4.550-5.950-5.200 5.950H3.200l6.750-7.750L2.850 3.500h6l4.100 5.450ZM16.700 18.800h1.600L7.950 5.100H6.250Z" /> },
  { name: 'TikTok', href: 'https://www.tiktok.com/@la.liga.de.market',
    icon: <path fill="currentColor" d="M12.600 2.500h3.200c.2 2.400 1.700 4 4.100 4.200v3.200c-1.500 0-2.900-.45-4.100-1.250v6.450a6.200 6.200 0 1 1-5.300-6.140v3.340a2.950 2.950 0 1 0 2.100 2.800Z" /> },
];

export function SiteFooter({ popup = true }) {
  const year = new Date().getFullYear();
  return (
    <>
      <LeadSection />
      <footer className="site-footer t-dark">
        <div className="sf-top">
          <div className="sf-brand">
            <a className="brand" href="/" aria-label="La Liga de Marketers, inicio"><img src="/imagenes/logo-icon.png" alt="" width="30" height="30" /><span>La Liga de Marketers</span></a>
            <p>Agencia de marketing de crecimiento en Córdoba, Argentina. Primero el diagnóstico, después la inversión.</p>
            <WaLink location="footer_cta" business className="btn-wa">Pedir diagnóstico sin costo</WaLink>
          </div>
          <nav aria-label="Páginas">
            <p>Páginas</p>
            {NAV.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <nav aria-label="Servicios">
            <p>Servicios</p>
            <a href={`${SERVICES_PATH}#planes`}>Fase 1 · Bases y asesoría</a>
            <a href={`${SERVICES_PATH}#planes`}>Fase 2 · Captación de clientes</a>
            <a href={`${SERVICES_PATH}#planes`}>Fase 3 · Redes sociales</a>
            <a href={DENTAL_PATH}>Marketing odontológico</a>
          </nav>
          <div className="sf-contact">
            <p>Contacto</p>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"
              onClick={() => pushEvent('wa_click', { location: 'footer' })}>WhatsApp {WA_PHONE_LABEL}</a>
            <span>Córdoba, Argentina</span>
            <a href="#regalo">Checklist gratis</a>
            <div className="sf-social">
              {SOCIALS.map(r => (
                <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`${r.name} de La Liga de Marketers`}
                  onClick={() => pushEvent('social_click', { network: r.name, location: 'footer' })}>
                  <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">{r.icon}</svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="sf-bottom">
          <span>© {year} La Liga de Marketers</span>
          <span>Hecho en Córdoba por Lucas y Mariel</span>
        </div>
        <BackToTop />
      </footer>
      {popup && <LeadPopup />}
    </>
  );
}
