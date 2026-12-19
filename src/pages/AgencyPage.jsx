import React, { useRef } from 'react';
import { AGENCY_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, ContactForm, useIsoLayoutEffect } from '../shared/ui';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import { watchTheme } from '../shared/theme';

/** La agencia para cualquier negocio: misma estructura y estilos que las páginas de fase. */
export default function AgencyPage() {
  const root = useRef(null);
  // 60/30/10: dos bloques blancos por cada negro; el violeta queda solo para el cierre (ver shared/themes.css)
  let k = 0;
  const alt = () => (k++ % 3 === 2 ? 't-dark' : 't-light');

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
          <ul className="ag-proof" aria-label="Resultados">
            {c.proofBar.map(p => <li key={p.label}><b>{p.value}</b><span>{p.label}</span></li>)}
          </ul>
        </section>

        <section className="ph-block ph-why t-light">
          <h2 className="display rv">{c.why.title}</h2>
          <p className="rv">{c.why.text}</p>
        </section>

        <section className={`ph-block ${alt()}`}>
          <h2 className="display rv">Es para tu negocio si…</h2>
          <ul className="ph-checks rv-stagger">{c.forWho.map(t => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className={`ph-block ${alt()}`}>
          <p className="kicker rv">Rubros</p>
          <h2 className="display rv">Con quiénes trabajamos</h2>
          <div className="ph-cards rv-stagger">
            {c.verticals.map(v => (
              <article className={`ph-card ag-vertical${v.isSpecialty ? ' is-specialty' : ''}`} key={v.title}>
                {v.isSpecialty && <span className="ag-badge">Especialidad</span>}
                <h3>{v.title}</h3>
                <span className="ag-focus">{v.focus}</span>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`ph-block ${alt()}`}>
          <p className="kicker rv">{c.niche.kicker}</p>
          <h2 className="display rv">{c.niche.title}</h2>
          <p className="lead rv">{c.niche.text}</p>
          <ol className="ag-niche rv-stagger">
            {c.niche.steps.map((s, i) => (
              <li key={s.title}><b>{String(i + 1).padStart(2, '0')}</b><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </section>

        <section className={`ph-block ${alt()}`} id="como">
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

        <section className={`ph-block ${alt()}`}>
          <p className="kicker rv">Paso a paso</p>
          <h2 className="display rv">Así trabajamos con cada cliente</h2>
          <div className="ph-steps">
            <div className="ph-line" aria-hidden="true"><i /></div>
            {c.process.map(s => (
              <article className="ph-step" key={s.title}>
                <span className="when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`ph-block ${alt()}`}>
          <p className="kicker rv">{c.commitment.kicker}</p>
          <h2 className="display rv">{c.commitment.title}</h2>
          <ul className="ph-checks gold rv-stagger">{c.commitment.items.map(t => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className={`ph-block ph-results ${alt()}`}>
          <p className="kicker rv">{c.caseStudy.kicker}</p>
          <h2 className="display rv">{c.caseStudy.title}</h2>
          <p className="lead rv">{c.caseStudy.text}</p>
          <div className="ph-nums rv-stagger">
            {c.caseStudy.items.map(r => <div key={r.label}><b className="display">{r.value}</b><span>{r.label}</span></div>)}
          </div>
          <p className="ph-note rv">{c.caseStudy.note}</p>
        </section>

        {c.testimonials.length > 0 && (
          <section className={`ph-block ${alt()}`}>
            <p className="kicker rv">Clientes</p>
            <h2 className="display rv">Lo que dicen de trabajar con nosotros</h2>
            <div className="ph-cards rv-stagger">
              {c.testimonials.map(t => (
                <figure className="ph-card ag-quote" key={t.name}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className={`ph-block ${alt()}`}>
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

        <section className={`ph-block ph-next ${alt()}`}>
          <a href="/" className="next-card rv">
            <span className="kicker">{c.specialty.kicker}</span>
            <b className="display">{c.specialty.title}</b>
            <span>{c.specialty.text}</span>
            <i aria-hidden="true">→</i>
          </a>
        </section>

        <section className={`ph-block ph-why ${alt()}`}>
          <p className="kicker rv">{c.team.kicker}</p>
          <h2 className="display rv">{c.team.title}</h2>
          <p className="rv">{c.team.text}</p>
        </section>

        <section className={`ph-block ph-faq ${alt()}`}>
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
