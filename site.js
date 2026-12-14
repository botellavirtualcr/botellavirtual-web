// Respaldo para navegadores que no animan el menú con el scroll (por ejemplo Firefox antiguo).
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  var nav = document.querySelector('.stickynav'); if (!nav) return;
  function f() { var p = Math.min(window.scrollY / 160, 1); nav.style.setProperty('--logoh', (60 - 22 * p) + 'px'); nav.style.setProperty('--navpad', (18 - 10 * p) + 'px'); }
  window.addEventListener('scroll', f, { passive: true }); f();
})();

// Carrusel en celular: flechas y puntos para los elementos con data-carousel.
document.querySelectorAll('[data-carousel]').forEach(function (c) {
  var items = Array.prototype.slice.call(c.children), cur = 0;
  var bar = document.createElement('div'); bar.className = 'car-dots';
  function go(n) { n = Math.max(0, Math.min(items.length - 1, n)); items[n].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }
  function arrow(dir) {
    var a = document.createElement('button'); a.type = 'button'; a.className = 'car-arrow';
    a.setAttribute('aria-label', dir < 0 ? 'Paso anterior' : 'Paso siguiente');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
    a.addEventListener('click', function () { go(cur + dir); });
    return a;
  }
  var prev = arrow(-1), next = arrow(1);
  bar.appendChild(prev);
  var btns = items.map(function (it, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir al paso ' + (i + 1));
    b.addEventListener('click', function () { go(i); });
    bar.appendChild(b); return b;
  });
  bar.appendChild(next);
  c.parentNode.insertBefore(bar, c.nextSibling);
  function mark() {
    var mid = c.scrollLeft + c.clientWidth / 2, best = 0, bd = 1e9;
    items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    cur = best; prev.disabled = best === 0; next.disabled = best === items.length - 1;
    btns.forEach(function (b, i) { b.classList.toggle('on', i === best); b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
  }
  c.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
  window.addEventListener('resize', mark); mark();
});
