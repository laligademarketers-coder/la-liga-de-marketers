import React, { useRef } from 'react';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { AGENCY_PATH, RUBIK_PATH } from '../shared/phases';
import { SERVICES, SERVICES_PATH } from './services-content';
import { GUIDE as g, GUIDE_PATH } from './guide-content';
import { BLOG_PATH } from './blog-content';
import { MorePosts } from './PostPage';
import { initPageMotion } from './motion';
import { Icon, ShaderBg, Photo, Lines } from './bento/parts';
import { initTilt } from './bento/tilt';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import './guide.css';
import { watchTheme } from '../shared/theme';

const H2 = ({ t }) => <h2>{t[0]}<em>{t[1]}</em></h2>;

/** Guía de precios: responde la búsqueda "cuánto cobra una agencia de marketing digital en Argentina". */
export default function GuidePage() {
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
      <SiteHeader current={BLOG_PATH} />
      <main>
        <article>
          <section className="bx-hero gd-hero t-dark">
            <ShaderBg />
            <div className="bx-wrap">
              <div className="rv-stagger">
                <h1>{g.h1[0]}<em>{g.h1[1]}</em></h1>
                <p className="lead">{g.lead}</p>
                <p className="gd-by">Por <a href={AGENCY_PATH}>Lucas y Mariel</a> · <time dateTime={g.updated}>{g.updated.split('-').reverse().join('/')}</time></p>
              </div>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.market.title} />
              <table className="gd-table">
                <thead className="sr-only"><tr><th scope="col">Servicio</th><th scope="col">Precio por mes</th></tr></thead>
                <tbody>{g.market.rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
              </table>
              <p>Son los precios que publican agencias argentinas, según el <a href="https://gaucho.digital/es/precios" target="_blank" rel="noopener nofollow">relevamiento de Gaucho</a> de noviembre de 2026. En Córdoba, <a href="https://sociodigital.com.ar/blog/cuanto-sale-agencia-marketing-digital-cordoba-precios/" target="_blank" rel="noopener nofollow">SocioDigital</a> publica entre $380.000 y $1.450.000 por mes para pymes.</p>
              <p>{g.market.text}</p>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.ours.title} />
              <p>{g.ours.text}</p>
              <table className="gd-table">
                <thead className="sr-only"><tr><th scope="col">Fase</th><th scope="col">Precio por mes</th></tr></thead>
                <tbody>{SERVICES.plans.items.map(p => <tr key={p.n}><th scope="row">Fase {p.n}: {p.title}</th><td>{p.price}</td></tr>)}</tbody>
              </table>
              <a className="bx-more" href={`${SERVICES_PATH}#planes`}>Ver qué incluye cada fase <Icon name="arrow" size={16} /></a>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.mistake.title} />
              {g.mistake.text.map(t => <p key={t}>{t}</p>)}
              <ul className="gd-cases">
                {g.mistake.cases.map(c => <li className="bx-card" key={c.sold}><b>{c.sold},</b> {c.real}</li>)}
              </ul>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.diagnosis.title} />
              <ul className="bx-checks">{g.diagnosis.items.map(t => <li key={t}>{t}</li>)}</ul>
              <p>{g.diagnosis.text}</p>
              <a className="bx-btn gd-btn" href={RUBIK_PATH}>Hacer el diagnóstico gratis <Icon name="arrow" size={18} /></a>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.models.title} />
              <dl className="gd-models">
                {g.models.items.map(m => <div key={m.name}><dt>{m.name}</dt><dd>{m.text}</dd></div>)}
              </dl>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.math.title} />
              <p>{g.math.text}</p>
              <div className="bx-card bx-accent gd-math">
                <table className="gd-table">
                  <thead className="sr-only"><tr><th scope="col">Concepto</th><th scope="col">Monto</th></tr></thead>
                  <tbody>{g.math.rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
                </table>
                <p className="gd-result"><b>{g.math.result.n}</b> {g.math.result.label}</p>
              </div>
              <p>{g.math.note}</p>
            </div>
          </section>

          <section className="gd-sec t-dark">
            <div className="gd-wrap rv">
              <H2 t={g.questions.title} />
              <ol className="gd-list">{g.questions.items.map(t => <li key={t}>{t}</li>)}</ol>
            </div>
          </section>

          <section className="gd-sec bx-faq t-dark">
            <div className="gd-wrap rv">
              <h2>Preguntas frecuentes</h2>
              {g.faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </section>
        </article>

        <MorePosts current={GUIDE_PATH} />

        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner bx-banner-split bx-media-card rv">
              <ShaderBg intensity={0.8} />
              <Lines />
              <div className="bx-media-copy">
                <h2>{g.closing.title}</h2>
                <p className="gd-close">{g.closing.text}</p>
                <WaLink business location="guia_precios" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
              </div>
              <div className="bx-media-pic"><Photo photo={PHOTOS.fundadoresTrabajo} /></div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
