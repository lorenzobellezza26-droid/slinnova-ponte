/* Atelier Uomo · demo SL Innova */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ridotto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const D = window.CATALOGO || { items: [], fam: {}, cut: [] };
  const P = Object.fromEntries(D.items.map(i => [i.h, i]));
  const euro = n => n.toFixed(2).replace(".", ",") + " €";
  const foto = f => `assets/img/p/${f}.webp`;
  const salva = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };

  /* comparsa allo scorrimento */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".appare,.frase").forEach(el => io.observe(el));

  /* orari: aperto ora (orari di esempio) */
  const ORARI = { 1: [[930, 1230], [1530, 1930]], 2: [[930, 1230], [1530, 1930]], 3: [[930, 1230], [1530, 1930]], 4: [[930, 1230], [1530, 1930]], 5: [[930, 1230], [1530, 1930]], 6: [[930, 1230], [1530, 1930]], 0: [] };
  ORARI[1] = [[1530, 1930]];
  const stato = $("#stato");
  if (stato) {
    const d = new Date(), g = d.getDay(), hm = d.getHours() * 100 + d.getMinutes();
    const aperto = ORARI[g].some(([a, b]) => hm >= a && hm < b);
    stato.classList.toggle("aperto", aperto);
    $("span", stato).textContent = aperto ? "Aperto ora" : (g === 0 ? "Oggi non sono indicati orari" : "Chiuso in questo momento");
    const riga = $(`.orari [data-g~="${g}"]`); if (riga) riga.classList.add("oggi");
  }

  /* titolo che entra parola per parola */
  $$("[data-parole]").forEach(h => {
    let k = 0;
    const giro = n => { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const fr = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p.trim()) { fr.append(p); return; } const s = document.createElement("span"); s.className = "parola"; s.style.animationDelay = (0.15 + k++ * 0.08) + "s"; s.textContent = p; fr.append(s); }); c.replaceWith(fr); }
      else if (c.nodeType === 1 && c.tagName !== "BR") giro(c);
    }); };
    giro(h); setTimeout(() => h.classList.add("fatto"), 2200);
  });

  /* ---------- borsa ---------- */
  let borsa = leggi("atelier-borsa", []);
  const bBtn = $("#apri-borsa"), bDlg = $("#borsa");
  const conta = () => { if (!bBtn) return; const n = borsa.reduce((a, r) => a + r.q, 0); const b = $("b", bBtn); b.textContent = n; b.classList.toggle("si", n > 0); };
  const disegnaBorsa = () => {
    if (!bDlg) return;
    const righe = $(".righe", bDlg);
    righe.innerHTML = borsa.length ? borsa.map((r, k) => { const p = P[r.h]; const scegli = !r.tg && p.d.length ? `<label class="tg-riga">${p.k || "Taglia"} <select data-tg-riga="${k}"><option value="">scegli</option>${p.d.map(t => `<option>${t}</option>`).join("")}</select></label>` : ""; return `<div class="riga"><img decoding="async"${p.l ? ' class="largo"' : ""} src="${foto(p.f[0])}" alt="" width="70" height="86"><div><b>${p.t}</b><span>${r.tg ? (p.k ? r.tg : "Taglia " + r.tg) + " · " : ""}${r.q} × ${euro(p.p)}</span>${scegli}</div><button type="button" data-togli="${k}">Togli</button></div>`; }).join("")
      : `<p class="nota" style="padding:30px 0">La borsa è vuota. Tocca un capo e scegli la taglia.</p>`;
    $(".totale b", bDlg).textContent = euro(borsa.reduce((a, r) => a + r.q * P[r.h].p, 0));
    $(".messaggio", bDlg).classList.remove("si");
    conta(); salva("atelier-borsa", borsa);
  };
  const aggiungi = (h, tg) => {
    const r = borsa.find(x => x.h === h && x.tg === tg); r ? r.q++ : borsa.push({ h, tg, q: 1 });
    disegnaBorsa(); if (bBtn) { bBtn.classList.remove("salta"); void bBtn.offsetWidth; bBtn.classList.add("salta"); }
  };
  const whatsapp = testo => { const u = "#demo" + encodeURIComponent(testo); const w = window.open(u, "_blank"); if (w) w.opener = null; else location.href = u; };
  if (bDlg) {
    bBtn.addEventListener("click", () => { disegnaBorsa(); bDlg.showModal(); });
    bDlg.addEventListener("click", e => {
      if (e.target === bDlg || e.target.closest(".chiudi")) bDlg.close();
      const t = e.target.closest("[data-togli]"); if (t) { borsa.splice(+t.dataset.togli, 1); disegnaBorsa(); }
      const m = e.target.closest("[data-msg]");
      if (m && borsa.some(r => !r.tg && P[r.h].d.length)) { const box = $(".messaggio", bDlg); $("textarea", box).value = "Scegli la taglia (o il colore) di ogni capo qui sopra, poi premi di nuovo."; box.classList.add("si"); return; }
      if (m && borsa.length) {
        const elenco = borsa.map(r => `• ${r.q} × ${P[r.h].t}${r.tg ? (P[r.h].k ? " (" + r.tg.toLowerCase() + ")" : " (taglia " + r.tg + ")") : (P[r.h].tg.length || P[r.h].r === "regalo" ? "" : " (che taglie avete?)")}`).join("\n");
        const tot = euro(borsa.reduce((a, r) => a + r.q * P[r.h].p, 0));
        const testo = m.dataset.msg === "ritiro"
          ? `Ciao! Vorrei passare in negozio a ${borsa.every(r => P[r.h].r === "regalo") ? "ritirare" : "provare e ritirare"}:\n${elenco}\nTotale ${tot}. Quando posso venire?`
          : `Ciao! Vorrei ordinare:\n${elenco}\nTotale ${tot}. ${borsa.reduce((a, r) => a + r.q, 0) > 1 ? "Me li spedite?" : "Me lo spedite?"}`;
        ;const box = $(".messaggio", bDlg); $("textarea", box).value = testo; box.classList.add("si"); whatsapp(testo);
      }
    });
    bDlg.addEventListener("change", e => { const s = e.target.closest("[data-tg-riga]"); if (!s || !s.value) return; const r = borsa[+s.dataset.tgRiga], gia = borsa.find(x => x !== r && x.h === r.h && x.tg === s.value); if (gia) { gia.q += r.q; borsa.splice(borsa.indexOf(r), 1); } else r.tg = s.value; disegnaBorsa(); });
    conta();
  }

  /* ---------- scheda prodotto con cambio colore ---------- */
  const sDlg = $("#scheda");
  let corrente = null, taglia = null;
  const mostraFoto = src => {
    const g = $(".galleria", sDlg), vecchia = $(".strato:not(.esce)", g);
    const nuova = new Image(); nuova.className = "strato esce"; nuova.alt = corrente.t; nuova.src = src;
    nuova.decode().catch(() => {}).then(() => {
      g.prepend(nuova); requestAnimationFrame(() => { nuova.classList.remove("esce"); if (vecchia) { vecchia.classList.add("esce"); setTimeout(() => vecchia.remove(), 700); } });
    });
  };
  const apri = h => {
    const p = P[h]; if (!p || !sDlg) return;
    const primo = !sDlg.open; corrente = p; taglia = null;
    $("h3", sDlg).textContent = p.t;
    $(".prezzo", sDlg).textContent = euro(p.p);
    $(".reparto", sDlg).textContent = { giubbotti: "Giubbotti e capispalla", jeans: "Jeans", tute: "Tute", maglieria: "Maglieria", felpe: "Felpe", accessori: "Accessori", profumi: "Profumi uomo", bambino: "Bambino", pantaloni: "Pantaloni", regalo: "Buono regalo" }[p.r] || "";
    $(".galleria", sDlg).classList.toggle("largo", !!p.l);
    const nt = $(".dati > .nota", sDlg); if (nt) nt.textContent = p.r === "regalo" ? "Prezzo aggiornato al 19 novembre 2026." : "Prezzi e taglie aggiornati al 19 novembre 2026.";
    if (primo) $(".galleria", sDlg).innerHTML = `<img decoding="async" class="strato" src="${foto(p.f[0])}" alt="${p.t}">`; else mostraFoto(foto(p.f[0]));
    $(".miniature", sDlg).innerHTML = p.f.length > 1 ? p.f.map((f, k) => `<button type="button" data-f="${f}" aria-current="${k === 0}" aria-label="Foto ${k + 1}"><img decoding="async" src="${foto(f)}" alt=""></button>`).join("") : "";
    const fam = !sDlg.classList.contains("base") && p.fam && D.fam[p.fam];
    $(".blocco-colori", sDlg).hidden = !fam;
    if (fam) {
      $(".colori", sDlg).innerHTML = fam.v.map(v => `<button type="button" style="--c:${v.c}" data-h="${v.h}" aria-pressed="${v.h === h}" aria-label="${v.n}" title="${v.n}"></button>`).join("");
      $(".nome-colore", sDlg).textContent = fam.v.find(v => v.h === h).n;
    }
    const tg = p.tg;
    $(".blocco-taglie .etichetta-campo", sDlg).firstChild.textContent = p.k || "Taglia";
    $(".blocco-taglie", sDlg).hidden = !p.tg.length;
    $(".taglie-scelta", sDlg).innerHTML = tg.map(t => `<button type="button" aria-pressed="false" ${p.d.includes(t) ? "" : "disabled"}>${t}</button>`).join("");
    $(".avviso", sDlg).textContent = p.r === "regalo" ? "" : !p.tg.length ? "Taglie: chiedi in negozio o su WhatsApp." : !p.d.length ? "Al momento esaurito: chiedi in negozio." : "";
    const mc = $(".messaggio-capo", sDlg); if (mc) mc.hidden = true;
    if (primo) sDlg.showModal();
  };
  if (sDlg) {
    document.addEventListener("click", e => { const a = e.target.closest("[data-apri]"); if (a) { e.preventDefault(); apri(a.dataset.apri); } });
    sDlg.addEventListener("click", e => {
      if (e.target === sDlg || e.target.closest(".chiudi")) { sDlg.close(); return; }
      const c = e.target.closest(".colori button"); if (c) { apri(c.dataset.h); return; }
      const m = e.target.closest(".miniature button"); if (m) { $$(".miniature button", sDlg).forEach(b => b.setAttribute("aria-current", b === m)); mostraFoto(foto(m.dataset.f)); return; }
      const t = e.target.closest(".taglie-scelta button"); if (t) { taglia = t.textContent; $$(".taglie-scelta button", sDlg).forEach(b => b.setAttribute("aria-pressed", b === t)); $(".avviso", sDlg).textContent = ""; $(".scelta-taglia", sDlg).textContent = taglia; return; }
      if (e.target.closest("[data-chiedi]")) {
        if (corrente.d.length && !taglia) { $(".avviso", sDlg).textContent = corrente.k ? "Scegli prima il colore." : "Scegli prima la taglia."; return; }
        const tgTesto = taglia ? (corrente.k ? ` (${taglia.toLowerCase()})` : ` in taglia ${taglia}`) : (corrente.tg.length || corrente.r === "regalo" ? "" : " (che taglie avete?)");
        $(".avviso", sDlg).textContent = "";
        whatsapp(`Ciao! Mi interessa ${corrente.t}${tgTesto}, ${euro(corrente.p)}. ${corrente.r === "regalo" ? "Come posso averlo?" : "È disponibile in negozio?"}`); return;
      }
      if (e.target.closest(".metti")) {
        if (corrente.tg.length && !taglia) { $(".avviso", sDlg).textContent = corrente.d.length ? (corrente.k ? "Scegli prima il colore." : "Scegli prima la taglia.") : "Al momento esaurito: chiedi in negozio."; return; }
        aggiungi(corrente.h, taglia); $(".avviso", sDlg).textContent = "Aggiunto alla borsa.";
      }
    });
    sDlg.addEventListener("close", () => { $(".scelta-taglia", sDlg).textContent = ""; });
  }

  /* ---------- newsletter: in anteprima l'iscrizione non parte, si conferma soltanto ---------- */
  const news = $(".modulo-news");
  if (news) news.addEventListener("submit", e => {
    e.preventDefault();
    const em = $("#news-email", news), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim()), cons = $("[name=consenso]", news).checked, esito = $(".esito", news);
    esito.textContent = !ok ? "Scrivi un indirizzo email valido." : !cons ? "Spunta il consenso per iscriverti." : "Grazie! In questa anteprima l’iscrizione non viene inviata: nel sito definitivo arriva al negozio.";
    esito.classList.toggle("bene", ok && cons);
  });

  /* ---------- catalogo: reparti, ricerca, taglie, ordine ---------- */
  const cat = $("#catalogo");
  if (cat) {
    const carte = $$(".card", cat); let rep = "tutti", tg = null, q = "";
    const filtra = () => {
      let n = 0;
      carte.forEach(c => {
        const ok = (rep === "tutti" || c.dataset.r === rep) && (!tg || c.dataset.s.split(" ").includes(tg)) && (!q || q.split(/\s+/).every(w => c.dataset.q.includes(w.length > 4 ? w.slice(0, -1) : w)));
        c.classList.toggle("via", !ok); if (ok) n++;
      });
      $("#conta").textContent = n + (n === 1 ? " articolo" : " articoli"); $("#vuoto").hidden = n > 0;
    };
    $$("[data-rep]").forEach(b => b.addEventListener("click", () => { rep = b.dataset.rep; $$("[data-rep]").forEach(x => x.setAttribute("aria-pressed", x === b)); filtra(); }));
    $$("[data-tg]").forEach(b => b.addEventListener("click", () => { tg = tg === b.dataset.tg ? null : b.dataset.tg; $$("[data-tg]").forEach(x => x.setAttribute("aria-pressed", x.dataset.tg === tg)); filtra(); }));
    $("#cerca").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); filtra(); });
    $("#ordina").addEventListener("change", e => {
      const v = e.target.value, k = { novita: (a, b) => b.dataset.n.localeCompare(a.dataset.n), su: (a, b) => a.dataset.p - b.dataset.p, giu: (a, b) => b.dataset.p - a.dataset.p }[v];
      carte.sort(k).forEach(c => cat.append(c));
    });
    /* dal cerchio di un reparto si parte puliti: niente ricerca o taglia rimaste da prima */
    $$("[data-vai-rep]").forEach(a => a.addEventListener("click", () => { q = ""; $("#cerca").value = ""; tg = null; $$("[data-tg]").forEach(x => x.setAttribute("aria-pressed", "false")); const b = $(`[data-rep="${a.dataset.vaiRep}"]`); if (b) b.click(); else filtra(); }));
    filtra();
  }

  /* ---------- giostra dei capi: ogni capo e' disegnato alla sua misura finale ---------- */
  $$(".palco3d").forEach(palco => {
    const voci = $$(".giostra button", palco), n = voci.length, passo = 360 / n;
    let ang = 0, vel = ridotto ? 0 : -0.06, trascina = null, ultimoX = 0, fermo = 0, W = 0, H = 0, base = 0, Rx = 0, fronte = -1;
    const nome = $(".giostra-nome", palco.parentNode);
    const misura = () => { W = palco.clientWidth; H = palco.clientHeight; base = Math.min(270, W * 0.4, H * 0.62); Rx = W * 0.36; };
    const disegna = () => {
      let migliore = -2, k = 0;
      voci.forEach((v, i) => {
        const a = (i * passo + ang) * Math.PI / 180, z = Math.cos(a), f = (z + 1) / 2, s = 0.42 + 0.58 * f;
        const w = Math.round(base * s), h = Math.round(w * 1.25), x = Math.round(W / 2 + Math.sin(a) * Rx - w / 2), y = Math.round(H * 0.44 - h / 2 - (1 - f) * H * 0.06);
        /* ogni capo alla sua misura finale (niente scale: bordi nitidi); niente drop-shadow ricalcolato, l'ombra e' fissa in CSS */
        v.style.cssText = `width:${w}px;height:${h}px;transform:translate(${x}px,${y}px);z-index:${Math.round(f * 100)};filter:brightness(${(0.35 + 0.65 * f).toFixed(2)})`;
        if (z > migliore) { migliore = z; k = i; }
      });
      if (k !== fronte && nome) { fronte = k; const p = P[voci[k].dataset.apri]; $("b", nome).textContent = p.t; $("span", nome).textContent = euro(p.p); }
    };
    let visibile = false, gira = false;
    const giro = () => { if (!visibile) { gira = false; return; } if (trascina === null && performance.now() > fermo) ang += vel; disegna(); requestAnimationFrame(giro); };
    new IntersectionObserver(es => { visibile = es[0].isIntersecting; if (visibile && !gira) { gira = true; requestAnimationFrame(giro); } }).observe(palco);
    palco.addEventListener("pointerdown", e => { trascina = e.clientX; ultimoX = e.clientX; palco.dataset.mosso = ""; });
    palco.addEventListener("pointermove", e => { if (trascina === null) return; const dx = e.clientX - ultimoX; ultimoX = e.clientX; ang += dx * 0.3; if (Math.abs(e.clientX - trascina) > 6 && !palco.dataset.mosso) { palco.dataset.mosso = "1"; try { palco.setPointerCapture(e.pointerId); } catch (_) {} } });
    const fine = () => { if (trascina === null) return; trascina = null; fermo = performance.now() + 2500; const da = ang, a = Math.round(ang / passo) * passo, t0 = performance.now(); const an = t => { const q = Math.min(1, (t - t0) / 400); ang = da + (a - da) * (1 - Math.pow(1 - q, 3)); if (q < 1) requestAnimationFrame(an); }; requestAnimationFrame(an); };
    palco.addEventListener("pointerup", fine); palco.addEventListener("pointercancel", fine);
    palco.addEventListener("click", e => { if (palco.dataset.mosso) { e.stopPropagation(); e.preventDefault(); } }, true);
    $$(".giostra-frecce button", palco.parentNode).forEach(b => b.addEventListener("click", () => { fermo = performance.now() + 4000; const da = ang, a = (Math.round(ang / passo) + +b.dataset.dir) * passo, t0 = performance.now(); const an = t => { const q = Math.min(1, (t - t0) / 600); ang = da + (a - da) * (1 - Math.pow(1 - q, 3)); if (q < 1) requestAnimationFrame(an); }; requestAnimationFrame(an); }));
    addEventListener("resize", () => { misura(); disegna(); }); misura(); disegna();
  });

  /* ---------- film a fotogrammi guidato dallo scorrimento ----------
     un fotogramma alla volta (mai due sovrapposti), caricamento dal grossolano al fine,
     decodifica solo dei fotogrammi vicini, nessun ciclo quando la pagina e' ferma */
  const film = $(".film");
  if (film) {
    const c = $("canvas", film), ctx = c.getContext("2d"), n = +film.dataset.n, tappe = $$(".tappa", film), barra = $(".avanzamento i", film);
    const fuochi = (film.dataset.fuochi || "").split(",").map(Number), FINE = 0.8;
    /* telefono: si parte con la targa vera in vista (taglio a destra) e si scivola dolcemente al centro della porta */
    const fm = k => { const x = Math.min(1, k / 64); return 0.5 + 0.5 * (1 - x * x * (3 - 2 * x)); };
    const eVerticale = () => innerHeight > innerWidth;
    let verticale = eVerticale(), cartella = verticale ? "m" : "d", giro = 0;
    let t = 0, dest = 0, disegnato = -1, attivo = false;
    const ordine = [], visto = new Set();
    [16, 8, 4, 2, 1].forEach(s => { for (let i = 0; i < n; i += s) if (!visto.has(i)) { visto.add(i); ordine.push(i); } });
    if (!visto.has(n - 1)) ordine.push(n - 1);
    /* fluidita' (12/12/2026, come LG Group): i fotogrammi arrivano compressi (fetch) e si decodificano FUORI dal thread
       principale con createImageBitmap, gia' alla misura del canvas, solo attorno alla posizione e prima nel verso dello
       scorrimento. Si disegna sempre un fotogramma gia' pronto: nessuna decodifica dentro il fotogramma disegnato. */
    const DIM = { d: [1920, 1068], m: [1080, 1908] };
    const DAVANTI = 10, DIETRO = 3, LIBERA = 40;
    let file = [], bmp = new Map(), misBmp = "", kCor = 0, verso = 1, decInCorso = 0;
    const ok = i => { const b = bmp.get(i); return !!b && b !== "in"; };
    let coda = 0, inVolo = 0;
    const carica = () => {
      while (inVolo < 6 && coda < ordine.length) {
        const i = ordine[coda++], g = giro; inVolo++;
        fetch(`assets/film/${cartella}/f${String(i).padStart(3, "0")}.webp`)
          .then(r => (r.ok ? r.blob() : Promise.reject(r.status)))
          .then(b => { if (g === giro) file[i] = b; }, () => {})
          .then(() => { if (g !== giro) return; inVolo--; decodifiche(); carica(); });
      }
    };
    /* misura a cui serve il fotogramma: quella con cui si disegna (mai piu' grande dell'originale) */
    const dimensione = () => { const W = c.width, H = c.height, [iw, ih] = DIM[cartella]; let w, h;
      if (verticale && iw > ih && ih * W / iw < H) { w = W; h = ih * W / iw; } else { const s = Math.max(W / iw, H / ih); w = iw * s; h = ih * s; }
      if (w > iw) { w = iw; h = ih; } return [Math.max(1, Math.round(w)), Math.max(1, Math.round(h))]; };
    function decodifiche() {
      const [w, h] = dimensione(), m = cartella + w + "x" + h;
      if (m !== misBmp) { bmp.forEach(b => { if (b !== "in") b.close(); }); bmp = new Map(); misBmp = m; }
      /* il piu' vicino gia' pronto resta sempre: e' quello che si vede finche' arrivano gli altri */
      const tieni = vicino(kCor);
      bmp.forEach((b, i) => { if (b !== "in" && i !== tieni && Math.abs(i - kCor) > LIBERA) { b.close(); bmp.delete(i); } });
      while (decInCorso < 3) {
        let scelto = -1;
        for (let d = 0; d <= DAVANTI && scelto < 0; d++) for (const v of d ? [verso, -verso] : [1]) {
          if (v === -verso && d > DIETRO) continue; const i = kCor + v * d;
          if (i >= 0 && i < n && file[i] && !bmp.has(i)) { scelto = i; break; } }
        /* rete lenta: se vicino non c'e' ancora nulla di pronto, si decodifica il file arrivato piu' vicino */
        if (scelto < 0) { const t0 = vicino(kCor);
          if (t0 < 0 || Math.abs(t0 - kCor) > 16) for (let d = 0; d < n && scelto < 0; d++) for (const i of [kCor + d, kCor - d]) if (i >= 0 && i < n && file[i] && !bmp.has(i)) { scelto = i; break; } }
        if (scelto < 0) return;
        const i = scelto, g = giro, mm = misBmp; decInCorso++; bmp.set(i, "in");
        createImageBitmap(file[i], { resizeWidth: w, resizeHeight: h, resizeQuality: "high" })
          .then(b => { if (g !== giro || mm !== misBmp) { b.close(); return; } bmp.set(i, b); if (!film.classList.contains("pronta") && i === 0) film.classList.add("pronta"); disegnato = -1; sveglia(); },
                () => { if (g === giro && mm === misBmp) bmp.delete(i); })
          .then(() => { decInCorso--; decodifiche(); });
      }
    }
    const vicino = i => { for (let d = 0; d < n; d++) { if (ok(i - d)) return i - d; if (ok(i + d)) return i + d; } return -1; };
    const misura = () => { const dpr = Math.min(devicePixelRatio || 1, 2.5), w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; disegnato = -1; } };
    /* in verticale (telefono, iPad in piedi) il fotogramma sta intero in larghezza, sotto la testata: formato cinema, testo sul fondo scuro.
       in orizzontale copre lo schermo e il taglio segue il soggetto del fotogramma (insegna e porta, poi tavolo, poi camerino) */
    const copri = (im, k) => { const W = c.width, H = c.height, [iw, ih] = DIM[cartella], dpr = W / c.clientWidth;
      if (verticale && iw > ih && ih * W / iw < H) { const h = ih * W / iw, y = Math.min(H - h, sotto * dpr); ctx.fillStyle = "#0a0a0a"; ctx.fillRect(0, 0, W, H); ctx.drawImage(im, 0, y, W, h); return; }
      const s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s, f = cartella === "d" ? (fuochi[k] || 0.5) : fm(k);
      const x = (W - w) * f; ctx.drawImage(im, x, (H - h) / 2, w, h); };
    /* il poster (prima immagine, prima del canvas) si dispone esattamente come il fotogramma 0 sul canvas */
    const poster = $(".poster", film);
    const allinea = () => { if (!poster) return; const W = c.clientWidth, H = c.clientHeight, iw = cartella === "m" ? 720 : 1920, ih = cartella === "m" ? 1272 : 1068;
      if (verticale && iw > ih && ih * W / iw < H) { const h = ih * W / iw; poster.style.cssText = `object-fit:contain;object-position:50% 0;transform:translateY(${Math.round(Math.min(H - h, sotto))}px)`; return; }
      const f = cartella === "d" ? (fuochi[0] || 0.5) : fm(0); poster.style.cssText = `object-fit:cover;object-position:${(f * 100).toFixed(1)}% 50%`; };
    const testa = $(".top"), palco = $(".palco", film); let sotto = 0;
    const disegna = () => {
      /* il film occupa lo scorrimento fino a FINE; poi, come nel film di Purple, il negozio si allarga e lascia il posto al look */
      const k = Math.round(Math.min(1, t / FINE) * (n - 1));
      if (k !== kCor) { verso = k > kCor ? 1 : -1; kCor = k; decodifiche(); }
      const a = ok(k) ? k : vicino(k);
      const u = Math.max(0, (t - FINE) / (1 - FINE)); palco.style.setProperty("--u", u.toFixed(3)); finale(u);
      const s2 = verticale && testa ? Math.max(0, Math.round(testa.getBoundingClientRect().bottom - palco.getBoundingClientRect().top)) : 0; if (s2 !== sotto) { sotto = s2; disegnato = -1; allinea(); }
      barra.style.transform = `scaleX(${t})`; film.classList.toggle("avviata", t > 0.002);
      let corr = verticale ? tappe.filter(el => +el.dataset.t.split("-")[0] <= t).pop() : null;
      if (corr && t > FINE + 0.004 && +corr.dataset.t.split("-")[0] < FINE) corr = null; /* telefono: durante l'oblo' nessun testo sotto */
      tappe.forEach(el => { const [da, a2] = el.dataset.t.split("-").map(Number); el.classList.toggle("su", verticale ? el === corr : t >= da && t <= a2); });
      if (a < 0 || a === disegnato) return; disegnato = a;
      ctx.imageSmoothingQuality = "high"; copri(bmp.get(a), a);
    };
    /* finale: il marchio Atelier compare sulla tenda del camerino, si apre come un oblo' e dentro il manichino si veste;
       poi l'anello si allarga oltre lo schermo e si e' nel camerino (carta da parati del logo, come la sezione sotto) */
    const portale = $(".portale", film), anello = $(".anello", film), marchio = $(".marchio", film), sip = $(".sipario", film);
    const manF = portale && $(".man-finale", portale), capiF = portale ? $$(".capo", portale) : [], baseF = portale && $(".base", portale);
    const cerchi = anello ? $$("circle", anello) : [], insF = portale && $(".insegna-f", portale);
    /* camerino vero: parete orizzontale (computer) o verticale (telefono); il tappeto di juta sta sotto i piedi del manichino */
    const PARETE = { d: { src: "assets/img/camerino-parete-16x9.webp", w: 1920, h: 1080, tx: 0.615, ty: 0.905, ix: 0.42, iy: 0.33, iw: 0.176 },
                     m: { src: "assets/img/camerino-parete-9x16.webp", w: 1080, h: 1920, tx: 0.526, ty: 0.91, ix: 0.2, iy: 0.5, iw: 0.3 } };
    const ss = (a, b, x) => { const v = Math.min(1, Math.max(0, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
    let ultimoU = -1;
    if (portale) Object.values(PARETE).forEach(P => { const im = new Image(); im.src = P.src; im.decode().catch(() => {}); });
    /* pronti in anticipo: oblo', marchio e anello restano sempre disegnati, all'1% di opacita' e grandi pochi pixel,
       cosi' la scheda video li prepara al caricamento e non nel momento in cui si entra in camerino (prima: scatto di 0,15 s) */
    const quasiZero = x => Math.max(0.01, x);
    /* fluidita' (12/12/2026): la parete del camerino, il manichino, l'insegna e il marchio hanno una misura fissa e si
       muovono solo con transform (lavoro della scheda video); prima cambiavano misura a ogni fotogramma e la parete
       da 1920 px si ridisegnava ogni volta, con blocchi fino a 0,3 s */
    let stanza = null, ombra = null, oblo = null, dentro = null;
    if (portale) {
      stanza = document.createElement("div"); stanza.className = "stanza";
      ombra = document.createElement("div"); ombra.className = "ombra";
      /* l'oblo' e' un cerchio vero (bordo arrotondato) che si ingrandisce con transform; dentro, il camerino resta fermo
         con la scala opposta. Prima era un clip-path ridisegnato a ogni fotogramma: il costo maggiore del finale. */
      oblo = document.createElement("div"); oblo.className = "oblo";
      dentro = document.createElement("div"); dentro.className = "dentro";
      dentro.append(stanza, ombra, ...portale.children); oblo.append(dentro); portale.append(oblo);
    }
    const fissa = (el, w, h) => { const k = w.toFixed(1) + "x" + (h == null ? "" : h.toFixed(1));
      if (el._k !== k) { el._k = k; el.style.width = w.toFixed(1) + "px"; if (h != null) el.style.height = h.toFixed(1) + "px"; } };
    const sposta = (el, x, y, sc, centro) => { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)${centro ? " translate(-50%,-50%)" : ""} scale(${sc.toFixed(4)})`; };
    /* centro della tenda del camerino nell'ultimo fotogramma, in coordinate dello schermo */
    const tenda = () => {
      const W = c.clientWidth, H = c.clientHeight, d = cartella === "d", iw = d ? 1920 : 1080, ih = d ? 1068 : 1908;
      const s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s, f = d ? (fuochi[n - 1] || 0.5) : fm(n - 1);
      return [(W - w) * f + (d ? 0.549 : 0.773) * w, (H - h) / 2 + 0.52 * h, W, H];
    };
    function finale(u) {
      if (!portale || Math.abs(u - ultimoU) < 0.0005) return; ultimoU = u;
      const [tx, ty, W, H] = tenda(), v = H > W;
      const R0 = v ? Math.min(W * 0.36, H * 0.2) : Math.min(H * 0.3, W * 0.22);
      const cx = Math.min(W - R0 - 16, Math.max(R0 + 16, tx)), cy = Math.min(H - R0 - 16, Math.max(R0 + 16, ty));
      $$("canvas, .poster", film).forEach(el => { el.style.transformOrigin = `${tx}px ${ty}px`; });
      const p1 = ss(0, 0.2, u), pd = ss(0.16, 0.3, u), e = ss(0.7, 1, u);
      const Rm = R0 * (0.78 + 0.22 * p1), Rmax = Math.hypot(W, H) * 1.05, R = Rm + (Rmax - Rm) * e * e;
      sip.style.opacity = (0.55 * p1 + 0.45 * e).toFixed(3);
      /* l'oblo' e la carta da parati: si apre dentro il marchio, poi si allarga a tutto schermo */
      const B = Rmax, sc = Math.max(0.002, (R * pd) / B), kk = [cx, cy, B, W, H].map(x => x.toFixed(1)).join();
      if (oblo._k !== kk) { oblo._k = kk;
        oblo.style.cssText = `left:${(cx - B).toFixed(1)}px;top:${(cy - B).toFixed(1)}px;width:${(2 * B).toFixed(1)}px;height:${(2 * B).toFixed(1)}px`;
        dentro.style.left = (B - cx).toFixed(1) + "px"; dentro.style.top = (B - cy).toFixed(1) + "px";
        dentro.style.width = W + "px"; dentro.style.height = H + "px"; dentro.style.transformOrigin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`; }
      oblo.style.transform = `scale(${sc.toFixed(5)})`; dentro.style.transform = `scale(${(1 / sc).toFixed(5)})`;
      portale.style.visibility = "visible"; oblo.style.opacity = R * pd > 0.5 ? "1" : "0.01";
      portale.style.setProperty("--gx", cx + "px"); portale.style.setProperty("--gy", cy + "px");
      /* il marchio vero: compare sulla tenda, poi la scritta svanisce e resta l'anello d'oro */
      fissa(marchio, 2 * R0 / 0.98); sposta(marchio, cx, cy, Rm / R0, true);
      marchio.style.opacity = quasiZero(p1 * (1 - ss(0.26, 0.4, u))).toFixed(3);
      anello.style.opacity = quasiZero(pd * (1 - ss(0.74, 0.86, u))).toFixed(3);
      cerchi.forEach((k, i) => { k.setAttribute("cx", cx.toFixed(1)); k.setAttribute("cy", cy.toFixed(1)); k.setAttribute("r", (R * (i ? 0.949 : 1)).toFixed(1)); k.style.strokeWidth = ((i ? 0.0128 : 0.0255) * Rm).toFixed(2) + "px"; });
      /* il manichino: prima dentro l'oblo', poi al suo posto nel camerino */
      /* la parete del camerino a fine corsa: copre lo schermo (computer) o la parte alta (telefono, il testo sta sul nero sotto) */
      const P = PARETE[v ? "m" : "d"], fh = v ? H * 0.5 : H * 0.84;
      let Pw, Ph, fx, fy;
      if (v) { Pw = W * 1.06; Ph = Pw * P.h / P.w; fx = W / 2; fy = H * 0.37; }
      else { const k = Math.max(W / P.w, H / P.h); Pw = P.w * k; Ph = P.h * k; fx = (W - Pw) / 2 + P.tx * Pw; fy = (H - Ph) / 2 + P.ty * Ph - 0.458 * fh; }
      const mx = cx + (fx - cx) * e, my = cy + (fy - cy) * e, mh = 1.74 * R0 + (fh - 1.74 * R0) * e;
      const r = mh / fh;
      fissa(manF, fh * 638 / 1400, fh); sposta(manF, mx, my, r, true);
      /* la stanza segue il manichino: stessa scala, il tappeto sempre sotto i suoi piedi */
      const pw = Pw * r, ph = Ph * r, px = mx - P.tx * pw, py = my + 0.458 * mh - P.ty * ph;
      if (stanza._src !== P.src) { stanza._src = P.src; stanza.style.backgroundImage = `linear-gradient(180deg,#0a0a0a,rgba(10,10,10,0) 7%,rgba(10,10,10,0) 84%,#0a0a0a),url(${P.src})`; }
      fissa(stanza, Pw, Ph); sposta(stanza, px, py, r, false);
      ombra.hidden = v;
      /* l'insegna Atelier si accende sulla parete quando si entra */
      const sw = P.iw * pw, sy = Math.max(py + P.iy * ph, (testa ? Math.max(0, testa.getBoundingClientRect().bottom - Math.max(0, palco.getBoundingClientRect().top)) : 64) + 0.4 * sw); /* mai sotto la testata (iPad in piedi) */
      fissa(insF, P.iw * Pw); sposta(insF, px + P.ix * pw, sy, r, true); insF.style.opacity = quasiZero(ss(0.74, 0.94, u)).toFixed(3);
      baseF.style.opacity = quasiZero(ss(0.28, 0.4, u)).toFixed(3);
      /* i capi arrivano uno alla volta dall'alto, con un riflesso d'oro quando si posano */
      let luce = 0;
      capiF.forEach((im, i) => { const q = ss(0.4 + 0.1 * i, 0.5 + 0.1 * i, u); luce = Math.max(luce, Math.sin(Math.PI * q));
        im.style.opacity = quasiZero(q).toFixed(3); im.style.transform = `translateY(${(-(1 - q) * 5).toFixed(2)}%)`; });
      /* il riflesso cambia a scatti di un decimo: ogni cambio ridisegna il manichino, cosi' sono pochi */
      const lq = Math.round(luce * 10) / 10, fl = lq > 0 ? `drop-shadow(0 0 ${(9 * lq).toFixed(1)}px rgba(227,196,126,${(0.35 * lq).toFixed(2)}))` : "none";
      if (manF._f !== fl) { manF._f = fl; manF.style.filter = fl; }
    }
    const progresso = () => { const r = film.getBoundingClientRect(), corsa = r.height - innerHeight; return Math.min(1, Math.max(0, -r.top / corsa)); };
    const passo = () => {
      dest = progresso(); const d = dest - t; t = Math.abs(d) < 0.0005 ? dest : t + d * 0.2;
      misura(); disegna();
      if (t !== dest) requestAnimationFrame(passo); else { attivo = false; riposo(); }
    };
    /* a riposo i livelli del finale tornano normali e si ridisegnano nitidi alla misura vera;
       appena si scorre tornano livelli della scheda video (classe "in-moto") */
    let tRiposo = 0;
    const riposo = () => { clearTimeout(tRiposo); tRiposo = setTimeout(() => film.classList.remove("in-moto"), 180); };
    function sveglia() { clearTimeout(tRiposo); if (!film.classList.contains("in-moto")) film.classList.add("in-moto"); if (!attivo) { attivo = true; requestAnimationFrame(passo); } }
    /* densita' dello schermo che cambia (finestra spostata su un altro monitor, zoom): il canvas si rimisura subito */
    const segui = () => matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", () => { misura(); disegnato = -1; sveglia(); segui(); }, { once: true }); segui();
    /* rotazione o finestra che cambia forma: si passa all'altra serie di fotogrammi allo stesso punto del film */
    const cambiaFormato = () => {
      const v = eVerticale(); disegnato = -1; ultimoU = -1; allinea(); /* esame 9: il finale si ricalcola se lo schermo ruota */
      if (v !== verticale) {
        verticale = v; cartella = v ? "m" : "d"; giro++; file = []; coda = 0; inVolo = 0; decInCorso = 0;
        bmp.forEach(b => { if (b !== "in") b.close(); }); bmp = new Map(); misBmp = "";
        const k = Math.round(Math.min(1, progresso() / FINE) * (n - 1)); kCor = k;
        ordine.sort((x, y) => (x === k ? -1 : y === k ? 1 : 0));
        carica(); allinea();
      }
      sveglia();
    };
    addEventListener("scroll", sveglia, { passive: true });
    addEventListener("resize", cambiaFormato);
    addEventListener("orientationchange", cambiaFormato);
    misura(); allinea(); carica(); sveglia();
    /* la misura del canvas cambia (finestra, zoom): i fotogrammi pronti si rifanno alla nuova misura */
    addEventListener("resize", () => { misura(); decodifiche(); });
  }

  /* ---------- camerino componibile: i capi scelti vestono il manichino ---------- */
  const cam = $("#camerino-app");
  if (cam) {
    const NOMI = { capospalla: "Capospalla", sopra: "Sopra", sotto: "Sotto", accessori: "Accessorio" };
    const ORDINE = ["capospalla", "sopra", "sotto", "accessori"];
    const X = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    let look = leggi("atelier-look", {}), filtro = "capospalla";
    if (!look || typeof look !== "object") look = {};
    const bLook = $("[data-borsa-look]", cam);
    const pezzi = $(".pezzi", cam), tavola = $(".tavola", cam), man = $(".manichino", cam), elenco = $(".elenco-look", cam);
    const DIR = man.dataset.dir, STRATI = new Set((man.dataset.strati || "").split(" ").filter(Boolean));
    const pezzoDi = img => D.cut.find(c => c.img === img);
    Object.keys(look).forEach(s => { const c = pezzoDi(look[s]); if (!c || c.s !== s) delete look[s]; });
    const zaino = c => /^zaino/.test(c.img);
    // ordine degli strati: pantalone, cintura, maglia, capospalla; lo zaino sta a terra davanti a tutto
    const livello = c => c.s === "accessori" ? (zaino(c) ? 5 : 2) : { sotto: 1, sopra: 3, capospalla: 4 }[c.s];
    const cache = new Map();
    const strato = img => {
      if (cache.has(img)) return cache.get(img);
      const c = pezzoDi(img), el = new Image();
      el.className = "strato"; el.alt = ""; el.decoding = "async"; el.draggable = false; el.dataset.img = img; el.dataset.s = c.s;
      el.sizes = man.dataset.sizes; el.srcset = `${DIR}${img}-p.webp ${man.dataset.wp}w, ${DIR}${img}-g.webp ${man.dataset.wg}w`; el.src = `${DIR}${img}-g.webp`;
      el.style.zIndex = livello(c);
      cache.set(img, el); return el;
    };
    const vesti = () => {
      const voluti = new Set(ORDINE.map(s => look[s]).filter(i => i && STRATI.has(i)));
      $$(".strato", man).forEach(el => {
        if (voluti.has(el.dataset.img)) return;
        el.classList.remove("su"); clearTimeout(el._via);
        el._via = setTimeout(() => { if (!el.classList.contains("su")) el.remove(); }, ridotto ? 0 : 520);
      });
      // la maglia sotto un giubbotto aperto si vede solo fra i bordi del giubbotto
      const giu = look.capospalla && STRATI.has(look.capospalla) ? look.capospalla : null;
      // e le spalle della base piu alte di quelle del giubbotto restano nascoste
      const bi = $("img.base", man), bm = giu ? `url("${DIR}${giu}-base.webp")` : "none";
      if (bi) { bi.style.webkitMaskImage = bm; bi.style.maskImage = bm; }
      voluti.forEach(i => {
        const el = strato(i); clearTimeout(el._via);
        if (el.dataset.s === "sopra") { const m = giu ? `url("${DIR}${giu}-maschera.webp")` : "none"; el.style.webkitMaskImage = m; el.style.maskImage = m; }
        if (el.classList.contains("su") && el.isConnected) return;
        if (!el.isConnected) man.append(el);
        const mostra = () => requestAnimationFrame(() => requestAnimationFrame(() => { if (voluti.has(i) && el.isConnected) el.classList.add("su"); }));
        el.complete && el.naturalWidth ? mostra() : el.decode().then(mostra, mostra);
      });
    };
    const disegnaPezzi = () => {
      pezzi.innerHTML = D.cut.filter(c => c.s === filtro).map(c => { const p = P[c.h], su = look[c.s] === c.img; return `<button type="button" class="pezzo${su ? " dentro" : ""}" data-img="${c.img}" aria-pressed="${su}" aria-label="${su ? "Togli dal manichino" : "Fai indossare al manichino"}: ${p.t}, ${euro(p.p)}"><img decoding="async" src="assets/img/cut/${c.img}.webp" alt="" loading="lazy"><span>${p.t}<br>${euro(p.p)}</span></button>`; }).join("");
    };
    const disegnaElenco = () => {
      const righe = ORDINE.map(s => {
        const c = look[s] && pezzoDi(look[s]);
        if (!c) return `<li class="vuota"><span class="tipo">${NOMI[s]}</span><span class="invito">Scegli dallo scaffale</span></li>`;
        const p = P[c.h], nascosta = s === "accessori" && !zaino(c) && look.sopra ? '<span class="nota-capo">Coperta dalla maglia</span>' : "";
        return `<li class="pieno"><img src="assets/img/cut/${c.img}.webp" alt="" loading="lazy" decoding="async"><span class="testo"><span class="tipo">${NOMI[s]}</span><b>${p.t}</b><span class="prezzo">${euro(p.p)}</span>${nascosta}</span><button class="togli" type="button" data-togli="${s}" aria-label="Togli ${p.t}">${X}</button></li>`;
      });
      const vuoto = !ORDINE.some(s => look[s]);
      elenco.innerHTML = (vuoto ? '<li class="suggerimento">Tocca un capo dallo scaffale: il manichino lo indossa subito.</li>' : "") + righe.join("");
      elenco.classList.toggle("vuoto", vuoto);
    };
    const disegnaLook = () => {
      vesti(); disegnaElenco();
      const scelti = ORDINE.map(s => look[s]).map(pezzoDi).filter(Boolean);
      $(".tot b", cam).textContent = euro(scelti.reduce((a, c) => a + P[c.h].p, 0));
      $(".tot small", cam).textContent = scelti.length ? `${scelti.length} ${scelti.length === 1 ? "capo" : "capi"} nel look` : "Il tuo look";
      man.setAttribute("aria-label", scelti.length ? "Manichino vestito con: " + scelti.map(c => P[c.h].t).join(", ") : "Manichino con maglia e pantalone scuri di base");
      salva("atelier-look", look); disegnaPezzi(); bLook.textContent = "Metti tutto in borsa"; bLook.disabled = !scelti.length;
      if ($(".prova", cam).classList.contains("si")) componi();
    };
    // un tocco mette il capo addosso al manichino; un secondo tocco sullo stesso capo lo toglie
    const metti = (img, soloMetti) => {
      const c = pezzoDi(img); if (!c) return;
      if (look[c.s] === img && !soloMetti) delete look[c.s]; else look[c.s] = img;
      if (filtro !== c.s) filtro = c.s;
      $$("[data-slot]", cam).forEach(b => b.setAttribute("aria-pressed", b.dataset.slot === filtro));
      disegnaLook();
    };
    $$("[data-slot]", cam).forEach(b => b.addEventListener("click", () => { filtro = b.dataset.slot; $$("[data-slot]", cam).forEach(x => x.setAttribute("aria-pressed", x === b)); disegnaPezzi(); }));
    // trascinamento (mouse e dito) sul manichino
    let fant = null, da = null, partito = false;
    pezzi.addEventListener("pointerdown", e => { const b = e.target.closest(".pezzo"); if (!b) return; da = { b, x: e.clientX, y: e.clientY, id: e.pointerId }; partito = false; });
    addEventListener("pointermove", e => {
      if (!da || e.pointerId !== da.id) return;
      if (!partito && Math.hypot(e.clientX - da.x, e.clientY - da.y) > 8) { partito = true; fant = new Image(); fant.className = "fantasma"; fant.src = $("img", da.b).src; document.body.append(fant); }
      if (partito) { e.preventDefault(); fant.style.left = e.clientX + "px"; fant.style.top = e.clientY + "px"; const r = tavola.getBoundingClientRect(); tavola.classList.toggle("sopra", e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom); }
    }, { passive: false });
    addEventListener("pointerup", e => {
      if (!da) return;
      if (partito) { const sopra = tavola.classList.contains("sopra"); fant.remove(); fant = null; tavola.classList.remove("sopra"); if (sopra) metti(da.b.dataset.img, true); }
      else metti(da.b.dataset.img);
      da = null;
    });
    addEventListener("pointercancel", () => { if (fant) fant.remove(); fant = null; da = null; partito = false; tavola.classList.remove("sopra"); });
    pezzi.addEventListener("keydown", e => { const b = e.target.closest(".pezzo"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); metti(b.dataset.img); } });
    cam.addEventListener("click", e => {
      const t = e.target.closest("[data-togli]"); if (t) { delete look[t.dataset.togli]; disegnaLook(); const altro = $(".togli", elenco); (altro || $(".pezzo", pezzi) || man).focus?.(); }
      if (e.target.closest("[data-sorprendimi]")) { look = {}; ORDINE.forEach(s => { const l = D.cut.filter(c => c.s === s && !/^cintur/.test(c.img)); if (l.length && (s !== "accessori" || Math.random() < 0.5)) look[s] = l[Math.floor(Math.random() * l.length)].img; }); disegnaLook(); }
      if (e.target.closest("[data-svuota]")) { look = {}; disegnaLook(); }
      if (e.target.closest("[data-borsa-look]")) { ORDINE.map(s => look[s]).map(pezzoDi).filter(Boolean).forEach(c => { if (!borsa.some(r => r.h === c.h)) aggiungi(c.h, null); }); bLook.textContent = borsa.some(r => !r.tg && P[r.h].d.length) ? "Nella borsa: scegli le taglie" : "Look nella borsa"; }
      if (e.target.closest("[data-prova]")) { const f = $(".prova", cam); f.classList.add("si"); componi(); f.scrollIntoView({ behavior: ridotto ? "auto" : "smooth", block: "nearest" }); }
      if (e.target.closest("[data-manda-prova]")) { const f = $(".prova", cam); componi(); if (!valida()) return; whatsapp($("textarea", f).value); }
    });
    // i capi si scaricano quando il camerino si avvicina, cosi' compaiono subito al tocco
    const precarica = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; precarica.disconnect();
      STRATI.forEach(i => { if (pezzoDi(i)) strato(i); });
      D.cut.filter(c => c.s === "capospalla" && STRATI.has(c.img)).forEach(c => { new Image().src = `${DIR}${c.img}-maschera.webp`; new Image().src = `${DIR}${c.img}-base.webp`; });
    }, { rootMargin: "900px 0px" });
    precarica.observe(cam);
    const componi = () => {
      const f = $(".prova", cam), capi = ORDINE.map(s => look[s]).map(pezzoDi).filter(Boolean).map(c => `• ${P[c.h].t} (${euro(P[c.h].p)})`).join("\n") || "• (look ancora da comporre)";
      const giorno = $("[name=giorno]", f).value, ora = $("[name=fascia]", f).value, tg = $("[name=taglia]", f).value;
      let quando = "";
      if (giorno) { const d = new Date(giorno + "T12:00"); quando = d.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" }); }
      $("textarea", f).value = `Ciao! Vorrei provare questo look in camerino:\n${capi}\n${quando ? "Giorno: " + quando + "\n" : ""}Fascia: ${ora}${tg ? "\nTaglia: " + tg : ""}`;
      valida();
    };
    const oggi = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
    $("[name=giorno]", cam).min = oggi();
    /* festivi nazionali (piu' Pasquetta 2027 e 2028): come la domenica, non hanno orari indicati */
    const festivo = d => ["01-01", "01-06", "04-25", "05-01", "06-02", "08-15", "11-01", "12-08", "12-25", "12-26"].includes(d.slice(5)) || ["2027-03-29", "2028-04-17"].includes(d);
    const valida = () => {
      const f = $(".prova", cam), giorno = $("[name=giorno]", f).value, ora = $("[name=fascia]", f).value, g = giorno ? new Date(giorno + "T12:00").getDay() : -1;
      const msg = !giorno ? "Scegli il giorno della prova." : giorno < oggi() ? "Questa data è già passata: scegline una da oggi in poi." : g === 0 ? "La domenica non ha orari indicati: scegli un altro giorno." : festivo(giorno) ? "È un giorno festivo e gli orari dei festivi non sono indicati: scegli un altro giorno." : g === 1 && ora.startsWith("mattina") ? "Il lunedì il negozio apre alle 15:30: scegli il pomeriggio." : "";
      $(".avviso", f).textContent = msg; return !msg;
    };
    $(".prova", cam).addEventListener("input", componi);
    disegnaLook();
  }
})();
