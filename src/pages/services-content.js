// Página de servicios (para cualquier negocio). Para editar textos, tocar solo este archivo.

export const SERVICES_PATH = '/servicios';

export const SERVICES = {
  seoTitle: 'Servicios de marketing digital en Córdoba',
  description: 'Servicios de marketing digital en Córdoba: Google Ads, Meta Ads, webs, tiendas online, CRM y email marketing. Mirá los precios de las 3 fases.',
  h1: ['Servicios de marketing digital ', 'en Córdoba'],
  lead: 'Marketing de crecimiento: publicidad, web, atención y datos conectados en un mismo sistema, para que cada peso invertido se convierta en clientes que podés medir.',
  pillars: [
    { icon: 'scan', title: 'Diagnóstico primero', text: 'Antes de invertir vemos dónde se pierden tus clientes y qué conviene resolver primero.' },
    { icon: 'layers', title: 'Todo conectado', text: 'Anuncios, web, WhatsApp y CRM trabajan juntos: ninguna consulta se pierde en el camino.' },
    { icon: 'chart', title: 'Números cada semana', text: 'Inversión, consultas, clientes y costo por cliente, revisados con vos en una reunión corta.' },
  ],
  system: {
    title: ['Un sistema completo, ', 'no campañas sueltas'],
    text: 'La publicidad sola no alcanza: si nadie responde a tiempo o la web no explica lo que hacés, las consultas no llegan a la venta. Por eso armamos el recorrido entero, del anuncio al cliente.',
    highlights: [
      { icon: 'target', title: 'Sistema de captación', text: 'Google Ads, Meta Ads y landings que llevan a WhatsApp, medidos de punta a punta.' },
      { icon: 'chat', title: 'Atención que vende', text: 'CRM, guiones y seguimiento para que cada consulta termine en venta.' },
    ],
    listTitle: 'Lo que armamos',
    list: ['Diagnóstico del negocio', 'Web y landing pages', 'Google Ads y Meta Ads', 'WhatsApp y CRM', 'Email marketing', 'Medición y tableros'],
  },
  catalog: {
    title: ['Todo lo que hacemos para que ', 'vendas más'],
    text: 'Cada servicio funciona solo, pero rinde más cuando está conectado con los demás.',
    items: [
      { icon: 'megaphone', title: 'Meta Ads', text: 'Campañas en Facebook e Instagram para llegar a quienes todavía no te conocen y traerlos a WhatsApp.' },
      { icon: 'search', title: 'Google Ads', text: 'Anuncios para las personas que ya están buscando lo que vendés, en el momento en que lo buscan.' },
      { icon: 'layout', title: 'Webs y landing pages', text: 'Páginas que explican tu propuesta y convierten visitas en consultas, con WhatsApp a un toque.' },
      { icon: 'spark', title: 'Tiendas online', text: 'E-commerce en WordPress, Tiendanube y Shopify, listo para vender y medir cada venta.' },
      { icon: 'pin', title: 'Google Business Profile', text: 'Tu negocio visible en mapas y búsquedas locales, con fotos reales y reseñas.' },
      { icon: 'users', title: 'CRM y WhatsApp', text: 'Ordenamos la atención: respuestas rápidas, guiones y seguimiento de cada consulta.' },
      { icon: 'mail', title: 'Email marketing', text: 'Campañas y automatizaciones con Perfit, Mailchimp y Envialo Simple para que tus clientes vuelvan.' },
      { icon: 'chart', title: 'Business intelligence', text: 'Tracking con GTM y GA4 y tableros en Power BI, Looker Studio y Supabase.' },
    ],
  },
  plans: {
    title: ['Elegí por dónde ', 'empezar'],
    text: 'Avanzamos por fases, de lo más barato a lo más caro. En el diagnóstico te decimos por cuál conviene arrancar.',
    items: [
      { n: 1, price: '$300.000', name: 'Preparación', title: 'Bases y asesoría', text: 'En 30 días armamos lo que falta para que cada cliente que llegue tenga dónde convertirse en venta.',
        includes: ['Diagnóstico del negocio', 'Web con landing de tu servicio principal', 'Perfil de Google Business', 'Atención por WhatsApp con guiones', 'Seguimiento de cada consulta'] },
      { n: 2, price: '$500.000', note: 'La inversión en publicidad y su IVA se pagan aparte.', name: 'Captación', title: 'Sistema de captación de clientes', text: 'Instalamos el sistema completo y enviamos tráfico para conseguir clientes nuevos todos los meses.',
        includes: ['Todo lo de la Fase 1', 'Google Ads', 'Meta Ads', 'Landings por servicio', 'WhatsApp y CRM conectados', 'Medición con GTM y GA4', 'Reporte y reunión semanal'], featured: true },
      { n: 3, price: '$800.000', note: 'La inversión en publicidad y su IVA se pagan aparte.', name: 'Presencia', title: 'Redes sociales y community manager', text: 'Contenido y comunidad para que te elijan por confianza y dependas menos de la publicidad paga.',
        includes: ['Todo lo de la Fase 2', 'Plan de contenido', 'Diseño y publicación', 'Community manager', 'Reporte mensual de redes'] },
    ],
  },
  closing: {
    title: 'Armemos juntos tu sistema de clientes',
    text: 'Una charla de 30 minutos, sin costo: vemos cómo llegan hoy tus clientes y qué servicio conviene activar primero.',
  },
};

// Preguntas frecuentes de servicios. Los precios salen de `plans`: si cambian arriba, cambian acá.
const [P1, P2, P3] = SERVICES.plans.items.map(p => p.price);
export const SERVICES_FAQS = [
  { q: '¿Cuánto cobra una agencia de marketing digital?', a: `Depende de lo que incluya. En La Liga trabajamos por fases: ${P1} por mes la preparación, ${P2} por mes el sistema de captación con Google Ads y Meta Ads, y ${P3} por mes si sumás redes sociales y community manager.` },
  { q: '¿La inversión en publicidad está incluida en el precio?', a: 'No. Lo que se invierte en Google y Meta, más su IVA, se paga aparte. Así sabés siempre cuánto va a los anuncios y cuánto a nuestro trabajo.' },
  { q: '¿Es mejor Google Ads o Meta Ads?', a: 'Depende de cómo te compran. Google Ads conviene cuando la gente ya busca lo que vendés. Meta Ads conviene cuando hay que mostrarlo para despertar interés, en Instagram y Facebook. Muchos negocios terminan usando los dos.' },
  { q: '¿Cuánto conviene invertir en publicidad por mes?', a: 'No hay un número que sirva para todos. Se calcula al revés: cuántos clientes nuevos querés por mes y cuánto podés pagar por cada uno sin perder ganancia. Con las primeras semanas de campaña se ve el costo real y se ajusta.' },
  { q: '¿Necesito una página web o me alcanza con Instagram?', a: 'Para empezar a vender puede alcanzar con Instagram y WhatsApp. La web se vuelve necesaria cuando querés aparecer en Google, hacer Google Ads o explicar bien un servicio antes de que te escriban.' },
  { q: '¿Cada cuánto hay que publicar en Instagram?', a: 'Más importante que la cantidad es sostener un ritmo. Conviene publicar pocas veces por semana, todas las semanas, antes que todos los días durante un mes y después desaparecer.' },
  { q: '¿Sirven los sorteos para ganar clientes?', a: 'Suelen traer seguidores, pero muchos llegan por el premio. Si hacés uno, que el premio sea algo que solo le interese a quien podría comprarte, y medí cuántas consultas deja.' },
];
