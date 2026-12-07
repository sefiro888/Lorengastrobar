/* Aviso del 8 de diciembre · Fiesta de la Virgen de Caacupé (patrona de Paraguay).
   Sólo aparece ese día (hora de Madrid), una vez por visita. Pasado el día no hace nada.
   Para verlo antes: añade ?caacupe=1 a la dirección de la portada. */
(function () {
  "use strict";
  var FECHA = "2026-12-08";
  var hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
  var prueba = /[?&]caacupe=1\b/.test(location.search);
  if (hoy !== FECHA && !prueba) return;
  try { if (!prueba && sessionStorage.getItem("caacupe-visto")) return; } catch (e) {}

  var L = (document.documentElement.lang || "es").slice(0, 2);
  var TX = {
    es: { dia: "8 de diciembre", sub: "Virgen de Caacupé", p1: "Hoy Paraguay celebra a su Virgen patrona.", p2: "¡Feliz día a toda nuestra comunidad paraguaya! Abrimos con nuestro horario de siempre.", carta: "Ver la carta", cerrar: "Cerrar" },
    ca: { dia: "8 de desembre", sub: "Verge de Caacupé", p1: "Avui el Paraguai celebra la seva Verge patrona.", p2: "Bon dia a tota la nostra comunitat paraguaiana! Obrim amb el nostre horari de sempre.", carta: "Veure la carta", cerrar: "Tancar" },
    en: { dia: "8 December", sub: "Virgin of Caacupé", p1: "Today Paraguay celebrates its patron Virgin.", p2: "Happy feast day to our whole Paraguayan community! We are open at our usual hours.", carta: "See the menu", cerrar: "Close" }
  };
  var t = TX[L] || TX.es;
  var pref = typeof PREF !== "undefined" ? PREF : "";
  var base = new URL(".", document.baseURI).href;

  var css = document.createElement("style");
  css.textContent =
    ".caacupe{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(10,6,8,.78);opacity:0;transition:opacity .5s}" +
    ".caacupe.on{opacity:1}" +
    ".caacupe__c{position:relative;width:min(440px,100%);text-align:center;padding:38px 28px 30px;border-radius:18px;color:#f3eedc;" +
    "background:#151012 url(" + base + "img/kv/textura-oscura.webp) center/cover;border:2px solid #e8b43a;box-shadow:0 20px 60px rgba(0,0,0,.6);" +
    "transform:translateY(18px) scale(.97);transition:transform .5s}" +
    ".caacupe.on .caacupe__c{transform:none}" +
    ".caacupe__f{width:92px;height:92px;object-fit:contain;margin:0 auto 6px;display:block}" +
    ".caacupe__d{font:400 clamp(2.4rem,9vw,3.2rem)/1 'Anton',Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#e8b43a;margin:0}" +
    ".caacupe__s{font:400 clamp(1.9rem,7vw,2.5rem)/1.1 'Kaushan Script','Brush Script MT',cursive;color:#f3eedc;margin:6px 0 16px;transform:rotate(-2deg)}" +
    ".caacupe__p{font:500 1rem/1.5 'Montserrat',system-ui,sans-serif;margin:0 0 8px;color:#f3eedc}" +
    ".caacupe__p--b{color:#f4d27a;margin-bottom:22px}" +
    ".caacupe__a{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}" +
    ".caacupe__b{font:700 .95rem 'Montserrat',system-ui,sans-serif;padding:12px 22px;border-radius:99px;border:2px solid #e8b43a;cursor:pointer;text-decoration:none;background:#e8b43a;color:#151012}" +
    ".caacupe__b--n{background:transparent;color:#e8b43a}" +
    ".caacupe__x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#f3eedc;font-size:1.7rem;line-height:1;cursor:pointer}" +
    "@media (prefers-reduced-motion:reduce){.caacupe,.caacupe__c{transition:none}}";
  document.head.appendChild(css);

  function abrir() {
    var m = document.createElement("div");
    m.className = "caacupe";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-label", t.dia + " · " + t.sub);
    m.innerHTML =
      '<div class="caacupe__c">' +
      '<button class="caacupe__x" type="button" aria-label="' + t.cerrar + '">&times;</button>' +
      '<img class="caacupe__f" src="' + base + 'img/kv/flor-kv.webp" alt="">' +
      '<p class="caacupe__d">' + t.dia + '</p>' +
      '<p class="caacupe__s">' + t.sub + '</p>' +
      '<p class="caacupe__p">' + t.p1 + '</p>' +
      '<p class="caacupe__p caacupe__p--b">' + t.p2 + '</p>' +
      '<div class="caacupe__a"><a class="caacupe__b" href="' + pref + 'carta.html">' + t.carta + '</a>' +
      '<button class="caacupe__b caacupe__b--n" type="button">' + t.cerrar + '</button></div>' +
      '</div>';
    document.body.appendChild(m);
    var prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add("on"); }); });
    function cerrar() {
      try { sessionStorage.setItem("caacupe-visto", "1"); } catch (e) {}
      document.body.style.overflow = prev;
      m.classList.remove("on");
      setTimeout(function () { m.remove(); }, 500);
      document.removeEventListener("keydown", tecla);
    }
    function tecla(e) { if (e.key === "Escape") cerrar(); }
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.closest(".caacupe__x") || e.target.closest(".caacupe__b--n")) cerrar();
    });
    document.addEventListener("keydown", tecla);
    m.querySelector(".caacupe__b--n").focus({ preventScroll: true });
  }

  /* espera a que termine la animación de entrada de la web */
  window.addEventListener("load", function () { setTimeout(abrir, 1800); });
})();
