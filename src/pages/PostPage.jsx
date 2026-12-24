import React, { useRef } from 'react';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import { AGENCY_PATH } from '../shared/phases';
import { BLOG_PATH, ENTRIES } from './blog-content';
import { initPageMotion } from './motion';
import { Icon, IconBadge, ShaderBg, Photo, Lines } from './bento/parts';
import { initTilt } from './bento/tilt';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import './guide.css';
import { watchTheme } from '../shared/theme';

function Section({ s }) {
  return (
    <section className="gd-sec t-dark">
      <div className="gd-wrap rv">
        <h2>{s.title[0]}<em>{s.title[1]}</em></h2>
        {s.p?.map(t => <p key={t}>{t}</p>)}
        {s.table && (
          <table className="gd-versus">
            <thead><tr>{s.table.head.map((h, i) => i ? <th scope="col" key={h}>{h}</th> : <td key="x" />)}</tr></thead>
            <tbody>{s.table.rows.map(([a, ...cells]) => (
              <tr key={a}><th scope="row">{a}</th>{cells.map((c, i) => <td key={c} data-label={s.table.head[i + 1]}>{c}</td>)}</tr>
            ))}</tbody>
          </table>
        )}
        {s.steps && <ol className="gd-list">{s.steps.map(t => <li key={t}>{t}</li>)}</ol>}
        {s.cases && <ul className="gd-cases">{s.cases.map(([a, t]) => <li className="bx-card" key={a}><b>{a}</b> {t}</li>)}</ul>}
        {s.chat && (
          <div className={`gd-chats${s.chat.length > 1 ? ' two' : ''}`}>
            {s.chat.map(c => (
              <figure className={`bx-card gd-chat${c.good ? ' good' : ''}`} key={c.label}>
                <figcaption>{c.label}</figcaption>
                {c.from && <p className="gd-in">{c.from}</p>}
                <p className="gd-out">{c.to}</p>
              </figure>
            ))}
          </div>
        )}
        {s.checks && <ul className={`bx-checks${s.cross ? ' gd-cross' : ''}`}>{s.checks.map(t => <li key={t}>{t}</li>)}</ul>}
        {s.after && <p className="gd-after">{s.after}</p>}
        {s.source && <a className="bx-more" href={s.source[1]} target="_blank" rel="noopener">{s.source[0]} <Icon name="arrow" size={16} /></a>}
        {s.link && <a className="bx-btn gd-btn" href={s.link[1]}>{s.link[0]} <Icon name="arrow" size={18} /></a>}
      </div>
    </section>
  );
}

/** Tarjetas de notas: la pregunta, la respuesta corta y el enlace. Toda la tarjeta es clickeable. */
export const PostCards = ({ entries, heading: H = 'h2' }) => (
  <ul className="gd-posts">
    {entries.map(e => (
      <li key={e.path}>
        <a className="bx-card" href={e.path}>
          <IconBadge name={e.icon} />
          <H>{e.question}</H>
          <p>{e.short}</p>
          <span className="bx-more">Leer la nota <Icon name="arrow" size={16} /></span>
        </a>
      </li>
    ))}
  </ul>
);

/** Otras preguntas del blog, al final de cada nota. */
export function MorePosts({ current }) {
  return (
    <section className="gd-sec t-dark">
      <div className="gd-wrap gd-wide rv">
        <h2>Otras <em>preguntas</em></h2>
        <PostCards entries={ENTRIES.filter(e => e.path !== current)} heading="h3" />
      </div>
    </section>
  );
}

/** Nota del blog: responde una pregunta. Todo el contenido viene de blog-content.js. */
export default function PostPage({ post: g }) {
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
          {g.sections.map(s => <Section s={s} key={s.title.join('')} />)}
          <section className="gd-sec bx-faq t-dark">
            <div className="gd-wrap rv">
              <h2>Preguntas frecuentes</h2>
              {g.faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </section>
        </article>
        <MorePosts current={g.path} />
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner bx-banner-split bx-media-card rv">
              <ShaderBg intensity={0.8} />
              <Lines />
              <div className="bx-media-copy">
                <h2>¿Lo vemos en tu negocio?</h2>
                <p className="gd-close">Una charla de 30 minutos, sin costo: vemos cómo llegan hoy tus clientes y qué conviene resolver primero.</p>
                <WaLink business location={`blog_${g.slug}`} className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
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
