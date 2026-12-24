import React, { useRef } from 'react';
import { SiteHeader, SiteFooter, WhatsAppIcon, useIsoLayoutEffect } from '../shared/ui';
import { WA_NUMBER } from '../landing/data';
import { pushEvent } from '../landing/tracking';
import { BLOG as b, BLOG_PATH, ENTRIES } from './blog-content';
import { initPageMotion } from './motion';
import { Icon, ShaderBg } from './bento/parts';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import './guide.css';
import { watchTheme } from '../shared/theme';

/** Portada del blog: la lista de preguntas con su respuesta corta. */
export default function BlogPage() {
  const root = useRef(null);
  useIsoLayoutEffect(() => {
    document.body.classList.add('is-landing');
    const destroy = initPageMotion(root.current);
    const unwatch = watchTheme(root.current);
    return () => { destroy(); unwatch(); document.body.classList.remove('is-landing'); };
  }, []);

  return (
    <div className="site bx" ref={root}>
      <SiteHeader current={BLOG_PATH} />
      <main>
        <section className="bx-hero gd-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>{b.h1[0]}<em>{b.h1[1]}</em></h1>
              <p className="lead">{b.lead}</p>
            </div>
          </div>
        </section>
        <section className="gd-index t-dark">
          <div className="gd-wrap">
            <ul className="gd-entries rv-stagger">
              {ENTRIES.map(e => (
                <li key={e.path}>
                  <a href={e.path}><div><h2>{e.question}</h2><p>{e.short}</p></div><Icon name="arrow" size={24} /></a>
                </li>
              ))}
            </ul>
            <div className="bx-card bx-accent gd-ask rv">
              <h2>{b.ask.title}</h2>
              <p>{b.ask.text}</p>
              <a className="btn-wa lg" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(b.ask.message)}`} target="_blank" rel="noopener noreferrer"
                onClick={() => pushEvent('wa_click', { location: 'blog_pregunta' })}><WhatsAppIcon />Hacer mi pregunta</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
