(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia) return;
  const effect = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame = 0, x = 0, y = 0;
  const reset = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    hero.style.removeProperty('--spot-x');
    hero.style.removeProperty('--spot-y');
  };
  hero.addEventListener('pointermove', (event) => {
    if (!effect.matches || event.pointerType === 'touch') return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--spot-x', (x - bounds.left) + 'px');
      hero.style.setProperty('--spot-y', (y - bounds.top) + 'px');
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  if (effect.addEventListener) effect.addEventListener('change', reset);
})();
