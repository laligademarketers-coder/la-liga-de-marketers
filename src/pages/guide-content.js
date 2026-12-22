// Guía: cuánto cobra una agencia. Para editar textos, tocar solo este archivo.
// Los precios de La Liga salen de services-content.js. Los del mercado son de tarifarios publicados (ver `market.sources`):
// revisarlos cada 3 o 4 meses y actualizar `updated`.
import { SERVICES } from './services-content';

export const GUIDE_PATH = '/guias/cuanto-cobra-una-agencia-de-marketing-digital';

const num = p => Number(p.replace(/\D/g, ''));
const pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const captacion = SERVICES.plans.items[1];
// Ejemplo de la cuenta: fee de la Fase 2 + una publicidad supuesta, contra lo que deja cada cliente
const ADS = 300000, MARGIN = 100000;
const TOTAL = num(captacion.price) + ADS;

export const GUIDE = {
  seoTitle: '¿Cuánto cobra una agencia de marketing digital en Argentina?',
  headline: 'Cuánto cobra una agencia de marketing digital en Argentina',
  description: 'Precios 2026 de agencias de marketing digital en Argentina: qué incluye cada uno, cómo te pueden cobrar y qué preguntar antes de firmar.',
  published: '2026-12-22',
  updated: '2026-12-22',
  h1: ['Cuánto cobra una agencia de marketing digital ', 'en Argentina'],
  lead: 'Entre $120.000 y $2.500.000 por mes, según lo que incluya. Pero ningún precio es bueno si nadie miró antes qué necesita tu negocio.',
  market: {
    title: ['Precios por mes ', 'en 2026'],
    rows: [
      ['Community manager freelance', '$120.000 a $600.000'],
      ['Anuncios en un solo canal, Google o Meta', '$120.000 a $400.000'],
      ['Redes sociales', '$150.000 a $800.000'],
      ['Posicionamiento en Google (SEO)', '$150.000 a $900.000'],
      ['Plan integral para pymes', '$500.000 a $2.500.000'],
    ],
    text: 'Lo que invertís en los anuncios se paga aparte, directo a Google o Meta. Y preguntá siempre si el precio incluye IVA: la mayoría no lo aclara.',
  },
  ours: {
    title: ['Cuánto cobramos ', 'nosotros'],
    text: 'Son precios por mes, sin contar lo que se invierte en anuncios. Trabajamos por fases, y cada una incluye la anterior.',
  },
  models: {
    title: ['Cómo te ', 'pueden cobrar'],
    items: [
      { name: 'Fee fijo por mes', text: 'Pagás siempre lo mismo. Es fácil de prever, pero pedí por escrito qué incluye.' },
      { name: 'Porcentaje de la publicidad', text: 'Suele ir del 10% al 25% de lo que invertís en anuncios. Ojo: si gastás más, la agencia gana más, aunque a vos no te convenga.' },
      { name: 'Por proyecto', text: 'Un precio cerrado para algo con principio y fin, como una web o una tienda online.' },
      { name: 'Por resultado', text: 'Pagás por consulta o por venta. Antes de aceptar, definí qué cuenta como resultado: un mensaje no es un cliente.' },
    ],
  },
  mistake: {
    title: ['El error más caro: ', 'contratar sin diagnóstico'],
    text: [
      'Es el que más vemos. La agencia busca cobrar su fee sin saber si el servicio que ofrece le va a servir al negocio. Te vende lo que hace, no lo que te falta.',
      'El trabajo puede estar bien hecho y no servirte igual:',
    ],
    cases: [
      { sold: 'Te venden anuncios', real: 'pero los mensajes se contestan al día siguiente. Llegan más consultas y se pierden igual.' },
      { sold: 'Te venden redes sociales', real: 'pero tus clientes te buscan en Google y ahí no aparecés.' },
      { sold: 'Te venden una web nueva', real: 'pero nadie la visita, porque no hay nada que lleve gente.' },
    ],
  },
  diagnosis: {
    title: ['Qué tienen que mirar ', 'antes de pasarte un precio'],
    items: [
      'Cuánto te deja cada cliente y cuáles te conviene atraer.',
      'Cómo llegan hoy tus clientes.',
      'Qué pasa con cada consulta: quién contesta, en cuánto tiempo y cuántas terminan en venta.',
      'Qué encuentra alguien cuando te busca en Google.',
      'Cuántos clientes más podés atender.',
    ],
    text: 'Si te pasan un presupuesto sin preguntarte nada de esto, están adivinando.',
  },
  math: {
    title: ['Cómo saber si ', 'te conviene'],
    text: 'Dividí todo lo que vas a pagar por lo que te deja cada cliente. El resultado es cuántos clientes nuevos necesitás para no perder plata.',
    rows: [
      ['Agencia', pesos(num(captacion.price))],
      ['Publicidad', pesos(ADS)],
      ['Total por mes', pesos(TOTAL)],
      ['Ganancia por cliente', pesos(MARGIN)],
    ],
    result: { n: String(Math.ceil(TOTAL / MARGIN)), label: 'clientes nuevos por mes para empatar' },
    note: 'Es un ejemplo: poné tus números. Si la cuenta no cierra ni en el papel, todavía no es momento de invertir en publicidad.',
  },
  questions: {
    title: ['7 preguntas ', 'antes de firmar'],
    items: [
      '¿Qué van a mirar de mi negocio antes de proponerme algo?',
      '¿Qué incluye el precio y qué se paga aparte?',
      '¿Las cuentas de Google y Meta quedan a mi nombre?',
      '¿Quién va a trabajar en mi cuenta y con quién hablo?',
      '¿Cada cuánto veo los números, y cuáles?',
      '¿Hay permanencia mínima? ¿Cómo se corta?',
      '¿Qué tengo que hacer yo para que funcione?',
    ],
  },
  faqs: [
    { q: '¿Conviene una agencia o un freelance?', a: 'Si necesitás una sola cosa, como publicar en redes, un freelance puede alcanzar y sale menos. Si tenés que coordinar anuncios, web, atención y medición, conviene un equipo que se ocupe de todo junto.' },
    { q: '¿Por qué algunas agencias cobran tan poco?', a: 'Muchas veces porque incluyen menos: pocas horas, piezas repetidas o nada de medición. No siempre es malo, pero pedí la lista de lo que entra antes de comparar precios.' },
    { q: '¿El diagnóstico se paga?', a: 'Depende de la agencia: algunas cobran una auditoría aparte. En La Liga el primer diagnóstico es sin costo, porque sin eso no sabemos qué proponerte.' },
  ],
  closing: {
    title: 'Antes del precio, el diagnóstico',
    text: 'Contanos cómo llegan hoy tus clientes. Te decimos qué conviene resolver primero, aunque no sea con nosotros.',
  },
};
