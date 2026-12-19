import React, { useRef } from 'react';
import { AGENCY_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, ContactForm, useIsoLayoutEffect } from '../shared/ui';
import { AGENCY as c } from './agency-content';
import { initPageMotion } from './motion';
import { Icon, IconBadge, More, Founders, CompareBars, Ecosystem, Waves, ToolStrip, TOOLS, CASE_COSTS, ShaderBg, PhotoCollage, ClientCards } from './bento/parts';
import { initTilt } from './bento/tilt';
import { CLIENTS, CLIENTS_PERIOD, CLIENTS_TOTAL_CONTACTS, CLIENTS_TOTAL_SALES, CLIENTS_TOTAL_GOOGLE } from '../shared/clients';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import { watchTheme } from '../shared/theme';

const NICHE_ICONS = ['search', 'target', 'compass', 'chart'];
const DELIV_ICONS = ['scan', 'layout', 'target', 'pin', 'chat', 'chart'];
const STEP_ICONS = ['chat', 'layers', 'search', 'spark', 'calendar', 'chart'];

/** La agencia para cualquier negocio, en formato bento (todo negro, tarjetas con borde fino). */
export default function AgencyPage() {
  const root = useRef(null);

  useIsoLayoutEffect(() => {
    document.body.classList.add('is-landing');
    const destroy = initPageMotion(root.current);
    const unwatch = watchTheme(root.current);
    const untilt = initTilt(root.current);
    return () => { destroy(); unwatch(); untilt(); document.body.classList.remove('is-landing'); };
  }, []);

  const [d0, d1, d2, d3, d4, d5] = c.deliverables;

  return (
    <div className="site bx" ref={root}>
      <SiteHeader current={AGENCY_PATH} />
      <main>
        {/* HERO: texto a la izquierda, mosaico de datos a la derecha */}
        <section className="bx-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <span className="bx-label">{c.kicker}</span>
              <h1>{c.h1}</h1>
              <p className="lead">{c.lead}</p>
              <div className="bx-ctas">
                <WaLink location="agencia_hero" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
                <a className="bx-link" href="#como">Cómo trabajamos <Icon name="arrow" size={18} /></a>
              </div>
              <Founders text="Hablás directo con Lucas y Mariel, los fundadores" />
            </div>
            <div className="bx-collage rv-stagger" aria-label="Resultados de un caso real">
              <div className="bx-card bx-tall bx-glow bx-stat bx-tilt">
                <span className="bx-label">Caso real · 4 meses</span>
                <div><b data-count="2.021">2.021</b><span>consultas generadas para una clínica de Córdoba</span></div>
              </div>
              <div className="bx-card bx-tall bx-tilt">
                <CompareBars title="Costo por consulta" rows={CASE_COSTS} />
              </div>
              <div className="bx-card bx-mini"><b>14,2%</b><span>de los clics terminó en consulta</span></div>
              <div className="bx-card bx-mini"><b>1×</b><span>reunión de seguimiento por semana</span></div>
            </div>
          </div>
        </section>

        <ToolStrip label="Las herramientas con las que trabajamos" tools={TOOLS} />

        {/* IMPACTO: el caso real en números */}
        <section className="bx-sec bx-impact t-dark">
          <div className="bx-wrap">
            <div className="rv">
              <span className="bx-label">{c.caseStudy.kicker}</span>
              <h2 style={{ marginTop: 14 }}>Resultados reales, <em>no promesas</em></h2>
            </div>
            <div className="bx-impact-nums rv-stagger">
              {c.caseStudy.items.map(r => (
                <div key={r.label}><b className="bx-num" data-count={r.value}>{r.value}</b><span>{r.label}</span></div>
              ))}
              <p className="bx-note">{c.caseStudy.text} {c.caseStudy.note}</p>
            </div>
          </div>
        </section>

        {/* RESULTADOS POR CLIENTE */}
        <section className="bx-sec t-dark" id="resultados">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><span className="bx-label">{CLIENTS_PERIOD}</span><h2 style={{ marginTop: 14 }}>Los números de los negocios con los que trabajamos</h2></div>
              <p>En 6 meses: {CLIENTS_TOTAL_CONTACTS} consultas y {CLIENTS_TOTAL_SALES} ventas online desde Meta, y {CLIENTS_TOTAL_GOOGLE} clientes potenciales desde Google, en rubros muy distintos. Cada estrategia se arma a medida del negocio.</p>
            </div>
            <div className="rv-stagger"><ClientCards clients={CLIENTS} /></div>
          </div>
        </section>

        {/* FEATURES: cómo nos volvemos expertos + Método Radiografía */}
        <section className="bx-sec bx-features t-dark" id="como">
          <div className="bx-wrap">
            <div>
              <div className="bx-features-head rv">
                <span className="bx-label">{c.niche.kicker}</span>
                <h2 style={{ marginTop: 14 }}>{c.niche.title}</h2>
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
              <span className="bx-label">Cómo empezamos</span>
              <h3 style={{ marginTop: 12 }}>{c.method.title}</h3>
              <p style={{ marginTop: 10 }}>Una charla sin costo para ver por qué fase conviene arrancar, de lo más barato a lo más caro.</p>
              <ol className="bx-phases">
                {c.phases.map(p => <li key={p.n}><b>{p.cost}</b>Fase {p.n} · {p.name}</li>)}
              </ol>
              <a className="bx-btn" href="#contacto">Pedir mi diagnóstico <Icon name="arrow" size={18} /></a>
            </aside>
          </div>
        </section>

        {/* BENTO: qué hacemos */}
        <section className="bx-sec t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><span className="bx-label">Qué hacemos</span><h2 style={{ marginTop: 14 }}>Marketing para negocios, de punta a punta</h2></div>
              <p>{c.method.text}</p>
            </div>
            <div className="bx-grid rv-stagger">
              <article className="bx-card span2 bx-accent">
                <span className="bx-tag">Sistema de captación</span>
                <h3>{d2.title}</h3>
                <p>{d2.text}</p>
                <Ecosystem nodes={[{ icon: 'googleads', label: 'Google Ads' }, { icon: 'meta', label: 'Meta Ads' }, { icon: 'googlemaps', label: 'Google Maps' }, { icon: 'whatsapp', label: 'WhatsApp' }]} result="Clientes medidos, mes a mes" />
              </article>
              <article className="bx-card"><IconBadge name={DELIV_ICONS[0]} /><h3>{d0.title}</h3><p>{d0.text}</p></article>
              <article className="bx-card"><IconBadge name={DELIV_ICONS[1]} /><h3>{d1.title}</h3><p>{d1.text}</p></article>
              <article className="bx-card"><IconBadge name={DELIV_ICONS[3]} /><h3>{d3.title}</h3><p>{d3.text}</p></article>
              <article className="bx-card"><IconBadge name={DELIV_ICONS[4]} /><h3>{d4.title}</h3><p>{d4.text}</p></article>
              <a className="bx-card bx-big" href="/">
                <span className="bx-tag">{c.specialty.kicker}</span>
                <h3>{c.specialty.title}</h3>
                <p>{c.specialty.text}</p>
                <span className="bx-more push">Ver marketing odontológico <Icon name="arrow" size={16} /></span>
              </a>
              <article className="bx-card span2">
                <IconBadge name={DELIV_ICONS[5]} />
                <h3>{d5.title}</h3>
                <p>{d5.text}</p>
                <div className="push" style={{ marginTop: 22 }}>
                  <CompareBars title="Ejemplo real: costo por consulta por canal" rows={CASE_COSTS} />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SPLIT: rubros a la izquierda, para quién es a la derecha */}
        <section className="bx-sec bx-split t-dark">
          <div className="bx-wrap">
            <div className="bx-tiles rv-stagger">
              {c.verticals.map(v => (
                <article className={`bx-card${v.isSpecialty ? ' bx-accent' : ''}`} key={v.title}>
                  {v.isSpecialty && <span className="bx-tag">Especialidad</span>}
                  <h3>{v.title}</h3>
                  <p>{v.focus}</p>
                </article>
              ))}
            </div>
            <div className="bx-split-copy rv">
              <span className="bx-label">Rubros</span>
              <h2 style={{ marginTop: 14 }}>Con quiénes trabajamos</h2>
              <p>{c.why.text}</p>
              <div className="bx-split-cols">
                <div><h3>Es para tu negocio si…</h3><p>{c.forWho[0]}</p></div>
                <div><h3>También si…</h3><p>{c.forWho[3]}</p></div>
              </div>
              <More href="#contacto">Contanos de tu negocio</More>
            </div>
          </div>
        </section>

        {/* QUIÉNES SOMOS: fotos a la izquierda */}
        <section className="bx-sec bx-split t-dark">
          <div className="bx-wrap">
            <div className="rv"><PhotoCollage photos={[PHOTOS.fundadores, PHOTOS.reunion, PHOTOS.trabajo]} /></div>
            <div className="bx-split-copy rv">
              <span className="bx-label">{c.team.kicker}</span>
              <h2 style={{ marginTop: 14 }}>{c.team.title}</h2>
              <p>{c.team.text}</p>
              <div className="bx-split-cols">
                <div><h3>Hablás con los fundadores</h3><p>No con un ejecutivo de cuentas que cambia cada tres meses.</p></div>
                <div><h3>Reunión semanal</h3><p>Revisamos resultados y decidimos juntos los próximos pasos.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* PASOS */}
        <section className="bx-sec bx-steps t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><span className="bx-label">Paso a paso</span><h2 style={{ marginTop: 14 }}>Así trabajamos con cada cliente</h2></div>
              <p>De la primera charla al crecimiento: sabés qué pasa en cada etapa y quién se ocupa.</p>
            </div>
            <div className="bx-cards rv-stagger">
              {c.process.map((s, i) => (
                <article className="bx-card" key={s.title}>
                  <IconBadge name={STEP_ICONS[i]} />
                  <span className="bx-step-n">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {c.testimonials.length > 0 && (
          <section className="bx-sec t-dark">
            <div className="bx-wrap">
              <h2 className="rv">Lo que dicen de trabajar con nosotros</h2>
              <div className="bx-cards rv-stagger" style={{ marginTop: 34 }}>
                {c.testimonials.map(t => (
                  <figure className="bx-card" key={t.name}>
                    <blockquote style={{ fontSize: 17, lineHeight: 1.6 }}>“{t.quote}”</blockquote>
                    <figcaption style={{ marginTop: 18 }}><b>{t.name}</b><p>{t.role}</p></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="bx-sec bx-faq t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><span className="bx-label">Dudas</span><h2 style={{ marginTop: 14 }}>Preguntas frecuentes</h2></div>
            </div>
            <div className="rv-stagger">
              {c.faqs.map(f => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        {/* BANNER FINAL */}
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner rv">
              <ShaderBg intensity={0.8} />
              <div>
                <span className="bx-label">Diagnóstico sin costo</span>
                <h2>¿Dónde está parado tu negocio?</h2>
                <p>Una charla de 30 minutos, sin costo: vemos en qué etapa está tu negocio y qué conviene hacer primero.</p>
                <ul className="bx-checks">{c.commitment.items.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul>
                <WaLink location="agencia_contact" className="btn-wa lg">Escribinos por WhatsApp</WaLink>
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
