// Piezas del formato "bento": tarjetas oscuras con borde fino, visuales de datos hechos en código (sin fotos).
// Las usan la home (HomePage) y la página de la agencia (AgencyPage).
import React from 'react';
import RubikCube from './RubikCube';

const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  chat: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  megaphone: <><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1Z" /><path d="M17 9a4 4 0 0 1 0 6" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 20V9" /></>,
  pin: <><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" /></>,
  shield: <><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
};

export const Icon = ({ name, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[name]}</svg>
);

/** Círculo violeta con un ícono, como encabezado de tarjeta. */
export const IconBadge = ({ name }) => <span className="bx-ic"><Icon name={name} /></span>;

/** Enlace de texto con flecha ("Ver más →"). */
export const More = ({ href, children }) => (
  <a className="bx-more" href={href}>{children}<Icon name="arrow" size={16} /></a>
);

/** Fila "hablás con los fundadores": iniciales en vez de fotos de stock. */
export const Founders = ({ text }) => (
  <div className="bx-founders">
    <span className="bx-avatars" aria-hidden="true"><i>L</i><i>M</i></span>
    <span>{text}</span>
  </div>
);

/** Barras horizontales comparativas (por ejemplo, costo por consulta en cada canal). */
export function CompareBars({ title, rows, note }) {
  const max = Math.max(...rows.map(r => r.value));
  return (
    <div className="bx-bars">
      <span className="bx-label">{title}</span>
      {rows.map(r => (
        <div className="bx-bar" key={r.label}>
          <span>{r.label}<b>{r.display}</b></span>
          <i><em style={{ width: `${(r.value / max) * 100}%` }} /></i>
        </div>
      ))}
      {note && <small>{note}</small>}
    </div>
  );
}

/** Embudo: cada canal desemboca en el mismo resultado. */
export function Ecosystem({ nodes, result }) {
  return (
    <div className="bx-eco" aria-hidden="true">
      <div className="bx-eco-nodes">
        {nodes.map(n => (
          <span key={n.label}><img src={`https://cdn.simpleicons.org/${n.icon}/ffffff`} alt="" width="18" height="18" loading="lazy" />{n.label}</span>
        ))}
      </div>
      <svg className="bx-eco-lines" viewBox="0 0 100 40" preserveAspectRatio="none">
        {nodes.map((_, i) => {
          const x = ((i + 0.5) / nodes.length) * 100;
          return <path key={i} d={`M${x} 0 C ${x} 22, 50 18, 50 40`} />;
        })}
      </svg>
      <div className="bx-eco-out">{result}</div>
    </div>
  );
}

/** Ondas de fondo para las tarjetas de acento (decorativo). */
export const Waves = () => (
  <svg className="bx-waves" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
    {Array.from({ length: 14 }, (_, i) => (
      <path key={i} d={`M0 ${80 + i * 2} C 80 ${10 + i * 6}, 160 ${150 - i * 5}, 240 ${80 - i}, S 360 ${20 + i * 7}, 400 ${80 + i}`} />
    ))}
  </svg>
);

/**
 * Herramientas con las que trabajamos (no son clientes), como logotipos de texto
 * (sin isologo) en una cinta que se desplaza sola. La lista va duplicada para el bucle.
 */
export function ToolStrip({ label, tools }) {
  const row = (list, hidden) => (
    <ul className="bx-marquee-row" aria-hidden={hidden || undefined}>
      {list.map(t => <li key={t.label}>{t.label}</li>)}
    </ul>
  );
  // en compu una sola fila; en celular dos filas que se mueven en sentidos opuestos
  const half = Math.ceil(tools.length / 2);
  const track = (list, cls, hidden) => (
    <div className={`bx-marquee ${cls}`} aria-hidden={hidden || undefined}>
      <div className="bx-marquee-track">{row(list, false)}{row(list, true)}</div>
    </div>
  );
  return (
    <section className="bx-strip t-dark" aria-label={label}>
      {track(tools, 'bx-marquee-full')}
      {track(tools.slice(0, half), 'bx-marquee-m')}
      {track(tools.slice(half), 'bx-marquee-m bx-marquee-rev')}
    </section>
  );
}

export const TOOLS = [
  { file: 'meta.svg', label: 'Meta Ads' },
  { file: 'googleads.svg', label: 'Google Ads' },
  { file: 'googlebusiness.png', label: 'Google Business Profile' },
  { file: 'merchantcenter.png', label: 'Merchant Center' },
  { file: 'googlesearchconsole.svg', label: 'Search Console' },
  { file: 'googleanalytics.svg', label: 'Google Analytics 4' },
  { file: 'clarity.png', label: 'Microsoft Clarity' },
  { file: 'lookerstudio.svg', label: 'Looker Studio' },
  { file: 'powerbi.png', label: 'Power BI' },
  { file: 'hubspot.svg', label: 'HubSpot' },
  { file: 'kommo.svg', label: 'Kommo' },
  { file: 'perfit.svg', label: 'Perfit' },
  { file: 'wordpress.svg', label: 'WordPress' },
  { file: 'supabase.svg', label: 'Supabase' },
  { file: 'vercel.svg', label: 'Vercel' },
  { file: 'hostinger.svg', label: 'Hostinger' },
];

/** Costos por consulta del caso real (agosto–noviembre 2026). */
export const CASE_COSTS = [
  { label: 'Meta Ads', value: 837, display: '$837' },
  { label: 'Promedio', value: 1111, display: '$1.111' },
  { label: 'Google Ads', value: 1512, display: '$1.512' },
];

