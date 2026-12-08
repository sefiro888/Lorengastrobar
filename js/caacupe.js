/* Aviso animado del 8 de diciembre · Fiesta de la Virgen de Caacupé (patrona de Paraguay).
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
    es: { dia: "8 de diciembre", sub: "Virgen de Caacupé", p1: "Hoy Paraguay celebra a su Virgen patrona.", p2: "¡Feliz día a toda nuestra comunidad paraguaya!", carta: "Ver la carta", cerrar: "Cerrar" },
    ca: { dia: "8 de desembre", sub: "Verge de Caacupé", p1: "Avui el Paraguai celebra la seva Verge patrona.", p2: "Bon dia a tota la nostra comunitat paraguaiana!", carta: "Veure la carta", cerrar: "Tancar" },
    en: { dia: "8 December", sub: "Virgin of Caacupé", p1: "Today Paraguay celebrates its patron Virgin.", p2: "Happy feast day to our whole Paraguayan community!", carta: "See the menu", cerrar: "Close" }
  };
  var t = TX[L] || TX.es;
  var pref = typeof PREF !== "undefined" ? PREF : "";
  var base = new URL(".", document.baseURI).href;
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = document.createElement("style");
  css.textContent =
    ".caacupe{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .6s;" +
    "background:radial-gradient(120% 90% at 50% 40%,rgba(14,24,52,.9),rgba(3,6,13,.96))}" +
    ".caacupe.on{opacity:1}" +
    ".caacupe canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
    ".caacupe__c{position:relative;width:min(450px,100%);text-align:center;padding:34px 26px 30px;border-radius:22px;color:#f3eedc;overflow:hidden;" +
    "background:linear-gradient(180deg,rgba(8,14,30,.94),rgba(21,16,18,.94) 70%),#151012;border:2px solid #e8b43a;" +
    "box-shadow:0 0 0 6px rgba(8,12,24,.7),0 0 0 8px rgba(232,180,58,.45),0 30px 80px rgba(0,0,0,.7),0 0 120px rgba(232,180,58,.28);" +
    "transform:translateY(60px) scale(.82) rotateX(14deg);opacity:0;transition:transform .9s cubic-bezier(.16,1,.3,1),opacity .6s;transform-origin:50% 100%}" +
    ".caacupe.on .caacupe__c{transform:none;opacity:1;animation:caa-pulso 3.2s ease-in-out 1.2s infinite}" +
    "@keyframes caa-pulso{0%,100%{box-shadow:0 0 0 6px rgba(8,12,24,.7),0 0 0 8px rgba(232,180,58,.45),0 30px 80px rgba(0,0,0,.7),0 0 110px rgba(232,180,58,.22)}50%{box-shadow:0 0 0 6px rgba(8,12,24,.7),0 0 0 8px rgba(244,210,122,.8),0 30px 80px rgba(0,0,0,.7),0 0 160px rgba(244,210,122,.5)}}" +
    ".caacupe__c::after{content:'';position:absolute;top:-30%;bottom:-30%;width:34%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,236,170,.28),transparent);transform:skewX(-18deg);pointer-events:none}" +
    ".caacupe.on .caacupe__c::after{animation:caa-brillo 4.2s ease-in-out 1.6s infinite}" +
    "@keyframes caa-brillo{0%{left:-60%}45%,100%{left:170%}}" +
    ".caacupe__f{position:relative;width:104px;height:104px;margin:0 auto 4px;display:block}" +
    ".caacupe__f img{width:100%;height:100%;object-fit:contain;filter:sepia(1) saturate(2.4) hue-rotate(-12deg) brightness(1.15) drop-shadow(0 0 16px rgba(244,210,122,.7));" +
    "transform:scale(0) rotate(-200deg);opacity:0}" +
    ".caacupe.on .caacupe__f img{animation:caa-flor 1.3s cubic-bezier(.16,1,.3,1) .25s forwards,caa-gira 30s linear 1.6s infinite}" +
    "@keyframes caa-flor{to{transform:scale(1) rotate(0);opacity:1}}" +
    "@keyframes caa-gira{to{transform:rotate(360deg)}}" +
    ".caacupe__d{font:400 clamp(2.3rem,9vw,3.1rem)/1.1 'Anton',Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;margin:0;display:flex;justify-content:center;flex-wrap:wrap}" +
    ".caacupe__d span{display:inline-block;opacity:0;transform:translateY(34px) scale(1.3);filter:blur(10px);" +
    "background:linear-gradient(180deg,#fffaf0,#f4d27a 50%,#c9902a);-webkit-background-clip:text;background-clip:text;color:transparent}" +
    ".caacupe.on .caacupe__d span{animation:caa-letra .7s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(.55s + var(--i)*.045s)}" +
    "@keyframes caa-letra{to{opacity:1;transform:none;filter:blur(0)}}" +
    ".caacupe__s{font:400 clamp(1.9rem,7vw,2.5rem)/1.15 'Kaushan Script','Brush Script MT',cursive;color:#f4d27a;margin:6px 0 16px;" +
    "text-shadow:0 0 28px rgba(244,210,122,.45);clip-path:inset(-20% 100% -20% 0);transform:rotate(-2deg)}" +
    ".caacupe.on .caacupe__s{animation:caa-pincel 1.1s cubic-bezier(.65,0,.35,1) 1.25s forwards}" +
    "@keyframes caa-pincel{to{clip-path:inset(-20% 0 -20% 0)}}" +
    ".caacupe__p{font:500 1rem/1.5 'Montserrat',system-ui,sans-serif;margin:0 0 8px;opacity:0;transform:translateY(16px)}" +
    ".caacupe__p--b{color:#f4d27a;margin-bottom:22px}" +
    ".caacupe.on .caacupe__p{animation:caa-sube .8s ease-out forwards}" +
    ".caacupe.on .caacupe__p:nth-of-type(1){animation-delay:1.9s}.caacupe.on .caacupe__p--b{animation-delay:2.2s}" +
    "@keyframes caa-sube{to{opacity:1;transform:none}}" +
    ".caacupe__a{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;opacity:0;transform:scale(.8)}" +
    ".caacupe.on .caacupe__a{animation:caa-pop .7s cubic-bezier(.34,1.56,.64,1) 2.6s forwards}" +
    "@keyframes caa-pop{to{opacity:1;transform:none}}" +
    ".caacupe__b{font:700 .95rem 'Montserrat',system-ui,sans-serif;padding:12px 22px;border-radius:99px;border:2px solid #e8b43a;cursor:pointer;text-decoration:none;background:#e8b43a;color:#151012}" +
    ".caacupe__b--n{background:transparent;color:#e8b43a}" +
    ".caacupe__x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#f3eedc;font-size:1.7rem;line-height:1;cursor:pointer;z-index:2}" +
    "@media (max-width:600px){.caacupe{place-items:start center;padding-top:64px}}" +
    "@media (prefers-reduced-motion:reduce){.caacupe,.caacupe__c,.caacupe__f img,.caacupe__d span,.caacupe__s,.caacupe__p,.caacupe__a{transition:none!important;animation:none!important;opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}}";
  document.head.appendChild(css);

  function letras(s) {
    return Array.prototype.map.call(s, function (c, i) { return '<span style="--i:' + i + '">' + (c === " " ? "&nbsp;" : c) + "</span>"; }).join("");
  }

  function abrir() {
    var m = document.createElement("div");
    m.className = "caacupe";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-label", t.dia + " · " + t.sub);
    m.innerHTML =
      '<canvas aria-hidden="true"></canvas>' +
      '<div class="caacupe__c">' +
      '<button class="caacupe__x" type="button" aria-label="' + t.cerrar + '">&times;</button>' +
      '<div class="caacupe__f"><img src="' + base + 'img/kv/flor-kv.webp" alt=""></div>' +
      '<p class="caacupe__d" aria-hidden="true">' + letras(t.dia) + '</p>' +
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

    /* velas doradas que suben + chispas al abrir (canvas) */
    var cv = m.querySelector("canvas"), cx = cv.getContext("2d"), raf = 0, t0 = 0, vivo = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = 0, H = 0;
    function medir() { W = m.clientWidth; H = m.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    medir(); window.addEventListener("resize", medir);
    var velas = [], chispas = [], n = quieto ? 0 : 42, i;
    for (i = 0; i < n; i++) { var z = Math.random(); velas.push({ x: Math.random(), y: Math.random(), r: 4 + z * z * 46, v: 0.012 + z * 0.05, ph: Math.random() * 6.28, a: 0.12 + z * 0.4 }); }
    function rafaga() {
      var c = m.querySelector(".caacupe__c").getBoundingClientRect(), x0 = c.left + c.width / 2, y0 = c.top + 70;
      for (var k = 0; k < 90; k++) { var a = Math.random() * 6.283, s = 80 + Math.random() * 340; chispas.push({ x: x0, y: y0, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, vida: 1.1 + Math.random() * 1.2, r: 1 + Math.random() * 2.6 }); }
    }
    function pinta(ts) {
      if (!vivo) return;
      if (!t0) t0 = ts; var s = (ts - t0) / 1000, dt = 1 / 60;
      cx.clearRect(0, 0, W, H);
      velas.forEach(function (c) {
        var y = (((c.y - c.v * s) % 1) + 1) % 1, x = c.x + Math.sin(s * 0.8 + c.ph) * 0.02, px = x * W, py = y * (H + 100) - 50;
        var g = cx.createRadialGradient(px, py, 0, px, py, c.r), par = 0.7 + 0.3 * Math.sin(s * 2 + c.ph);
        g.addColorStop(0, "rgba(255,236,170," + c.a * par + ")"); g.addColorStop(0.5, "rgba(244,190,80," + c.a * 0.5 * par + ")"); g.addColorStop(1, "rgba(232,160,50,0)");
        cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, c.r, 0, 6.283); cx.fill();
      });
      chispas = chispas.filter(function (p) { return p.vida > 0; });
      chispas.forEach(function (p) {
        p.vida -= dt; p.vy += 260 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt;
        cx.fillStyle = "rgba(255,226,150," + Math.max(0, Math.min(1, p.vida)) + ")"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      });
      raf = requestAnimationFrame(pinta);
    }
    if (!quieto) { raf = requestAnimationFrame(pinta); setTimeout(function () { if (vivo) rafaga(); }, 350); setTimeout(function () { if (vivo) rafaga(); }, 1500); }

    function cerrar() {
      try { sessionStorage.setItem("caacupe-visto", "1"); } catch (e) {}
      vivo = false; cancelAnimationFrame(raf); window.removeEventListener("resize", medir);
      document.body.style.overflow = prev;
      m.classList.remove("on");
      setTimeout(function () { m.remove(); }, 600);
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
