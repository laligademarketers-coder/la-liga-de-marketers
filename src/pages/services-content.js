// Página de servicios (para cualquier negocio). Para editar textos, tocar solo este archivo.

export const SERVICES_PATH = '/servicios';

export const SERVICES = {
  seoTitle: 'Servicios de marketing digital en Córdoba',
  description: 'Publicidad en Google y Meta, webs y tiendas online, CRM y WhatsApp, email marketing y medición de punta a punta. Servicios de marketing digital para negocios en Córdoba, en 3 fases. Diagnóstico sin costo.',
  h1: ['Marketing de crecimiento que trae ', 'clientes potenciales'],
  lead: 'Publicidad, web, atención y datos conectados en un mismo sistema, para que cada peso invertido se convierta en clientes que podés medir.',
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
