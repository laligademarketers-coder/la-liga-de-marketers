import React, { useState } from 'react';
import { RESULTS } from './data';

const fmt = n => n.toLocaleString('es-AR');

/** Calculadora de retorno: con el precio del tratamiento y la tasa de cierre de la clínica. */
export default function Calculator() {
  const [precio, setPrecio] = useState(1000000);
  const [cierre, setCierre] = useState(5);
  const costo = RESULTS.costoTurnoEspecial / (cierre / 10);
  const x = Math.round(precio / costo);
  const pct = (v, min, max) => ({ '--p': `${((v - min) / (max - min)) * 100}%` });
  return (
    <div className="calc">
      <div>
        <h3>Tu consultorio</h3>
        <div className="ctrl">
          <label htmlFor="r-precio">Precio de un implante <b>${fmt(precio)}</b></label>
          <input id="r-precio" type="range" min="300000" max="3000000" step="50000" value={precio}
            style={pct(precio, 300000, 3000000)} onChange={e => setPrecio(+e.target.value)} />
        </div>
        <div className="ctrl">
          <label htmlFor="r-cierre">De cada 10 turnos, ¿cuántos cerrás? <b>{cierre} de 10</b></label>
          <input id="r-cierre" type="range" min="1" max="10" step="1" value={cierre}
            style={pct(cierre, 1, 10)} onChange={e => setCierre(+e.target.value)} />
        </div>
        <div className="fixed-cost">
          Costo por turno de tratamiento especial ({RESULTS.periodo.toLowerCase()}): <b>${fmt(RESULTS.costoTurnoEspecial)}</b><br />
          Costo de cerrar un tratamiento: <b>${fmt(Math.round(costo))}</b>
        </div>
      </div>
      <div className="out" aria-live="polite">
        <div className="x">{x}x</div>
        <div className="xl">Retorno por tratamiento cerrado</div>
        <div className="bars">
          <div>Lo que invertís para cerrarlo</div><div className="b cost" style={{ width: `${Math.max(0.6, (costo / precio) * 100)}%` }} />
          <div>Lo que factura tu consultorio</div><div className="b rev" />
        </div>
        <p className="disclaimer">Basado en datos reales de {RESULTS.periodo.toLowerCase()}. El retorno varía según cada clínica.</p>
      </div>
    </div>
  );
}
