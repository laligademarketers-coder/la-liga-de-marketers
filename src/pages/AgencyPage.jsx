import React, { useRef } from 'react';
import { AGENCY_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, ContactForm, useIsoLayoutEffect } from '../shared/ui';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import { watchTheme } from '../shared/theme';

/** La agencia para cualquier negocio: misma estructura y estilos que las páginas de fase. */
export default function AgencyPage() {
  const root = useRef(null);

  useIsoLayoutEffect(() => {
    document.body.classList.add('is-landing');
    const destroy = initPageMotion(root.current);
    const unwatch = watchTheme(root.current);
    return () => { destroy(); unwatch(); document.body.classList.remove('is-landing'); };
  }, []);

  return (
    <div className="site phase-page" ref={root}>
      <SiteHeader current={AGENCY_PATH} />
      <main>
        <section className="ph-hero t-dark">
          <p className="kicker">{c.kicker}</p>
          <h1 className="display ph-title">{c.h1}</h1>
          <p className="lead">{c.lead}</p>
          <div className="ph-ctas">
            <WaLink location="agencia_hero" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
            <a className="btn-ghost" href="#como">Cómo trabajamos</a>
          </div>
        </section>

        <section className="ph-block ph-why t-violet">
          <h2 className="display rv">{c.why.title}</h2>
          <p className="rv">{c.why.text}</p>
        </section>

        <section className="ph-block t-light">
          <h2 className="display rv">Es para tu negocio si…</h2>
          <ul className="ph-checks rv-stagger">{c.forWho.map(t => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className="ph-block t-dark" id="como">
          <p className="kicker rv">Cómo trabajamos</p>
          <h2 className="display rv">{c.method.title}</h2>
          <p className="lead rv">{c.method.text}</p>
          <div className="ph-cards rv-stagger">
            {c.phases.map(p => (
              <article className="ph-card" key={p.n}>
                <span className="n">Fase {p.n} · {p.cost}</span>
                <h3>{p.name} · {p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ph-block t-light">
          <p className="kicker rv">Qué hacemos</p>
          <h2 className="display rv">Marketing para negocios, de punta a punta</h2>
          <div className="ph-cards rv-stagger">
            {c.deliverables.map((d, i) => (
              <article className="ph-card" key={d.title}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ph-block ph-results t-dark">
          <p className="kicker rv">{c.results.title}</p>
          <div className="ph-nums rv-stagger">
            {c.results.items.map(r => <div key={r.label}><b className="display">{r.value}</b><span>{r.label}</span></div>)}
          </div>
          <p className="ph-note rv">{c.results.note}</p>
        </section>

        <section className="ph-block ph-next t-light">
          <a href="/" className="next-card rv">
            <span className="kicker">{c.specialty.kicker}</span>
            <b className="display">{c.specialty.title}</b>
            <span>{c.specialty.text}</span>
            <i aria-hidden="true">→</i>
          </a>
        </section>

        <section className="ph-block ph-faq t-dark">
          <h2 className="display rv">Preguntas frecuentes</h2>
          <div className="rv-stagger">
            {c.faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contacto" className="ph-contact t-violet">
          <div className="contact">
            <div>
              <p className="kicker">Diagnóstico sin costo</p>
              <h2 className="display big">¿Dónde está parado<br />tu negocio?</h2>
              <p className="lead">Una charla de 30 minutos, sin costo: vemos en qué etapa está tu negocio y qué conviene hacer primero.</p>
              <WaLink location="agencia_contact" className="btn-wa lg">Escribinos por WhatsApp</WaLink>
            </div>
            <ContactForm business />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
