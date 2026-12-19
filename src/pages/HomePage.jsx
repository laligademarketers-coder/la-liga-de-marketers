import React, { useRef } from 'react';
import { DENTAL_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, ContactForm, useIsoLayoutEffect } from '../shared/ui';
import { HOME as h } from './home-content';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import { Icon, IconBadge, Waves, ToolStrip, TOOLS, ShaderBg, PhotoCollage, ClientCards, HeroVisual, SocialProof } from './bento/parts';
import { initTilt } from './bento/tilt';
import { CLIENTS, CLIENTS_TOTAL_CONTACTS, CLIENTS_TOTAL_SALES, CLIENTS_TOTAL_GOOGLE } from '../shared/clients';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import { watchTheme } from '../shared/theme';

const NICHE_ICONS = ['search', 'target', 'compass', 'chart'];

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
        <section className="bx-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>{h.h1[0]}<em>{h.h1[1]}</em></h1>
              <p className="lead">{h.lead}</p>
              <div className="bx-ctas">
                <WaLink location="home_hero" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
                <a className="bx-link" href="#dolores">Qué resolvemos <Icon name="arrow" size={18} /></a>
              </div>
              <SocialProof title="Hablás directo con Lucas y Mariel, los fundadores." />
            </div>
            <HeroVisual label="Resultados reales" photo={PHOTOS.fundadores}
              big={{ value: '12.295', label: 'consultas y clientes potenciales generados en 6 meses' }}
              mini={{ value: '14,2%', label: 'de los clics terminó en consulta' }}
              side={{ value: '6', label: 'rubros con resultados medidos' }} />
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

        {/* IMPACTO */}
        <section className="bx-sec bx-impact t-dark">
          <div className="bx-wrap">
            <div className="rv">
              <h2>Resultados reales, <em>no promesas</em></h2>
            </div>
            <div className="bx-impact-nums rv-stagger">
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_GOOGLE}>{CLIENTS_TOTAL_GOOGLE}</b><span>clientes potenciales desde Google en 6 meses</span></div>
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_CONTACTS}>{CLIENTS_TOTAL_CONTACTS}</b><span>consultas desde Meta en 6 meses</span></div>
              <div><b className="bx-num" data-count={CLIENTS_TOTAL_SALES}>{CLIENTS_TOTAL_SALES}</b><span>ventas online desde Meta</span></div>
            </div>
          </div>
        </section>

        {/* RESULTADOS POR RUBRO */}
        <section className="bx-sec t-dark" id="resultados">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Distintos rubros, <em>el mismo método</em></h2></div>
              <p>Cada estrategia se arma a medida del negocio.</p>
            </div>
            <div className="rv-stagger"><ClientCards clients={CLIENTS} /></div>
          </div>
        </section>

        {/* CÓMO LO RESOLVEMOS: experto en tu rubro + Método Radiografía */}
        <section className="bx-sec bx-features t-dark" id="como">
          <div className="bx-wrap">
            <div>
              <div className="bx-features-head rv">
                <h2>{c.niche.title}</h2>
                <p>{c.niche.text}</p>
              </div>
              <div className="bx-cards rv-stagger" style={{ '--cols': 2 }}>
                {c.niche.steps.map((s, i) => (
                  <article className="bx-card" key={s.title}>
                    <IconBadge name={NICHE_ICONS[i]} />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="bx-card bx-side bx-accent rv">
              <Waves />
              <h3 style={{ marginTop: 12 }}>{c.method.title}</h3>
              <p style={{ marginTop: 10 }}>Una charla sin costo para ver por qué fase conviene arrancar, de lo más barato a lo más caro.</p>
              <ol className="bx-phases">
                {c.phases.map(p => <li key={p.n}><b>{p.cost}</b>Fase {p.n} · {p.name}</li>)}
              </ol>
              <a className="bx-btn" href="#contacto">Pedir mi diagnóstico <Icon name="arrow" size={18} /></a>
            </aside>
          </div>
        </section>

        {/* ESPECIALIDAD: clínicas dentales */}
        <section className="bx-sec t-dark">
          <div className="bx-wrap">
            <a className="bx-card bx-accent bx-specialty rv" href={DENTAL_PATH}>
              <div>
                <h2>{h.specialty.title}</h2>
                <p>{h.specialty.text}</p>
              </div>
              <span className="bx-more">Ver marketing odontológico <Icon name="arrow" size={16} /></span>
            </a>
          </div>
        </section>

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

        {/* BANNER FINAL */}
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner rv">
              <ShaderBg intensity={0.8} />
              <div>
                <h2>¿Qué está frenando a tu negocio?</h2>
                <p>Una charla de 30 minutos, sin costo: vemos dónde se pierden tus clientes y qué conviene resolver primero.</p>
                <ul className="bx-checks">{c.commitment.items.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
                <WaLink location="home_contact" className="btn-wa lg">Escribinos por WhatsApp</WaLink>
              </div>
              <ContactForm business />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
