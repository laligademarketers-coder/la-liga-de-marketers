import React, { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WA_NUMBER } from '../../landing/data';
import { pushEvent } from '../../landing/tracking';
import { WhatsAppIcon } from '../../shared/ui';
import { IconBadge } from './parts';

/**
 * Frases para marcar: cada una responde con empatía, cuenta cómo lo trabajamos y arma el mensaje de WhatsApp.
 * En pantallas grandes la solución va en el panel de la derecha; en el celular se abre debajo de la frase.
 */
export function PainPicker({ title, hint, pains, empty, location }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [marked, setMarked] = useState([]);

  const list = pains.filter((_, i) => marked.includes(i)).map(p => p.pain);
  const message = !list.length ? empty.message
    : list.length === 1 ? `Hola, me pasa esto: ${list[0][0].toLowerCase()}${list[0].slice(1)}.`
      : `Hola, me pasa esto:\n${list.map(t => `• ${t}`).join('\n')}`;

  const toggle = i => {
    setActive(i);
    if (marked.includes(i)) return setMarked(marked.filter(m => m !== i));
    setMarked([...marked, i]);
    pushEvent('pain_select', { pain: pains[i].pain });
  };

  // al abrirse una respuesta cambia el alto de la página: las animaciones de más abajo se vuelven a medir
  useEffect(() => {
    let t, h = root.current.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (!root.current || root.current.offsetHeight === h) return;
      h = root.current.offsetHeight;
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 250);
    });
    ro.observe(root.current);
    return () => { clearTimeout(t); ro.disconnect(); };
  }, []);

  return (
    <div className="bx-pick rv" ref={root}>
      <div className="bx-pick-head">
        <h2>{title[0]}<em>{title[1]}</em></h2>
        <p>{hint}</p>
      </div>
      <div className="bx-pick-panel" aria-hidden="true" />
      <ul onPointerLeave={() => marked.length && setActive(marked[marked.length - 1])}>
        {pains.map((p, i) => (
          <li key={p.pain} className={`${i === active ? 'is-active' : ''} ${marked.includes(i) ? 'is-marked' : ''}`}>
            <h3>
              <button type="button" aria-pressed={marked.includes(i)} onClick={() => toggle(i)} onFocus={() => setActive(i)}
                onPointerEnter={e => e.pointerType === 'mouse' && setActive(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.5l3.6 3.6 7.4-8" /></svg>
                <span>{p.pain}</span>
              </button>
            </h3>
            <div className="bx-pick-fix"><div><IconBadge name={p.icon} /><p className="bx-pick-feel">{p.feel}</p><p>{p.fix}</p></div></div>
          </li>
        ))}
      </ul>
      <div className="bx-pick-send">
        <p className="bx-pick-msg">{message}</p>
        <a className="btn-wa lg" href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
          onClick={() => pushEvent('wa_click', { location, pains: list.join(' | ') })}><WhatsAppIcon />{list.length ? 'Enviar por WhatsApp' : empty.cta}</a>
      </div>
    </div>
  );
}
