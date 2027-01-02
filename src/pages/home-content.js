// Home: para cualquier negocio. Habla de los dolores del cliente y de cómo los resolvemos.
// Para editar textos, tocar solo este archivo.

export const HOME = {
  seoTitle: 'Agencia de marketing en Córdoba',
  description: 'Agencia de marketing en Córdoba, Argentina. Encontramos qué frena a tu negocio y lo resolvemos para que tengas más clientes. Diagnóstico sin costo.',
  h1: ['Más clientes cada mes, ', 'sin gastar de más'],
  lead: 'Somos una agencia de marketing de Córdoba. Primero vemos dónde se pierden tus clientes, después invertimos.',
  // cada dolor, en palabras del cliente, y cómo lo resolvemos
  painsTitle: ['¿Te suena alguno? ', 'Tiene solución.'],
  painsHint: 'Marcá los que te pasan.',
  painsEmpty: { message: 'Hola, quiero un diagnóstico de mi negocio.', cta: 'Pedir mi diagnóstico' },
  pains: [
    { icon: 'search', pain: 'No me encuentran en Google', fix: 'Te ponemos donde te buscan: perfil de Google, una web que explica lo que hacés y anuncios para quienes ya buscan lo que vendés.' },
    { icon: 'users', pain: 'Dependo del boca en boca', fix: 'Instalamos un sistema de captación con Google y Meta Ads para que lleguen clientes nuevos todos los meses, no solo cuando te recomiendan.' },
    { icon: 'chat', pain: 'Me escriben, pero no me compran', fix: 'Te instalamos un CRM y ordenamos la atención: respuestas rápidas por WhatsApp, guiones y seguimiento para que cada consulta llegue a la venta.' },
    { icon: 'chart', pain: 'Invierto en publicidad y no sé si funciona', fix: 'Medimos de punta a punta: cuánto invertiste, cuántas consultas llegaron, cuántos clientes cerraste y cuánto te costó cada uno.' },
    { icon: 'calendar', pain: 'No tengo tiempo para el marketing', fix: 'Nos ocupamos de todo. Vos atendés a tus clientes y nos vemos 30 minutos por semana para revisar números y decidir.' },
    { icon: 'shield', pain: 'Ya probé con una agencia y no funcionó', fix: 'Empezamos por un diagnóstico, no por la publicidad, y avanzamos de lo más barato a lo más caro. Y los números los ves cada semana.' },
  ],
  // qué hacemos, resumido: una tarjeta por servicio
  services: {
    title: ['Todo lo que tu negocio necesita para ', 'vender más'],
    text: 'Publicidad, web, email y datos, conectados en un mismo sistema.',
    items: [
      { icon: 'megaphone', title: 'Publicidad en Meta y Google', text: 'Campañas en Meta Ads y Google Ads para llegar a quienes ya buscan lo que vendés y a quienes todavía no te conocen.' },
      { icon: 'layout', title: 'Webs y tiendas online', text: 'Páginas y e-commerce de alta conversión en WordPress, Tiendanube y Shopify.' },
      { icon: 'mail', title: 'Email marketing', text: 'Campañas y automatizaciones con Perfit, Mailchimp y Envialo Simple para que tus clientes vuelvan a comprar.' },
      { icon: 'chart', title: 'Business intelligence', text: 'Tracking de datos y tableros en Power BI, Looker Studio y Supabase: sabés qué funciona y cuánto te deja.' },
    ],
    cta: {
      title: 'Diagnosticá tu negocio con el Método Rubik',
      text: 'En 7 minutos ves en qué capa estás y qué conviene resolver primero.',
      button: 'Hacer el diagnóstico',
    },
  },
  // qué pasa cuando nos escribís, en 4 pasos
  process: {
    title: ['Así arrancamos ', 'con tu negocio'],
    text: 'Cada paso abre el siguiente: primero entendemos tu negocio y recién después hablamos de inversión.',
    cta: 'Empezar por el paso 1',
    steps: [
      { icon: 'chat', when: 'Paso 1', title: 'Diagnóstico sin costo', text: 'Una videollamada de 30 minutos para entender tu negocio y ver dónde se pierden tus clientes.' },
      { icon: 'layers', when: 'Paso 2', title: 'Propuesta a medida', text: 'Te decimos por qué fase conviene arrancar, qué vamos a hacer, la inversión y la meta a medir.' },
      { icon: 'spark', when: 'Paso 3', title: 'Puesta en marcha', text: 'Armamos y conectamos todo: web, campañas, WhatsApp, CRM y medición.' },
      { icon: 'chart', when: 'Paso 4', title: 'Reporte semanal', text: 'Cada semana ves inversión, consultas, clientes y costo por cliente, y decidimos juntos.' },
    ],
  },
  // testimonios reales: la sección aparece sola cuando hay al menos uno
  // { quote: '...', name: 'Nombre Apellido', role: 'Cargo · Negocio' }
  testimonials: [],
  faqs: [
    { post: '/blog/por-que-me-preguntan-el-precio-y-no-me-compran', q: '¿Por qué me preguntan el precio y no me compran?', a: 'Casi siempre por una de tres cosas: la respuesta llega tarde, el mensaje da el precio sin explicar qué incluye, o nadie vuelve a escribir después. Respondé rápido, contá qué resuelve lo que vendés junto con el precio y retomá la charla a los pocos días.' },
    { q: '¿Por qué promociono en Instagram y no vendo?', a: 'El botón Promocionar es simple, pero da menos control que una campaña armada en el Administrador de anuncios de Meta. Además, el anuncio es solo el primer paso: si la oferta no es clara o nadie responde a tiempo, la consulta se pierde igual.' },
    { q: '¿Cómo consigo más clientes por WhatsApp?', a: 'Necesitás dos cosas: que te escriban y que esas charlas terminen en venta. Lo primero se logra con anuncios, web y perfil de Google que lleven a tu WhatsApp. Lo segundo, con respuestas rápidas, guiones y seguimiento de cada consulta.' },
    { post: '/blog/como-aparecer-en-google-maps', q: '¿Cómo hago para que mi negocio aparezca en Google Maps?', a: 'Creá y verificá tu Perfil de Empresa en Google, que es gratis. Completá rubro, horarios, zona, teléfono y fotos reales, y pedí reseñas a tus clientes. El puesto depende de qué tan bien coincide tu negocio con la búsqueda, la distancia y qué tan conocido es: nadie puede garantizarte el primer lugar.' },
    { q: '¿Por qué mis publicaciones de Instagram no tienen alcance?', a: 'Instagram muestra más lo que la gente mira completo, guarda y comparte. Si publicás solo ofertas, es difícil que eso pase. Mostrá cómo trabajás, respondé dudas reales de tus clientes y fijate cuáles publicaciones traen consultas, no solo likes.' },
    { q: '¿Qué pasa en el diagnóstico?', a: 'Es una videollamada de 30 minutos, sin costo. Vemos cómo llegan hoy tus clientes, dónde se pierden y te decimos por qué fase conviene arrancar.' },
  ],
  specialty: {
    title: 'Somos especialistas en clínicas dentales',
    text: 'Donde más experiencia tenemos es en salud dental: clínicas y consultorios que quieren llenar su agenda con pacientes particulares.',
  },
  team: {
    title: 'Nos gusta resolver problemas',
    text: 'La Liga de Marketers la fundaron Lucas y Mariel en Córdoba. Como un cubo Rubik, cada negocio tiene su combinación: la estudiamos, encontramos el orden y la resolvemos paso a paso, con vos en cada reunión.',
  },
};
