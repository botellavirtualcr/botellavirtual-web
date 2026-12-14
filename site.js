// Respaldo para navegadores que no animan el menú con el scroll (por ejemplo Firefox antiguo).
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  var nav = document.querySelector('.stickynav'); if (!nav) return;
  function f() { var p = Math.min(window.scrollY / 160, 1); nav.style.setProperty('--logoh', (60 - 22 * p) + 'px'); nav.style.setProperty('--navpad', (18 - 10 * p) + 'px'); }
  window.addEventListener('scroll', f, { passive: true }); f();
})();
