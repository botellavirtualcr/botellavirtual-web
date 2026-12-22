// Botellavirtual: Worker del sitio estático.
// Función única: mientras el sitio se sirva desde una dirección *.workers.dev (pruebas),
// se le pide a los buscadores NO indexarlo. En el dominio oficial no agrega nada.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const temporal = url.hostname.endsWith(".workers.dev");
    if (temporal && url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nDisallow: /\n", {
        headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex, nofollow, noarchive", "cache-control": "no-store" },
      });
    }
    // La raíz sirve index.html (html_handling "none" mantiene las direcciones con .html tal como están en canonical y sitemap).
    const peticion = url.pathname === "/" ? new Request(new URL("/index.html", url), request) : request;
    const res = await env.ASSETS.fetch(peticion);
    if (!temporal) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return out;
  },
};
