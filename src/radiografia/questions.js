// Radiografía de la clínica: preguntas, puntaje y recomendación de fase.
// Cada opción suma de 0 a 3. `finding` es lo que se muestra en el resultado cuando la respuesta marca un problema.
import { PHASES } from '../shared/phases';

export const AREAS = [
  {
    id: 'org',
    name: 'Organización',
    title: '¿Cómo está organizada la clínica?',
    questions: [
      {
        id: 'agenda', q: '¿Cómo manejan la agenda de turnos?',
        options: [
          { label: 'En papel o cuaderno', score: 0, finding: 'La agenda está en papel: no se puede medir ni automatizar recordatorios.' },
          { label: 'Planilla o calendario compartido', score: 1, finding: 'La agenda vive en una planilla: se pierden turnos y no hay recordatorios.' },
          { label: 'Software de turnos', score: 2 },
          { label: 'Software con recordatorios automáticos', score: 3 },
        ],
      },
      {
        id: 'historias', q: '¿Dónde están las historias clínicas y los datos de los pacientes?',
        options: [
          { label: 'En papel', score: 0, finding: 'Las historias clínicas están en papel: no hay base de pacientes para volver a contactar.' },
          { label: 'Mitad papel, mitad digital', score: 1, finding: 'Los datos de pacientes están repartidos entre papel y digital.' },
          { label: 'En un sistema digital', score: 2 },
          { label: 'En un sistema conectado a la agenda', score: 3 },
        ],
      },
      {
        id: 'origen', q: '¿Saben de dónde llegó cada paciente nuevo?',
        options: [
          { label: 'No', score: 0, finding: 'No saben de dónde llegan los pacientes: imposible saber qué inversión funciona.' },
          { label: 'A veces, si preguntamos', score: 1, finding: 'El origen de los pacientes se registra solo a veces.' },
          { label: 'Sí, lo anotamos', score: 2 },
          { label: 'Sí, se registra solo', score: 3 },
        ],
      },
      {
        id: 'crm', q: '¿Usan un CRM para seguir cada consulta hasta el turno?',
        options: [
          { label: 'No sé qué es un CRM', score: 0, finding: 'No hay CRM: las consultas se siguen de memoria.' },
          { label: 'No', score: 0, finding: 'No hay CRM: las consultas se siguen de memoria.' },
          { label: 'Algo básico, a medias', score: 2 },
          { label: 'Sí, todo el equipo lo usa', score: 3 },
        ],
      },
    ],
  },
  {
    id: 'rec',
    name: 'Recepción',
    title: '¿Qué pasa cuando escribe un paciente?',
    questions: [
      {
        id: 'quien', q: '¿Quién responde los WhatsApp de pacientes nuevos?',
        options: [
          { label: 'El odontólogo, cuando puede', score: 0, finding: 'Responde el odontólogo entre pacientes: las consultas esperan horas.' },
          { label: 'La secretaria, entre otras tareas', score: 1, finding: 'La secretaria responde entre otras tareas, sin prioridad para los pacientes nuevos.' },
          { label: 'Una persona con horario para eso', score: 2 },
          { label: 'Persona dedicada + respuestas automáticas', score: 3 },
        ],
      },
      {
        id: 'tiempo', q: '¿Cuánto tardan en responder una consulta nueva?',
        options: [
          { label: 'Más de un día', score: 0, finding: 'Tardan más de un día en responder: el paciente ya agendó en otra clínica.' },
          { label: 'Algunas horas', score: 1, finding: 'Tardan horas en responder: se enfría la consulta.' },
          { label: 'Menos de una hora', score: 2 },
          { label: 'Menos de 10 minutos', score: 3 },
        ],
      },
      {
        id: 'precio', q: 'Cuando preguntan "¿cuánto sale?", ¿qué responden?',
        options: [
          { label: 'Pasamos el precio y listo', score: 0, finding: 'Se responde el precio sin más: el paciente compara por precio y se va.' },
          { label: 'Depende de quién conteste', score: 1, finding: 'No hay un guion: cada persona responde distinto.' },
          { label: 'Hay un guion para llevarlo a una evaluación', score: 2 },
          { label: 'Guion + seguimiento si no agenda', score: 3 },
        ],
      },
      {
        id: 'seguimiento', q: '¿Vuelven a contactar a quien consultó y no agendó?',
        options: [
          { label: 'Nunca', score: 0, finding: 'Nadie vuelve a contactar a quien no agendó: se pierden pacientes que ya mostraron interés.' },
          { label: 'A veces', score: 1, finding: 'El seguimiento de consultas es ocasional.' },
          { label: 'Sí, a mano', score: 2 },
          { label: 'Sí, con recordatorios del sistema', score: 3 },
        ],
      },
    ],
  },
  {
    id: 'pres',
    name: 'Presencia',
    title: '¿Cómo te ve un paciente que te busca?',
    questions: [
      {
        id: 'web', q: '¿Tienen página web?',
        options: [
          { label: 'No', score: 0, finding: 'No hay web: el paciente que busca en Google no encuentra dónde decidir.' },
          { label: 'Sí, pero desactualizada', score: 1, finding: 'La web está desactualizada y no genera confianza.' },
          { label: 'Sí, pero no genera consultas', score: 2 },
          { label: 'Sí, con WhatsApp, formulario y medición', score: 3 },
        ],
      },
      {
        id: 'google', q: '¿Cómo está su perfil de Google (Maps)?',
        options: [
          { label: 'No sé / no tenemos', score: 0, finding: 'El perfil de Google no está gestionado: es la primera impresión en búsquedas locales.' },
          { label: 'Existe, pero nadie lo cuida', score: 1, finding: 'El perfil de Google está descuidado: pocas fotos y reseñas sin responder.' },
          { label: 'Con fotos y algunas reseñas', score: 2 },
          { label: 'Optimizado y con reseñas respondidas', score: 3 },
        ],
      },
      {
        id: 'resenas', q: '¿Cuántas reseñas tienen en Google?',
        options: [
          { label: 'Menos de 10', score: 0, finding: 'Menos de 10 reseñas: poca prueba social frente a la competencia.' },
          { label: 'Entre 10 y 50', score: 1, finding: 'Pocas reseñas para competir en búsquedas de tratamientos de alto valor.' },
          { label: 'Entre 50 y 150', score: 2 },
          { label: 'Más de 150', score: 3 },
        ],
      },
      {
        id: 'redes', q: '¿Cómo están sus redes sociales?',
        options: [
          { label: 'No tenemos o están abandonadas', score: 0, finding: 'Las redes están abandonadas: el paciente duda si la clínica sigue activa.' },
          { label: 'Publicamos de vez en cuando', score: 1, finding: 'Las redes se publican sin constancia.' },
          { label: 'Publicamos seguido, sin estrategia', score: 2 },
          { label: 'Con estrategia y contenido del equipo', score: 3 },
        ],
      },
    ],
  },
  {
    id: 'cap',
    name: 'Captación',
    title: '¿Cómo llegan hoy los pacientes nuevos?',
    questions: [
      {
        id: 'canal', q: '¿De dónde vienen la mayoría de los pacientes nuevos?',
        options: [
          { label: 'Boca en boca y obra social', score: 0, finding: 'Los pacientes nuevos dependen del boca en boca: no hay un flujo constante.' },
          { label: 'Algo llega por redes', score: 1, finding: 'Lo que llega por redes es esporádico y no se puede escalar.' },
          { label: 'Publicidad de vez en cuando', score: 2 },
          { label: 'Publicidad constante y medida', score: 3 },
        ],
      },
      {
        id: 'agencia', q: '¿Invirtieron antes en publicidad o en una agencia?',
        options: [
          { label: 'Nunca', score: 0, finding: 'Nunca invirtieron en publicidad: no hay datos de qué funciona.' },
          { label: 'Sí, sin resultados claros', score: 1, finding: 'Ya invirtieron sin resultados claros: falló el sistema, no necesariamente la publicidad.' },
          { label: 'Sí, con algunos resultados', score: 2 },
          { label: 'Sí, y medimos el costo por paciente', score: 3 },
        ],
      },
      {
        id: 'nuevos', q: '¿Cuántos pacientes particulares nuevos tienen por mes?',
        options: [
          { label: 'Entre 0 y 5', score: 0, finding: 'Menos de 5 pacientes particulares nuevos por mes.' },
          { label: 'Entre 6 y 15', score: 1, finding: 'Pocos pacientes particulares nuevos para crecer en alto valor.' },
          { label: 'Entre 16 y 30', score: 2 },
          { label: 'Más de 30', score: 3 },
        ],
      },
      {
        id: 'costo', q: '¿Saben cuánto les cuesta conseguir un paciente nuevo?',
        options: [
          { label: 'No', score: 0, finding: 'No conocen el costo por paciente: no se puede decidir cuánto invertir.' },
          { label: 'Más o menos', score: 1, finding: 'El costo por paciente es una estimación, no un dato.' },
          { label: 'Sí, en general', score: 2 },
          { label: 'Sí, por canal y por tratamiento', score: 3 },
        ],
      },
    ],
  },
];

