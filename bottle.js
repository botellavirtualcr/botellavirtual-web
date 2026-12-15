/* Bottle, agente IA de Botellavirtual.
   Si bottle-config.js define BOTTLE_API (URL del servicio con la clave de la API), las consultas
   se responden con IA. Sin esa URL, responde en modo básico con la base de conocimiento. */
(function () {
  'use strict';
  var KB = [
 [
  "¿Quién o qué es Bottle?",
  "Soy Bottle, el asistente IA de Botellavirtual. Respondo con la información que muestra este sitio web y puedo equivocarme.",
  "quien bottle asistente ia agente eres sos robot bot inteligente nombre hola"
 ],
 [
  "¿Qué es Botellavirtual?",
  "Botellavirtual es una tecnología propia de Retornabilidad Digital, desarrollada en Costa Rica. Convierte tus envases retornables en envases virtuales: los devolvés una vez y los usás donde quieras, sin cargarlos y sin complicaciones. Tus envases, en tu bolsillo.",
  "que es botellavirtual plataforma explicame tecnologia propia bolsillo sirve para que hace de que se trata"
 ],
 [
  "¿Qué es la Retornabilidad Digital?",
  "Es la forma en que Botellavirtual conecta a consumidores, comercios y productores: convierte los envases retornables que reciben los comercios en envases virtuales que la persona administra desde su App.",
  "retornabilidad digital significa concepto definicion conecta consumidores supermercados"
 ],
 [
  "¿Qué es un Envase Virtual?",
  "Es el resultado de transformar un Envase Retornable con Botellavirtual. Lo usás en los comercios de la red Botellavirtual, lo enviás a otras personas o lo mantenés en tu cuenta sin fecha de vencimiento.",
  "envase virtual envases virtuales que son significa inventario cuenta"
 ],
 [
  "¿Cómo funciona Botellavirtual?",
  "Son tres pasos. 1) Devolvé tus envases: directamente en el comercio (entregás tus envases retornables e indicás tu número de teléfono o identificación) o en una máquina receptora (introducís tus envases y recibís un tiquete físico). 2) Convertí tus envases en virtuales: en el comercio se acreditan en tu cuenta Botellavirtual; con la máquina, escaneás el tiquete con la App para incorporarlos a tu inventario. 3) Usalos cuando quieras en los comercios de la red, enviálos a otras personas o mantenelos en tu cuenta sin fecha de vencimiento.",
  "como funciona pasos proceso paso a paso tres pasos devolver convertir usar explicame"
 ],
 [
  "¿Cómo y dónde devuelvo mis envases?",
  "Hay dos formas. Directamente en el comercio (supermercado, pulpería o comercio): entregás tus envases retornables e indicás tu número de teléfono, cédula o identificación. O en una máquina receptora: introducís tus envases y recibís un tiquete físico.",
  "donde devuelvo dejo entrego envases devolver servicio al cliente supermercado puleria comercio telefono cedula identificacion"
 ],
 [
  "¿Tengo que usar una máquina receptora?",
  "No necesariamente. Según el sitio podés devolver tus envases directamente en el comercio, indicando tu número de teléfono o identificación, o usar una máquina receptora si el comercio cuenta con una.",
  "tengo que usar maquina obligatorio necesito sin maquina"
 ],
 [
  "¿Qué hago con el tiquete de la máquina?",
  "Cuando devolvés tus envases en una máquina receptora recibís un tiquete físico. Lo escaneás con la App para incorporar los envases a tu inventario de Envases Virtuales.",
  "tiquete ticket escanear escaneo recibo maquina inventario imprime"
 ],
 [
  "¿Cuándo se acreditan mis envases?",
  "Si los devolvés directamente en el comercio, se acreditan en tu cuenta Botellavirtual (el sitio indica que se acreditan automáticamente al devolver). Si usás una máquina receptora, se incorporan a tu inventario cuando escaneás el tiquete con la App.",
  "cuando acreditan acreditados cuanto tarda tiempo inmediato instante automaticamente listos"
 ],
 [
  "¿Dónde puedo usar mis Envases Virtuales?",
  "En los comercios de la red Botellavirtual (comercios adheridos a la red). El sitio no detalla una lista de comercios.",
  "donde usar uso utilizo utilizar usarlos gasto comercios red adheridos supermercados lugares canjear donde uso"
 ],
 [
  "¿Puedo enviar envases a otra persona?",
  "Sí. Podés transferir tus envases virtuales a seres queridos u otras personas, de forma digital y sin moverte de casa. Cada transferencia queda registrada de forma segura y transparente.",
  "enviar mandar transferir regalar otra persona hermano familiar seres queridos amigo compartir"
 ],
 [
  "¿Mis Envases Virtuales vencen?",
  "No. Podés mantenerlos en tu cuenta sin fecha de vencimiento.",
  "vencen vencimiento caducan expiran fecha tiempo limite"
 ],
 [
  "¿Qué es la App de Botellavirtual y qué puedo hacer en ella?",
  "En la App administrás tus Envases Virtuales desde el celular. Tiene menú principal, inventario, tiquete, historial e impacto. Podés usar tus envases en la red de comercios, enviarlos a otras personas y consultar tus devoluciones, usos y envíos.",
  "app aplicacion que ofrece pantallas menu inventario historial funciones celular movil hacer puedo que puedo hacer en la app"
 ],
 [
  "¿Dónde descargo la App?",
  "No tengo esa información confirmada: el sitio no indica dónde ni cuándo descargar la App. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "descargar descargo instalar play store app store link bajar disponible iphone android ios apps tienda celular"
 ],
 [
  "¿Qué beneficios tiene para el consumidor?",
  "Mayor comodidad, acceso a la información desde el móvil, mayor flexibilidad en tus hábitos, experiencia de compra más integrada y nuevas oportunidades de reutilización. Además tus envases quedan listos para usar en la red, se registran de forma transparente y reducís residuos.",
  "beneficios ventajas consumidor comodidad flexibilidad reutilizacion economia circular planeta residuos"
 ],
 [
  "¿Es seguro? ¿Queda registro?",
  "Según el sitio, cada uso queda registrado de forma transparente y cada transferencia queda registrada de forma segura y transparente. Tenés un historial en la App con tus devoluciones, usos y envíos.",
  "seguro seguridad confiable registro transparente confianza proteccion historial"
 ],
 [
  "¿Qué es el historial de la App?",
  "Es un historial permanente de tu aporte: podés consultar cada devolución, uso y envío desde tu celular en la App. Historial completo, transparencia total, confianza siempre.",
  "historial movimientos devoluciones usos envios registro consultar"
 ],
 [
  "¿Cómo mido mi impacto ambiental?",
  "La App calcula el ahorro de agua, energía y materia prima, y la reducción de CO₂ que lográs con cada devolución de envases retornables. Los números que muestra el sitio (por ejemplo 478.80 l de agua, 30.52 kg de materia prima, 26.18 kW de energía y 128 envases) son datos de ejemplo de una cuenta de prueba.",
  "impacto ambiental medir agua energia materia prima co2 carbono huella ahorro planeta ecologico cuidar"
 ],
 [
  "¿Qué son las máquinas receptoras?",
  "Son máquinas que automatizan la recepción, identificación y contabilización de envases retornables en un establecimiento. Reciben los envases, los identifican y contabilizan de forma automática y entregan un tiquete con el resultado de la devolución.",
  "maquinas receptoras que son maquina automatizada recepcion identificacion contabilizacion"
 ],
 [
  "¿Cómo operan las máquinas receptoras?",
  "En cuatro pasos: 1) Reciben los envases retornables que entregan tus clientes. 2) Los identifican y contabilizan: reconocen cada envase y llevan la cuenta de forma automática. 3) Generan un tiquete con el resultado de la devolución. 4) Escaneás el tiquete con la App para agregar los envases a tu cuenta. Del envase al tiquete, en segundos.",
  "operan funcionan maquina pasos cuatro reconoce cuenta tiquete segundos escanear app"
 ],
 [
  "¿Qué envases acepta una máquina receptora?",
  "Según el sitio, las máquinas reciben botellas de cerveza de vidrio de 1 litro y de 350 ml, y envases plásticos retornables de refresco gaseoso de 2.5 L (de productores participantes). El bidón de agua de 18.9 L no lo gestionan las máquinas: se gestiona en la App y se devuelve directamente en los comercios habilitados. Para otros formatos: Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "que envases acepta botellas latas vidrio plastico garrafon tamano tipos marcas recibe maquina acepta latas"
 ],
 [
  "¿Qué ofrece Botellavirtual a los comercios?",
  "Digitalizar la experiencia de los envases retornables y ofrecer una forma más inteligente, cómoda y sostenible de retornar envases. Botellavirtual convierte los envases retornables que reciben tus clientes en envases virtuales, conectando consumidores y supermercados: más libertad para elegir y más oportunidades para tu negocio.",
  "comercios supermercado negocio ofrece beneficios para comercios tienda pulperia"
 ],
 [
  "Soy empresa, ¿cómo me sumo?",
  "Si es un comercio, productor de bebidas o distribuidor, puede solicitar una demostración desde el sitio o escribirnos por WhatsApp (+506 8393 7477) o a contacto@botellavirtual.com, y le contamos cómo integrar Botellavirtual a su empresa.",
  "empresa comercio sumo sumarme unirme contratar demostracion demo quiero llevar negocio implementar solicitar adherirme productor distribuidor soy supermercado supermercados tienda pulperia cadena"
 ],
 [
  "¿Cómo se conectan consumidor, plataforma y comercio?",
  "Es una conexión de tres partes: el consumidor, Botellavirtual (la plataforma) y el comercio. El consumidor devuelve sus envases retornables en el comercio y Botellavirtual los convierte en envases virtuales.",
  "conexion consumidor plataforma comercio tres partes relacion"
 ],
 [
  "¿Tienen API o integración con mi aplicación?",
  "Sí. Botellavirtual puede integrarse con las aplicaciones y plataformas tecnológicas de su empresa, incorporando funcionalidades de Retornabilidad Digital dentro de su propio ecosistema (API e integración). Para conversarlo, escriba a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "api integracion integrar aplicacion sistema software app propia erp pos productores tecnica su app nuestra tecnologia"
 ],
 [
  "¿La recepción es manual o automatizada?",
  "Botellavirtual se adapta al modelo de operación de cada empresa, con una misma tecnología: recepción manual (atención directa en sus establecimientos), recepción automatizada (máquinas receptoras de Envases Retornables) o recepción híbrida (combinación de ambas).",
  "manual automatizada hibrida modelo operacion adapta recepcion"
 ],
 [
  "¿Desde cuándo existe la empresa y cuándo se lanzó Botellavirtual?",
  "Desde 2012 desarrollamos sistemas de recepción de envases en Costa Rica (14 años de experiencia y más de 53 implementaciones, según el sitio). Botellavirtual, nuestra tecnología propia de Retornabilidad Digital, se lanzó en 2019 como resultado de esa experiencia.",
  "desde cuando 2012 2019 anos experiencia empresa fundada creada lanzamiento historia trayectoria implementaciones 53 antiguedad lanzo"
 ],
 [
  "¿Quién creó Botellavirtual?",
  "Botellavirtual fue creada por Paulo Ortiz Mora, creador y titular de la tecnología Botellavirtual, desarrollada en Costa Rica.",
  "quien creo creador creo dueno titular fundador paulo ortiz mora autor inventor"
 ],
 [
  "¿Dónde están ubicados?",
  "Escazú, San José, San Rafael, Costa Rica.",
  "donde ubicados ubicacion direccion oficina sede escazu san jose san rafael"
 ],
 [
  "¿Cómo los contacto?",
  "WhatsApp: +506 8393 7477. Correo: contacto@botellavirtual.com. Ubicación: Escazú, San José, San Rafael, Costa Rica.",
  "contacto contactar telefono whatsapp correo email numero escribir hablar comunicarme llamar"
 ],
 [
  "¿Tienen redes sociales?",
  "Sí: Facebook, Instagram, LinkedIn, TikTok y YouTube. Los enlaces están en el pie de página del sitio.",
  "redes sociales facebook instagram linkedin tiktok youtube redes"
 ],
 [
  "¿Quiénes pueden usar Botellavirtual?",
  "Consumidores (con la App), comercios y supermercados (recepción manual, automatizada o híbrida, y API e integración) y productores.",
  "quienes pueden usar para quien consumidores productores comercios publico"
 ],
 [
  "¿Cuánto cuesta o cuánto vale un envase?",
  "No tengo esa información confirmada: el sitio no publica precios ni valores. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "cuanto cuesta precio costo vale valor tarifa pagar pagan pago paga botella botellas cobran comision deposito dinero cuanto cuesta"
 ],
 [
  "¿Dónde se desarrolló Botellavirtual?",
  "Botellavirtual es tecnología propia de Retornabilidad Digital, hecha y desarrollada en Costa Rica.",
  "hecho hecha desarrollo desarrollada nacional origen tica costarricense"
 ],
 [
  "¿Cuáles son los derechos de autor y la propiedad intelectual?",
  "Botellavirtual está protegida por la legislación aplicable en materia de derechos de autor y propiedad intelectual: © 2019–2026 Paulo Ortiz Mora – Botellavirtual, todos los derechos reservados. Está prohibida su reproducción, copia, modificación, ingeniería inversa, extracción sistemática de contenidos con herramientas automatizadas o IA, y la apropiación o uso no autorizado de sus desarrollos, salvo autorización previa, expresa y por escrito. El detalle está en la página Propiedad intelectual del pie de página. Para autorizaciones o licenciamiento: contacto@botellavirtual.com.",
  "propiedad intelectual derechos de autor copyright legal licencia reproducir copiar prohibido secretos ingenieria inversa marca registrada reservados"
 ],
 [
  "¿Me pueden dar el código o la arquitectura de Botellavirtual?",
  "No. El código, la arquitectura y los desarrollos de Botellavirtual están protegidos por propiedad intelectual y la información que se comparte no implica cesión de derechos ni licencia. Para autorizaciones o licenciamiento: contacto@botellavirtual.com.",
  "codigo fuente arquitectura algoritmo copiar clonar replicar tecnologia secreto"
 ],
 [
  "¿Qué trayectoria tiene Botellavirtual?",
  "Desde 2012 desarrollamos e implementamos sistemas automatizados de recepción de envases en Costa Rica, con más de 53 implementaciones, 14 años de experiencia y reconocimiento a la innovación (Cámara de Industrias de Costa Rica, 2012). Los conocimientos y la experiencia adquiridos durante esos años nos permitieron desarrollar y lanzar, en 2019, Botellavirtual, nuestra propia tecnología de Retornabilidad Digital.",
  "trayectoria experiencia años implementaciones 53 2012 2019 historia reconocimiento camara industrias nació origen empresa"
 ],
 [
  "¿Qué modalidades de recepción ofrecen?",
  "Tres modalidades, con una misma tecnología: recepción manual (incorporar la Retornabilidad Digital mediante la atención directa en sus establecimientos), recepción automatizada (integrar máquinas receptoras de Envases Retornables a su operación comercial) y recepción híbrida (combinar ambas modalidades).",
  "modalidades modalidad recepcion manual automatizada hibrida adapta operacion negocio"
 ],
 [
  "¿Qué envases se pueden devolver?",
  "Según el sitio: botella de cerveza de vidrio de 1 litro, botella de cerveza de vidrio de 350 ml, envase plástico retornable de refresco gaseoso de 2.5 L (de productores participantes) y bidón plástico de agua de 18.9 L. Las máquinas receptoras reciben los tres primeros; el bidón de 18.9 L no lo gestionan las máquinas: se gestiona en la App y se devuelve directamente en los comercios habilitados.",
  "envases compatibles aceptan acepta reciben recibe botella botellas cerveza vidrio litro 350 refresco gaseoso plastico bidon agua 18.9 tipos cuales que puedo usar utilizar devolver sirven valen funcionan formatos lista permitidos admiten"
 ],
 [
  "¿Venden o alquilan las máquinas?",
  "Sí: ofrecemos venta de máquinas (adquisición de equipos para su operación) y alquiler de máquinas (una modalidad flexible de implementación), para supermercados, comercios, productores y distribuidores de bebidas. Puede pedir una propuesta comercial desde el sitio o escribiendo a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "venta alquiler alquilar alquilan alquilo maquinas comprar rentar adquirir propuesta comercial equipos precio supermercados"
 ],
 [
  "¿A qué empresas está dirigida Botellavirtual?",
  "A comercios (supermercados, cadenas comerciales, tiendas de conveniencia y pulperías), productores de bebidas (cervecerías, embotelladoras) y distribuidores (distribución y logística de bebidas). Una tecnología para diferentes necesidades.",
  "segmentos empresas dirigida comercios productores distribuidores supermercados cervecerias embotelladoras pulperias logistica clientes"
 ],
 [
  "¿Qué beneficios ofrece a las empresas?",
  "Gestión digital de envases, mejor experiencia del consumidor, información para la toma de decisiones (indicadores y reportes), integración tecnológica con sistemas y aplicaciones empresariales, flexibilidad operativa (recepción manual, automatizada o híbrida) y economía circular.",
  "beneficios empresas oportunidades negocio ventajas gestion digital indicadores reportes economia circular flexibilidad"
 ],
 [
  "¿Funciona fuera de Costa Rica?",
  "Botellavirtual es tecnología costarricense con visión internacional: está diseñada para adaptarse a diferentes mercados, formatos de Envases Retornables y necesidades comerciales. Trabajamos con empresas interesadas en incorporar la Retornabilidad Digital a sus operaciones nacionales e internacionales.",
  "internacional exterior fuera mercados paises extranjero costarricense alcance"
 ],
 [
  "¿Qué ofrece Botellavirtual a las empresas en general?",
  "Transformamos la gestión de los Envases Retornables: Botellavirtual conecta comercios, productores, distribuidores y consumidores dentro de un mismo ecosistema, digitaliza la gestión de los envases y se adapta a las necesidades de cada operación comercial. Puede solicitar una demostración desde el sitio.",
  "soluciones empresariales ecosistema gestion envases retornables empresa transformamos conecta adapta demostracion ofrece empresas"
 ],
 [
  "Soy productor de bebidas, ¿me sirve Botellavirtual?",
  "Sí: el sitio incluye a cervecerías, embotelladoras y productores de bebidas, con la incorporación de sus propios formatos de Envases Retornables al ecosistema digital. Para conversar su caso, escriba a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "productor productores bebidas cerveceria embotelladora formatos propios envases ecosistema fabricante marca cervecera"
 ],
 [
  "Soy distribuidor, ¿me sirve Botellavirtual?",
  "Sí: el sitio incluye a empresas de distribución y logística de bebidas, con herramientas digitales para la gestión, control y trazabilidad de envases. Para conversar su caso, escriba a contacto@botellavirtual.com o al WhatsApp +506 8393 7477.",
  "distribuidor distribuidores distribucion logistica trazabilidad control bebidas camiones"
 ],
 [
  "¿Hay un video de cómo funciona?",
  "Sí. En la página Automatización (máquinas receptoras) hay una sección «En acción» con un video: «Devolver tus envases puede ser así de fácil. Desde 2012, innovando en la recepción de envases. Tecnología y experiencia hechas en Costa Rica.»",
  "video ver mostrar demostracion en accion funciona imagen video"
 ],
 [
  "¿Qué secciones tiene el sitio?",
  "Inicio, La App, Automatización (máquinas receptoras), Empresas (soluciones para comercios, productores y distribuidores), Impacto, Blog y Contacto. En el pie de página están Propiedad intelectual y los enlaces a redes sociales.",
  "secciones paginas menu sitio navegar apartados informacion donde encuentro secciones"
 ],
 [
  "¿Tienen un blog?",
  "Sí. El sitio tiene un Blog de Envases Retornables, con contenido sobre envases retornables, envases virtuales y retornabilidad digital. Lo encontrás en botellavirtual.com/blog. Todavía no tengo el detalle de sus artículos.",
  "blog articulos noticias publicaciones leer contenido envases retornables aprender blog"
 ],
 [
  "¿Qué página es para empresas y cuál para máquinas?",
  "Empresas reúne las soluciones empresariales (segmentos, beneficios, integración e implementación). Automatización explica las máquinas receptoras: cómo operan, qué envases reciben y la venta o alquiler de equipos.",
  "diferencia empresas automatizacion paginas maquinas comercios cual donde"
 ],
 [
  "¿Qué envases puedo gestionar en la App?",
  "En la App podés acumular, utilizar y transferir tus Envases Virtuales de estos formatos, según los productores participantes y los comercios habilitados de la red: cerveza de vidrio de 1 litro, cerveza de vidrio de 350 ml, refresco gaseoso plástico retornable de 2.5 L (de productores participantes) y bidón de agua de 18.9 L. El bidón se gestiona en la App y se devuelve directamente en los comercios habilitados.",
  "envases gestionar app formatos acumular utilizar transferir cuales que puedo manejar cerveza refresco bidon agua virtuales productores participantes"
 ]
];
  var API = (window.BOTTLE_CONFIG && window.BOTTLE_CONFIG.apiUrl) || '';
  var ICON = 'assets/c463c7d87ae772631f2966cfd5c6056b.png';
  var QUICK = ["¿Qué es Botellavirtual?", "¿Cómo funciona?", "¿Puedo enviar envases a otra persona?", "¿Cómo mido mi impacto?", "Soy empresa, ¿cómo me sumo?"];
  var WA = "No tengo esa información confirmada. Podés consultar al equipo de Botellavirtual en contacto@botellavirtual.com o WhatsApp +506 8393-7477.";

/*RANK-START*/
var BV_STOP = new Set('quien quienes de la el los las un una unos unas y o en a al del que es son se me mi mis tu tus te lo le les por para con sin como cual cuales hay puedo puede pueden quiero quisiera hacer tengo tenes sobre mas muy ya si no esta este esto eso estan ser tiene tienen cuanto cuantos cuantas donde cuando queda quedan'.split(' '));
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function bvStem(w) { if (w === 'apps') return 'app'; return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }
function bvTok(s) { return norm(s).split(/[^a-z0-9.]+/).filter(function (w) { return w && !BV_STOP.has(w); }).map(bvStem); }
var BV_IDX = [], BV_IDF = {}, BV_GEN = new Set(['funciona', 'funcionan', 'paso', 'pasos', 'usar', 'uso', 'ofrece', 'ofrecen']);
function bvBuild(kb) {
  var df = {};
  BV_IDX = kb.map(function (e) { return { e: e, kw: new Set(bvTok(e[2] + ' ' + e[0])) }; });
  BV_IDX.forEach(function (x) { x.kw.forEach(function (w) { df[w] = (df[w] || 0) + 1; }); });
  BV_IDF = {}; Object.keys(df).forEach(function (w) { BV_IDF[w] = Math.log(1 + BV_IDX.length / df[w]); });
}
/* Búsqueda: coincidencia exacta ponderada por rareza (con tope), más peso si la palabra está en la pregunta del tema,
   más coincidencia por raíz (prefijo). Un tema solo es "aceptable" si coinciden al menos 2 palabras de la consulta
   o si la única palabra útil de la consulta coincide. */
/* Intenciones frecuentes: "qué/cuáles envases..." pregunta por los envases compatibles, aunque lleve el verbo "usar". */
function bvExpand(q) {
  var n = norm(q);
  if (/\b(que|cuales|cual|con que)\s+(\w+\s+){0,2}(envases|botellas|bidones|tamanos|formatos|marcas|latas)\b/.test(n) && !/\b(donde|comercios?|lugares)\b/.test(n)) return q + ' compatibles aceptan';
  return q;
}
function bvRank(q, k) {
  var t = bvTok(bvExpand(q)), out = [];
  BV_IDX.forEach(function (x) {
    var s = 0, hits = 0, tt = x.tt || (x.tt = new Set(bvTok(x.e[0]))), tm = 0;
    t.forEach(function (w) {
      var big = (w.length > 3 || w === 'app' || w === 'api') ? 1 : 0.5, idf = Math.min(BV_IDF[w] || 1, 2);
      if (x.kw.has(w)) { s += idf * big * (tt.has(w) ? 1.5 : 1); hits++; if (tt.has(w) && !BV_GEN.has(w)) tm++; return; }
      if (w.length >= 5) {
        var hit = false;
        x.kw.forEach(function (v) { if (!hit && v.length >= 5 && (v.indexOf(w) === 0 || w.indexOf(v) === 0)) hit = true; });
        if (hit) { s += 0.5 * Math.min(BV_IDF[w] || 1.2, 2); hits++; }
      }
    });
    if (tm && tt.size) s += 1.2 * tm / tt.size;
    if (s > 0) out.push({ s: s, e: x.e, ok: (hits >= 2 && s >= 1.6) || (t.length > 0 && hits === t.length && s >= 0.6) || (tm >= 1 && s >= 2.4) });
  });
  out.sort(function (a, b) { return b.s - a.s; });
  return out.slice(0, k || 4);
}
/*RANK-END*/
bvBuild(KB);
  var GREET = /^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|saludos)\b/, THANKS = /^(gracias|muchas gracias|mil gracias|ok gracias|perfecto gracias)/;
  /* Busca la respuesta y los temas relacionados. kind 'chat' = saludo o agradecimiento (sin consulta al sitio). */
  function lookup(q) {
    var n = norm(q).trim();
    if (GREET.test(n) && n.split(/\s+/).length < 4) return { kind: 'chat', reply: 'Hola, soy Bottle, tu asistente IA. Contame, ¿qué querés saber sobre Botellavirtual?' };
    if (THANKS.test(n)) return { kind: 'chat', reply: 'Con gusto. Si te queda otra duda, acá estoy.' };
    var r = bvRank(q, 4);
    var rel = r.filter(function (x, i) { return i > 0 && x.s >= 1.6; }).slice(0, 2).map(function (x) { return x.e[0]; });
    if (r.length && r[0].ok) return { kind: 'kb', reply: r[0].e[1], topic: r[0].e[0], related: rel };
    return { kind: 'none', reply: WA, related: rel };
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
    '.bv-steps{display:flex;flex-direction:column;gap:7px;font-size:13px;line-height:1.35;color:#A9BCA6}' +
    '.bv-st{display:flex;align-items:flex-start;gap:8px;animation:bvin .2s ease-out both}.bv-st i{width:14px;height:18px;flex:none;display:inline-flex;align-items:center;justify-content:center;font-style:normal}' +
    '.bv-st.cur i::before{content:"";width:10px;height:10px;border-radius:50%;border:2px solid rgba(76,184,12,.3);border-top-color:#4CB80C;animation:bvspin .8s linear infinite}' +
    '.bv-st.done{color:#7E947B}.bv-st.done i::before{content:"\\2713";color:#4CB80C;font-size:12px;font-weight:700}' +
    '.bv-src{margin-top:9px;padding-top:8px;border-top:1px solid rgba(255,255,255,.09);font-size:12px;line-height:1.4;color:#8FA38C}' +
    '.bv-rel{padding-top:2px;font-size:12px;color:#8FA38C}' +
    '.bv-chips{display:flex;flex-wrap:wrap;gap:8px;padding-top:4px}' +
    '.bv-chip{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(76,184,12,.5);background:rgba(76,184,12,.07);color:#D9F2C7;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer;text-align:left}.bv-chip:hover{background:rgba(76,184,12,.16)}' +
    '.bv-form{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:1px solid rgba(255,255,255,.08);background:#060A05}' +
    '.bv-input{flex:1;min-width:0;height:48px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#F4F7F2;font:400 15px Inter,system-ui,sans-serif}.bv-input::placeholder{color:#8FA38C}' +
    '.bv-send{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:#4CB80C;color:#031004;cursor:pointer;display:flex;align-items:center;justify-content:center}.bv-send:disabled{opacity:.5;cursor:default}' +
    '.bv-foot{flex:none;padding:0 16px 12px;background:#060A05;font-size:11.5px;line-height:1.45;color:#9DB09A}.bv-foot a{color:#4CB80C;font-weight:600;text-decoration:none}' +
    '#bv-root button:focus-visible,#bv-root input:focus-visible{outline:2px solid #4CB80C;outline-offset:2px}' +
    '@media (max-width:520px){.bv-chips{display:none}.bv-chips.bv-keep{display:flex}.bv-label{padding:9px 30px 9px 14px;max-width:calc(100vw - 110px)}.bv-label b{font-size:14px}.bv-label span{font-size:12px;line-height:1.25}.bv-orb{width:68px;height:68px}}' +
    '@media (prefers-reduced-motion:reduce){.bv-glow,.bv-spin,.bv-pulse,.bv-hint,.bv-panel,.bv-d,.bv-st,.bv-st.cur i::before{animation:none}}';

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
    function steps(b, labels) {
      var box = el('div', 'bv-steps'); box.setAttribute('aria-hidden', 'true'); b.textContent = ''; b.appendChild(box);
      b.setAttribute('aria-label', 'Bottle está consultando la información del sitio'); b.setAttribute('role', 'status');
      var i = -1, timer = null, rows = [];
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function next() {
        if (rows.length) { rows[rows.length - 1].className = 'bv-st done'; }
        if (i + 1 >= labels.length) return;
        i++; var r = el('div', 'bv-st cur'); r.appendChild(el('i')); r.appendChild(el('span', '', labels[i])); box.appendChild(r); rows.push(r); log.scrollTop = log.scrollHeight;
      }
      next();
      if (!reduce) timer = setInterval(next, 560);
      return { stop: function () { clearInterval(timer); }, count: labels.length, delay: reduce ? 400 : 560 };
    }
    function related(list) {
      if (!list || !list.length) return;
      var w = el('div', 'bv-chips bv-keep'); w.appendChild(el('div', 'bv-rel', 'Te puede interesar:'));
      list.forEach(function (q) { var c = el('button', 'bv-chip', q); c.type = 'button'; c.addEventListener('click', function () { ask(q); }); w.appendChild(c); });
      log.appendChild(w); log.scrollTop = log.scrollHeight;
    }
    function ask(text) {
      var t = String(text || '').trim(); if (!t || busy) return;
      busy = true; go.disabled = true; input.value = '';
      log.querySelectorAll('.bv-chips').forEach(function (c) { c.remove(); });
      bubble('u', t); hist.push({ role: 'user', content: t });
      var b = bubble('b', ''), info = lookup(t), st = null, started = Date.now();
      function finish(a, caption, rel) {
        if (st) st.stop();
        b.textContent = a; b.removeAttribute('role'); b.removeAttribute('aria-label');
        if (caption) b.appendChild(el('div', 'bv-src', caption));
        hist.push({ role: 'assistant', content: a }); related(rel);
        log.scrollTop = log.scrollHeight; busy = false; go.disabled = false; input.focus();
      }
      function localDone() {
        var cap = info.kind === 'kb' ? 'Consultado en el sitio: «' + info.topic + '»' : (info.kind === 'none' ? 'No encontré esto en la información del sitio.' : '');
        finish(info.reply, cap, info.kind === 'chat' ? null : info.related);
      }
      if (info.kind === 'chat' && !API) { typing(b); setTimeout(localDone, 350); return; }
      var labels = ['Entendiendo tu pregunta…', 'Consultando la información del sitio…'];
      if (!API) labels.push(info.kind === 'kb' ? 'Revisando: «' + info.topic + '»' : 'Buscando en las secciones del sitio…');
      else labels.push('Revisando las secciones relacionadas…');
      labels.push('Preparando la respuesta…');
      st = steps(b, labels);
      if (!API) { setTimeout(localDone, st.delay * (st.count - 1) + 450); return; }
      var ctl = new AbortController(); var timer = setTimeout(function () { ctl.abort(); }, 40000);
      function wait(fn) { var left = Math.max(0, st.delay * 2 + 300 - (Date.now() - started)); setTimeout(fn, left); }
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-9) }), signal: ctl.signal })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (d) { if (!d || !d.reply) throw new Error('empty'); wait(function () { finish(String(d.reply), 'Consultado en el sitio web de Botellavirtual', info.related); }); })
        .catch(function () { wait(localDone); })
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
