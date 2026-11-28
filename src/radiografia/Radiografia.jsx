import React, { useEffect, useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { SelectableCard } from '@astryxdesign/core/SelectableCard';
import { Stepper, Step } from '@astryxdesign/core/Stepper';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { Card } from '@astryxdesign/core/Card';
import { Badge } from '@astryxdesign/core/Badge';
import { Banner } from '@astryxdesign/core/Banner';
import { Divider } from '@astryxdesign/core/Divider';
import { laligaTheme } from '../themes/laliga/laliga.js';
import { STEPS, CONTEXT, QUESTION_COUNT, picked, areaScores, findings, recommend } from './questions';
import { PHASES } from '../shared/phases';
import { WA_NUMBER } from '../landing/data';
import { pushEvent } from '../landing/tracking';

const KEY = 'radiografia-v1';
const COSTS = ['$', '$$', '$$$'];
const EMPTY = { step: -1, clinic: '', answers: {} };

function load() {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return EMPTY; }
}

const variantFor = n => (n < 40 ? 'error' : n < 70 ? 'warning' : 'success');

/** Diagnóstico en vivo con el cliente: preguntas por área → fase recomendada del Método Radiografía. */
export default function Radiografia() {
  // en el prerender arranca vacío; en el navegador retoma una radiografía a medias
  const [state, setState] = useState(EMPTY);
  useEffect(() => { setState(load()); }, []);
  useEffect(() => {
    if (state === EMPTY) return; // todavía no se cargó lo guardado: no pisarlo
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento: sigue en memoria */ }
  }, [state]);

  const { step, clinic, answers } = state;
  const set = patch => setState(s => ({ ...s, ...patch }));
  const go = n => { set({ step: n }); window.scrollTo({ top: 0 }); };
  const answer = (q, i) => setState(s => {
    if (!q.multi) return { ...s, answers: { ...s.answers, [q.id]: i } };
    const prev = picked(s.answers, q.id);
    const next = prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i].sort();
    const { [q.id]: _, ...rest } = s.answers;
    return { ...s, answers: next.length ? { ...rest, [q.id]: next } : rest };
  });
  const answered = Object.keys(answers).length;
  const done = step >= STEPS.length;

  useEffect(() => {
    if (done) pushEvent('radiografia_completa', { phase: recommend(answers).phase.n });
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* estilos de Astryx solo en esta página (los copia scripts/copy-astryx-css.mjs): no entran al resto del sitio */}
      <link rel="stylesheet" href="/astryx/reset.css" />
      <link rel="stylesheet" href="/astryx/astryx.css" />
      <link rel="stylesheet" href="/astryx/laliga.css" />
      <Theme theme={laligaTheme} mode="light">
        <VStack className="rx" minHeight="100vh">
          <header className="rx-top">
            <HStack justify="between" align="center" gap={6} wrap="wrap" paddingInline={6} paddingBlock={3}>
              <a className="rx-brand" href="/"><img src="/imagenes/logo-icon.png" alt="" width="28" height="28" /><span>La Liga de Marketers</span></a>
              {step >= 0 && !done && (
                <VStack gap={2} className="rx-progress">
                  <div className="rx-stepper">
                  <Stepper activeStep={step} onStepClick={go} density="compact" label="Pasos de la radiografía"
                    horizontalOptions={{ minimumStepWidth: 96, collapsedVariant: 'withLabel' }}>
                    {STEPS.map((s, i) => <Step key={s.id} step={i} label={s.name} />)}
                  </Stepper>
                  </div>
                  <ProgressBar label={`${answered} de ${QUESTION_COUNT} preguntas respondidas`} isLabelHidden value={answered} max={QUESTION_COUNT} />
                </VStack>
              )}
            </HStack>
          </header>

          <VStack as="main" gap={8} paddingInline={6} paddingBlockStart={10} paddingBlockEnd={10} maxWidth={960} className="rx-main">
            {step < 0 && <Intro clinic={clinic} onClinic={v => set({ clinic: v })} onStart={() => go(0)} resume={answered > 0} />}
            {step >= 0 && !done && (
              <StepView s={STEPS[step]} n={step} answers={answers} onAnswer={answer}
                onBack={() => go(step - 1)} onNext={() => go(step + 1)} />
            )}
            {done && <Result clinic={clinic} answers={answers} onEdit={() => go(0)} onReset={() => setState({ ...EMPTY })} />}
          </VStack>
        </VStack>
      </Theme>
    </>
  );
}