// Contexto: no suma puntaje, ajusta la recomendación y el resumen
export const CONTEXT = {
  id: 'ctx',
  name: 'Objetivos',
  title: '¿Hacia dónde quiere ir la clínica?',
  questions: [
    { id: 'foco', q: '¿Qué tratamientos quieren hacer crecer?', multi: true, options: [
      { label: 'Implantes' }, { label: 'Ortodoncia' }, { label: 'Estética dental' }, { label: 'Odontología general' },
    ] },
    { id: 'os', q: '¿Qué parte de la agenda es obra social?', options: [
      { label: 'Más del 70%' }, { label: 'Entre 40% y 70%' }, { label: 'Entre 20% y 40%' }, { label: 'Menos del 20%' },
    ] },
    { id: 'libres', q: '¿Cuántos turnos libres tienen por semana?', options: [
      { label: 'Ninguno, la agenda está llena' }, { label: 'Pocos (hasta 5)' }, { label: 'Bastantes (6 a 15)' }, { label: 'Muchos (más de 15)' },
    ] },
    { id: 'presupuesto', q: '¿Cuánto pueden invertir en marketing por mes?', options: [
      { label: 'Por ahora nada' }, { label: 'Poco, para probar' }, { label: 'Un presupuesto fijo' }, { label: 'Lo que haga falta si hay retorno' },
    ] },
  ],
};

