import React, { useRef } from 'react';
import { DENTAL_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { HOME as h } from './home-content';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import { Icon, IconBadge, RubikCube, ToolStrip, TOOLS, ShaderBg, PhotoCollage, ClientCards, HeroVisual, SocialProof, Photo, Lines, VideoRotator } from './bento/parts';
import { initTilt } from './bento/tilt';
import { CLIENTS, CLIENTS_TOTAL_CONTACTS, CLIENTS_TOTAL_SALES, CLIENTS_TOTAL_GOOGLE } from '../shared/clients';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import { watchTheme } from '../shared/theme';

/** Home: para cualquier negocio. Los dolores del cliente y cómo los resolvemos. */
export default function HomePage() {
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
      <SiteHeader current="/" />
      <main>
        {/* HERO */}
        <section className="bx-hero bx-hero-big t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>{h.h1[0]}<em>{h.h1[1]}</em></h1>
              <p className="lead">{h.lead}</p>
              <div className="bx-ctas">
                <WaLink business location="home_hero" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
                <a className="bx-link" href="#dolores">Qué resolvemos <Icon name="arrow" size={18} /></a>
              </div>
              <p className="bx-wa-note">{h.waNote}</p>
              <SocialProof title="Hablás directo con Lucas y Mariel, los fundadores." />
            </div>
            <HeroVisual label="Resultados reales" photo={PHOTOS.fundadoresHero}
              big={{ value: '+12 mil', unit: 'clientes potenciales' }}
              mini={{ value: '36%', label: 'de los clics terminó en cliente' }}
              side={{ value: '6', label: 'rubros distintos con resultados medidos' }} />
          </div>
        </section>

        <ToolStrip label="Las herramientas con las que trabajamos" tools={TOOLS} />

        {/* DOLORES: lo que nos cuentan los negocios y cómo lo resolvemos */}
        <section className="bx-sec t-dark" id="dolores">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>¿Te suena alguno? <em>Tiene solución.</em></h2></div>
            </div>
            <div className="bx-cards bx-pains rv-stagger">
              {h.pains.map(p => (
                <article className="bx-card" key={p.pain}>
                  <IconBadge name={p.icon} />
                  <h3>“{p.pain}”</h3>
                  <p>{p.fix}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICIOS: qué hacemos, resumido, y el diagnóstico para empezar */}
        <section className="bx-sec bx-features bx-services t-dark" id="servicios">
          <div className="bx-wrap">
            <div>
              <div className="bx-features-head rv">
                <h2>{h.services.title[0]}<em>{h.services.title[1]}</em></h2>
                <p>{h.services.text}</p>
              </div>
              <div className="bx-cards rv-stagger" style={{ '--cols': 2 }}>
                {h.services.items.map(s => (
                  <article className="bx-card" key={s.title}>
                    <IconBadge name={s.icon} />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="bx-card bx-side bx-accent bx-services-cta rv">
              <RubikCube solve={false} />
              <h3>{h.services.cta.title}</h3>
              <p style={{ marginTop: 10 }}>{h.services.cta.text}</p>
              <WaLink business location="home_servicios" className="btn-wa lg">{h.services.cta.button}</WaLink>
              <p className="bx-wa-note">{h.waNote}</p>
            </aside>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS: qué pasa cuando nos escribís */}
        <section className="bx-sec bx-steps t-dark" id="como">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>{h.process.title[0]}<em>{h.process.title[1]}</em></h2></div>
            </div>
            <div className="bx-cards rv-stagger" style={{ '--cols': 4 }}>
              {h.process.steps.map((st, i) => (
                <article className="bx-card" key={st.title}>
                  <IconBadge name={st.icon} />
                  <span className="bx-step-n">{st.when}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  <WaLink business icon={false} location={`home_paso_${i + 1}`} className="bx-step-cta">Empezar ahora <Icon name="arrow" size={16} /></WaLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTADOS: cifras totales y tarjetas por rubro */}
        <section className="bx-sec bx-results t-dark" id="resultados">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Resultados reales, <em>no promesas</em></h2></div>
              <p>Distintos rubros, el mismo método. Últimos 6 meses.</p>
            </div>
            <div className="bx-impact-nums rv-stagger">
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_GOOGLE}>{CLIENTS_TOTAL_GOOGLE}</b><span>clientes potenciales desde Google en 6 meses</span></div>
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_CONTACTS}>{CLIENTS_TOTAL_CONTACTS}</b><span>consultas desde Meta en 6 meses</span></div>
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_SALES}>{CLIENTS_TOTAL_SALES}</b><span>ventas online desde Meta</span></div>
            </div>
            <div className="rv-stagger"><ClientCards clients={CLIENTS} /></div>
          </div>
        </section>

        {/* TESTIMONIOS: aparece solo cuando hay testimonios reales cargados */}
        {h.testimonials.length > 0 && (
          <section className="bx-sec t-dark">
            <div className="bx-wrap">
              <h2 className="rv">Lo que dicen de trabajar con nosotros</h2>
              <div className="bx-cards rv-stagger" style={{ marginTop: 34 }}>
                {h.testimonials.map(t => (
                  <figure className="bx-card" key={t.name}>
                    <blockquote style={{ fontSize: 17, lineHeight: 1.6 }}>“{t.quote}”</blockquote>
                    <figcaption style={{ marginTop: 18 }}><b>{t.name}</b><p>{t.role}</p></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* QUIÉNES SOMOS */}
        <section className="bx-sec bx-split t-dark">
          <div className="bx-wrap">
            <div className="rv"><PhotoCollage photos={[PHOTOS.fundadores, PHOTOS.reunion, PHOTOS.trabajo]} /></div>
            <div className="bx-split-copy rv">
              <h2>{h.team.title}</h2>
              <p>{h.team.text}</p>
              <div className="bx-split-cols">
                <div><h3>Hablás con los fundadores</h3><p>No con un ejecutivo de cuentas que cambia cada tres meses.</p></div>
                <div><h3>Reunión semanal</h3><p>Revisamos resultados y decidimos juntos los próximos pasos.</p></div>
              </div>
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
              {h.faqs.map(f => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        {/* ESPECIALIDAD: clínicas dentales */}
        <section className="bx-sec t-dark">
          <div className="bx-wrap">
            <a className="bx-card bx-accent bx-specialty bx-media-card rv" href={DENTAL_PATH}>
              <Lines />
              <div className="bx-media-copy">
                <h2>{h.specialty.title}</h2>
                <p>{h.specialty.text}</p>
                <span className="bx-more">Ver marketing odontológico <Icon name="arrow" size={16} /></span>
              </div>
              <div className="bx-media-pic"><VideoRotator photos={[PHOTOS.reunion, PHOTOS.clinica]} /></div>
            </a>
          </div>
        </section>

        {/* BANNER FINAL */}
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner bx-banner-split bx-media-card rv">
              <ShaderBg intensity={0.8} />
              <Lines />
              <div className="bx-media-copy">
                <h2>¿Qué está frenando a tu negocio?</h2>
                <p>Una charla de 30 minutos, sin costo: vemos dónde se pierden tus clientes y qué conviene resolver primero.</p>
                <ul className="bx-checks">{c.commitment.items.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
                <WaLink business location="home_contact" className="btn-wa lg">Escribinos por WhatsApp</WaLink>
                <p className="bx-wa-note">{h.waNote}</p>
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
