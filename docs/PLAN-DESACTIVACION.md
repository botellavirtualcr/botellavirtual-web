# Plan de desactivación (PREPARADO, NO EJECUTADO; esperar autorización de Botellavirtual)

Nada de esto toca los repositorios, Workers Builds ni los despliegues automáticos desde GitHub.

## Antes de ejecutar (condiciones)
1. Search Console con la propiedad de dominio verificada y el sitemap `https://botellavirtual.com/sitemap.xml` enviado y leído.
2. Al menos 2 semanas con el dominio oficial estable (sin errores 5xx, correo funcionando, GA4 recibiendo visitas).
3. Revisar en Search Console que no haya páginas indexadas bajo `botellavirtualcr.github.io` o `*.workers.dev`.

## A. GitHub Pages (botellavirtualcr.github.io/botellavirtual-web)
- Dónde: repositorio > Settings > Pages > "Unpublish site" (o `gh api -X DELETE repos/botellavirtualcr/botellavirtual-web/pages`).
- Efecto: solo deja de servirse la copia vieja. El repositorio, la rama `main` y Workers Builds siguen igual.
- Reversible: Settings > Pages > elegir rama `main` / carpeta raíz y guardar.
- Pendiente asociado (repositorio privado `bottle-api-privado`): quitar `https://botellavirtualcr.github.io` de `ALLOWED_ORIGINS` en `src/worker.js`.

## B. Dirección temporal `botellavirtual-web.botellavirtual.workers.dev`
- Cambio en `wrangler.jsonc` del sitio: `"workers_dev": false` y `"preview_urls": false`; commit y push (se despliega solo).
- Los dominios `botellavirtual.com` y `www.botellavirtual.com` son Custom Domains del Worker y no dependen de workers.dev.
- NO desactivar workers.dev del Worker `bottle-api`: `bottle-config.js` usa `https://bottle-api.botellavirtual.workers.dev/`.
- Pendiente asociado: quitar `https://botellavirtual-web.botellavirtual.workers.dev` de `ALLOWED_ORIGINS` de `bottle-api`.
- Reversible: volver a `true` y push.

## C. Después de ejecutar
Repetir: redirecciones (`scripts/verify-redirects.mjs` corre en cada build), PageSpeed, cabeceras, prueba de Bottle y revisión de errores en Search Console.

## D. Redirecciones permanentes
Las 32 reglas 301 del sitio anterior están en `scripts/legacy-redirects.json` y `scripts/verify-redirects.mjs` las exige en cada build: si alguien las borra o cambia, el despliegue falla y no se publica.