function Intro({ clinic, onClinic, onStart, resume }) {
  return (
    <VStack gap={8}>
      <VStack gap={4}>
        <Text type="label" color="accent">Diagnóstico gratis · Método Radiografía</Text>
        <Heading level={1} type="display-1">Radiografía de tu clínica</Heading>
        <Text type="large" color="secondary" as="p">
          {QUESTION_COUNT} preguntas, unos 10 minutos. Al final vemos en qué etapa está tu clínica y qué conviene hacer primero, sin gastar de más.
        </Text>
      </VStack>
      <HStack gap={3} align="end" wrap="wrap">
        <TextInput label="Nombre de la clínica o consultorio" value={clinic} onChange={onClinic} onEnter={onStart}
          placeholder="Ej.: Clínica Dental Centro" size="lg" width={420} />
        <Button variant="primary" size="lg" label={resume ? 'Seguir donde quedamos' : 'Empezar la radiografía'} onClick={onStart} />
      </HStack>
      <Grid columns={{ minWidth: 160 }} gap={3}>
        {STEPS.map((s, i) => (
          <Card key={s.id} variant="muted" padding={4}>
            <VStack gap={1}>
              <Text type="label" color="accent">{String(i + 1).padStart(2, '0')}</Text>
              <Text weight="bold">{s.name}</Text>
            </VStack>
          </Card>
        ))}
      </Grid>
    </VStack>
  );
}

function StepView({ s, n, answers, onAnswer, onBack, onNext }) {
  const complete = s.questions.every(q => answers[q.id] !== undefined);
  return (
    <VStack gap={8}>
      <VStack gap={3}>
        <Text type="label" color="accent">Paso {n + 1} de {STEPS.length} · {s.name}</Text>
        <Heading level={2} type="display-2">{s.title}</Heading>
      </VStack>
      {s.questions.map((q, qi) => (
        <VStack key={q.id} gap={3} as="fieldset" className="rx-q">
          <HStack gap={2} align="center" wrap="wrap" as="legend">
            <Text size="lg" weight="bold">{qi + 1}. {q.q}</Text>
            {q.multi && <Badge variant="purple" label="Podés elegir varias" />}
          </HStack>
          <Grid columns={{ minWidth: 260, max: 2 }} gap={3}>
            {q.options.map((o, i) => {
              const sel = picked(answers, q.id).includes(i);
              return (
                <SelectableCard key={o.label} label={o.label} isSelected={sel} padding={4}
                  onChange={() => { if (q.multi || !sel) onAnswer(q, i); }}>
                  <Text weight={sel ? 'semibold' : 'medium'}>{o.label}</Text>
                </SelectableCard>
              );
            })}
          </Grid>
        </VStack>
      ))}
      <Divider />
      <HStack justify="between" align="center" gap={3}>
        {n > 0 ? <Button variant="secondary" size="lg" label="← Atrás" onClick={onBack} /> : <span />}
        <VStack gap={1} align="end">
          <Button variant="primary" size="lg" isDisabled={!complete} onClick={onNext}
            label={n === STEPS.length - 1 ? 'Ver la radiografía →' : 'Siguiente →'} />
          {!complete && <Text type="supporting" color="secondary">Respondé las {s.questions.length} preguntas para seguir.</Text>}
        </VStack>
      </HStack>
    </VStack>
  );
}

