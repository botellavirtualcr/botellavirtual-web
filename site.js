// Respaldo para navegadores que no animan el menú con el scroll (por ejemplo Firefox antiguo).
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  var nav = document.querySelector('.stickynav'); if (!nav) return;
  function f() { var p = Math.min(window.scrollY / 160, 1); nav.style.setProperty('--logoh', (60 - 22 * p) + 'px'); nav.style.setProperty('--navpad', (18 - 10 * p) + 'px'); }
  window.addEventListener('scroll', f, { passive: true }); f();
})();

// Carrusel en celular: puntos de navegación para los elementos con data-carousel.
document.querySelectorAll('[data-carousel]').forEach(function (c) {
  var items = Array.prototype.slice.call(c.children);
  var dots = document.createElement('div'); dots.className = 'car-dots';
  var btns = items.map(function (it, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir al paso ' + (i + 1));
    b.addEventListener('click', function () { it.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); });
    dots.appendChild(b); return b;
  });
  c.parentNode.insertBefore(dots, c.nextSibling);
  function mark() {
    var mid = c.scrollLeft + c.clientWidth / 2, best = 0, bd = 1e9;
    items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    btns.forEach(function (b, i) { b.classList.toggle('on', i === best); b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
  }
  c.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
  window.addEventListener('resize', mark); mark();
});
