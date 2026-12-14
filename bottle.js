/* Bottle, agente IA de Botellavirtual.
   Si bottle-config.js define BOTTLE_API (URL del servicio con la clave de la API), las consultas
   se responden con IA. Sin esa URL, responde en modo básico con la base de conocimiento. */
(function () {
  'use strict';
  var KB = [
 [
  "¿Qué es Botellavirtual?",
  "Botellavirtual es una plataforma de retornabilidad digital hecha en Costa Rica. Convierte tus envases retornables en envases virtuales para que puedas usarlos desde tu celular, sin volver a transportar las botellas físicas.",
  "que es botellavirtual plataforma retornabilidad digital explicame"
 ],
 [
  "¿Qué son los envases virtuales?",
  "Los envases virtuales representan el valor digital de tus envases retornables. Cuando entregás un envase físico en un supermercado o comercio afiliado, queda registrado en tu cuenta para que lo uses cuando lo necesités.",
  "envases virtuales significan valor digital registrado cuenta"
 ],
 [
  "¿Qué problema resuelve?",
  "Elimina la necesidad de almacenar, transportar y cargar envases retornables. Tus envases quedan disponibles en la aplicación y podés usarlos cuando quieras.",
  "problema resuelve almacenar transportar cargar guardar espacio ventaja beneficio"
 ],
 [
  "¿Cómo funciona?",
  "1. Comprás productos retornables.\n2. Entregás los envases vacíos en un supermercado o comercio afiliado.\n3. Quedan acreditados en tu cuenta como envases virtuales.\n4. Los usás desde la aplicación cuando quieras.",
  "como funciona pasos proceso usar empezar"
 ],
 [
  "¿Tengo que volver al mismo supermercado?",
  "No. Podés usar tus envases en cualquier supermercado o comercio afiliado a Botellavirtual.",
  "volver mismo supermercado super comercio cualquier otro lugar red"
 ],
 [
  "¿Necesito llevar las botellas para usarlas?",
  "No. Una vez acreditadas en tu cuenta, ya no necesitás volver a transportar esos envases.",
  "llevar botellas cargar transportar fisicas necesito usarlas"
 ],
 [
  "Entrego hoy y las necesito dentro de un mes",
  "No pasa nada. Tus envases permanecen en tu cuenta hasta que decidás usarlos.",
  "entrego hoy necesito mes despues vencen vencimiento cuanto tiempo duran permanecen"
 ],
 [
  "¿Qué envases acepta?",
  "Entrega directa en el establecimiento:\n- Botella de cerveza de vidrio de 1 litro\n- Botella de cerveza de vidrio de 355 ml\n- Envase plástico de refrescos gaseosos de 2.5 litros\n- Bidón o garrafón de agua de 18.9 litros\n\nEn las máquinas receptoras se aceptan los tres primeros (el bidón o garrafón no).",
  "envases acepta aceptan tipos botella cerveza vidrio refresco gaseosa plastico garrafon bidon agua litro 355 2.5 18 18.9 cuales"
 ],
 [
  "¿Y las máquinas, qué envases aceptan?",
  "Las máquinas receptoras aceptan botella de cerveza de vidrio de 1 litro, botella de cerveza de vidrio de 355 ml y envases plásticos de refrescos gaseosos de 2.5 litros. El bidón o garrafón de agua de 18.9 litros se entrega directamente en el establecimiento.",
  "maquinas rvm aceptan envases garrafon bidon cuales reciben"
 ],
 [
  "¿Puedo registrar cualquier botella?",
  "No. Únicamente los envases retornables habilitados dentro de la plataforma.",
  "registrar cualquier botella otra marca habilitados permitidos"
 ],
 [
  "¿Dónde entrego los envases?",
  "En cualquier supermercado o comercio afiliado a Botellavirtual.",
  "donde entrego envases dejar supermercado comercio afiliado lugares"
 ],
 [
  "¿Necesito una máquina?",
  "No. La forma principal es entregar los envases directamente en el supermercado. Las máquinas receptoras (RVM) son solo una opción adicional cuando el comercio dispone de ellas.",
  "necesito maquina rvm obligatoria opcional"
 ],
 [
  "¿Y si el supermercado tiene máquina RVM?",
  "Depositás los envases en la máquina, escaneás el comprobante que genera y los envases quedan acreditados automáticamente en tu cuenta.",
  "supermercado tiene maquina rvm depositar escanear comprobante tiquete acreditados automaticamente"
 ],
 [
  "¿Puedo enviar envases a otra persona?",
  "Sí. Podés compartir tus envases virtuales con cualquier usuario registrado en Botellavirtual.",
  "enviar compartir transferir regalar mandar mandarle pasar dar otra persona amigo familiar hermano hermana mama papa usuario"
 ],
 [
  "¿Cómo comparto mis envases?",
  "Desde la aplicación seleccionás los envases que querés enviar, elegís a la persona destinataria y confirmás la transferencia.",
  "como comparto enviar transferencia destinatario envases pasos"
 ],
 [
  "¿Puedo consultar mis movimientos?",
  "Sí. La aplicación registra todas las entregas, utilizaciones, recepciones y transferencias en tu historial.",
  "historial movimientos consultar registro entregas utilizaciones transferencias"
 ],
 [
  "¿Puedo saber cuándo usé un envase?",
  "Sí. Todo queda registrado en el historial de la aplicación.",
  "cuando use envase fecha historial registro"
 ],
 [
  "¿Cómo calcula mi impacto ambiental?",
  "La plataforma estima automáticamente indicadores como ahorro de agua, energía, materia prima y reducción de emisiones de CO2 según los envases retornables que reutilizás. Las cifras que se ven en el sitio son un ejemplo de una cuenta de prueba.",
  "impacto ambiental calcula agua energia materia prima co2 emisiones ahorro medir"
 ],
 [
  "¿Por qué es importante reutilizar envases?",
  "Porque cada reutilización reduce la necesidad de fabricar envases nuevos, lo que disminuye el consumo de recursos naturales y las emisiones asociadas.",
  "importante reutilizar reciclar planeta ambiente sostenible economia circular"
 ],
 [
  "Voy para la playa, ¿cómo me ayuda?",
  "Antes de salir entregás todas las botellas vacías en un supermercado afiliado y quedan acreditadas en tu cuenta. Viajás sin cargar botellas y, cuando las necesitás, las usás desde la aplicación. Al terminar el paseo volvés a entregar los envases y el ciclo continúa.",
  "playa paseo viaje vacaciones caso ejemplo salir"
 ],
 [
  "Tengo muchas botellas guardadas, ¿qué hago?",
  "Llevalas a un supermercado o comercio afiliado, entregalas una sola vez y quedan almacenadas digitalmente en tu cuenta. Así liberás espacio en tu casa y ya no necesitás seguir guardándolas.",
  "muchas botellas guardadas pila casa espacio acumuladas bodega"
 ],
 [
  "¿Qué es y qué ofrece la App?",
  "La App te permite ver tus envases virtuales, usarlos en cualquier comercio de la red, compartirlos, consultar tu historial y medir tu impacto ambiental. Los envases se acreditan al instante: devolvés en un supermercado, pulpería o comercio, indicás tu teléfono o cédula y quedan disponibles.",
  "app aplicacion celular movil ofrece funciones telefono cedula acreditan instante pantallas"
 ],
 [
  "¿Dónde descargo la App?",
  "No tengo el enlace de descarga a mano. Escribinos por WhatsApp al +506 8393 7477 o a contacto@botellavirtual.com y te indicamos cómo empezar.",
  "descargar app instalar play store app store link bajar"
 ],
 [
  "Soy un comercio, ¿cómo me sumo?",
  "Botellavirtual ofrece a los comercios una integración flexible (API) para sumar la retornabilidad digital a su propia App, y máquinas receptoras para automatizar la recepción de envases. Para una demostración escribinos por WhatsApp al +506 8393 7477 o a contacto@botellavirtual.com.",
  "comercio negocio supermercado pulperia sumarme afiliar afiliarme integrar api integracion demostracion demo tienda empresa"
 ],
 [
  "¿Qué hacen las máquinas receptoras?",
  "Reciben los envases retornables, identifican y contabilizan cada uno automáticamente y generan un tiquete con el resultado de la devolución. Hay experiencia en Costa Rica desde 2012.",
  "maquinas receptoras rvm que hacen funcionan tiquete identifican contabilizan automatizar"
 ],
 [
  "¿Cuánto cuesta o cuánto pagan por envase?",
  "En el sitio no hay información de precios ni de valores por envase. Para eso escribinos por WhatsApp al +506 8393 7477 o a contacto@botellavirtual.com.",
  "cuanto cuesta precio pagan valor deposito dinero tarifa costo gratis"
 ],
 [
  "¿Quiénes son? ¿Desde cuándo?",
  "Desde 2012 innovamos en la recepción de envases en Costa Rica: son 14 años de experiencia y más de 53 implementaciones. En 2019 lanzamos Botellavirtual, nuestra tecnología propia de Retornabilidad Digital, desarrollada en Costa Rica.",
  "ustedes nosotros empresa desde cuando historia experiencia anos implementaciones costa rica 2012 2019"
 ],
 [
  "¿Quién o qué es Bottle?",
  "Soy Bottle, el asistente IA de Botellavirtual. Respondo con la información del sitio web y de las preguntas frecuentes, y puedo equivocarme. Para casos puntuales escribinos por WhatsApp al +506 8393 7477.",
  "bottle quien eres sos asistente inteligente robot bot ia agente inteligencia artificial"
 ],
 [
  "¿Cómo los contacto?",
  "WhatsApp: +506 8393 7477\nCorreo: contacto@botellavirtual.com\nUbicación: Escazú, San José, San Rafael, Costa Rica.",
  "contacto contactar telefono whatsapp correo email ubicacion direccion donde estan oficina escribir llamar"
 ]
];
  var API = (window.BOTTLE_CONFIG && window.BOTTLE_CONFIG.apiUrl) || '';
  var ICON = 'assets/c463c7d87ae772631f2966cfd5c6056b.png';
  var QUICK = ['¿Qué es Botellavirtual?', '¿Qué envases acepta?', '¿Necesito una máquina?', '¿Cómo comparto mis envases?', 'Soy un comercio, ¿cómo me sumo?'];
  var WA = 'Eso no lo tengo en mi información. Escribinos por WhatsApp al +506 8393 7477 o a contacto@botellavirtual.com y te ayudamos.';

  var STOP = new Set('quien quienes de la el los las un una unos unas y o en a al del que es son se me mi mis tu tus te lo le les por para con sin como cual cuales hay puedo puede pueden quiero quisiera hacer tengo tenes sobre mas muy ya si no esta este esto eso estan ser'.split(' '));
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function stem(w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }
  function tok(s) { return norm(s).split(/[^a-z0-9.]+/).filter(function (w) { return w && !STOP.has(w); }).map(stem); }
  var INDEX = KB.map(function (e) { return { e: e, kw: new Set(tok(e[2] + ' ' + e[0])) }; });
  function local(q) {
    var n = norm(q).trim();
    if (/^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|saludos)\b/.test(n) && n.split(/\s+/).length < 4) return 'Hola, soy Bottle, tu asistente IA. Contame, ¿qué querés saber sobre Botellavirtual?';
    if (/^(gracias|muchas gracias|mil gracias)/.test(n)) return 'Con gusto. Si te queda otra duda, acá estoy.';
    var t = tok(q), best = null, bs = 0;
    INDEX.forEach(function (x) {
      var s = 0;
      t.forEach(function (w) { if (x.kw.has(w)) s += (w.length > 4 ? 2 : 1); });
      if (s > bs) { bs = s; best = x; }
    });
    return best && bs >= 2 ? best.e[1] : WA;
  }

  var css = '' +
    '@keyframes bvspin{to{transform:rotate(360deg)}}@keyframes bvexpand{0%{transform:scale(1);opacity:.75}100%{transform:scale(1.65);opacity:0}}' +
    '@keyframes bvbreath{0%,100%{opacity:.55}50%{opacity:1}}@keyframes bvdot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes bvin{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}' +
    '#bv-root{position:fixed;right:20px;bottom:20px;z-index:80;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:Inter,system-ui,sans-serif;color:#F4F7F2}' +
    '#bv-root *{box-sizing:border-box}' +
    '.bv-orb{position:relative;display:block;width:78px;height:78px;flex:none;transition:transform .25s ease}' +
    '.bv-launch:hover .bv-orb{transform:scale(1.09)}.bv-launch:hover .bv-glow{opacity:1;filter:blur(12px)}' +
    '.bv-glow,.bv-spin{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(76,184,12,0) 0deg,#4CB80C 110deg,#C9FF9A 180deg,#4CB80C 250deg,rgba(76,184,12,0) 360deg);animation:bvspin 2.8s linear infinite}' +
    '.bv-glow{inset:-3px;filter:blur(9px);opacity:.9;transition:filter .25s,opacity .25s}' +
    '.bv-spin{-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px))}' +
    '.bv-thin .bv-spin{-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px))}' +
    '.bv-thin .bv-glow{filter:blur(6px);opacity:.7}' +
    '.bv-pulse{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(76,184,12,.7);animation:bvexpand 2.4s ease-out infinite}' +
    '.bv-hint{animation:bvbreath 2.4s ease-in-out infinite}' +
    '.bv-launch{display:flex;align-items:center;padding:0;border:0;background:transparent;cursor:pointer;text-align:left;font-family:inherit;color:inherit}' +
    '.bv-label{display:flex;flex-direction:column;gap:2px;margin-right:-22px;padding:12px 34px 12px 20px;border-radius:999px 0 0 999px;background:rgba(7,12,6,.94);border:1px solid rgba(76,184,12,.45);border-right:0;box-shadow:0 14px 40px rgba(0,0,0,.55)}' +
    '.bv-label b{font:600 16px/1.2 "Space Grotesk",Inter,sans-serif}.bv-label span{font-size:13px;color:#BFCABC;line-height:1.2}' +
    '.bv-panel{display:flex;flex-direction:column;width:min(390px,calc(100vw - 32px));height:min(620px,calc(100vh - 112px));background:#070C06;border:1px solid rgba(76,184,12,.32);border-radius:22px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.6);animation:bvin .22s ease-out both}' +
    '.bv-head{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px;background:linear-gradient(135deg,rgba(76,184,12,.16),rgba(76,184,12,.03));border-bottom:1px solid rgba(76,184,12,.18)}' +
    '.bv-head .bv-orb{width:48px;height:48px}.bv-head .bv-orb img{inset:4px;width:40px;height:40px}' +
    '.bv-orb img{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);border-radius:50%;background:#000}' +
    '.bv-title{flex:1;min-width:0}.bv-title b{display:block;font:600 18px/1.2 "Space Grotesk",Inter,sans-serif}' +
    '.bv-title small{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#A9BCA6;margin-top:2px}.bv-title small i{width:7px;height:7px;border-radius:50%;background:#4CB80C;flex:none}' +
    '.bv-x{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:transparent;color:#D6DED3;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.bv-log{flex:1;min-height:0;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px}' +
    '.bv-row{display:flex}.bv-row.u{justify-content:flex-end}' +
    '.bv-b{max-width:88%;padding:11px 14px;border-radius:16px 16px 16px 4px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);color:#F4F7F2;font-size:14.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.bv-row.u .bv-b{background:#4CB80C;border-color:#4CB80C;color:#031004;border-radius:16px 16px 4px 16px}' +
    '.bv-d{display:inline-block;width:6px;height:6px;border-radius:50%;background:#4CB80C;margin-right:4px;animation:bvdot 1.1s infinite}.bv-d:nth-child(2){animation-delay:.15s}.bv-d:nth-child(3){animation-delay:.3s}' +
    '.bv-chips{display:flex;flex-wrap:wrap;gap:8px;padding-top:4px}' +
    '.bv-chip{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(76,184,12,.5);background:rgba(76,184,12,.07);color:#D9F2C7;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer;text-align:left}.bv-chip:hover{background:rgba(76,184,12,.16)}' +
    '.bv-form{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:1px solid rgba(255,255,255,.08);background:#060A05}' +
    '.bv-input{flex:1;min-width:0;height:48px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#F4F7F2;font:400 15px Inter,system-ui,sans-serif}.bv-input::placeholder{color:#8FA38C}' +
    '.bv-send{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:#4CB80C;color:#031004;cursor:pointer;display:flex;align-items:center;justify-content:center}.bv-send:disabled{opacity:.5;cursor:default}' +
    '.bv-foot{flex:none;padding:0 16px 12px;background:#060A05;font-size:11.5px;line-height:1.45;color:#9DB09A}.bv-foot a{color:#4CB80C;font-weight:600;text-decoration:none}' +
    '#bv-root button:focus-visible,#bv-root input:focus-visible{outline:2px solid #4CB80C;outline-offset:2px}' +
    '@media (max-width:520px){.bv-label{display:none}.bv-orb{width:68px;height:68px}}' +
    '@media (prefers-reduced-motion:reduce){.bv-glow,.bv-spin,.bv-pulse,.bv-hint,.bv-panel,.bv-d{animation:none}}';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function orb(extra, withPulse) {
    var o = el('span', 'bv-orb' + (extra ? ' ' + extra : ''));
    o.appendChild(el('span', 'bv-glow'));
    if (withPulse) o.appendChild(el('span', 'bv-pulse'));
    o.appendChild(el('span', 'bv-spin'));
    var i = document.createElement('img'); i.src = ICON; i.alt = ''; o.appendChild(i);
    return o;
  }
  var SVG_X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var SVG_GO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var root = el('div'); root.id = 'bv-root'; document.body.appendChild(root);
    var hist = [], busy = false, panel = null, log, input, go;

    function launcher() {
      root.textContent = '';
      var b = el('button', 'bv-launch'); b.type = 'button'; b.setAttribute('aria-label', 'Abrir chat con Bottle, tu asistente IA');
      var l = el('span', 'bv-label'); l.appendChild(el('b', '', 'Soy Bottle')); l.appendChild(el('span', '', 'Tu asistente IA. Haceme consultas'));
      b.appendChild(l); b.appendChild(orb('', true));
      b.addEventListener('click', open);
      root.appendChild(b);
    }
    function bubble(role, text) {
      var r = el('div', 'bv-row' + (role === 'u' ? ' u' : '')); var b = el('div', 'bv-b', text || ''); r.appendChild(b); log.appendChild(r); log.scrollTop = log.scrollHeight; return b;
    }
    function typing(b) {
      b.textContent = ''; var w = el('span'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', 'Bottle está escribiendo');
      for (var i = 0; i < 3; i++) w.appendChild(el('span', 'bv-d')); b.appendChild(w);
    }
    function ask(text) {
      var t = String(text || '').trim(); if (!t || busy) return;
      busy = true; go.disabled = true; input.value = '';
      var c = log.querySelector('.bv-chips'); if (c) c.remove();
      bubble('u', t); hist.push({ role: 'user', content: t });
      var b = bubble('b', ''); typing(b);
      function finish(a) { b.textContent = a; hist.push({ role: 'assistant', content: a }); log.scrollTop = log.scrollHeight; busy = false; go.disabled = false; input.focus(); }
      if (!API) { setTimeout(function () { finish(local(t)); }, 350); return; }
      var ctl = new AbortController(); var timer = setTimeout(function () { ctl.abort(); }, 40000);
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-9) }), signal: ctl.signal })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (d) { if (!d || !d.reply) throw new Error('empty'); finish(String(d.reply)); })
        .catch(function () { finish(local(t)); })
        .then(function () { clearTimeout(timer); });
    }
    function open() {
      root.textContent = '';
      panel = el('section', 'bv-panel'); panel.setAttribute('aria-label', 'Chat con Bottle, asistente IA de Botellavirtual');
      var h = el('header', 'bv-head'); h.appendChild(orb('bv-thin', false));
      var t = el('div', 'bv-title'); t.appendChild(el('b', '', 'Bottle')); var sm = el('small'); sm.appendChild(el('i')); sm.appendChild(document.createTextNode('Asistente IA de Botellavirtual')); t.appendChild(sm); h.appendChild(t);
      var x = el('button', 'bv-x'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar chat'); x.innerHTML = SVG_X; x.addEventListener('click', close); h.appendChild(x);
      panel.appendChild(h);
      log = el('div', 'bv-log'); log.setAttribute('aria-live', 'polite'); panel.appendChild(log);
      bubble('b', 'Soy Bottle, tu asistente IA. Haceme consultas.');
      if (!hist.length) { var ch = el('div', 'bv-chips'); QUICK.forEach(function (q) { var c = el('button', 'bv-chip', q); c.type = 'button'; c.addEventListener('click', function () { ask(q); }); ch.appendChild(c); }); log.appendChild(ch); }
      else hist.forEach(function (m) { bubble(m.role === 'user' ? 'u' : 'b', m.content); });
      var f = el('form', 'bv-form'); input = el('input', 'bv-input'); input.type = 'text'; input.placeholder = 'Escribí tu consulta…'; input.maxLength = 400; input.autocomplete = 'off'; input.setAttribute('aria-label', 'Escribí tu consulta');
      go = el('button', 'bv-send'); go.type = 'submit'; go.setAttribute('aria-label', 'Enviar consulta'); go.innerHTML = SVG_GO;
      f.appendChild(input); f.appendChild(go); f.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
      panel.appendChild(f);
      var ft = el('div', 'bv-foot'); ft.appendChild(document.createTextNode('Bottle es una IA y puede equivocarse. ¿Algo puntual? '));
      var a = el('a', '', 'Escribinos por WhatsApp'); a.href = 'https://wa.me/50683937477'; a.target = '_blank'; a.rel = 'noopener'; ft.appendChild(a); ft.appendChild(document.createTextNode('.'));
      panel.appendChild(ft);
      panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      root.appendChild(panel); input.focus();
    }
    function close() { launcher(); var b = root.querySelector('.bv-launch'); if (b) b.focus(); }
    launcher();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
