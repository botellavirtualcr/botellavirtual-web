# Botellavirtual, sitio web

Sitio estático de Botellavirtual (retornabilidad digital, Costa Rica). Páginas: Inicio, La App, Máquinas, Comercios, Impacto y Contacto, con el chat de Bottle, el asistente IA.

## Estructura
- `index.html`, `la-app.html`, `maquinas.html`, `comercios.html`, `impacto.html`, `contacto.html`
- `assets/` imágenes, logo y video
- `bottle.js` chat de Bottle (botón flotante). `bottle-config.js` guarda la dirección del servicio de IA.
- `servicio-ia/bottle-worker.js` servicio que guarda la clave de la API y responde con IA. Se publica aparte, la clave nunca va en este repositorio.

## Bottle
Mientras `bottle-config.js` tenga `apiUrl: ''`, Bottle responde en modo básico con la información del sitio y del PDF de preguntas frecuentes. Al publicar el servicio de `servicio-ia/` y pegar su dirección en `apiUrl`, responde con IA (siempre con base en esa información). La base de conocimiento está en `bottle.js` y en `bottle-worker.js`; si cambia, se actualiza en ambos.

## Ver el sitio
Abrir `index.html`, o con un servidor local: `python3 -m http.server`.


## Publicación en Cloudflare (Workers + Static Assets)
- `wrangler.jsonc`: configuración del Worker `botellavirtual-web` que sirve este mismo contenido como archivos estáticos (plan gratuito).
- `src/worker.js`: pide a los buscadores no indexar cualquier dirección `*.workers.dev` (pruebas) y sirve `index.html` en la raíz. En el dominio oficial no agrega nada.
- `_redirects`: redirecciones 301 de las direcciones del sitio anterior (GoDaddy) a las nuevas.
- `_headers`: cabeceras de seguridad y caché.
- `404.html`: página de error real (código 404).
- `.assetsignore`: lo que NO se publica en Cloudflare (`servicio-ia/`, `src/`, documentación).
- Cada `git push` a `main` publica automáticamente (Workers Builds). La API de Bottle (`bottle-api`) es un Worker aparte y no se toca desde aquí. Ninguna clave vive en este repositorio.
- Volver atrás: Cloudflare > Workers > botellavirtual-web > Deployments > Rollback, o `git revert` y push.

## Optimización y seguridad (22 dic 2026)
- Fuentes autoalojadas en `fonts/` (Inter, Space Grotesk, JetBrains Mono, licencia OFL): sin peticiones a Google Fonts.
- Imágenes recomprimidas sin pérdida visual perceptible (PSNR >= 38,5 dB), dimensiones declaradas para evitar saltos de contenido.
- `_headers`: CSP estricta, caché de 1 año para fuentes y 7 días para imágenes.
- `.assetsignore`: lista de exclusión (archivos internos, claves, mapas, `servicio-ia/`, `bottle-kb.json`).
- `_redirects`: 301 de las URLs del sitio anterior, incluidos los artículos `/blog/f/<título>`.
- Respaldo previo a estos cambios: etiqueta `respaldo-pre-optimizacion-2026-12-22`.

## Directorio público (`dist/`)
Cloudflare publica **solo** `dist/`, que se arma en cada despliegue con `scripts/build-public.mjs` (lista de archivos permitidos:
páginas `.html`, `assets/`, `fonts/`, `bottle.js`, `bottle-config.js`, `site.js`, `robots.txt`, `sitemap.xml`, `_headers`, `_redirects`).
Cualquier otro archivo del repositorio (código del Worker, `servicio-ia/`, `bottle-kb.json`, configuración, etc.) nunca se publica.
`.assetsignore` queda como segunda capa de protección.

## Bottle
La base de conocimiento completa y las instrucciones de Bottle viven en un repositorio **privado** (Worker `bottle-api`).
El navegador solo recibe la información pública del sitio.
