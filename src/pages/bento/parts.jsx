// Piezas del formato "bento": tarjetas oscuras con borde fino, visuales de datos hechos en código (sin fotos).
// Las usan la home (HomePage) y la página de la agencia (AgencyPage).
import React from 'react';

const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  chat: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></>,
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

/** Franja de herramientas con las que trabajamos (no son clientes). */
export function ToolStrip({ label, tools }) {
  return (
    <section className="bx-strip t-dark" aria-label={label}>
      <p className="bx-label">{label}</p>
      <ul>
        {tools.map(t => (
          <li key={t.label}><img src={`https://cdn.simpleicons.org/${t.icon}/9a9a9a`} alt="" width="22" height="22" loading="lazy" />{t.label}</li>
        ))}
      </ul>
    </section>
  );
}

export const TOOLS = [
  { icon: 'googleads', label: 'Google Ads' },
  { icon: 'meta', label: 'Meta Ads' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'whatsapp', label: 'WhatsApp' },
  { icon: 'googlemaps', label: 'Google Maps' },
  { icon: 'googleanalytics', label: 'Analytics 4' },
];

/** Costos por consulta del caso real (agosto–noviembre 2026). */
export const CASE_COSTS = [
  { label: 'Meta Ads', value: 837, display: '$837' },
  { label: 'Promedio', value: 1111, display: '$1.111' },
  { label: 'Google Ads', value: 1512, display: '$1.512' },
];