export const STEPS = [...AREAS, CONTEXT];

/** Índices elegidos de una pregunta (las de opción múltiple guardan una lista). */
export const picked = (answers, qid) => [].concat(answers[qid] ?? []);
export const QUESTION_COUNT = STEPS.reduce((n, s) => n + s.questions.length, 0);

/** Puntaje 0–100 de cada área con lo respondido. */
export function areaScores(answers) {
  return AREAS.map(a => {
    const max = a.questions.length * 3;
    const got = a.questions.reduce((s, q) => s + (q.options[answers[q.id]]?.score ?? 0), 0);
    return { id: a.id, name: a.name, score: Math.round((got / max) * 100) };
  });
}

/** Problemas encontrados, de los más graves a los menos. */
export function findings(answers) {
  const out = [];
  AREAS.forEach(a => a.questions.forEach(q => {
    const o = q.options[answers[q.id]];
    if (o?.finding) out.push({ area: a.name, text: o.finding, score: o.score });
  }));
  return out.sort((x, y) => x.score - y.score);
}

/**
 * Método Radiografía: la fase sale de la etapa de la clínica, siempre de lo más barato a lo más caro.
 * Si la clínica no puede recibir pacientes (organización + recepción), primero se prepara.
 */
export function recommend(answers) {
  const s = Object.fromEntries(areaScores(answers).map(a => [a.id, a.score]));
  const ready = Math.round((s.org + s.rec) / 2);
  const noBudget = answers.presupuesto === 0;
  const full = answers.libres === 0;

  let n, why;
  if (ready < 50) {
    n = 1;
    why = 'Hoy la clínica no está lista para recibir pacientes nuevos: si mandamos publicidad, las consultas se pierden en la recepción. Primero ordenamos la organización y la comunicación.';
  } else if (full) {
    n = 3;
    why = 'La agenda ya está llena: no hace falta más volumen, sino más pacientes particulares y una marca más fuerte. Trabajamos la presencia para subir el valor de cada paciente.';
  } else if (s.cap < 60) {
    n = 2;
    why = 'La clínica está preparada para recibir consultas, pero no tiene un flujo constante de pacientes particulares. Es el momento de instalar el sistema de captación.';
  } else if (s.pres < 60) {
    n = 3;
    why = 'La captación funciona, pero la presencia digital no acompaña: el paciente que te investiga duda. Fortalecemos Google, web y redes.';
  } else {
    n = 2;
    why = 'La clínica está bien encaminada: el siguiente paso es escalar la captación midiendo el costo por paciente en cada tratamiento.';
  }
  const notes = [];
  if (noBudget && n > 1) notes.push('Sin presupuesto de publicidad por ahora: arrancamos por lo que no requiere inversión en anuncios.');
  if (n === 2 && s.pres < 35) notes.push('Dentro de la Fase 2 también ponemos al día el perfil de Google y la web.');
  if (n === 1 && (answers.web ?? 0) <= 1) notes.push('La Fase 1 incluye la web con una landing de alto ticket y el perfil de Google: no hace falta tenerlos para empezar.');
  if (n === 1 && s.cap >= 60) notes.push('Ya tienen captación funcionando: la Fase 1 evita que esos pacientes se sigan perdiendo.');
  return { phase: PHASES[n - 1], why, ready, notes };
}
