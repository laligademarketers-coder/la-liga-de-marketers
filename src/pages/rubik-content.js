// El Método Rubik: el diagnóstico de La Liga. Un negocio se arma como un cubo, por capas:
// primero la base, después el motor, al final la marca. Cada capa coincide con una fase de trabajo.
// 6 caras (dimensiones del negocio), 3 preguntas por cara. Respuestas: Sí = 2, A medias = 1, No = 0.

export const RUBIK = {
  seoTitle: 'Diagnóstico de marketing gratis: el Método Rubik',
  description: 'Diagnosticá tu negocio en 7 minutos con el Método Rubik de La Liga de Marketers: 27 preguntas para ver en qué capa estás y qué conviene resolver primero antes de invertir en publicidad.',
  h1: ['El Método ', 'Rubik'],
  lead: 'Un diagnóstico de 7 minutos para ver en qué capa está tu negocio y qué conviene resolver primero.',
  layersTitle: ['Se arma ', 'por capas'],
  layersText: 'Nadie arma un cubo de una vez: primero la base, después el medio, al final la cara de arriba. Con un negocio pasa lo mismo: si la base no está, la publicidad se pierde.',
};

// Tonos de la marca: los mismos del cubo animado de la home (del más claro al más oscuro).
export const FACES = [
  { id: 'oferta', name: 'Oferta', color: '#f4ecfb', layer: 1 },
  { id: 'presencia', name: 'Presencia en Google', color: '#d6b8f0', layer: 1 },
  { id: 'atencion', name: 'Atención y seguimiento', color: '#b07fdd', layer: 1 },
  { id: 'captacion', name: 'Captación', color: '#8a45b8', layer: 2 },
  { id: 'medicion', name: 'Medición', color: '#6A2696', layer: 2 },
  { id: 'marca', name: 'Contenido y marca', color: '#43166a', layer: 3 },
];

export const LAYERS = [
  { n: 1, name: 'La base', phase: 'Fase 1 · Bases y asesoría', text: 'Qué vendés, dónde te encuentran y cómo atendés a quien consulta.' },
  { n: 2, name: 'El motor', phase: 'Fase 2 · Captación de clientes', text: 'Publicidad que trae consultas todas las semanas, medida en clientes y costo.' },
  { n: 3, name: 'La marca', phase: 'Fase 3 · Redes sociales', text: 'Contenido y comunidad para que te elijan por confianza y dependas menos de la publicidad.' },
];

export const ANSWERS = [
  { v: 2, label: 'Sí' },
  { v: 1, label: 'A medias' },
  { v: 0, label: 'No' },
];

