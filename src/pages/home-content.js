// Home: para cualquier negocio. Habla de los dolores del cliente y de cómo los resolvemos.
// Para editar textos, tocar solo este archivo.

export const HOME = {
  seoTitle: 'Marketing digital para negocios en Córdoba',
  description: 'Encontramos qué frena a tu negocio y lo resolvemos: aparecer en Google, conseguir clientes nuevos todos los meses, convertir consultas en ventas y medir cada peso invertido. Agencia de marketing digital en Córdoba. Diagnóstico sin costo.',
  h1: ['Más clientes cada mes, ', 'sin gastar de más'],
  lead: 'Primero diagnosticamos dónde se pierden tus clientes. Después invertimos por fases, de lo más barato a lo más caro, y medimos cuánto te costó cada cliente.',
  // cada dolor, en palabras del cliente, y cómo lo resolvemos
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
      title: 'Empezá con un diagnóstico sin costo',
      text: 'Vemos dónde se pierden tus clientes y por dónde conviene arrancar.',
      button: 'Empezar mi diagnóstico',
    },
  },
  // qué pasa cuando nos escribís, en 4 pasos
  process: {
    title: ['Así arrancamos ', 'con tu negocio'],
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
    { q: '¿Con qué tipo de negocios trabajan?', a: 'Con cualquier negocio dispuesto a invertir para crecer: pymes, empresas de servicios, comercios, tiendas online y profesionales. En cada rubro nuevo empezamos por estudiar el mercado.' },
    { q: '¿Qué pasa en el diagnóstico?', a: 'Es una videollamada de 30 minutos, sin costo. Vemos cómo llegan hoy tus clientes, dónde se pierden y te decimos por qué fase conviene arrancar.' },
    { q: '¿Cuánto hay que invertir?', a: 'Depende de la etapa de tu negocio y de tus objetivos. Lo definimos después del diagnóstico, con una propuesta concreta y sin costos sorpresa.' },
    { q: '¿En cuánto tiempo se ven resultados?', a: 'Si hay que armar las bases, la primera fase dura 30 días. Con el sistema de captación en marcha, las primeras consultas llegan en las primeras semanas de campaña.' },
    { q: '¿Cómo me entero de lo que pasa con mi inversión?', a: 'Con una reunión semanal y un reporte con inversión, consultas, clientes y costo por cliente. Medimos todo con Google Tag Manager y Google Analytics.' },
    { q: '¿Con quién voy a hablar?', a: 'Con Lucas y Mariel, los fundadores. No hay ejecutivos de cuenta en el medio.' },
  ],
  waNote: 'Te respondemos en menos de 24 hs.',
  specialty: {
    title: 'Somos especialistas en clínicas dentales',
    text: 'Donde más experiencia tenemos es en salud dental: clínicas y consultorios que quieren llenar su agenda con pacientes particulares.',
  },
  team: {
    title: 'Nos gusta resolver problemas',
    text: 'La Liga de Marketers la fundaron Lucas y Mariel en Córdoba. Como un cubo Rubik, cada negocio tiene su combinación: la estudiamos, encontramos el orden y la resolvemos paso a paso, con vos en cada reunión.',
  },
};
