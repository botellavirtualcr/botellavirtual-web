// Arma dist/ con SOLO los archivos públicos del sitio (lista de permitidos).
// Cloudflare publica únicamente dist/: lo que no está en esta lista nunca llega a Internet.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIST = path.join(RAIZ, "dist");
const ARCHIVOS_RAIZ = /^(?:[a-z0-9-]+\.html|bottle\.js|bottle-config\.js|site\.js|analytics\.js|robots\.txt|sitemap\.xml|_headers|_redirects)$/;
const CARPETAS = { assets: /\.(?:jpe?g|png|webp|gif|svg|ico|mp4)$/i, fonts: /\.woff2$/i };

execFileSync(process.execPath, [path.join(RAIZ, "scripts/verify-redirects.mjs")], { stdio: "inherit" });
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
let n = 0; const omitidos = [];
for (const f of fs.readdirSync(RAIZ, { withFileTypes: true })) {
  if (f.isFile() && ARCHIVOS_RAIZ.test(f.name)) { fs.copyFileSync(path.join(RAIZ, f.name), path.join(DIST, f.name)); n++; }
}
for (const [dir, ok] of Object.entries(CARPETAS)) {
  const src = path.join(RAIZ, dir); if (!fs.existsSync(src)) continue;
  fs.mkdirSync(path.join(DIST, dir), { recursive: true });
  for (const f of fs.readdirSync(src, { withFileTypes: true })) {
    if (f.isFile() && ok.test(f.name) && !f.name.startsWith(".")) { fs.copyFileSync(path.join(src, f.name), path.join(DIST, dir, f.name)); n++; }
    else omitidos.push(dir + "/" + f.name);
  }
}
for (const req of ["index.html", "404.html", "_headers", "_redirects", "robots.txt", "sitemap.xml"]) {
  if (!fs.existsSync(path.join(DIST, req))) { console.error("FALTA en dist/: " + req); process.exit(1); }
}
console.log(`dist/ listo: ${n} archivos públicos` + (omitidos.length ? ` (omitidos por la lista: ${omitidos.join(", ")})` : ""));
