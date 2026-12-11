/* SL Innova · comportamento del sito */
(function () {
  "use strict";
  var D = window.SL, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* testata che si stacca allo scorrimento */
  var testa = $(".testa");
  var notti = $$(".notte");
  function suScroll() {
    testa.classList.toggle("scesa", window.scrollY > 30);
    var scura = notti.some(function (n) { var r = n.getBoundingClientRect(); return r.top < 60 && r.bottom > 40; });
    testa.classList.toggle("su-notte", scura);
  }
  window.addEventListener("scroll", suScroll, { passive: true }); suScroll();

  /* il medaglione rigira a un tocco o al passaggio del mouse */
  var moneta = $("[data-moneta]");
  if (moneta) {
    var gira = function () { if (moneta.getAnimations().some(function (a) { return a.playState === "running"; })) return; moneta.classList.remove("ancora"); void moneta.offsetWidth; moneta.classList.add("ancora"); };
    moneta.addEventListener("click", gira); moneta.addEventListener("mouseenter", gira);
    /* tornando in cima, il medaglione rifà la stessa identica rotazione dell'apertura */
    if ("IntersectionObserver" in window) {
      var fuori = false, med = moneta.parentNode;
      new IntersectionObserver(function (v) {
        v.forEach(function (x) {
          if (!x.isIntersecting) { fuori = true; return; }
          if (!fuori) return; fuori = false;
          var nuova = moneta.cloneNode(true); nuova.classList.remove("ancora");
          moneta.replaceWith(nuova); moneta = nuova;
          moneta.addEventListener("click", gira); moneta.addEventListener("mouseenter", gira);
        });
      }, { threshold: 0.35 }).observe(med);
    }
  }

  /* menu mobile */
  var bm = $("[data-menu]"), tend = $("[data-tendina]");
  function menu(aperto) { bm.setAttribute("aria-expanded", aperto); tend.hidden = !aperto; document.body.style.overflow = aperto ? "hidden" : ""; }
  bm.addEventListener("click", function () { menu(bm.getAttribute("aria-expanded") !== "true"); });
  $$("a", tend).forEach(function (a) { a.addEventListener("click", function () { menu(false); }); });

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
  var VR = "20261211"; /* versione dei video della sezione Lavori: cambiarla quando si sostituisce un video */
  function reale(w) {
    var p = "assets/video/real/" + w.id, mob = w.realeM && matchMedia("(max-width: 700px)").matches ? "-m" : "";
    if (fermo) return '<div class="reale"><img src="' + p + mob + '.webp" alt="' + esc(w.titolo) + '"></div>';
    var did = w.didascalie ? '<p class="didascalia" data-didascalia aria-hidden="true"><b></b><span></span></p>' : "";
    return '<div class="reale' + (w.film ? " reale--film" : "") + '"><video src="' + p + mob + '.mp4?v=' + VR + '" poster="' + p + mob + '.webp?v=' + VR + '" autoplay muted loop playsinline preload="auto" aria-label="' + esc(w.titolo) + '"></video>' + did + "</div>";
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
  scegliTipo("sito");

  /* ---------- SERVIZI: ogni voce si apre con il metodo SL Innova ---------- */
  var foglio = $("[data-foglio]"), corpo = $("[data-foglio-corpo]");
  function apriServizio(id) {
    var s = D.servizi[id]; if (!s || !foglio) return;
    corpo.innerHTML =
      '<p class="foglio__sopra">Servizio · prima il business, poi la tecnologia</p><h2 id="foglio-titolo">' + esc(s.titolo) + "</h2>" +
      '<p class="foglio__perche">' + esc(s.perche) + "</p>" +
      '<div class="foglio__due"><div><h4>Cosa fa il vostro cliente</h4><p>' + esc(s.cliente) + "</p></div><div><h4>Cosa fate voi</h4><p>" + esc(s.titolare) + "</p></div></div>" +
      '<div class="foglio__esempio"><h4>Un esempio</h4><p>' + esc(s.esempio) + "</p></div>" +
      '<h4 class="foglio__metodo-t">Come lo costruiamo</h4><ol class="foglio__metodo">' + D.metodo.map(function (m, i) { return "<li><b>" + (i + 1) + "</b><div><strong>" + esc(m[0]) + "</strong><p>" + esc(m[1]) + "</p></div></li>"; }).join("") + "</ol>" +
      '<div class="foglio__onesta"><h4>Con sincerità</h4><p>' + esc(s.onesta) + "</p></div>" +
      '<div class="foglio__azioni"><a class="bottone bottone--nero" href="#contatti" data-parliamone>Parliamone</a>' + (s.lavoro ? '<button class="bottone bottone--argento" data-esempio="' + s.lavoro.join(",") + '">Guarda un lavoro</button>' : "") + "</div>";
    foglio.showModal(); foglio.scrollTop = 0; $(".foglio__dentro", foglio).scrollTop = 0;
  }
  function chiudiFoglio() { foglio.classList.add("esce"); setTimeout(function () { foglio.classList.remove("esce"); foglio.close(); }, 260); }
  $$("[data-servizio]").forEach(function (a) {
    a.addEventListener("click", function () { apriServizio(a.dataset.servizio); });
    a.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apriServizio(a.dataset.servizio); } });
  });
  if (foglio) {
    foglio.addEventListener("click", function (e) {
      if (e.target === foglio || e.target.closest("[data-chiudi]")) return chiudiFoglio();
      var es = e.target.closest("[data-esempio]");
      if (es) { var p = es.dataset.esempio.split(","); chiudiFoglio(); scegliTipo(p[0], p[1]); setTimeout(function () { $("#lavori").scrollIntoView({ behavior: "smooth" }); }, 280); }
      if (e.target.closest("[data-parliamone]")) { e.preventDefault(); chiudiFoglio(); setTimeout(function () { $("#contatti").scrollIntoView({ behavior: "smooth" }); }, 280); }
    });
    foglio.addEventListener("cancel", function (e) { e.preventDefault(); chiudiFoglio(); });
  }

  /* ---------- QUIZ di vendita: settore, 4 domande chiuse, una aperta -> sito, gestionale o entrambi ---------- */
  var carta = $("[data-quiz]"), Q = D.quiz, N = Q.domande.length + 2, stato;
  function nuovo() { stato = { passo: 0, settore: null, segnali: [], ore: 3, aperta: "" }; disegna(); }
  function barra(p) { return '<div class="q-barra"><div><i style="width:' + p + '%"></i></div></div>'; }
  function lav(id) { return D.lavori.filter(function (l) { return l.id === id; })[0]; }
  function disegna() {
    var p = stato.passo, h = "";
    if (p === 0) {
      h = '<p class="q-passo">Domanda 1 di ' + N + '</p><h3 class="q-dom">Che attività avete?</h3><div class="q-scelte">' + Q.settori.map(function (s, i) { return '<button data-s="' + i + '">' + esc(s.nome) + "</button>"; }).join("") + "</div>" + barra(6);
    } else if (p <= Q.domande.length) {
      var d = Q.domande[p - 1];
      h = '<p class="q-passo">Domanda ' + (p + 1) + " di " + N + '</p><h3 class="q-dom">' + esc(d.testo) + '</h3><div class="q-scelte q-scelte--lunghe">' + d.scelte.map(function (c, i) { return '<button data-c="' + i + '">' + esc(c[0]) + "</button>"; }).join("") + "</div>" + barra(6 + p * 18) + '<button class="q-indietro" data-indietro>Indietro</button>';
    } else if (p === Q.domande.length + 1) {
      h = '<p class="q-passo">Domanda ' + N + " di " + N + '</p><h3 class="q-dom">' + esc(Q.aperta) + '</h3><form class="q-aperta" data-aperta><textarea maxlength="300" placeholder="Per esempio: rispondo al telefono mentre lavoro, perdo prenotazioni, i conti a fine mese…" aria-label="' + esc(Q.aperta) + '"></textarea><button aria-label="Vedi la soluzione">↗</button></form>' + barra(94) + '<button class="q-indietro" data-salta>Salta e vedi la soluzione</button>';
    } else {
      h = esito();
    }
    carta.innerHTML = '<div class="entra" style="display:flex;flex-direction:column;flex:1">' + h + "</div>";
    var ta = $("textarea", carta); if (ta) ta.focus({ preventScroll: true });
  }
  function esito() {
    var s = Q.settori[stato.settore], sg = stato.segnali.filter(function (x) { return typeof x === "string"; });
    Q.parole.forEach(function (r) { if (stato.aperta && r[0].test(stato.aperta)) sg.push(r[1]); });
    var vuoleSito = sg.indexOf("sito") > -1, prenota = sg.indexOf("prenota") > -1, conti = sg.indexOf("conti") > -1, gest = prenota || conti;
    if (!vuoleSito && !gest) gest = prenota = true; /* se tutto "funziona" si parte comunque da ciò che fa risparmiare tempo */
    var tipo = gest && vuoleSito ? "entrambi" : gest ? "gest" : "sito";
    var titolo = { gest: "Vi serve un gestionale su misura.", sito: "Vi serve un sito che vi faccia scegliere.", entrambi: "Vi servono un sito e un gestionale, collegati." }[tipo];
    var sost = function (t) { return t.replace("{chi}", s.chi).replace("{azione}", s.azione).replace("{cosa}", s.cosa); };
    var righe = [];
    if (gest) {
      if (prenota && conti) righe = [Q.righe.prenota[0], Q.righe.conti[0]];
      else righe = (prenota ? Q.righe.prenota : Q.righe.conti).slice(0, 2);
      righe = righe.concat(Q.righe.gest);
    }
    if (vuoleSito) righe = righe.concat(tipo === "entrambi" ? Q.righe.sito.slice(0, 2) : Q.righe.sito);
    righe = righe.map(sost);
    var intro = tipo === "sito" ? "Per farvi trovare e scegliere da chi non vi conosce, vi serve un sito in cui:" : tipo === "gest" ? "Per togliervi il lavoro ripetitivo di ogni giorno, vi serve un gestionale in cui:" : "Per farvi scegliere online e togliervi il lavoro ripetitivo, vi servono un sito e un gestionale in cui:";
    var anno = Math.round(stato.ore * 46);
    var w = lav(gest ? s.gest : s.sito) || D.lavori[0], w2 = tipo === "entrambi" ? lav(s.sito) : null;
    var nic = function (x) { return x.etichetta.split("·").pop().trim().toLowerCase(); };
    var uguale = function (x) { return s.nome.toLowerCase().indexOf(nic(x).split(" ")[0]) > -1; };
    var progetti = [w].concat(w2 ? [w2] : []), diversi = progetti.filter(function (x) { return !uguale(x); });
    var misura = !diversi.length ? "È proprio il vostro settore, ma il vostro non sarà una copia: lo costruiamo su come lavorate voi, con i vostri servizi, i vostri prezzi e i vostri colori."
      : (diversi.length < progetti.length ? "Il primo è proprio del vostro settore, il secondo è di un'altra attività (" + nic(diversi[0]) + "). "
      : (progetti.length > 1 ? "Sono progetti fatti per altre attività (" + diversi.map(nic).join(", ") + "). " : "Questo progetto è per un'altra attività (" + nic(w) + "). "))
        + "Il vostro lo costruiamo da zero per " + s.nome.toLowerCase() + ": le stesse funzioni utili, con i vostri servizi, i vostri " + s.chi + " e il vostro modo di lavorare.";
    var dt = Q.dati[gest ? "gest" : "sito"];
    stato.risultato = { s: s, w: w, titolo: titolo, righe: righe };
    var scheda = function (x) { return '<button class="q-progetto" data-guarda="' + x.id + '"><img src="assets/video/real/' + x.id + '.webp" alt="" loading="lazy"><span><small>' + esc(x.etichetta) + "</small><b>" + esc(x.titolo) + "</b><em>Guardatelo ↗</em></span></button>"; };
    var forte = function (r) { return esc(r).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); };
    return '<div class="q-esito"><div class="q-verdetto"><p class="q-passo">La soluzione per ' + esc(s.nome.toLowerCase()) + '</p><h3 class="q-dom">' + esc(titolo) + "</h3></div>" +
      '<p class="q-etichetta"><i>1</i>Cosa farà per voi</p><ul class="q-lista">' + righe.map(function (r) { return "<li>" + forte(r) + "</li>"; }).join("") + "</ul>" +
      (gest ? '<p class="q-etichetta"><i>2</i>Il tempo che vi restituisce</p><div class="q-ore"><strong>' + anno + '<small>ore l’anno</small></strong><span>Circa <b>' + String(stato.ore).replace(".", ",") + " ore a settimana</b> tra telefonate, messaggi e conti. Un gestionale fatto per voi ve ne restituisce buona parte.</span></div>" : "") +
      '<p class="q-etichetta"><i>' + (gest ? 3 : 2) + '</i>Lo abbiamo già costruito</p><div class="q-progetti">' + scheda(w) + (w2 ? scheda(w2) : "") + "</div>" +
      '<p class="q-misura"><b>Il vostro sarà su misura.</b> ' + esc(misura) + "</p>" +
      '<div class="q-dato">' + esc(dt.dato) + "<small>Fonte: " + esc(dt.fonte) + "</small></div>" +
      '<div class="q-finale"><p class="q-passo-dopo"><b>Prossimo passo: un confronto di 30 minuti.</b> Vi mostriamo come sarebbe per la vostra attività, prima di firmare qualsiasi cosa.</p>' +
      '<div class="q-azioni"><a class="bottone bottone--argento bottone--freccia" href="#contatti" data-prenota>Voglio vederlo per la mia attività <i aria-hidden="true">↗</i></a></div></div><button class="q-indietro" data-rifai>Rifate il test</button></div>';
  }
  carta.addEventListener("click", function (e) {
    var t = e.target.closest("button,a"); if (!t) return;
    if (t.dataset.s !== undefined) { stato.settore = +t.dataset.s; stato.passo = 1; disegna(); }
    else if (t.dataset.c !== undefined) {
      var v = Q.domande[stato.passo - 1].scelte[+t.dataset.c][1];
      if (typeof v === "number") stato.ore = v; else stato.segnali[stato.passo - 1] = v;
      stato.passo++; disegna();
    }
    else if (t.hasAttribute("data-indietro")) { stato.passo = Math.max(0, stato.passo - 1); disegna(); }
    else if (t.hasAttribute("data-salta")) { stato.aperta = ""; stato.passo++; disegna(); }
    else if (t.hasAttribute("data-rifai")) { nuovo(); }
    else if (t.dataset.guarda) { var w = lav(t.dataset.guarda); scegliTipo(w.tipo, w.id); $("#lavori").scrollIntoView({ behavior: "smooth" }); }
    else if (t.hasAttribute("data-prenota")) {
      var r = stato.risultato, sel = $("[data-settore]"), pr = $("[data-progetto]");
      Array.prototype.forEach.call(sel.options, function (o) { if (o.text === r.s.nome) sel.value = o.value || o.text; });
      if (!pr.value) pr.value = "Dal test: " + r.titolo + " " + r.righe.slice(0, 2).join("; ") + "." + (stato.aperta ? " Cosa ci fa perdere tempo: " + stato.aperta : "");
    }
  });
  carta.addEventListener("submit", function (e) { e.preventDefault(); stato.aperta = ($("textarea", carta).value || "").trim(); stato.passo++; disegna(); });
  nuovo();

  /* ---------- COMPARSA ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (v) { v.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("visto"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -10% 0px" });
    $$(".lavori__testa,.banco,.nota-lavori,.quiz__intro,.quiz .guscio,.servizi .sopratitolo,.servizi h2,.servizio,.metodo .sopratitolo,.metodo h2,.passi li,.garanzie>div,.chi__griglia>div,.contatti__griglia>div,.piede__dentro").forEach(function (el, i) { el.classList.add("compari"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  }

  /* ---------- MODULO (Netlify Forms, altrimenti email già compilata) ---------- */
  var mod = $("[data-modulo]"), esitoMod = $("[data-esito]");
  mod.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!mod.checkValidity()) { esitoMod.textContent = "Compilate nome, email e la spunta sulla privacy."; mod.reportValidity(); return; }
    var dati = new FormData(mod), corpo = new URLSearchParams(dati);
    esitoMod.textContent = "Invio in corso…";
    try {
      var r = await fetch("https://slinnova.slholding00.workers.dev/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: corpo.toString() });
      if (!r.ok) throw new Error(r.status);
      mod.reset(); esitoMod.textContent = "Grazie, richiesta inviata. Vi ricontattiamo per fissare il confronto iniziale.";
    } catch (err) {
      var testoMail = "Nome: " + dati.get("nome") + "\nAzienda: " + (dati.get("azienda") || "") + "\nTelefono: " + (dati.get("telefono") || "") + "\nSettore: " + dati.get("settore") + "\n\n" + (dati.get("progetto") || "");
      window.location.href = "mailto:info@slinnova.it?subject=" + encodeURIComponent("Richiesta dal sito") + "&body=" + encodeURIComponent(testoMail);
      esitoMod.textContent = "Si è aperta la vostra email con la richiesta già scritta: basta inviarla.";
    }
  });
})();
