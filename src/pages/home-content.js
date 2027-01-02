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
    { icon: 'search', pain: 'No me encuentran en Google', feel: 'Da bronca trabajar bien y que igual le compren a otro porque apareció primero.', fix: 'Buscamos tu negocio como lo haría un cliente, vemos por qué no aparecés y lo corregimos de lo más barato a lo más caro: perfil de Google, web y, recién después, anuncios.' },
    { icon: 'users', pain: 'Dependo del boca en boca', feel: 'Que te recomienden habla bien de tu trabajo. Lo difícil es no saber si el mes que viene va a entrar gente.', fix: 'Sumamos una fuente de clientes que puedas medir y regular, con anuncios en Google y Meta. Así las recomendaciones son un extra y no lo único que te sostiene.' },
    { icon: 'chat', pain: 'Me escriben, pero no me compran', feel: 'Cansa contestar todo el día, pasar precios y que te dejen en visto.', fix: 'Revisamos con vos en qué momento se enfría la charla. Después ordenamos las respuestas y el seguimiento, y medimos cuántas consultas terminan en venta.' },
    { icon: 'chart', pain: 'Invierto en publicidad y no sé si funciona', feel: 'Ver salir la plata todos los meses sin saber qué vuelve genera desconfianza, y con razón.', fix: 'Seguimos el camino completo, del anuncio a la venta. Cada semana ves cuánto te costó cada cliente, y lo que no rinde se corta.' },
    { icon: 'calendar', pain: 'No tengo tiempo para el marketing', feel: 'Ya hacés de todo en tu negocio, y el marketing queda siempre para después.', fix: 'Al principio te pedimos información para conocer bien el negocio. Después nos ocupamos nosotros: 30 minutos por semana para ver resultados y decidir juntos.' },
    { icon: 'shield', pain: 'Ya probé con una agencia y no funcionó', feel: 'Pusiste plata y confianza, y no viste resultados. Es lógico que hoy dudes de todas, también de nosotros.', fix: 'Por eso empezamos con un diagnóstico sin costo: vemos qué falló y, si no podemos ayudarte, te lo decimos. Si avanzamos, las cuentas son tuyas y ves los números cada semana.' },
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
