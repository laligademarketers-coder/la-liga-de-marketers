// Blog: cada nota responde una pregunta real de clientes. Para editar textos, tocar solo este archivo.
// Para sumar una nota: agregarla a POSTS (la portada, los enlaces, los datos para Google y el sitemap salen solos)
// y crear su imagen para compartir en public/imagenes. La guía de precios tiene su propia página: guide-content.js.
import { GUIDE, GUIDE_PATH } from './guide-content';
import { RUBIK_PATH } from '../shared/phases';

export const BLOG_PATH = '/blog';

export const BLOG = {
  seoTitle: 'Blog de marketing para negocios',
  description: 'Respuestas claras a las preguntas que se hacen los dueños de negocios: precios, Google Ads, Meta Ads, Google Maps y ventas por WhatsApp.',
  h1: ['Tus preguntas de marketing, ', 'respondidas'],
  lead: 'Lo que nos preguntan los dueños de negocios, explicado sin vueltas.',
  ask: {
    title: '¿Tu pregunta no está?',
    text: 'Mandala por WhatsApp. Te respondemos, y si le sirve a otros negocios, la sumamos al blog sin nombrarte.',
    message: 'Hola, tengo una pregunta de marketing: ',
  },
};

const post = p => ({ ...p, path: `${BLOG_PATH}/${p.slug}` });

