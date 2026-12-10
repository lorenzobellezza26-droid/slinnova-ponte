/* Generato da 05-catalogo-servizi/strumenti/genera_lavori.py: codice della sezione Lavori del sito SL Innova. */
/* SL Innova · comportamento del sito */
(function () {
  "use strict";
  var D = window.SL, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* testata che si stacca allo scorrimento */
  var testa = $(".lav-testa");
  var notti = $$(".notte");
  function suScroll() {
    testa.classList.toggle("scesa", window.scrollY > 30);
    var scura = notti.some(function (n) { var r = n.getBoundingClientRect(); return r.top < 60 && r.bottom > 40; });
    testa.classList.toggle("su-notte", scura);
  }
  window.addEventListener("scroll", suScroll, { passive: true }); suScroll();

  /* ---------- LAVORI ---------- */
  var tipo = "sito", indice = 0;
  var scena = $("[data-scena]"), testo = $("[data-testo]"), puntini = $("[data-puntini]");
  function elenco() { return D.lavori.filter(function (l) { return l.tipo === tipo; }); }
  var tasti = '<div class="fn">' + "<i></i>".repeat(14) + "</div>" + "<div>" + "<i></i>".repeat(14) + "</div>" + "<div>" + "<i></i>".repeat(14) + "</div>" + '<div>' + "<i></i>".repeat(12) + '<i class="l2"></i></div>' + '<div>' + "<i></i>".repeat(11) + '<i class="l2"></i></div>' + '<div><i></i><i></i><i></i><i class="l2"></i><i class="sp"></i><i class="l2"></i><i></i><i></i><i></i></div>';
  /* mini video negli schermi: il poster resta finché il video non parte; con "riduci movimento" solo l'immagine */
  var fermo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function media(img, vid, alt) {
    if (vid && !fermo) return '<video src="' + vid + '.mp4" poster="' + img + '" autoplay muted loop playsinline preload="auto" aria-label="' + esc(alt) + '"></video>';
    return '<img src="' + img + '" alt="' + esc(alt) + '" loading="lazy">';
  }
  function telefono(src, alt, vid) {
    return '<div class="tel"><div class="tel__dentro"><div class="tel__schermo"><div class="tel__barra"><span>9:41</span><span></span></div>' + (src ? media(src, vid ? vid + "-tel" : null, alt) : "") + '</div><span class="tel__isola"></span></div></div>';
  }
  function qrSvg() {
    /* QR dimostrativo disegnato (non porta a nessun indirizzo) */
    var n = 21, s = "", seme = 7;
    function r() { seme = (seme * 9301 + 49297) % 233280; return seme / 233280; }
    function occhio(x, y) { s += '<rect x="' + x + '" y="' + y + '" width="7" height="7"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3"/>'; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var inOcchio = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12); if (!inOcchio && r() > 0.52) s += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>'; }
    occhio(0, 0); occhio(14, 0); occhio(0, 14);
    return '<svg viewBox="0 0 21 21" shape-rendering="crispEdges" aria-hidden="true">' + s + "</svg>";
  }
  function menuQr() {
    return '<div class="qr-menu"><h4>Il menu</h4><p class="t">Tavolo 7 · ordinate da qui</p><div class="c"><span>Colazione</span><span>Pranzo</span><span>Aperitivo</span></div><ul>' +
      '<li><div><b>Cappuccino</b><small>Latte intero o vegetale</small></div><span class="agg">+</span></li>' +
      '<li><div><b>Cornetto artigianale</b><small>Vuoto, crema, pistacchio</small></div><span class="agg">+</span></li>' +
      '<li><div><b>Spremuta d\'arancia</b><small>Arance di stagione</small></div><span class="agg">+</span></li>' +
      '<li><div><b>Toast farcito</b><small>Prosciutto e formaggio</small></div><span class="agg">+</span></li></ul><div class="paga">Invia l\'ordine e paga</div></div>';
  }
  /* scena fotorealistica (Veo) con le animazioni vere dentro gli schermi; su telefono la versione verticale se c'è */
  function reale(w) {
    var p = "assets/video/real/" + w.id, mob = w.realeM && matchMedia("(max-width: 700px)").matches ? "-m" : "";
    if (fermo) return '<div class="reale"><img src="' + p + mob + '.webp" alt="' + esc(w.titolo) + '"></div>';
    var did = w.didascalie ? '<p class="didascalia" data-didascalia aria-hidden="true"><b></b><span></span></p>' : "";
    return '<div class="reale' + (w.film ? " reale--film" : "") + '"><video src="' + p + mob + '.mp4" poster="' + p + mob + '.webp" autoplay muted loop playsinline preload="auto" aria-label="' + esc(w.titolo) + '"></video>' + did + "</div>";
  }
  /* didascalie del film QR: testo vero sopra il video, sincronizzato col tempo del video (nitido a ogni misura) */
  var didGiro = null;
  function didascalie(w) {
    cancelAnimationFrame(didGiro);
    var el = $("[data-didascalia]", scena), v = $(".reale video", scena);
    if (!el || !v || !w.didascalie) return;
    var corrente = -1;
    (function giro() {
      var t = v.currentTime, k = -1;
      w.didascalie.forEach(function (d, i) { if (t >= d[0] && t < d[1]) k = i; });
      if (k !== corrente) {
        corrente = k;
        if (k < 0) el.classList.remove("on");
        else { el.querySelector("b").textContent = k + 1; el.querySelector("span").textContent = w.didascalie[k][2]; el.classList.add("on"); }
      }
      didGiro = requestAnimationFrame(giro);
    })();
  }
  var verso = 1;
  function mostra() {
    var l = elenco(), w = l[indice]; if (!w) return;
    var h = "";
    if (w.reale) h = reale(w);
    else if (w.tipo === "sito") {
      h = '<div class="piano"><div class="gruppo"><div class="pc"><div class="pc__schermo"><div class="pc__cornice"><div class="pc__vetro">' + media(w.pc, w.video ? w.video + "-pc" : null, w.titolo + " su computer") + '</div></div></div><div class="pc__cerniera"></div><div class="pc__base"><div class="tastiera">' + tasti + '</div><div class="touchpad"></div></div></div>' + telefono(w.tel, w.titolo + " su telefono", w.video) + "</div></div>";
    } else if (w.tipo === "gestionale") {
      var lista = w.schermi || w.telefoni, posti = Math.min(3, lista.length);
      h = '<div class="ventaglio" data-ventaglio>' + lista.slice(0, posti).map(function (t, i) {
        /* telefono centrale: l'app vera registrata mentre qualcuno la usa */
        if (w.videoTel && i === 1) return '<div class="posto posto--video">' + telefono(w.videoTel + "-tel.webp", w.titolo + ", app in uso", w.videoTel) + "</div>";
        return '<div class="posto"><img src="' + t + '" alt="' + esc(w.titolo) + ", schermata " + (i + 1) + '" loading="lazy"></div>'; }).join("") + "</div>";
    } else {
      h = '<div class="qr-scena"><div class="qr-tavolo"><div class="qr-segno">' + qrSvg() + '<p>Inquadrate<br>per ordinare</p></div></div>' + telefono("assets/video/qr-menu-tel.webp", "Il cliente ordina dal tavolo", "assets/video/qr-menu") + "</div>";
    }
    scena.innerHTML = h; scena.firstChild.classList.add("entra", verso < 0 ? "da-sinistra" : "da-destra");
    testo.innerHTML = '<div class="scheda-testo entra"><p class="tipo">' + esc(w.etichetta) + "</p><h3>" + esc(w.titolo) + "</h3><p>" + esc(w.testo) + "</p><ol>" + w.punti.map(function (p, i) { return "<li><b>" + (i + 1) + "</b>" + esc(p) + "</li>"; }).join("") + "</ol>" + (w.link ? '<a class="apri" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.linkTesto || "Apri il sito") + ' <span aria-hidden="true">↗</span></a>' + (w.linkNota ? '<p class="apri-nota">' + esc(w.linkNota) + "</p>" : "") : "") + (w.pdf ? '<a class="apri apri--pdf" href="' + esc(w.pdf) + '" target="_blank" rel="noopener">' + (w.tipo === "qr" ? "Sfoglia come funziona (PDF)" : "Sfoglia come funziona il gestionale (PDF)") + ' <span aria-hidden="true">↗</span></a>' : "") + (w.demo ? '<p style="font-size:14px;color:#8a8e95">Schermate dimostrative: il servizio si adatta al vostro menu e alla vostra cassa.</p>' : "") + (w.nota ? '<p style="font-size:14px;color:#8a8e95;margin-top:16px">' + esc(w.nota) + "</p>" : "") + "</div>";
    puntini.innerHTML = l.map(function (_, i) { return '<button aria-label="Lavoro ' + (i + 1) + '"' + (i === indice ? ' aria-current="true"' : "") + ' data-i="' + i + '"></button>'; }).join("");
    $("[data-prec]").hidden = $("[data-succ]").hidden = l.length < 2;
    var guida = $("[data-guida]");
    if (guida) {
      guida.hidden = l.length < 2;
      var tocco = matchMedia("(hover: none), (pointer: coarse), (max-width: 760px)").matches || navigator.maxTouchPoints > 0;
      $("[data-guida-testo]").textContent = tocco ? "Scorrete con il dito per vedere il prossimo lavoro" : "Usate le frecce qui sotto per vedere gli altri lavori";
      $("[data-guida-num]").textContent = (indice + 1) + " di " + l.length;
    }
    animaGestionale(w);
    didascalie(w);
  }
  /* gestionali come un mini video: le schermate scorrono nei telefoni, una dopo l'altra */
  var giro = null;
  function animaGestionale(w) {
    clearInterval(giro); giro = null;
    var v = $("[data-ventaglio]", scena); if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var lista = w.schermi || w.telefoni, posti = $$(".posto:not(.posto--video)", v), k = 0;
    if (lista.length < 2) return;
    lista.forEach(function (s) { var i = new Image(); i.src = s; });
    giro = setInterval(function () {
      if (document.hidden) return;
      k = (k + 1) % lista.length;
      posti.forEach(function (p, i) {
        setTimeout(function () {
          var vecchia = $("img", p), nuova = document.createElement("img");
          nuova.src = lista[(k + i) % lista.length]; nuova.alt = vecchia.alt; nuova.className = "arriva";
          p.appendChild(nuova);
          requestAnimationFrame(function () { requestAnimationFrame(function () { nuova.classList.remove("arriva"); vecchia.classList.add("parte"); }); });
          setTimeout(function () { if (vecchia.parentNode) vecchia.remove(); }, 900);
        }, i * 220);
      });
    }, 2800);
  }
  function scegliTipo(t, id) {
    tipo = t; var l = elenco(); indice = 0;
    if (id) l.forEach(function (w, i) { if (w.id === id) indice = i; });
    $$("[data-schede] button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.tipo === t); });
    mostra();
  }
  $$("[data-schede] button").forEach(function (b) { b.addEventListener("click", function () { scegliTipo(b.dataset.tipo); }); });
  function vai(d) { var n = elenco().length; if (n < 2) return; verso = d; indice = (indice + d + n) % n; mostra(); }
  $("[data-prec]").addEventListener("click", function () { vai(-1); });
  $("[data-succ]").addEventListener("click", function () { vai(1); });
  puntini.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { verso = +b.dataset.i < indice ? -1 : 1; indice = +b.dataset.i; mostra(); } });
  /* scorrere col dito: verso sinistra il lavoro dopo, verso destra quello prima (lo scorrimento verticale resta libero) */
  var tx = null, ty = 0, banco = scena.closest(".banco") || scena;
  banco.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  banco.addEventListener("touchend", function (e) {
    if (tx === null) return; var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3 && !e.target.closest("a,button,textarea,input")) vai(dx < 0 ? 1 : -1);
  }, { passive: true });
  /* anche con le frecce della tastiera quando la sezione è a fuoco */
  banco.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") vai(1); else if (e.key === "ArrowLeft") vai(-1); });
  /* dal catalogo si arriva con #id del lavoro: si apre direttamente quello, nella scheda giusta */
  function daIndirizzo() {
    var id = location.hash.slice(1), w = D.lavori.filter(function (l) { return l.id === id; })[0];
    if (w) scegliTipo(w.tipo, w.id); else scegliTipo("sito");
  }
  window.addEventListener("hashchange", daIndirizzo);
  daIndirizzo();
})();