// ─── Fondo con gradiente animado (WebGL, Paper Shaders). Solo en el navegador: el HTML prerenderizado lleva un gradiente CSS. ───
const MeshGradient = React.lazy(() => import('@paper-design/shaders-react').then(m => ({ default: m.MeshGradient })));
const SHADER_COLORS = ['#111111', '#6A2696', '#2a0f3d', '#8a45b8', '#111111'];

/** true desde que el elemento está por entrar en pantalla. */
function useNear(ref, margin) {
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return near;
}

export function ShaderBg({ intensity = 1 }) {
  const box = React.useRef(null);
  const near = useNear(box, '200px');
  const [on, setOn] = React.useState(false);
  const [still, setStill] = React.useState(false);
  React.useEffect(() => {
    if (!near) return;
    // en el celular el fondo queda quieto: animarlo gasta batería y demora la página
    setStill(matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)').matches);
    // espera a que la página termine de cargar
    const t = setTimeout(() => setOn(true), 600);
    return () => clearTimeout(t);
  }, [near]);
  return (
    <div ref={box} className="bx-shader" aria-hidden="true" style={{ '--bx-shader-o': intensity }}>
      {on && (
        <React.Suspense fallback={null}>
          <MeshGradient colors={SHADER_COLORS} distortion={0.8} swirl={0.6} speed={still ? 0 : 0.18} style={{ width: '100%', height: '100%' }} />
        </React.Suspense>
      )}
    </div>
  );
}

/** Fondo de franjas diagonales que se desplazan, con un destello violeta que cruza. */
export const Lines = () => <div className="bx-lines" aria-hidden="true" />;

// ─── Fotos reales con espacio reservado mientras no estén cargadas ───
/** Video que recién se descarga cuando está por entrar en pantalla (hasta entonces se ve la portada). */
function LazyVideo({ photo, className }) {
  const ref = React.useRef(null);
  const near = useNear(ref, '300px');
  return (
    <video ref={ref} className={`bx-photo ${className}`} src={near ? `/imagenes/videos/${photo.video}` : undefined} poster={`/imagenes/videos/${photo.file}`}
      autoPlay muted loop playsInline preload="none" aria-label={photo.alt}
      style={photo.position ? { objectPosition: photo.position } : undefined} />
  );
}

export function Photo({ photo, className = '' }) {
  if (photo.ready && photo.video) return <LazyVideo photo={photo} className={className} />;
  if (photo.ready) {
    return <img className={`bx-photo ${photo.zoom ? 'bx-photo-zoom' : ''} ${className}`} src={`/imagenes/fotos/${photo.file}`} alt={photo.alt} loading="lazy" style={photo.position ? { objectPosition: photo.position } : undefined} />;
  }
  return (
    <div className={`bx-photo bx-photo-empty ${className}`} role="img" aria-label={photo.alt}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" />
      </svg>
      <span>Foto: {photo.hint}</span>
    </div>
  );
}

/** Mosaico de 3 fotos: una alta y dos apiladas. */
export const PhotoCollage = ({ photos }) => (
  <div className="bx-photos">
    <Photo photo={photos[0]} className="tall" />
    <Photo photo={photos[1]} />
    <Photo photo={photos[2]} />
  </div>
);

// ─── Resultados por cliente ───
export function ClientCards({ clients }) {
  return (
    <div className="bx-clients">
      {clients.map(c => (
        <article className="bx-card bx-client bx-tilt" key={c.name}>
          <div className="bx-client-top">
            <span className="bx-tag">{c.sector}</span>
            {c.logo && <img className="bx-client-logo" src={`/imagenes/clientes/${c.logo}`} alt={`Logo de ${c.name}`} loading="lazy" />}
          </div>
          <h3>{c.name}</h3>
          <div className="bx-client-main"><b className="bx-num">{c.main.value}</b><span>{c.main.label}</span></div>
          <ul>{c.stats.map(s => <li key={s.label}><b>{s.value}</b>{s.label}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

/**
 * Mosaico del hero: tarjeta alta con el número grande y una figura 3D, foto alta,
 * y dos tarjetas chicas abajo. Todos los números tienen que ser reales.
 */
export function HeroVisual({ big, mini, side, photo, label }) {
  // dos columnas desfasadas: izquierda tarjeta alta + baja; derecha foto + tarjeta mediana
  return (
    <div className="bx-hv rv-stagger" aria-label={label}>
      <div className="bx-hv-col">
        <div className="bx-card bx-hv-big bx-glow bx-tilt">
          <div className="bx-hv-num">
            <b data-count={big.value}>{big.value}</b>
            {big.unit && <strong>{big.unit}</strong>}
            {big.label && <span>{big.label}</span>}
          </div>
          <RubikCube />
        </div>
        <div className="bx-card bx-hv-mini"><b>{mini.value}</b><span>{mini.label}</span></div>
      </div>
      <div className="bx-hv-col">
        <div className="bx-hv-photo"><Photo photo={photo} /></div>
        <div className="bx-card bx-hv-side bx-tilt"><b>{side.value}</b><span>{side.label}</span></div>
      </div>
    </div>
  );
}

/** Prueba social bajo los botones: fundadores + una línea de respaldo real. Estrellas solo con una calificación real. */
export function SocialProof({ title, sub, rating }) {
  return (
    <div className="bx-proof">
      <div className="bx-avatars" aria-hidden="true"><i>L</i><i>M</i></div>
      <div>
        <p>{title}</p>
        {rating
          ? <p className="bx-stars"><span aria-hidden="true">★★★★★</span> <b>{rating.value}</b> {rating.source}</p>
          : sub && <p className="bx-proof-sub">{sub}</p>}
      </div>
    </div>
  );
}

export { RubikCube };
