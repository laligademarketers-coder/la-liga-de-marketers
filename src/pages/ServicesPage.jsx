import React, { useRef } from 'react';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { SERVICES as s, SERVICES_FAQS, SERVICES_PATH } from './services-content';
import { GUIDE_PATH } from './guide-content';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import { Icon, IconBadge, ToolStrip, TOOLS, ShaderBg, Photo, Lines } from './bento/parts';
import { initTilt } from './bento/tilt';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import { watchTheme } from '../shared/theme';

/** Servicios: qué hacemos, cómo se conecta y por qué fase empezar. */
export default function ServicesPage() {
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
      <SiteHeader current={SERVICES_PATH} />
      <main>
        {/* HERO: título centrado y los 3 principios */}
        <section className="bx-hero bx-hero-big bx-sv-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>{s.h1[0]}<em>{s.h1[1]}</em></h1>
              <p className="lead">{s.lead}</p>
              <div className="bx-ctas">
                <WaLink business location="servicios_hero" className="btn-wa lg">Empezar ahora</WaLink>
                <a className="bx-link" href="#planes">Ver las fases <Icon name="arrow" size={18} /></a>
              </div>
            </div>
            <div className="bx-cards bx-sv-pillars rv-stagger" style={{ '--cols': 3 }}>
              {s.pillars.map(p => (
                <article className="bx-card" key={p.title}>
                  <IconBadge name={p.icon} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ToolStrip label="Las herramientas con las que trabajamos" tools={TOOLS} />

        {/* SISTEMA: texto, dos servicios destacados y la lista de lo que armamos */}
        <section className="bx-sec bx-sv-system t-dark">
          <div className="bx-wrap">
            <div className="bx-sv-system-copy">
              <div className="rv">
                <h2>{s.system.title[0]}<em>{s.system.title[1]}</em></h2>
                <p>{s.system.text}</p>
              </div>
              <div className="bx-cards rv-stagger" style={{ '--cols': 2 }}>
                {s.system.highlights.map(x => (
                  <article className="bx-card" key={x.title}>
                    <IconBadge name={x.icon} />
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                    <WaLink business icon={false} location="servicios_sistema" className="bx-sv-more">Consultar <Icon name="arrow" size={16} /></WaLink>
                  </article>
                ))}
              </div>
            </div>
            <aside className="bx-card bx-accent bx-sv-list rv">
              <Lines />
              <h3>{s.system.listTitle}</h3>
              <ol>{s.system.list.map(t => <li key={t}>{t}</li>)}</ol>
            </aside>
          </div>
        </section>

        {/* CATÁLOGO: los 8 servicios */}
        <section className="bx-sec t-dark" id="servicios">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>{s.catalog.title[0]}<em>{s.catalog.title[1]}</em></h2></div>
              <p>{s.catalog.text}</p>
            </div>
            <div className="bx-cards bx-sv-catalog rv-stagger" style={{ '--cols': 4 }}>
              {s.catalog.items.map((x, i) => (
                <article className="bx-card" key={x.title}>
                  <IconBadge name={x.icon} />
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                  <WaLink business icon={false} location={`servicios_${i + 1}`} className="bx-sv-more">Consultar <Icon name="arrow" size={16} /></WaLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FASES: en lugar de planes con precio */}
        <section className="bx-sec t-dark" id="planes">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>{s.plans.title[0]}<em>{s.plans.title[1]}</em></h2></div>
              <p>{s.plans.text}</p>
            </div>
            <div className="bx-plans rv-stagger">
              {s.plans.items.map(p => (
                <article className={`bx-card bx-plan${p.featured ? ' bx-accent is-featured' : ''}`} key={p.n}>
                  <span className="bx-plan-tag">Fase {p.n} · {p.name}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="bx-plan-cost"><b>{p.price}</b><span>/mes</span></div>
                  {p.note && <p className="bx-plan-note">{p.note}</p>}
                  <WaLink business location={`servicios_fase_${p.n}`} className="btn-wa lg">Consultar por WhatsApp</WaLink>
                  <ul className="bx-checks">{p.includes.map(t => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="bx-sec bx-faq t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Preguntas frecuentes</h2></div>
            </div>
            <div className="rv-stagger">
              {SERVICES_FAQS.map(f => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}{f.post && <> <a href={f.post}>Leer la nota completa</a></>}</p></details>
              ))}
            </div>
            <a className="bx-more" href={GUIDE_PATH}>Guía: cuánto cobra una agencia en Argentina <Icon name="arrow" size={16} /></a>
          </div>
        </section>

        {/* CIERRE */}
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner bx-banner-split bx-media-card rv">
              <ShaderBg intensity={0.8} />
              <Lines />
              <div className="bx-media-copy">
                <h2>{s.closing.title}</h2>
                <p>{s.closing.text}</p>
                <ul className="bx-checks">{c.commitment.items.slice(0, 3).map(t => <li key={t}>{t}</li>)}</ul>
                <WaLink business location="servicios_contact" className="btn-wa lg">Escribinos por WhatsApp</WaLink>
              </div>
              <div className="bx-media-pic"><Photo photo={PHOTOS.fundadores} /></div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
