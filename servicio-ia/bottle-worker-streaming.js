const ALLOWED_ORIGINS = ["https://botellavirtual.com", "https://www.botellavirtual.com", "https://botellavirtualcr.github.io"];
const MAX_TURNS = 10, MAX_CHARS = 1500, MAX_ROUNDS = 4;
const RL_MAX = 15, RL_WINDOW_MS = 10 * 60 * 1000;
const RL_HITS = new Map();
const DEFAULT_KB_URL = "https://botellavirtualcr.github.io/botellavirtual-web/bottle-kb.json?v=2";
let KBC = null, KBT = 0;
async function loadKB(env) {
  if (KBC && Date.now() - KBT < 600000) return true;
  try {
    const r = await fetch(env.KB_URL || DEFAULT_KB_URL, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (r.ok) { const d = await r.json(); const kb = Array.isArray(d) ? d : d && d.kb; if (Array.isArray(kb) && kb.length) { KBC = kb; KBT = Date.now(); bvBuild(KBC); if (d && typeof d.system === "string" && d.system.length > 200) SYSTEM = d.system; } }
  } catch (e) {}
  return !!KBC;
}
async function limited(req, env) {
  const ip = req.headers.get("CF-Connecting-IP") || "anon";
  if (env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === "function") {
    try { const r = await env.RATE_LIMITER.limit({ key: ip }); if (!r.success) return true; } catch (e) {}
  }
  const now = Date.now();
  if (RL_HITS.size > 5000) { for (const [k, v] of RL_HITS) if (now - v.t > RL_WINDOW_MS) RL_HITS.delete(k); }
  const h = RL_HITS.get(ip);
  if (!h || now - h.t > RL_WINDOW_MS) { RL_HITS.set(ip, { t: now, n: 1 }); return false; }
  h.n++;
  return h.n > RL_MAX;
}
let SYSTEM = "Sos Bottle, asistente IA de Botellavirtual. Usá solo la herramienta buscar_info y respondé solo con lo que devuelva.";
var BV_STOP = new Set('quien quienes de la el los las un una unos unas y o en a al del que es son se me mi mis tu tus te lo le les por para con sin como cual cuales hay puedo puede pueden quiero quisiera hacer tengo tenes sobre mas muy ya si no esta este esto eso estan ser tiene tienen cuanto cuantos cuantas donde cuando queda quedan'.split(' '));
function bvNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function bvStem(w) { if (w === 'apps') return 'app'; return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }
function bvTok(s) { return bvNorm(s).split(/[^a-z0-9.]+/).filter(function (w) { return w && !BV_STOP.has(w); }).map(bvStem); }
var BV_IDX = [], BV_IDF = {}, BV_GEN = new Set(['funciona', 'funcionan', 'paso', 'pasos', 'usar', 'uso', 'ofrece', 'ofrecen']);
function bvBuild(kb) {
  var df = {};
  BV_IDX = kb.map(function (e) { return { e: e, kw: new Set(bvTok(e[2] + ' ' + e[0])) }; });
  BV_IDX.forEach(function (x) { x.kw.forEach(function (w) { df[w] = (df[w] || 0) + 1; }); });
  BV_IDF = {}; Object.keys(df).forEach(function (w) { BV_IDF[w] = Math.log(1 + BV_IDX.length / df[w]); });
}
function bvExpand(q) {
  var n = bvNorm(q);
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
function search(q, k = 4) {
  return bvRank(q, k).filter((x) => x.s >= 1).map((x) => ({ pregunta: x.e[0], respuesta: x.e[1] }));
}
const TOOLS = [
  { name: "buscar_info", description: "Busca en la base de conocimiento oficial de Botellavirtual (sitio web y preguntas frecuentes). Devuelve hasta 4 entradas. Usála antes de responder cualquier consulta.",
    input_schema: { type: "object", properties: { consulta: { type: "string", description: "Palabras clave de lo que se quiere saber" } }, required: ["consulta"] } },
  { name: "contacto", description: "Datos oficiales de contacto de Botellavirtual.", input_schema: { type: "object", properties: {} } },
];
function runTool(name, input) {
  if (name === "buscar_info") {
    const r = search(String(input.consulta || ""));
    return r.length ? r : "Sin resultados. Probá con otras palabras o indicá que ese dato no está en la base.";
  }
  if (name === "contacto") return { whatsapp: "+506 8393 7477", correo: "contacto@botellavirtual.com", ubicacion: "Escazú, San José, San Rafael, Costa Rica" };
  return "Herramienta desconocida";
}
const cors = (origin) => ({
  "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin",
});
const json = (body, status, origin) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(origin) } });
const MODEL_DEFAULT = "claude-haiku-5-5", MAX_OUT = 2000;
function upstream(env, system, messages, stream) {
  return fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: env.MODEL || MODEL_DEFAULT, max_tokens: MAX_OUT, system, tools: TOOLS, messages, stream: !!stream }),
  });
}
/* Lee un flujo SSE de Anthropic. Reenvía el texto a medida que llega (onText) y devuelve { content, stop }. */
async function readRound(res, onText, onToolStart) {
  const reader = res.body.getReader(), dec = new TextDecoder();
  const blocks = [], json = {};
  let buf = "", stop = null;
  const handle = (ev) => {
    if (ev.type === "content_block_start") {
      const b = Object.assign({}, ev.content_block); blocks[ev.index] = b;
      if (b.type === "tool_use") { json[ev.index] = ""; onToolStart(); }
    } else if (ev.type === "content_block_delta") {
      const b = blocks[ev.index], d = ev.delta; if (!b) return;
      if (d.type === "text_delta") { b.text = (b.text || "") + d.text; onText(d.text); }
      else if (d.type === "input_json_delta") json[ev.index] += d.partial_json;
      else if (d.type === "thinking_delta") b.thinking = (b.thinking || "") + d.thinking;
      else if (d.type === "signature_delta") b.signature = d.signature;
    } else if (ev.type === "content_block_stop") {
      const b = blocks[ev.index];
      if (b && b.type === "tool_use") { try { b.input = json[ev.index] ? JSON.parse(json[ev.index]) : {}; } catch (e) { b.input = {}; } }
    } else if (ev.type === "message_delta") { if (ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason; }
    else if (ev.type === "error") throw new Error("upstream_stream_error");
  };
  for (;;) {
    const { value, done } = await reader.read();
    if (value) buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n\n")) >= 0) {
      const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
      const line = chunk.split("\n").find((l) => l.startsWith("data:"));
      if (!line) continue;
      let ev; try { ev = JSON.parse(line.slice(5).trim()); } catch (e) { continue; }
      handle(ev);
    }
    if (done) break;
  }
  return { content: blocks.filter(Boolean), stop };
}
export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405, origin);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "origin_not_allowed" }, 403, origin);
    if (await limited(req, env)) return json({ error: "rate_limited" }, 429, origin);
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400, origin); }
    const input = Array.isArray(body.messages) ? body.messages.slice(-MAX_TURNS) : [];
    const messages = input
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") return json({ error: "bad_messages" }, 400, origin);
    while (messages[0].role !== "user") messages.shift();
    if (!(await loadKB(env))) return json({ error: "kb_unavailable" }, 502, origin);

    if (body.stream === true) {
      /* Streaming real: se pide la primera ronda antes de responder, para devolver un error normal si falla. */
      let res = await upstream(env, SYSTEM, messages, true);
      if (!res.ok || !res.body) return json({ error: "upstream_error" }, 502, origin);
      const ts = new TransformStream(), w = ts.writable.getWriter(), enc = new TextEncoder();
      const send = (o) => w.write(enc.encode("data: " + JSON.stringify(o) + "\n\n"));
      (async () => {
        let sent = false;
        try {
          for (let round = 0; round < MAX_ROUNDS; round++) {
            const r = await readRound(res,
              (t) => { sent = true; send({ t }); },
              () => { if (sent) { sent = false; send({ reset: true }); } });
            if (r.stop !== "tool_use") { await send({ done: true, stop: r.stop }); return; }
            messages.push({ role: "assistant", content: r.content });
            messages.push({ role: "user", content: r.content.filter((b) => b.type === "tool_use").map((b) => ({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(runTool(b.name, b.input || {})) })) });
            res = await upstream(env, SYSTEM, messages, true);
            if (!res.ok || !res.body) throw new Error("upstream_error");
          }
          await send({ done: true, stop: "rounds" });
        } catch (e) {
          try { await send({ error: true }); } catch (_) {}
        } finally { try { await w.close(); } catch (_) {} }
      })();
      return new Response(ts.readable, { status: 200, headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no", ...cors(origin) } });
    }

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const res = await upstream(env, SYSTEM, messages, false);
      if (!res.ok) return json({ error: "upstream_error" }, 502, origin);
      const data = await res.json();
      if (data.stop_reason !== "tool_use") {
        const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
        return json({ reply: text || "No pude armar la respuesta. Escribínos por WhatsApp al +506 8393 7477." }, 200, origin);
      }
      messages.push({ role: "assistant", content: data.content });
      messages.push({ role: "user", content: data.content.filter((b) => b.type === "tool_use").map((b) => ({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(runTool(b.name, b.input || {})) })) });
    }
    return json({ reply: "No pude completar la consulta. Escribínos por WhatsApp al +506 8393 7477." }, 200, origin);
  },
};
