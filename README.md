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
