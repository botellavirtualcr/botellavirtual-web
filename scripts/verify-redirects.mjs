// Guardia: las redirecciones 301 del sitio anterior son PERMANENTES.
// Falla (y por tanto el despliegue no se publica) si falta alguna, cambia su destino o su código,
// si hay reglas duplicadas, o si el destino ya no existe.
import fs from "node:fs";
import path from "node:path";
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const manifiesto = JSON.parse(fs.readFileSync(path.join(RAIZ, "scripts/legacy-redirects.json"), "utf8")).reglas;
const actuales = new Map(); const errores = [];
for (const l of fs.readFileSync(path.join(RAIZ, "_redirects"), "utf8").split("\n")) {
  const t = l.trim(); if (!t || t.startsWith("#")) continue;
  const [de, a, st] = t.split(/\s+/);
  if (actuales.has(de)) errores.push("regla duplicada (rompe el despliegue en Cloudflare): " + de);
  actuales.set(de, { a, st: Number(st) });
}
for (const r of manifiesto) {
  const x = actuales.get(r.from);
  if (!x) errores.push("falta la redirección permanente: " + r.from);
  else if (x.a !== r.to || x.st !== r.status) errores.push(`cambió ${r.from}: ${x.a} ${x.st} (debe ser ${r.to} ${r.status})`);
  const dest = r.to === "/" ? "index.html" : r.to.replace(/^\//, "");
  if (!fs.existsSync(path.join(RAIZ, dest))) errores.push(`el destino ya no existe: ${r.to} (origen ${r.from})`);
}
if (errores.length) { console.error("REDIRECCIONES PERMANENTES: " + errores.length + " problema(s)\n- " + errores.join("\n- ")); process.exit(1); }
console.log(`redirecciones permanentes OK: ${manifiesto.length} reglas 301 verificadas`);
