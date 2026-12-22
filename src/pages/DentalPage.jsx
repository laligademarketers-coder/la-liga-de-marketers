import React, { useRef } from 'react';
import { RESULTS, PAINS, TIMELINE } from '../landing/data';
import { PHASES, DENTAL_PATH } from '../shared/phases';
import { SiteHeader, SiteFooter, WaLink, useIsoLayoutEffect } from '../shared/ui';
import Calculator from '../landing/Calculator';
import { initPageMotion } from './motion';
import { Icon, IconBadge, More, Founders, CompareBars, Ecosystem, Waves, ToolStrip, TOOLS, CASE_COSTS, ShaderBg, PhotoCollage, ClientCards, HeroVisual, SocialProof, Photo, Lines } from './bento/parts';
import { initTilt } from './bento/tilt';
import { CLIENTS } from '../shared/clients';
import { DENTAL_FAQS } from './dental-content';
import { PHOTOS } from '../shared/photos';
import '../landing/landing.css';
import '../shared/site.css';
import '../shared/themes.css';
import '../shared/brand.css';
import './bento/bento.css';
import { watchTheme } from '../shared/theme';

const fmt = n => n.toLocaleString('es-AR');
const PAIN_ICONS = ['calendar', 'users', 'target'];
const [F1, F2, F3] = PHASES;
// los 6 hitos del proceso de la Fase 2, en 4 tarjetas
const STEPS = [
  { icon: 'chat', when: 'Semanas 1 y 2', title: 'Arranque y construcción', text: `${TIMELINE[0].text} ${TIMELINE[1].text}` },
  { icon: 'spark', when: 'Semana 3', title: TIMELINE[2].title, text: TIMELINE[2].text },
  { icon: 'chart', when: 'Semana 4 y mes 2', title: 'Ajuste y optimización', text: 'Primera evaluación de datos, optimización semanal de campañas y una reunión de 15–30 minutos cada viernes.' },
  { icon: 'shield', when: 'Mes 3', title: TIMELINE[5].title, text: 'Evaluación completa de los 3 meses y decisión de continuidad basada en datos reales.' },
];