// fix: lo primero que conviene hacer si la respuesta no fue "Sí".
export const QUESTIONS = [
  { face: 'oferta', q: '¿Tenés claro cuál es el servicio o producto que más te deja?', fix: 'Elegí un servicio principal, el que más margen te deja, y armá la oferta alrededor de él.' },
  { face: 'oferta', q: '¿Podés explicar en una frase por qué te eligen a vos y no a la competencia?', fix: 'Escribí en una frase por qué te eligen y usala en tu web, tu perfil de Google y tus anuncios.' },
  { face: 'oferta', q: '¿Sabés quién es tu cliente ideal: qué busca, cuánto paga y qué duda tiene antes de comprar?', fix: 'Anotá las 5 preguntas que más te hacen antes de comprar: son el guion de tu web y tus anuncios.' },

  { face: 'presencia', q: '¿Tu perfil de Google está completo, con fotos, horarios y reseñas recientes?', fix: 'Completá tu perfil de Google con fotos, horarios y servicios, y pedí una reseña a cada cliente contento.' },
  { face: 'presencia', q: '¿Tenés una web o landing que explique tu servicio principal y lleve a contactarte?', fix: 'Armá una página para tu servicio principal con un botón directo a WhatsApp.' },
  { face: 'presencia', q: '¿Si alguien busca tu rubro en tu ciudad, te encuentra?', fix: 'Buscá tu rubro en Google como lo haría un cliente y anotá qué tienen los que aparecen primero.' },

  { face: 'atencion', q: '¿Respondés las consultas en menos de una hora?', fix: 'Armá respuestas rápidas para las preguntas de siempre y respondé en menos de una hora.' },
  { face: 'atencion', q: '¿Hacés seguimiento a quien consultó y no compró?', fix: 'Volvé a escribirle a cada consulta que no compró a los 2 y a los 7 días.' },
  { face: 'atencion', q: '¿Registrás cada consulta en algún lugar, aunque sea una planilla?', fix: 'Anotá cada consulta en una planilla o CRM: nombre, fecha, qué pidió y en qué quedó.' },

  { face: 'captacion', q: '¿Invertís en publicidad todos los meses, en Google o en Meta?', fix: 'Empezá con una campaña chica en Google para tu servicio principal, cuando la base esté lista.' },
  { face: 'captacion', q: '¿Tus anuncios llevan a una página o mensaje pensado para ese servicio?', fix: 'Mandá cada anuncio a una página o mensaje de ese servicio, no a la página de inicio.' },
  { face: 'captacion', q: '¿Te llegan consultas nuevas todas las semanas sin depender del boca en boca?', fix: 'Definí cuántas consultas por semana necesitás para tu meta de ventas y medí cuántas llegan hoy.' },

  { face: 'medicion', q: '¿Sabés cuántas consultas recibiste el mes pasado?', fix: 'Contá cada mes las consultas que recibiste: es el primer número de tu tablero.' },
  { face: 'medicion', q: '¿Sabés cuánto te cuesta conseguir un cliente?', fix: 'Calculá tu costo por cliente cada mes: inversión en publicidad dividido clientes nuevos.' },
  { face: 'medicion', q: '¿Sabés de dónde vino cada cliente: Google, Instagram, recomendación?', fix: 'Preguntá a cada cliente cómo te conoció y anotalo junto a su consulta.' },

  { face: 'marca', q: '¿Publicás en redes al menos una vez por semana?', fix: 'Publicá una vez por semana, con un día fijo, antes de pensar en más frecuencia.' },
  { face: 'marca', q: '¿Tu contenido responde dudas de tus clientes o muestra resultados reales?', fix: 'Convertí cada pregunta frecuente en un posteo o un video corto.' },
  { face: 'marca', q: '¿Tus clientes te recomiendan o te dejan reseñas sin que se lo pidas?', fix: 'Pedí la reseña en el momento en que el cliente te agradece, con el enlace directo.' },
];

// Primero, el negocio: no suma puntaje, sirve para entender el contexto y segmentar (potencial de cliente).
// fit: cuánto suma cada opción al potencial (solo se ve en modo reunión y en analítica, nunca al visitante).
export const PROFILE = [
  { id: 'negocio', q: '¿Cómo se llama tu negocio?', input: true, placeholder: 'Nombre del negocio', options: [] },
  { id: 'rubro', q: '¿De qué rubro es tu negocio?', options: ['Salud u odontología', 'Servicios profesionales', 'Comercio o tienda', 'Gastronomía', 'Educación', 'Industria o venta a empresas', 'Otro'] },
  { id: 'canal', q: '¿Dónde vendés?', options: ['Solo presencial', 'Solo online', 'Presencial y online'] },
  { id: 'antiguedad', q: '¿Hace cuánto existe tu negocio?', options: ['Menos de 1 año', '1 a 3 años', '3 a 10 años', 'Más de 10 años'], fit: [0, 1, 2, 2] },
  { id: 'equipo', q: '¿Cuántas personas trabajan en el negocio?', options: ['Solo yo', '2 a 5', '6 a 20', 'Más de 20'], fit: [0, 1, 2, 2] },
  { id: 'facturacion', q: '¿Cuánto factura tu negocio por mes, aproximadamente?', options: ['Menos de $3 millones', '$3 a $10 millones', '$10 a $30 millones', 'Más de $30 millones', 'Prefiero no decirlo'], fit: [0, 1, 2, 3, 1] },
  { id: 'ticket', q: '¿Cuánto vale tu venta promedio?', options: ['Menos de $50.000', '$50.000 a $300.000', '$300.000 a $1 millón', 'Más de $1 millón'], fit: [0, 1, 2, 2] },
  { id: 'inversion', q: '¿Cuánto podrías invertir por mes en marketing, sumando la publicidad?', options: ['Nada por ahora', 'Hasta $300.000', '$300.000 a $800.000', '$800.000 a $2 millones', 'Más de $2 millones'], fit: [0, 1, 2, 3, 3] },
  { id: 'objetivo', q: '¿Qué es lo que más necesitás hoy?', options: ['Más clientes', 'Clientes que paguen más', 'Ordenar lo que ya tengo', 'Lanzar algo nuevo'] },
  { id: 'cuando', q: '¿Cuándo querés empezar a resolverlo?', options: ['Este mes', 'En 1 a 3 meses', 'Solo estoy averiguando'], fit: [2, 1, 0] },
];
