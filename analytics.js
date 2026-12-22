// Google Analytics 4 (medición del sitio). Solo se activa en el dominio oficial:
// no mide el sitio temporal, las vistas previas ni las pruebas.
(function () {
  var h = location.hostname;
  if (h !== 'botellavirtual.com' && h !== 'www.botellavirtual.com') return;
  var ID = 'G-KB42LJCB8E';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