/** Marketing odontológico en formato bento (todo negro, tarjetas con borde fino). */
export default function DentalPage() {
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
      <SiteHeader current={DENTAL_PATH} />
      <main>
        {/* HERO */}
        <section className="bx-hero t-dark">
          <ShaderBg />
          <div className="bx-wrap">
            <div className="rv-stagger">
              <h1>Llenamos la agenda de tu clínica dental con <em>pacientes particulares</em></h1>
              <p className="lead">Marketing odontológico en Córdoba: bases digitales, sistema de captación y redes, en 3 fases. Empezamos con un diagnóstico de tu clínica, sin costo.</p>
              <div className="bx-ctas">
                <WaLink location="hero" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
                <a className="bx-link" href="#fases">Ver las 3 fases <Icon name="arrow" size={18} /></a>
              </div>
              <SocialProof title="Hablás directo con Lucas y Mariel, los fundadores."/>
            </div>
            <HeroVisual label="Resultados reales" photo={PHOTOS.fundadoresHero}
              big={{ value: '4.643', label: 'consultas de pacientes para clínicas dentales en 6 meses' }}
              mini={{ value: '14,2%', label: 'de los clics terminó en consulta' }}
              side={{ value: RESULTS.metaTurnosMes, label: 'turnos por mes: la meta que garantizamos al mes 3' }} />
          </div>
        </section>

        <ToolStrip label="Las herramientas con las que trabajamos" tools={TOOLS} />

        {/* IMPACTO */}
        <section className="bx-sec bx-impact t-dark">
          <div className="bx-wrap">
            <div className="rv">
              <h2>Un ecosistema, <em>no campañas sueltas</em></h2>
            </div>
            <div className="bx-impact-nums rv-stagger">
              <div><b className="bx-num" data-count={String(RESULTS.leads)}>{RESULTS.leads}</b><span>pacientes potenciales en {RESULTS.periodo.toLowerCase()}</span></div>
              <div><b className="bx-num" data-count={String(RESULTS.turnos)}>{RESULTS.turnos}</b><span>turnos confirmados</span></div>
              <div><b className="bx-num" data-count={`$${fmt(RESULTS.costoTurnoEspecial)}`}>${fmt(RESULTS.costoTurnoEspecial)}</b><span>costo por turno de tratamiento especial</span></div>
            </div>
          </div>
        </section>

        {/* RESULTADOS POR CLIENTE */}
        <section className="bx-sec t-dark" id="resultados">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Clínicas que ya trabajan con nosotros</h2></div>
              <p>Consultas de pacientes desde Meta y Google en los últimos 6 meses. También trabajamos con negocios de otros rubros: <a href="/#resultados" style={{ color: 'var(--bx-vt)' }}>ver todos los resultados</a>.</p>
            </div>
            <div className="bx-dental-results rv-stagger">
              <ClientCards clients={CLIENTS.filter(x => x.dental)} />
              <article className="bx-card bx-accent bx-dental-cta">
                <Lines />
                <IconBadge name="target" />
                <h3>¿Querés estos números en tu clínica?</h3>
                <p>En 30 minutos vemos cómo llegan hoy tus pacientes y qué conviene hacer primero.</p>
                <WaLink location="resultados" className="btn-wa lg">Pedir mi diagnóstico sin costo</WaLink>
              </article>
            </div>
          </div>
        </section>

        {/* FEATURES: el problema + la radiografía */}
        <section className="bx-sec bx-features t-dark">
          <div className="bx-wrap">
            <div>
              <div className="bx-features-head rv">
                <h2>Los pacientes particulares existen. <em>No te encuentran.</em></h2>
                <p>Ahora mismo, alguien en Córdoba está buscando un implante. Tiene con qué pagarlo y va a elegir al primero que aparezca.</p>
              </div>
              <div className="bx-cards rv-stagger">
                {PAINS.map((p, i) => (
                  <article className="bx-card" key={p.desc}>
                    <IconBadge name={PAIN_ICONS[i]} />
                    <h3>{p.title.join(' ')}</h3>
                    <p>{p.desc}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="bx-card bx-side bx-accent rv">
              <Waves />
              <h3 style={{ marginTop: 12 }}>Diagnóstico de tu clínica</h3>
              <p style={{ marginTop: 10 }}>Una videollamada de 30 minutos, sin costo: te decimos en qué fase está tu clínica y qué conviene hacer primero.</p>
              <WaLink location="diagnostico" className="btn-wa lg">Pedir mi diagnóstico</WaLink>
            </aside>
          </div>
        </section>

        {/* BENTO: las 3 fases */}
        <section className="bx-sec t-dark" id="fases">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Trabajamos en <em>3 fases</em></h2></div>
              <p>No todas las clínicas están listas para recibir pacientes. En el diagnóstico vemos si la tuya puede ir directo a la captación o si primero asentamos las bases.</p>
            </div>
            <div className="bx-grid rv-stagger">
              <article className="bx-card span2 bx-accent">
                <span className="bx-tag">Fase {F2.n} · {F2.name}</span>
                <h3>{F2.title}</h3>
                <p>{F2.summary}</p>
                <Ecosystem nodes={[{ icon: 'googleads', label: 'Google Ads' }, { icon: 'meta', label: 'Meta Ads' }, { icon: 'googlemaps', label: 'Google Maps' }, { icon: 'whatsapp', label: 'WhatsApp' }]} result="Turno confirmado" />
              </article>
              <article className="bx-card">
                <IconBadge name="layers" />
                <span className="bx-step-n">Fase {F1.n} · {F1.name}</span>
                <h3>{F1.title}</h3>
                <p>{F1.summary}</p>
              </article>
              <article className="bx-card">
                <IconBadge name="users" />
                <span className="bx-step-n">Fase {F3.n} · {F3.name}</span>
                <h3>{F3.title}</h3>
                <p>{F3.summary}</p>
              </article>
              <article className="bx-card">
                <IconBadge name="chart" />
                <h3>Cada paso, medido</h3>
                <p>Google Tag Manager y GA4: inversión, consultas, turnos y costo por paciente, sin números inflados.</p>
              </article>
              <article className="bx-card bx-big">
                <span className="bx-tag">Fase 2 · Nuestra garantía</span>
                <b className="bx-num">$0</b>
                <p>Si al mes 3 no llegamos a {RESULTS.metaTurnosMes} turnos agendados por mes de pacientes calificados, el mes 4 no se cobra.</p>
              </article>
            </div>
          </div>
        </section>

        {/* SPLIT: la calculadora a la izquierda, la objeción a la derecha */}
        <section className="bx-sec bx-split t-dark">
          <div className="bx-wrap">
            <div className="rv"><Calculator /></div>
            <div className="bx-split-copy rv">
              <h2>“¿Y si gasto plata y no funciona?”</h2>
              <p>Tiene sentido: nadie quiere invertir sin certeza. Entonces hacé la cuenta vos, con tus precios y con tu tasa de cierre.</p>
              <div className="bx-split-cols">
                <div><h3>Reporte semanal</h3><p>Leads, turnos y costo por paciente, con una reunión corta cada viernes.</p></div>
                <div><h3>Hablás con los fundadores</h3><p>No con un ejecutivo de cuentas que cambia cada tres meses.</p></div>
              </div>
              <More href="#contacto">Pedir mi diagnóstico sin costo</More>
            </div>
          </div>
        </section>

        {/* FOTOS: el trabajo con la clínica */}
        <section className="bx-sec bx-split t-dark">
          <div className="bx-wrap">
            <div className="rv"><PhotoCollage photos={[PHOTOS.clinica, PHOTOS.reunion, PHOTOS.trabajo]} /></div>
            <div className="bx-split-copy rv">
              <h2>Trabajamos codo a codo con tu clínica</h2>
              <p>La Liga de Marketers la fundaron Lucas y Mariel en Córdoba. Conocemos tu clínica, tu equipo y tus números como si fueran nuestros, y estamos en cada reunión.</p>
              <div className="bx-split-cols">
                <div><h3>En tu clínica</h3><p>Fotos y videos reales de tu equipo y tus tratamientos, no de banco de imágenes.</p></div>
                <div><h3>Atención que convierte</h3><p>Trabajamos con tu recepción el flujo de respuesta desde el día 1.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* PASOS: los primeros 90 días */}
        <section className="bx-sec bx-steps t-dark">
          <div className="bx-wrap">
            <div className="bx-head rv">
              <div><h2>Sabés qué pasa cada semana</h2></div>
              <p>Los primeros 90 días con el sistema de captación, de la reunión de arranque a la decisión con datos reales.</p>
            </div>
            <div className="bx-cards rv-stagger" style={{ '--cols': 4 }}>
              {STEPS.map(s => (
                <article className="bx-card" key={s.title}>
                  <IconBadge name={s.icon} />
                  <span className="bx-step-n">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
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
              {DENTAL_FAQS.map(f => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        {/* BANNER FINAL */}
        <section id="contacto" className="bx-cta t-dark">
          <div className="bx-wrap">
            <div className="bx-banner bx-banner-split bx-media-card rv">
              <ShaderBg intensity={0.8} />
              <Lines />
              <div className="bx-media-copy">
                <h2>¿En qué fase está tu clínica?</h2>
                <p>Escribinos y hacemos juntos el diagnóstico de tu clínica: 30 minutos, sin costo.</p>
                <ul className="bx-checks">
                  <li>30 minutos por videollamada, sin costo.</li>
                  <li>Te decimos por qué fase conviene arrancar.</li>
                  <li>Empezamos por lo que más rinde y recién después sumamos inversión.</li>
                </ul>
                <WaLink location="contact" className="btn-wa lg">Escribir por WhatsApp</WaLink>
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