function Result({ clinic, answers, onEdit, onReset }) {
  const scores = areaScores(answers);
  const found = findings(answers).slice(0, 6);
  const { phase, why, ready, notes } = recommend(answers);
  const ctx = CONTEXT.questions
    .map(q => ({ q: q.q, a: picked(answers, q.id).map(i => q.options[i]?.label).filter(Boolean).join(', ') }))
    .filter(c => c.a);
  const name = clinic.trim() || 'tu clínica';
  const date = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

  const summary = [
    `Radiografía de ${name} (${date})`,
    ...scores.map(s => `• ${s.name}: ${s.score}%`),
    `Preparada para recibir pacientes: ${ready}%`,
    ...(ctx[0] ? [`Tratamientos a hacer crecer: ${ctx[0].a}`] : []),
    '',
    `Recomendación: Fase ${phase.n} · ${phase.name} (${phase.title})`,
    why,
    '',
    'Lo que encontramos:',
    ...found.slice(0, 4).map(f => `• ${f.text}`),
    '',
    'La Liga de Marketers · laligademarketers.com',
  ].join('\n');

  return (
    <VStack gap={6}>
      <Text type="label" color="accent">Radiografía de {name} · {date}</Text>

      <Card variant="purple" padding={8} elevation="low">
        <VStack gap={3}>
          <Text type="label" color="secondary">Tu clínica está en</Text>
          <Heading level={1} type="display-1">Fase {phase.n} · {phase.name}</Heading>
          <Text type="large" weight="bold" color="accent">{phase.title}</Text>
          <Text type="large" as="p">{why}</Text>
          {notes.map(t => <Banner key={t} status="info" title={t} collapsible={false} />)}
        </VStack>
      </Card>

      <Grid columns={{ minWidth: 320, max: 2 }} gap={4}>
        <Card padding={6}>
          <VStack gap={4}>
            <Heading level={3}>Cómo está hoy</Heading>
            {scores.map(s => (
              <ProgressBar key={s.id} label={s.name} value={s.score} hasValueLabel variant={variantFor(s.score)} />
            ))}
            <Divider />
            <HStack justify="between" align="center">
              <Text weight="semibold">Preparada para recibir pacientes nuevos</Text>
              <Badge variant={variantFor(ready)} label={`${ready}%`} />
            </HStack>
          </VStack>
        </Card>
        <Card padding={6}>
          <VStack gap={4}>
            <Heading level={3}>Lo que encontramos</Heading>
            {found.length ? found.map(f => (
              <VStack key={f.text} gap={1}>
                <Badge variant={f.score === 0 ? 'error' : 'warning'} label={f.area} />
                <Text as="p">{f.text}</Text>
              </VStack>
            )) : <Text as="p" color="secondary">No encontramos problemas graves: la clínica está lista para escalar.</Text>}
          </VStack>
        </Card>
      </Grid>

      <Card padding={6}>
        <VStack gap={4}>
          <Heading level={3}>El camino, de lo más barato a lo más caro</Heading>
          <Grid columns={{ minWidth: 220, max: 3 }} gap={3}>
            {PHASES.map((p, i) => (
              <Card key={p.n} variant={p.n === phase.n ? 'purple' : 'muted'} padding={4} elevation={p.n === phase.n ? 'med' : 'none'}>
                <VStack gap={2}>
                  <Text type="label" color="accent">Fase {p.n} · {COSTS[i]}</Text>
                  <Text weight="bold" size="lg">{p.title}</Text>
                  {p.n === phase.n && <Badge variant="purple" label="Empezamos acá" />}
                  {p.n < phase.n && <Badge variant="neutral" label="Ya está resuelto" />}
                  <Button variant="ghost" size="sm" label="Ver la fase →" href={p.path} target="_blank" />
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>
      </Card>

      {ctx.length > 0 && (
        <Grid columns={{ minWidth: 200 }} gap={3}>
          {ctx.map(c => (
            <Card key={c.q} variant="muted" padding={4}>
              <VStack gap={1}>
                <Text type="supporting" color="secondary">{c.q}</Text>
                <Text weight="bold">{c.a}</Text>
              </VStack>
            </Card>
          ))}
        </Grid>
      )}

      <HStack gap={3} wrap="wrap" className="rx-actions">
        <Button variant="primary" size="lg" label="Enviar mi radiografía a La Liga" target="_blank"
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hola, hice la radiografía de mi clínica.\n\n${summary}`)}`}
          onClick={() => pushEvent('lead_form_submit', { lead_source: 'radiografia', phase: phase.n, page: window.location.pathname })} />
        <Button variant="secondary" size="lg" label="Compartir por WhatsApp" target="_blank"
          href={`https://wa.me/?text=${encodeURIComponent(summary)}`}
          onClick={() => pushEvent('radiografia_compartir', { phase: phase.n })} />
        <Button variant="ghost" size="lg" label="Guardar PDF" onClick={() => window.print()} />
        <Button variant="ghost" size="lg" label="Editar respuestas" onClick={onEdit} />
        <Button variant="ghost" size="lg" label="Nueva radiografía"
          onClick={() => { if (confirm('¿Empezar una radiografía nueva? Se borran estas respuestas.')) onReset(); }} />
      </HStack>
    </VStack>
  );
}
