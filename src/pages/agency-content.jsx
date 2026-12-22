// Página de la agencia (búsquedas generales: "agencia de marketing digital Córdoba", "marketing para negocios").
// Para editar textos, tocar solo este archivo.

export const AGENCY = {
  seoTitle: 'Agencia de marketing digital en Córdoba',
  description: 'Agencia de marketing digital en Córdoba para negocios que quieren crecer: Google Ads, Meta Ads, web y CRM, con números cada semana. Diagnóstico sin costo.',
  kicker: 'Agencia de marketing digital · Córdoba',
  h1: 'Agencia de marketing digital en Córdoba para negocios que quieren crecer',
  lead: 'No vendemos campañas sueltas. Nos metemos en tu rubro, diagnosticamos tu negocio y armamos una estrategia a medida del objetivo que buscás, para que consigas clientes de alto valor todos los meses. Trabajamos con pymes, comercios y profesionales dispuestos a invertir para crecer.',
  proofBar: [
    { value: '2.021', label: 'consultas generadas para un cliente en 4 meses' },
    { value: '$1.111', label: 'costo promedio por consulta' },
    { value: 'Semanal', label: 'reunión de seguimiento con cada cliente' },
  ],
  why: {
    title: 'Por qué la publicidad sola no alcanza',
    text: 'La mayoría de los negocios que llegan a nosotros ya probó con publicidad o con otra agencia. Llegaron mensajes, pero no clientes. Casi nunca falló el anuncio: faltaba entender al cliente del rubro, una web que explique la propuesta, alguien que responda a tiempo o un seguimiento hasta la venta. Por eso empezamos siempre por un diagnóstico.',
  },
  forWho: [
    'Pymes y empresas de servicios que dependen del boca en boca y quieren clientes nuevos todos los meses.',
    'Profesionales y consultorios con servicios de alto valor que quieren llenar su agenda.',
    'Comercios y marcas que invierten en redes o publicidad y no saben qué les devuelve.',
    'Negocios que ya probaron con una agencia y no vieron resultados medibles.',
  ],
  // rubros: en cada uno buscamos el servicio de mayor valor y el cliente que lo paga
  verticals: [
    { title: 'Salud y odontología', focus: 'Implantes, ortodoncia y estética dental', text: 'Nuestra especialidad: pacientes particulares para los tratamientos de mayor valor, no más volumen de obra social.', isSpecialty: true },
    { title: 'Estética y bienestar', focus: 'Tratamientos y paquetes de mayor ticket', text: 'Consultas de personas decididas, con la confianza construida antes de que pregunten el precio.' },
    { title: 'Servicios profesionales', focus: 'Estudios jurídicos, contables y consultoras', text: 'Clientes que buscan al especialista y valoran la experiencia más que el precio.' },
    { title: 'Inmobiliarias y construcción', focus: 'Propietarios, inversores y obras', text: 'Consultas calificadas para operaciones de alto valor, filtradas antes de llegar al equipo comercial.' },
    { title: 'Educación y capacitación', focus: 'Cursos, carreras e inscripciones', text: 'Inscriptos para cada cohorte, con un recorrido que acompaña la decisión hasta la matrícula.' },
    { title: 'Comercios y servicios técnicos', focus: 'Ventas y trabajos de mayor monto', text: 'Clientes de tu zona que necesitan lo que hacés hoy, y los trabajos que más te dejan.' },
  ],
  niche: {
    kicker: 'Estrategia a la medida',
    title: 'Nos volvemos expertos en tu rubro',
    text: 'Cada nicho tiene su cliente, su ticket y sus objeciones. Antes de invertir un peso, estudiamos tu mercado para encontrar dónde está el alto valor de tu negocio y cómo llegar a él.',
    steps: [
      { title: 'Estudiamos tu mercado', text: 'Competencia, precios, qué busca tu cliente en Google y qué le preguntan a tu equipo antes de comprar.' },
      { title: 'Encontramos tu alto valor', text: 'Identificamos el servicio que más te deja y el cliente dispuesto a pagarlo: ahí ponemos el foco.' },
      { title: 'Armamos la oferta y el mensaje', text: 'Una propuesta clara para ese cliente, con las respuestas a sus dudas antes de que las haga.' },
      { title: 'Medimos y ajustamos', text: 'Probamos, medimos el costo por cliente y movemos la inversión a lo que funciona.' },
    ],
  },
  method: {
    title: 'Método Rubik',
    text: 'Un negocio se arma como un cubo Rubik: por capas. Primero la base, después el motor, al final la marca. Con el diagnóstico vemos dónde estás parado y por qué fase conviene empezar, siempre de lo más barato a lo más caro, para que la inversión no se pierda en el camino.',
  },
  phases: [
    { n: 1, cost: '$', name: 'Preparación', title: 'Bases y asesoría', text: 'En 30 días armamos lo que falta: web con landing de tu servicio principal, perfil de Google, atención por WhatsApp y seguimiento de cada consulta.' },
    { n: 2, cost: '$$', name: 'Captación', title: 'Sistema de captación de clientes', text: 'Google Ads, Meta Ads, landings por servicio y WhatsApp, conectados y medidos: sabés cuánto invertiste y cuántos clientes conseguiste.' },
    { n: 3, cost: '$$$', name: 'Presencia', title: 'Redes sociales y community manager', text: 'Contenido y comunidad para que te elijan por confianza y dependas menos de la publicidad paga.' },
  ],
  // el recorrido con cada cliente, de la primera charla al crecimiento
  process: [
    { when: 'Paso 1', title: 'Diagnóstico sin costo', text: 'Una charla de 30 minutos para entender tu negocio, tu objetivo y en qué etapa estás.' },
    { when: 'Paso 2', title: 'Propuesta a medida', text: 'Te presentamos la fase por la que conviene arrancar, qué vamos a hacer, la inversión y la meta que vamos a medir.' },
    { when: 'Paso 3', title: 'Inmersión en tu rubro', text: 'Estudiamos tu mercado, tu competencia y a tu cliente ideal, y definimos el servicio de mayor valor a impulsar.' },
    { when: 'Paso 4', title: 'Implementación', text: 'Armamos las bases o el sistema de captación: web, campañas, WhatsApp, CRM y medición, todo conectado.' },
    { when: 'Paso 5', title: 'Seguimiento semanal', text: 'Una reunión corta cada semana y un reporte con inversión, consultas, clientes y costo por cliente.' },
    { when: 'Paso 6', title: 'Optimizar y escalar', text: 'Con datos reales decidimos juntos: ajustar, sumar canales o pasar a la siguiente fase.' },
  ],
  deliverables: [
    { title: 'Diagnóstico de tu negocio', text: 'Revisamos web, Google, redes, atención y cómo llega hoy cada cliente, para saber qué conviene hacer primero.' },
    { title: 'Web y landing pages', text: 'Páginas pensadas para convertir visitas en consultas, con WhatsApp y formulario a un toque.' },
    { title: 'Google Ads y Meta Ads', text: 'Campañas para las personas que ya buscan lo que vendés y para las que todavía no te conocen.' },
    { title: 'Google Business Profile', text: 'Tu negocio visible en mapas y búsquedas locales, con fotos reales y reseñas.' },
    { title: 'CRM y atención por WhatsApp', text: 'Guiones de respuesta y seguimiento para que ninguna consulta se pierda antes de la venta.' },
    { title: 'Medición de punta a punta', text: 'GTM y GA4: inversión, consultas y clientes, mes a mes, sin números inflados.' },
  ],
  commitment: {
    kicker: 'Nuestro compromiso',
    title: 'Resultados reales, no promesas',
    items: [
      'Te mostramos números, no likes: inversión, consultas, clientes y costo por cliente, todos los meses.',
      'Nos reunimos cada semana para revisar resultados y decidir los próximos pasos.',
      'Hablás directo con los fundadores, no con un ejecutivo de cuentas que cambia cada tres meses.',
      'Empezamos por lo que más rinde y recién después sumamos inversión.',
      'En clínicas dentales lo ponemos por escrito: si al mes 3 no llegamos a 20 turnos por mes, el mes 4 no se cobra.',
    ],
  },
  caseStudy: {
    kicker: 'Caso real · Agosto–noviembre 2026',
    title: 'Una clínica dental de Córdoba, 4 meses con el sistema de captación',
    text: 'Combinamos Meta Ads y Google Ads con landings y atención por WhatsApp. Meta trajo el mayor volumen al menor costo; Google, las consultas de personas que ya estaban buscando el tratamiento.',
    items: [
      { value: '2.021', label: 'consultas en 4 meses' },
      { value: '505', label: 'consultas promedio por mes' },
      { value: '$1.111', label: 'costo promedio por consulta' },
    ],
    note: 'Costo por consulta: $837 en Meta Ads y $1.512 en Google Ads. El 14,2% de los clics terminó en consulta.',
  },
  // Testimonios reales de clientes: la sección aparece sola cuando hay al menos uno cargado.
  // { quote: '...', name: 'Nombre Apellido', role: 'Cargo · Negocio' }
  testimonials: [],
  specialty: {
    kicker: 'Nuestra especialidad',
    title: 'Marketing para clínicas dentales',
    text: 'Donde más experiencia tenemos es en salud dental: clínicas y consultorios que quieren llenar su agenda con pacientes particulares para implantes, ortodoncia y estética.',
  },
  team: {
    kicker: 'Quiénes somos',
    title: 'Detrás de La Liga',
    text: 'La Liga de Marketers la fundaron Lucas y Mariel en Córdoba. Nos metemos de lleno en cada negocio: conocemos su rubro, su equipo y sus números como si fueran nuestros, y estamos en cada reunión.',
  },
  faqs: [
    { q: '¿Qué diferencia a La Liga de otra agencia de marketing?', a: 'Empezamos por un diagnóstico y no por la publicidad, armamos la estrategia a medida de tu rubro y de tu objetivo, avanzamos de lo más barato a lo más caro y medimos todo: inversión, consultas y clientes. Además hablás directo con los fundadores.' },
    { q: '¿Tienen experiencia en mi rubro?', a: 'Nuestra especialidad son las clínicas dentales. También trabajamos con gastronomía, imprenta y librería, industria y agro, tecnología y venta de cursos online. Si tu rubro es nuevo para nosotros, empezamos por estudiar el mercado.' },
    { q: '¿En cuánto tiempo se ven resultados?', a: 'Si hay que armar las bases, la Fase 1 dura 30 días. Con el sistema de captación en marcha, las primeras consultas llegan en las primeras semanas de campaña.' },
    { q: '¿Cómo se miden los resultados?', a: 'Con una reunión semanal y un reporte con inversión, consultas, clientes y costo por cliente. Medimos todo con Google Tag Manager y Google Analytics.' },
    { q: '¿Qué necesitan de mí para empezar?', a: 'Los accesos a tus cuentas, la información de tu negocio y buena predisposición, sobre todo al principio: te vamos explicando cada paso por WhatsApp o llamada. Después nos reunimos una vez por semana para ver cómo avanzamos.' },
    { q: '¿Las cuentas de Meta y Google quedan a mi nombre?', a: 'Sí, siempre. Vos sos el propietario, con acceso completo, y nosotros trabajamos como socios con permiso para administrar las campañas. Además te enseñamos a manejar tu portfolio comercial de Meta y tus cuentas de Google.' },
    { q: '¿Hay permanencia mínima?', a: 'Sí, de 3 meses: es el tiempo que necesitamos para implementar cada paso y mostrarte resultados con datos reales. Para cortar el servicio alcanza con avisar un mes antes.' },
    { q: '¿Dónde están?', a: 'Somos una agencia de marketing digital de Córdoba, Argentina. También trabajamos a distancia con negocios de otras ciudades.' },
  ],
};
