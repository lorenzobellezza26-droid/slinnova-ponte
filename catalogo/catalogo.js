/* Catalogo servizi SL Innova × Bar 2000 Digital: disegna settori, schede, glossario e modulo dai dati. */
(function () {
  "use strict";
  var C = window.SL_CATALOGO;
  if (!C) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tutti = C.settori.concat([C.tutti]);

  /* logo del partner: bollino rotondo Bar 2000 Digital (variante B scelta da Lorenzo, 30/11/2026) */
  var lp = $("[data-logo-partner]");
  if (lp) lp.innerHTML = '<img src="bar2000-digital.png?v=2" width="56" height="56" alt="Bar 2000 Digital">';

  /* foto dei settori (Unsplash, uniformate in toni caldi: 05-catalogo-servizi/foto) */
  var foto = function (id, cls, sizes) {
    return '<img class="' + cls + '" src="foto/' + id + '-800.webp?v=3" srcset="foto/' + id + '-800.webp?v=3 800w, foto/' + id + '-1600.webp?v=3 1600w, foto/' + id + '-2560.webp?v=3 2560w" sizes="' + sizes + '" width="1600" height="1000" loading="lazy" decoding="async" alt="">';
  };
  var conta = function (s) { return s.servizi[0].sito ? "Sito web + " + (s.servizi.length - 1) + " servizi" : s.servizi.length + " servizi"; };
  var num = function (s, i) { return s === C.tutti ? "+" : String(i + 1).padStart(2, "0"); };

  /* indice dei settori: una scheda con foto per ogni attività */
  $("[data-indice]").innerHTML = tutti.map(function (s, i) {
    return '<a href="#' + s.id + '">' + foto(s.id, "cat-indice__foto", "(max-width: 900px) 92vw, 340px") +
      '<span class="cat-indice__testo"><span>' + num(s, i) + "</span><b>" + esc(s.nome) + "</b><small>" + esc(s.breve) + "</small><em>" + conta(s) + "</em></span></a>";
  }).join("");

  /* capitoli: copertina con foto, elenco dei servizi (il sito web per primo), schede, dato ed esempio.
     Un capitolo chiaro e uno scuro, così si capisce subito dove inizia e dove finisce ogni attività. */
  var scheda = function (v, id) {
    return '<article class="cat-scheda' + (v.top ? " cat-scheda--top" : "") + (v.sito ? " cat-scheda--sito" : "") + '" id="' + id + '">' +
      (v.top ? '<span class="cat-top">Il più richiesto</span>' : v.sito ? '<span class="cat-top cat-top--sito">Il sito web</span>' : "") +
      "<h4>" + esc(v.t) + "</h4>" +
      '<dl><dt class="cat-chip cat-chip--p">Il problema</dt><dd>' + esc(v.p) + "</dd>" +
      '<dt class="cat-chip cat-chip--s">La soluzione</dt><dd>' + esc(v.s) + "</dd>" +
      '<dt class="cat-chip cat-chip--w">Perché SL Innova</dt><dd>' + esc(v.w) + "</dd></dl></article>";
  };
  var idScheda = function (s, j) { return s.id + "-" + (j + 1); };
  $("[data-capitoli]").innerHTML = tutti.map(function (s, i) {
    var base = s === C.tutti, scuro = i % 2 === 1;
    var dato = s.dato ? '<div class="cat-dato"><b>' + esc(s.dato.n) + "</b><p>" + esc(s.dato.t) + "</p><small>Fonte: " + esc(s.dato.f) + "</small></div>" : "";
    var es = s.esempio ? '<a class="cat-esempio" href="lavori.html#' + s.esempio.img + '"><img src="../assets/video/real/' + s.esempio.img + '.webp" alt="" loading="lazy" width="640" height="360"><span><small>Un nostro lavoro</small>' + esc(s.esempio.testo) + " ↗</span></a>" : "";
    var sommario = '<ul class="cat-sommario">' + s.servizi.map(function (v, j) {
      return '<li><a href="#' + idScheda(s, j) + '"' + (v.sito ? ' class="cat-sommario__sito"' : "") + ">" + (v.sito ? "Il sito web" : esc(v.t)) + "</a></li>";
    }).join("") + "</ul>";
    return '<section class="cat-capitolo' + (scuro ? " cat-capitolo--scuro" : "") + '" id="' + s.id + '">' +
      '<div class="contenitore"><header class="cat-capitolo__testa">' +
      '<figure class="cat-copertina">' + foto(s.id, "cat-copertina__foto", "(max-width: 900px) 100vw, 1300px") +
      '<figcaption><p class="cat-copertina__n">' + (base ? "Per tutti" : "Capitolo " + num(s, i)) + "</p>" +
      "<h2>" + esc(s.nome) + '</h2><p class="cat-copertina__breve">' + esc(s.breve) + "</p></figcaption></figure>" +
      (s.intro ? '<p class="cat-breve">' + esc(s.intro) + "</p>" : "") +
      '<p class="cat-sommario__titolo">In questo capitolo · ' + s.servizi.length + " servizi</p>" + sommario + "</header>" +
      '<div class="cat-schede">' + s.servizi.map(function (v, j) { return scheda(v, idScheda(s, j)); }).join("") + "</div>" +
      (dato || es ? '<div class="cat-capitolo__extra">' + dato + es + "</div>" : "") +
      '<div class="cat-capitolo__piede">' +
      (base ? "" : '<a href="#tutti">+ ' + C.tutti.servizi.length + " servizi utili a ogni attività</a>") +
      '<a class="bottone bottone--nero bottone--freccia" href="#prenota" data-interesse="' + esc(s.nome) + '">Ne parliamo per la mia attività <i aria-hidden="true">↗</i></a></div>' +
      "</div></section>";
  }).join("");

  /* menu laterale: tutti i settori, ognuno con i suoi servizi */
  var lat = $("[data-laterale]"), apriLat = $("[data-apri-laterale]"), elenco = $("[data-laterale-elenco]");
  elenco.innerHTML = tutti.map(function (s, i) {
    return "<details><summary><span>" + (s === C.tutti ? "+" : String(i + 1).padStart(2, "0")) + "</span>" + esc(s.nome) + "</summary><ul>" +
      '<li><a href="#' + s.id + '"><b>Apri il capitolo</b></a></li>' +
      s.servizi.map(function (v, j) { return '<li><a href="#' + idScheda(s, j) + '">' + (v.sito ? "<b>Il sito web</b>" : esc(v.t)) + "</a></li>"; }).join("") +
      "</ul></details>";
  }).join("");
  var chiudiLat = function () {
    lat.classList.remove("aperto"); apriLat.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
    setTimeout(function () { if (!lat.classList.contains("aperto")) lat.hidden = true; }, 400);
  };
  apriLat.addEventListener("click", function () {
    if (lat.classList.contains("aperto")) return chiudiLat();
    lat.hidden = false; requestAnimationFrame(function () { lat.classList.add("aperto"); });
    apriLat.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden";
  });
  lat.addEventListener("click", function (e) { if (e.target === lat || e.target.closest("a,[data-chiudi-laterale]")) chiudiLat(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lat.classList.contains("aperto")) { chiudiLat(); apriLat.focus(); } });

  /* glossario */
  $("[data-glossario]").innerHTML = C.glossario.map(function (g) { return "<div><dt>" + esc(g[0]) + "</dt><dd>" + esc(g[1]) + "</dd></div>"; }).join("");

  /* modulo: settore e interessi già compilati */
  var sel = $("[data-scegli-settore]"), interessi = $("[data-interessi]");
  C.settori.forEach(function (s) { if (s.trasversale) return; var o = document.createElement("option"); o.textContent = s.nome; sel.appendChild(o); });
  var riferimento = "Arrivo dal catalogo di Bar 2000 Digital: vorrei la bozza gratuita.";
  interessi.value = riferimento;
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-interesse]"); if (!a) return;
    var n = a.getAttribute("data-interesse");
    if (C.settori.some(function (s) { return s.nome === n; })) sel.value = n;
  });

  var mod = $("[data-modulo]"), esito = $("[data-esito]");
  mod.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!mod.checkValidity()) { esito.textContent = "Compilate nome, email e la spunta sulla privacy."; mod.reportValidity(); return; }
    var dati = new FormData(mod);
    if ((dati.get("progetto") || "").indexOf("Bar 2000") < 0) dati.set("progetto", riferimento + "\n" + (dati.get("progetto") || ""));
    esito.textContent = "Invio in corso…";
    try {
      var r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(dati).toString() });
      if (!r.ok) throw new Error(r.status);
      mod.reset(); interessi.value = riferimento;
      esito.textContent = "Grazie, richiesta inviata. Vi ricontattiamo per fissare il confronto.";
    } catch (err) {
      var testo = "Nome: " + dati.get("nome") + "\nAttività: " + (dati.get("azienda") || "") + "\nTelefono: " + (dati.get("telefono") || "") + "\nSettore: " + dati.get("settore") + "\n\n" + (dati.get("progetto") || "");
      window.location.href = "mailto:info@slinnova.it?subject=" + encodeURIComponent("Catalogo Bar 2000 Digital") + "&body=" + encodeURIComponent(testo);
      esito.textContent = "Si è aperta la vostra email con la richiesta già scritta: basta inviarla.";
    }
  });

  /* schede che compaiono */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var oss = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add("vista"); oss.unobserve(v.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".cat-scheda").forEach(function (s) { s.classList.add("comparsa-cat"); oss.observe(s); });
  }
})();