// Bloques de cada sección: p (párrafos), checks (lista), steps (pasos), table (filas), cases (tarjetas), chat (mensajes), link
export const POSTS = [
  post({
    icon: 'chat',
    slug: 'por-que-me-preguntan-el-precio-y-no-me-compran',
    seoTitle: '¿Por qué me preguntan el precio y no me compran?',
    question: '¿Por qué me preguntan el precio y no me compran?',
    short: 'Porque tardás en contestar, pasás el precio solo o no volvés a escribir.',
    description: 'Te preguntan el precio por WhatsApp y te dejan en visto. Las tres causas más comunes, qué responder y cuándo volver a escribir.',
    image: '/imagenes/compartir-blog-precio.jpg',
    published: '2026-12-24', updated: '2026-12-24',
    h1: ['¿Por qué me preguntan el precio ', 'y no me compran?'],
    lead: 'Casi siempre por una de tres cosas: contestaste tarde, pasaste el precio sin explicar qué incluye o nadie volvió a escribir. Las tres se arreglan sin gastar en publicidad.',
    sections: [
      { title: ['Las tres ', 'causas'], cases: [
        ['Contestaste tarde.', 'Quien pregunta suele escribirles a varios a la vez. El que responde primero arranca la charla con ventaja.'],
        ['Pasaste el precio solo.', 'Un número sin explicación solo se puede comparar con otro número, y ahí gana el más barato.'],
        ['Nadie volvió a escribir.', 'Que no conteste no siempre es un no. Muchas veces se distrajo, lo está pensando o tiene una duda que no te dijo.'],
      ] },
      { title: ['Qué contestar cuando preguntan ', '"¿precio?"'], p: ['No escondas el precio: molesta y hace perder tiempo a los dos. Dalo junto con lo que incluye y cerrá con una pregunta fácil de responder.'],
        chat: [
          { label: 'Así se corta la charla', from: '¿Precio de la torta?', to: '$45.000' },
          { label: 'Así sigue', good: true, from: '¿Precio de la torta?', to: '¡Hola! La de chocolate para 15 personas sale $45.000, decorada y lista para llevar. ¿Para qué día la necesitás?' },
        ] },
      { title: ['Cuándo ', 'volver a escribir'], p: ['Una vez a los 2 días y otra a los 7. Después, dejalo ahí.', 'No escribas "¿y, qué decidiste?". Sumá algo que ayude: una foto de un trabajo parecido, la respuesta a una duda común o los días que te quedan libres.'] },
      { title: ['Cómo saber ', 'cuál es tu caso'], p: ['Abrí las últimas 20 consultas que no compraron y anotá tres datos de cada una:'],
        checks: ['Cuánto tardaste en contestar.', 'Qué decía el mensaje con el precio.', 'Si volviste a escribir.'],
        after: 'Lo que más se repita es lo primero que tenés que arreglar. Si las tres están bien, revisá a quién le estás llegando: quizás el anuncio atrae a gente que no es tu cliente.',
        link: ['Encontrar dónde pierdo clientes', RUBIK_PATH] },
    ],
    faqs: [
      { q: '¿Conviene publicar los precios en Instagram o en la web?', a: 'Si tu precio es fijo, sí: te ahorra mensajes y filtra a quien no puede pagarlo. Si depende de cada caso, publicá un "desde" y explicá qué lo hace variar.' },
      { q: '¿Qué hago si me dicen que es caro?', a: 'Preguntá con qué lo están comparando. A veces comparan cosas distintas, y ahí podés explicar la diferencia. Si el presupuesto no alcanza, ofrecé una opción más chica antes que un descuento.' },
    ],
  }),
  post({
    icon: 'megaphone',
    slug: 'google-ads-o-meta-ads',
    seoTitle: 'Google Ads o Meta Ads: ¿cuál conviene para tu negocio?',
    question: '¿Google Ads o Meta Ads?',
    short: 'Google si ya te buscan. Meta si primero te tienen que descubrir.',
    description: 'Google Ads o Meta Ads: en qué se diferencian, cuál conviene según cómo te compran y qué tener listo antes de invertir en publicidad.',
    image: '/imagenes/compartir-blog-google-o-meta.jpg',
    published: '2026-12-24', updated: '2026-12-24',
    h1: ['Google Ads o Meta Ads: ', '¿cuál te conviene?'],
    lead: 'Google Ads, si la gente ya busca lo que vendés. Meta Ads, si primero te tienen que descubrir. La respuesta está en cómo te compran, no en cuál está de moda.',
    sections: [
      { title: ['En qué se ', 'diferencian'], table: { head: ['', 'Google Ads', 'Meta Ads'], rows: [
        ['Dónde aparece', 'En los resultados de Google', 'En Instagram y Facebook'],
        ['Qué hace la persona', 'Está buscando una solución', 'Está mirando otra cosa'],
        ['Qué pesa más', 'Responder justo lo que buscó', 'Una imagen o un video que frene'],
        ['Suele servir para', 'Urgencias y servicios concretos', 'Productos que entran por los ojos'],
      ] } },
      { title: ['Empezá por Google ', 'si…'], checks: ['Te necesitan con urgencia: un cerrajero, un plomero, un dolor de muela.', 'La gente sabe qué busca y lo escribe: "contador en Córdoba", "alquiler de grúas".', 'Tenés una web o una página que explique ese servicio.'] },
      { title: ['Empezá por Meta ', 'si…'], checks: ['Lo que vendés se entiende al verlo: ropa, comida, decoración.', 'Es algo nuevo y todavía nadie lo busca.', 'Tenés buenas fotos o videos y alguien que conteste los mensajes.'] },
      { title: ['¿Y ', 'los dos juntos?'], p: ['Funcionan bien en equipo: alguien te descubre en Instagram y después busca tu nombre en Google. Pero si el presupuesto es chico, empezá por uno solo. Repartir poco en dos lugares hace más difícil saber cuál funciona.'] },
      { title: ['Antes de ', 'poner un peso'], p: ['Ningún anuncio arregla lo que viene después del clic. Revisá esto primero:'],
        checks: ['Sabés cuánto te deja cada cliente.', 'Alguien responde las consultas en menos de una hora.', 'Vas a poder saber de dónde vino cada venta.'],
        link: ['Ver si mi negocio está listo', RUBIK_PATH] },
    ],
    faqs: [
      { q: '¿Puedo hacer Google Ads sin tener una web?', a: 'Hay algunas opciones, pero con una página propia vas a rendir mejor: quien hace clic necesita entender qué ofrecés y cómo contactarte. Alcanza con una sola página bien hecha para tu servicio principal.' },
      { q: '¿Cómo sé si los anuncios están funcionando?', a: 'Dividí lo que gastaste por los clientes que compraron, no por los mensajes ni los "me gusta". Si ese costo es menor que lo que te deja cada cliente, vas bien.' },
    ],
  }),
  post({
    icon: 'pin',
    slug: 'como-aparecer-en-google-maps',
    seoTitle: 'Cómo aparecer en Google Maps con tu negocio, paso a paso',
    question: '¿Cómo aparezco en Google Maps?',
    short: 'Con un perfil gratis, verificado, completo y con reseñas reales.',
    description: 'Cómo aparecer en Google Maps con tu negocio: crear el perfil gratis, verificarlo, conseguir reseñas y qué errores evitar.',
    image: '/imagenes/compartir-blog-google-maps.jpg',
    published: '2026-12-24', updated: '2026-12-24',
    h1: ['Cómo aparecer en Google Maps ', 'con tu negocio'],
    lead: 'Creá tu Perfil de Empresa en Google, verificalo y completalo entero. Es gratis. Para subir puestos, lo que más podés trabajar vos son los datos y las reseñas.',
    sections: [
      { title: ['Paso ', 'a paso'], steps: [
        'Buscá tu negocio en Google Maps. Si ya aparece, reclamalo; si no, crealo.',
        'Verificalo. Google te dice cómo: puede ser con un video, por teléfono o por email.',
        'Elegí la categoría que mejor describa lo que hacés. "Panadería" dice más que "Tienda".',
        'Completá dirección o zona, teléfono, web y horarios, también los de feriados.',
        'Subí fotos reales del local, del equipo y de tu trabajo.',
        'Pedí una reseña a cada cliente conforme y respondelas todas.',
      ] },
      { title: ['Cómo decide Google ', 'quién va primero'], cases: [
        ['Relevancia.', 'Qué tanto coincide tu perfil con lo que la persona busca. Por eso importa completarlo.'],
        ['Distancia.', 'Qué tan cerca estás de quien busca. Esto no lo podés cambiar.'],
        ['Popularidad.', 'Qué tan conocido es tu negocio, según las reseñas y las webs que lo nombran.'],
      ], after: 'El puesto no se compra: Google aclara que no se puede pagar por una mejor posición. Si alguien te garantiza el primer lugar, desconfiá.',
        source: ['Ayuda oficial de Google', 'https://support.google.com/business/answer/7091?hl=es-419'] },
      { title: ['Cómo pedir ', 'reseñas'], p: ['Pedila en el momento en que el cliente te agradece, y mandale el enlace directo para que no tenga que buscarte.'],
        chat: [{ label: 'Mensaje para copiar', good: true, to: '¡Gracias a vos! ¿Nos dejás una reseña en Google contando cómo te fue? Nos ayuda mucho a que otros nos encuentren: [tu enlace]' }] },
      { title: ['Qué te puede ', 'traer problemas'], checks: ['Ofrecer descuentos o regalos a cambio de reseñas: Google lo prohíbe.', 'Agregar palabras clave al nombre. Tiene que ser el nombre real de tu negocio.', 'Poner una dirección donde no atendés.'], cross: true,
        source: ['Pautas de Google para perfiles', 'https://support.google.com/business/answer/3038177?hl=es'] },
    ],
    faqs: [
      { q: '¿Puedo aparecer en Google Maps si no tengo local?', a: 'Sí, si atendés a tus clientes en persona, por ejemplo a domicilio. Cargás la zona donde trabajás y ocultás tu dirección. Los negocios que son solo online no pueden tener perfil.' },
      { q: '¿Qué hago con una reseña mala?', a: 'Respondela con calma, sin discutir, y ofrecé resolverlo por privado. Quien la lee también mira cómo contestás. Si es falsa o insulta, podés denunciarla desde tu perfil.' },
    ],
  }),
];

/** Todo lo que se lista en la portada del blog, incluida la guía de precios. */
export const ENTRIES = [
  { path: GUIDE_PATH, icon: 'chart', question: '¿Cuánto cobra una agencia de marketing digital?', short: 'Entre $120.000 y $2.500.000 por mes, según lo que incluya.', seoTitle: GUIDE.headline },
  ...POSTS,
];
