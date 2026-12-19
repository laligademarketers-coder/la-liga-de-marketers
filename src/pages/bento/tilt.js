/** Efecto 3D: las tarjetas .bx-tilt se inclinan siguiendo el puntero (solo con mouse y sin "reducir movimiento"). */
export function initTilt(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return () => {};
  const cards = [...root.querySelectorAll('.bx-tilt')];
  const offs = cards.map(card => {
    const move = e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateZ(0)`;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    };
    const leave = () => { card.style.transform = ''; };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
  });
  return () => offs.forEach(f => f());
}
