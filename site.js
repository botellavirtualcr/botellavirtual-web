// Respaldo para navegadores que no animan el menú con el scroll (por ejemplo Firefox antiguo).
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  var nav = document.querySelector('.stickynav'); if (!nav) return;
  function f() { var p = Math.min(window.scrollY / 160, 1); nav.style.setProperty('--logoh', (60 - 22 * p) + 'px'); nav.style.setProperty('--navpad', (18 - 10 * p) + 'px'); }
  window.addEventListener('scroll', f, { passive: true }); f();
})();

// Carrusel en celular: flechas y puntos para los elementos con data-carousel.
document.querySelectorAll('[data-carousel]').forEach(function (c) {
  var items = [], btns = [], cur = 0, W = c.getAttribute('data-carousel') || 'paso', Wc = W.charAt(0).toUpperCase() + W.slice(1);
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
  function rebuild() {
    items = Array.prototype.slice.call(c.children).filter(function (it) { return it.style.display !== 'none'; });
    while (bar.firstChild) bar.removeChild(bar.firstChild);
    bar.appendChild(prev);
    btns = items.map(function (it, i) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir al ' + W + ' ' + (i + 1));
      b.addEventListener('click', function () { pause(); go(i); });
      bar.appendChild(b); return b;
    });
    bar.appendChild(next);
    if (items.length > 8) bar.classList.add('many');
    cur = 0; mark();
  }
  c.parentNode.insertBefore(bar, c.nextSibling);
  function mark() {
    var mid = c.scrollLeft + c.clientWidth / 2, best = 0, bd = 1e9;
    items.forEach(function (it, i) { var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    cur = best; prev.disabled = best === 0; next.disabled = best === items.length - 1;
    btns.forEach(function (b, i) { b.classList.toggle('on', i === best); b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
  }
  c.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
  window.addEventListener('resize', mark); c.addEventListener('bv-filter', rebuild); rebuild();

  // Avance automático cada 4 s: solo en celular (cuando hay desplazamiento), solo si el carrusel está a la vista,
  // se detiene al tocarlo o enfocarlo y se reanuda tras unos segundos; respeta "reducir movimiento".
  var DELAY = 4000, timer = null, visible = false, held = false, resumeAt = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function active() { return c.scrollWidth > c.clientWidth + 4 && !(c.hasAttribute('data-pager') && window.innerWidth > 760); }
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

// Carrusel por páginas en pantallas grandes (data-pager): muestra 3 elementos a la vez (2 en tabletas) y avanza de a una página.
document.querySelectorAll('[data-pager]').forEach(function (c) {
  var bar = document.createElement('div'); bar.className = 'car-dots ix-pg' + (c.getAttribute('data-pager') ? ' pg-' + c.getAttribute('data-pager') : '');
  var prev = document.createElement('button'), next = document.createElement('button'), dots = [], pages = 1, page = 0;
  function arrow(b, dir) {
    b.type = 'button'; b.className = 'car-arrow';
    b.setAttribute('aria-label', dir < 0 ? 'Página anterior' : 'Página siguiente');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
    b.addEventListener('click', function () { go(page + dir); });
  }
  arrow(prev, -1); arrow(next, 1);
  function gap() { var cs = window.getComputedStyle(c); return parseFloat(cs.columnGap || cs.gap) || 0; }
  function vis() { return [].slice.call(c.children).filter(function (e) { return e.style.display !== 'none' && e.offsetWidth > 0; }); }
  function per() { var it = vis()[0]; return it ? Math.max(1, Math.round((c.clientWidth + gap()) / (it.offsetWidth + gap()))) : 1; }
  function step() { var it = vis()[0]; return it ? per() * (it.offsetWidth + gap()) : c.clientWidth; }
  function go(p) { p = Math.max(0, Math.min(pages - 1, p)); c.scrollTo({ left: p * step(), behavior: 'smooth' }); }
  function build() {
    pages = Math.max(1, Math.ceil(vis().length / per()));
    while (bar.firstChild) bar.removeChild(bar.firstChild);
    bar.appendChild(prev); dots = [];
    for (var i = 0; i < pages; i++) (function (i) {
      var d = document.createElement('button'); d.type = 'button'; d.className = 'ix-dot'; d.setAttribute('aria-label', 'Ir a la página ' + (i + 1));
      d.addEventListener('click', function () { go(i); }); bar.appendChild(d); dots.push(d);
    })(i);
    bar.appendChild(next); mark();
  }
  function mark() {
    var atEnd = c.scrollLeft + c.clientWidth >= c.scrollWidth - 2;
    page = atEnd ? pages - 1 : Math.max(0, Math.min(pages - 1, Math.round(c.scrollLeft / step())));
    prev.disabled = page === 0; next.disabled = page === pages - 1;
    dots.forEach(function (d, i) { d.classList.toggle('on', i === page); d.setAttribute('aria-current', i === page ? 'true' : 'false'); });
  }
  c.parentNode.insertBefore(bar, c.nextSibling);
  c.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
  window.addEventListener('resize', build); c.addEventListener('bv-filter', function () { c.scrollLeft = 0; build(); }); build();
});

// Blog (pantallas grandes): el artículo más reciente va grande arriba y el resto en carrusel de 2 en 2.
// Con un filtro activo, o en pantallas menores, todos los artículos van juntos en el carrusel.
(function () {
  var wrap = document.querySelector('.bl-cards'), feat = wrap && wrap.querySelector('.bl-card.feat');
  if (!wrap || !feat || !window.matchMedia) return;
  var mq = window.matchMedia('(min-width:861px)'), slot = document.createElement('div'); slot.className = 'bl-featslot';
  wrap.parentNode.insertBefore(slot, wrap);
  function place() {
    var want = mq.matches && !wrap.classList.contains('bl-filtered'), moved = false;
    if (want && feat.parentNode !== slot) { slot.appendChild(feat); moved = true; }
    else if (!want && feat.parentNode !== wrap) { wrap.insertBefore(feat, wrap.firstChild); moved = true; }
    if (moved) wrap.dispatchEvent(new Event('bv-filter'));
  }
  wrap.addEventListener('bv-filter', place);
  if (mq.addEventListener) mq.addEventListener('change', place); else if (mq.addListener) mq.addListener(place);
  place();
})();


/* count-up: elementos con data-count animan de 0 al valor al entrar en pantalla */
(function(){
  var els=document.querySelectorAll('[data-count]');
  if(!els.length||!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var items=[].map.call(els,function(el){
    var txt=el.textContent.trim(),m=txt.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if(!m)return null;
    var dec=(m[1].split(/[.,]/)[1]||'').length;
    return {el:el,final:txt,num:parseFloat(m[1].replace(',','.')),dec:dec,suf:m[2]};
  }).filter(Boolean);
  function fmt(it,v){return v.toFixed(it.dec)+it.suf}
  items.forEach(function(it){it.el.style.fontVariantNumeric='tabular-nums';it.el.textContent=fmt(it,0);it.el.setAttribute('aria-label',it.final)});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      io.unobserve(e.target);
      var it=items.filter(function(x){return x.el===e.target})[0];if(!it)return;
      var t0=null,dur=1600;
      function step(t){
        if(t0===null)t0=t;
        var p=Math.min(1,(t-t0)/dur),k=1-Math.pow(1-p,3);
        it.el.textContent=p<1?fmt(it,it.num*k):it.final;
        if(p<1)requestAnimationFrame(step);
      }
      setTimeout(function(){requestAnimationFrame(step)},200);
    });
  },{threshold:1,rootMargin:'0px 0px -22% 0px'});
  items.forEach(function(it){io.observe(it.el)});
})();

/* Filtros del índice del Blog: categoría y público (combinables) */
(function () {
  var cb = document.querySelector('[data-catfilter]') || { querySelectorAll: function () { return []; } }, ab = document.querySelector('[data-audfilter]'), wrap = document.querySelector('.bl-cards');
  if (!ab || !wrap) return;
  var cbtn = [].slice.call(cb.querySelectorAll('button')), abtn = ab ? [].slice.call(ab.querySelectorAll('button')) : [];
  var cards = [].slice.call(wrap.children), st = { cat: 'all', aud: 'all' };
  var empty = document.createElement('p'); empty.className = 'bl-empty'; empty.hidden = true; empty.setAttribute('role', 'status');
  empty.style.cssText = 'margin:0 0 24px;color:#C9D3C6;font-size:17px'; empty.textContent = 'Todavía no hay artículos con esa combinación. Probá con otra categoría o público.';
  wrap.parentNode.insertBefore(empty, wrap);
  function apply() {
    cards.forEach(function (c) {
      var okc = st.cat === 'all' || c.getAttribute('data-cat') === st.cat;
      var okp = st.aud === 'all' || (' ' + (c.getAttribute('data-aud') || '') + ' ').indexOf(' ' + st.aud + ' ') > -1;
      c.style.display = okc && okp ? '' : 'none';
    });
    empty.hidden = cards.some(function (c) { return c.style.display !== 'none'; });
    wrap.classList.toggle('bl-filtered', st.cat !== 'all' || st.aud !== 'all');
    cbtn.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === st.cat ? 'true' : 'false'); });
    abtn.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-aud') === st.aud ? 'true' : 'false'); });
    wrap.scrollLeft = 0;
    wrap.dispatchEvent(new Event('bv-filter'));
  }
  cbtn.forEach(function (b) { b.addEventListener('click', function () { st.cat = b.getAttribute('data-cat'); apply(); }); });
  abtn.forEach(function (b) { b.addEventListener('click', function () { st.aud = b.getAttribute('data-aud'); apply(); }); });
  function get(k) { var m = new RegExp('[#&?]' + k + '=([^&]+)').exec(location.hash + location.search); return m ? decodeURIComponent(m[1]) : null; }
  var c = get('categoria'), a = get('publico');
  if (c && cbtn.some(function (b) { return b.getAttribute('data-cat') === c; })) st.cat = c;
  if (a && abtn.some(function (b) { return b.getAttribute('data-aud') === a; })) st.aud = a;
  if (st.cat !== 'all' || st.aud !== 'all') apply();
})();
