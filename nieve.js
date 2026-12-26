/* Nieve de Navidad para la portada.
   Se muestra solo hasta el 6 de enero de 2027 incluido; después el archivo no hace nada.
   Con «reducir movimiento» activado no se dibuja.
   El lienzo no recibe pulsaciones: los botones y enlaces de debajo siguen funcionando. */
(function () {
  var hoy = new Date();
  var fin = new Date(2027, 0, 7);
  if (hoy >= fin) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var lienzo = document.createElement("canvas");
  if (!lienzo.getContext) return;
  var ctx = lienzo.getContext("2d");
  lienzo.setAttribute("aria-hidden", "true");
  lienzo.style.cssText =
    "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9000;";

  var ancho = 0, alto = 0, copos = [], cuadro = 0;

  function copoNuevo(desdeArriba) {
    return {
      x: Math.random() * ancho,
      y: desdeArriba ? -5 : Math.random() * alto,
      r: 1 + Math.random() * 2.6,
      v: 0.25 + Math.random() * 0.7,
      f: Math.random() * 6.28,
      o: 0.55 + Math.random() * 0.4
    };
  }

  /* La cantidad de copos depende del tamaño de la pantalla, con un tope para las grandes. */
  function medir() {
    var escala = Math.min(window.devicePixelRatio || 1, 2);
    ancho = window.innerWidth;
    alto = window.innerHeight;
    lienzo.width = Math.round(ancho * escala);
    lienzo.height = Math.round(alto * escala);
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    var cantidad = Math.max(30, Math.min(160, Math.round((ancho * alto) / 3400)));
    while (copos.length < cantidad) copos.push(copoNuevo(false));
    copos.length = cantidad;
  }

  /* Cada copo es blanco con un borde azulado fino, para que se vea también sobre fondo blanco. */
  function pintar() {
    ctx.clearRect(0, 0, ancho, alto);
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = "rgba(110,145,190,0.45)";
    for (var i = 0; i < copos.length; i++) {
      var c = copos[i];
      c.y += c.v;
      c.f += 0.012;
      c.x += Math.sin(c.f) * 0.3;
      if (c.y > alto + 5) copos[i] = c = copoNuevo(true);
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 6.2832);
      ctx.fillStyle = "rgba(255,255,255," + c.o + ")";
      ctx.fill();
      ctx.stroke();
    }
    cuadro = requestAnimationFrame(pintar);
  }

  /* Con la pestaña oculta se para el dibujo. */
  document.addEventListener("visibilitychange", function () {
    cancelAnimationFrame(cuadro);
    if (!document.hidden) cuadro = requestAnimationFrame(pintar);
  });
  window.addEventListener("resize", medir);

  document.body.appendChild(lienzo);
  medir();
  cuadro = requestAnimationFrame(pintar);
})();
