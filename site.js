// Respaldo para navegadores que no animan el menú con el scroll (por ejemplo Firefox antiguo).
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  var nav = document.querySelector('.stickynav'); if (!nav) return;
  function f() { var p = Math.min(window.scrollY / 160, 1); nav.style.setProperty('--logoh', (60 - 22 * p) + 'px'); nav.style.setProperty('--navpad', (18 - 10 * p) + 'px'); }
  window.addEventListener('scroll', f, { passive: true }); f();
})();

// Carrusel en celular: flechas y puntos para los elementos con data-carousel.
document.querySelectorAll('[data-carousel]').forEach(function (c) {
  var items = Array.prototype.slice.call(c.children), cur = 0, W = c.getAttribute('data-carousel') || 'paso', Wc = W.charAt(0).toUpperCase() + W.slice(1);
  var bar = document.createElement('div'); bar.className = 'car-dots';
  function go(n) {
    n = Math.max(0, Math.min(items.length - 1, n));
    var it = items[n], left = c.scrollLeft + it.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - it.offsetWidth) / 2;
    c.scrollTo({ left: left, behavior: 'smooth' });
  }
  function arrow(dir) {
    var a = document.createElement('button'); a.type = 'button'; a.className = 'car-arrow';
    a.setAttribute('aria-label', dir < 0 ? Wc + ' anterior' : Wc + ' siguiente');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
    a.addEventListener('click', function () { pause(); go(cur + dir); });
    return a;
  }
  var prev = arrow(-1), next = arrow(1);
  bar.appendChild(prev);
  var btns = items.map(function (it, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir al ' + W + ' ' + (i + 1));
    b.addEventListener('click', function () { pause(); go(i); });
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

  // Avance automático cada 4 s: solo en celular (cuando hay desplazamiento), solo si el carrusel está a la vista,
  // se detiene al tocarlo o enfocarlo y se reanuda tras unos segundos; respeta "reducir movimiento".
  var DELAY = 4000, timer = null, visible = false, held = false, resumeAt = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function active() { return c.scrollWidth > c.clientWidth + 4; }
  function tick() {
    if (reduce || !visible || held || !active() || document.hidden || Date.now() < resumeAt) return;
    go(cur >= items.length - 1 ? 0 : cur + 1);
  }
  function pause() { resumeAt = Date.now() + 8000; }
  function hold(v) { held = v; if (!v) pause(); }
  ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { c.addEventListener(ev, pause, { passive: true }); });
  c.addEventListener('touchstart', function () { hold(true); }, { passive: true });
  c.addEventListener('touchend', function () { hold(false); }, { passive: true });
  c.addEventListener('touchcancel', function () { hold(false); }, { passive: true });
  c.addEventListener('focusin', function () { hold(true); });
  c.addEventListener('focusout', function () { hold(false); });
  bar.addEventListener('focusin', function () { hold(true); });
  bar.addEventListener('focusout', function () { hold(false); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.5 }).observe(c);
  } else { visible = true; }
  timer = setInterval(tick, DELAY);
});
