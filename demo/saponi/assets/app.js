(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const tier = document.body.dataset.tier;
  const ridotto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DATI = JSON.parse($("#dati")?.textContent || "[]");
  const perId = Object.fromEntries(DATI.map(p => [p.id, p]));
  const euro = v => v.toLocaleString("it-IT", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";

  // comparsa morbida delle sezioni
  if (!ridotto && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".appare").forEach(el => io.observe(el));
  } else $$(".appare").forEach(el => el.classList.add("visto"));

  // copia negli appunti (solo su richiesta di chi visita)
  async function copia(testo, bottone) {
    try { await navigator.clipboard.writeText(testo); bottone.textContent = "Messaggio copiato"; }
    catch { bottone.textContent = "Seleziona e copia il testo"; }
    setTimeout(() => (bottone.textContent = "Copia il messaggio"), 2600);
  }

  // ===== scheda prodotto (Intermedio e Avanzato) =====
  const dlg = $("#scheda");
  function apriScheda(id) {
    const p = perId[id]; if (!p || !dlg) return;
    $("#scheda-img").src = p.img; $("#scheda-img").alt = "Foto originale: " + p.nome;
    $("#scheda-nome").textContent = p.nome;
    $("#scheda-testo").textContent = p.testo;
    $("#scheda-note").textContent = p.note;
    $("#scheda-prezzo").textContent = euro(p.prezzo);
    $("#scheda-cat").textContent = p.catNome;
    dlg.showModal();
  }
  $$("[data-apri]").forEach(b => b.addEventListener("click", () => apriScheda(b.dataset.apri)));
  dlg?.querySelector(".chiudi").addEventListener("click", () => dlg.close());
  dlg?.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  // ===== catalogo con filtri =====
  const cat = $("#catalogo");
  if (cat && tier !== "base") {
    let filtroCat = "tutti", filtroPelle = "", q = "";
    const cards = $$(".card", cat);
    const aggiorna = () => {
      let n = 0;
      cards.forEach(c => {
        const p = perId[c.dataset.id];
        const ok = (filtroCat === "tutti" || p.cat === filtroCat) && (!filtroPelle || p.pelle.includes(filtroPelle)) &&
          (!q || (p.nome + " " + p.breve + " " + p.note + " " + p.testo).toLowerCase().includes(q));
        c.hidden = !ok; if (ok) n++;
      });
      $("#vuoto").hidden = n > 0;
      $("#conta").textContent = n === 1 ? "1 prodotto" : n + " prodotti";
    };
    $$("[data-cat]").forEach(b => b.addEventListener("click", () => {
      filtroCat = b.dataset.cat; $$("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === b)); aggiorna();
    }));
    $$("[data-pelle]").forEach(b => b.addEventListener("click", () => {
      filtroPelle = filtroPelle === b.dataset.pelle ? "" : b.dataset.pelle;
      $$("[data-pelle]").forEach(x => x.setAttribute("aria-pressed", x.dataset.pelle === filtroPelle)); aggiorna();
    }));
    $("#cerca")?.addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); aggiorna(); });
    aggiorna();
  }

  // ===== componi la tua confezione =====
  const comp = $("#componi");
  if (comp) {
    const FORMATI = { pensierino: { nome: "Il pensierino", n: 1, base: 7, nota: "1 sapone in sacchetto kraft" },
                      accoppiata: { nome: "Che Accoppiata", n: 2, base: 18.5, nota: "2 saponi e portasapone in legno" },
                      tutto: { nome: "Di tutto un po'", n: 3, base: 30.5, nota: "3 prodotti, deodorante e accessori" } };
    let formato = "accoppiata", scelti = [];
    const btnF = $$("[data-formato]", comp), btnS = $$("[data-sapone]", comp);
    const disegna = () => {
      const f = FORMATI[formato];
      btnF.forEach(b => b.setAttribute("aria-pressed", b.dataset.formato === formato));
      btnS.forEach(b => { const on = scelti.includes(b.dataset.sapone); b.setAttribute("aria-pressed", on); b.disabled = !on && scelti.length >= f.n; });
      $("#comp-quanti").textContent = `Scegli ${f.n === 1 ? "1 sapone" : f.n + " saponi"} (${scelti.length}/${f.n})`;
      $("#comp-lista").innerHTML = `<li><b>${f.nome}</b> · ${f.nota}</li>` + scelti.map(id => `<li>— ${perId[id].nome}</li>`).join("");
      $("#comp-tot").textContent = "Indicativo " + euro(f.base);
      const bigl = $("#comp-biglietto").value.trim();
      const msg = `Ciao! Vorrei la confezione "${f.nome}" con: ${scelti.map(id => perId[id].nome).join(", ") || "(da scegliere)"}.` + (bigl ? ` Sul biglietto: "${bigl}".` : "") + " Quando posso passare a ritirarla?";
      $("#comp-msg").value = msg;
      $("#comp-copia").disabled = scelti.length < f.n;
    };
    btnF.forEach(b => b.addEventListener("click", () => { formato = b.dataset.formato; scelti = scelti.slice(0, FORMATI[formato].n); disegna(); }));
    btnS.forEach(b => b.addEventListener("click", () => { const id = b.dataset.sapone; scelti = scelti.includes(id) ? scelti.filter(x => x !== id) : [...scelti, id]; disegna(); }));
    $("#comp-biglietto").addEventListener("input", disegna);
    $("#comp-copia").addEventListener("click", e => copia($("#comp-msg").value, e.target));
    disegna();
  }

  // ===== AVANZATO: film d'apertura a fotogrammi guidato dallo scroll =====
  // Fotogrammi WebP disegnati su canvas: nessun riavvolgimento video, quindi niente scatti.
  // Il progresso insegue lo scroll con un'andatura morbida e tra due fotogrammi si sfuma.
  const scene = $$(".scena").map(s => ({
    s, c: $("canvas", s), ctx: $("canvas", s).getContext("2d"), barra: $(".avanzamento i", s),
    n: +s.dataset.n, nome: s.dataset.scena, img: [], pronti: 0, t: 0, dest: 0, disegnato: -1, vicino: false
  }));
  if (scene.length) {
    const set = () => (innerWidth <= 900 ? "m" : "d");
    const carica = sc => {
      if (sc.img.length) return;
      const ordine = [0, sc.n - 1, ...Array.from({ length: sc.n - 2 }, (_, i) => i + 1)];
      ordine.forEach(i => {
        const im = new Image(); im.decoding = "async";
        im.src = `assets/fotogrammi/${sc.nome}/${set()}/${String(i).padStart(3, "0")}.webp`; sc.img[i] = im;
        // decodifica fuori dal disegno: il primo passaggio sul fotogramma non blocca lo scroll
        im.decode().catch(() => {}).then(() => { sc.pronti++; sc.disegnato = -1; if (sc.pronti === 1) sc.s.classList.add("pronta"); attiva(); });
      });
    };
    const misura = sc => {
      const r = sc.c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 3);
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (w && (sc.c.width !== w || sc.c.height !== h)) { sc.c.width = w; sc.c.height = h; sc.disegnato = -1; }
    };
    const pronto = (sc, i) => { const im = sc.img[i]; return im && im.complete && im.naturalWidth; };
    const vicinoPronto = (sc, i) => { for (let d = 0; d < sc.n; d++) { if (pronto(sc, i - d)) return i - d; if (pronto(sc, i + d)) return i + d; } return -1; };
    const copri = (sc, im, alpha) => {
      const { width: W, height: H } = sc.c, s = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      sc.ctx.globalAlpha = alpha; sc.ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    };
    const disegna = sc => {
      const pos = sc.t * (sc.n - 1), chiave = Math.round(pos * 100);
      if (chiave === sc.disegnato) return; sc.disegnato = chiave;
      const i = Math.floor(pos), f = pos - i;
      const a = pronto(sc, i) ? i : vicinoPronto(sc, i); if (a < 0) return;
      sc.ctx.imageSmoothingQuality = "high"; copri(sc, sc.img[a], 1);
      if (a === i && f > 0.01 && pronto(sc, i + 1)) copri(sc, sc.img[i + 1], f);
      sc.ctx.globalAlpha = 1;
      if (sc.barra) sc.barra.style.transform = `scaleX(${sc.t})`;
      sc.c.style.transform = `scale(${1 + sc.t * 0.07})`; // lento avvicinamento al sapone
      sc.s.classList.toggle("avviata", sc.t > 0.03);
    };
    // apertura (gia' nel primo schermo): parte dal primo pixel di scroll; le altre: mentre restano ferme sullo schermo
    const progresso = sc => {
      const r = sc.s.getBoundingClientRect(), corsa = r.height - innerHeight, alto = r.top + scrollY, primo = alto < innerHeight;
      const t = corsa > 0 ? (primo ? scrollY / (alto + corsa) : -r.top / corsa)
                          : (primo ? scrollY / (alto + r.height * 0.9) : (innerHeight - r.top) / (innerHeight + r.height));
      return Math.min(1, Math.max(0, t));
    };
    let giro = 0;
    const passo = () => {
      giro = 0; let ancora = false;
      scene.forEach(sc => {
        if (!sc.vicino) return;
        sc.dest = ridotto ? 0.6 : progresso(sc);
        const d = sc.dest - sc.t;
        sc.t = Math.abs(d) < 0.0004 ? sc.dest : sc.t + d * 0.12;
        if (sc.t !== sc.dest) ancora = true;
        disegna(sc);
      });
      if (ancora) giro = requestAnimationFrame(passo);
    };
    const attiva = () => { if (!giro) giro = requestAnimationFrame(passo); };
    scene.forEach(sc => {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) carica(sc); }, { rootMargin: "150% 0px" }).observe(sc.s);
      new IntersectionObserver(([e]) => { sc.vicino = e.isIntersecting; if (sc.vicino) { misura(sc); attiva(); } }, { rootMargin: "20% 0px" }).observe(sc.s);
      misura(sc);
    });
    addEventListener("scroll", attiva, { passive: true });
    addEventListener("resize", () => { scene.forEach(misura); attiva(); });
  }

  // ===== AVANZATO: rituali, video che scorrono da soli quando sono sullo schermo =====
  $$(".rituale").forEach(r => {
    const v = $("video", r);
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      if (!ridotto) { v.src = v.dataset.src; v.preload = "auto"; }
    }, { rootMargin: "100% 0px" }).observe(r);
    new IntersectionObserver(([e]) => {
      r.classList.toggle("visto", e.isIntersecting || r.classList.contains("visto"));
      if (ridotto || !v.src) return;
      e.isIntersecting ? v.play().catch(() => {}) : v.pause();
    }, { threshold: 0.3 }).observe(r);
  });

  // ===== AVANZATO: effetti sui saponi (foto in leggera parallasse, schede che si inclinano) =====
  if (tier === "avanzato" && !ridotto) {
    const foto = $$(".filosofia figure, .passo figure, .bomboniere figure, #laboratorio figure, .visita figure").filter(f => $("img", f));
    foto.forEach(f => f.classList.add("parallasse"));
    const stato = foto.map(f => ({ f, img: $("img", f), y: 0 }));
    let giroP = 0;
    const muovi = () => {
      giroP = 0; let ancora = false;
      stato.forEach(st => {
        const r = st.f.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return;
        const dest = ((r.top + r.height / 2) / innerHeight - 0.5) * -36;
        st.y += (dest - st.y) * 0.1;
        if (Math.abs(dest - st.y) > 0.05) ancora = true;
        st.img.style.transform = `translate3d(0,${st.y.toFixed(2)}px,0) scale(1.12)`;
      });
      if (ancora) giroP = requestAnimationFrame(muovi);
    };
    const via = () => { if (!giroP) giroP = requestAnimationFrame(muovi); };
    addEventListener("scroll", via, { passive: true }); via();
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $$(".card .foto").forEach(el => {
        let rx = 0, ry = 0, dx = 0, dy = 0, giro = 0;
        const anima = () => {
          rx += (dx - rx) * 0.12; ry += (dy - ry) * 0.12;
          el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          giro = Math.abs(dx - rx) + Math.abs(dy - ry) > 0.02 ? requestAnimationFrame(anima) : 0;
        };
        const parti = () => { if (!giro) giro = requestAnimationFrame(anima); };
        el.addEventListener("pointermove", e => {
          const b = el.getBoundingClientRect();
          dy = ((e.clientX - b.left) / b.width - 0.5) * 7; dx = ((e.clientY - b.top) / b.height - 0.5) * -7; parti();
        });
        el.addEventListener("pointerleave", () => { dx = 0; dy = 0; parti(); });
      });
    }
  }

  // ===== AVANZATO: trova il tuo sapone =====
  const quiz = $("#quiz");
  if (quiz) {
    const risposte = {};
    const passi = $$(".domanda", quiz);
    const mostra = i => passi.forEach((p, k) => (p.hidden = k !== i));
    $$("[data-q]", quiz).forEach(b => b.addEventListener("click", () => {
      risposte[b.dataset.q] = b.dataset.v;
      const i = passi.indexOf(b.closest(".domanda"));
      if (i < passi.length - 1) mostra(i + 1); else consiglia();
    }));
    $("#quiz-ancora").addEventListener("click", () => { $("#quiz-esito").hidden = true; mostra(0); });
    function consiglia() {
      const saponi = DATI.filter(p => p.cat === "saponi" && p.pelle.length);
      const punti = p => {
        let s = 0;
        if (risposte.pelle && p.pelle.includes(risposte.pelle)) s += 3;
        if (risposte.pelle === "tutte" && p.pelle.includes("tutte")) s += 1;
        if (risposte.profumo && p.profumo.includes(risposte.profumo)) s += 2;
        if (risposte.uso === "scrub" && p.pelle.includes("scrub")) s += 6;
        if (risposte.uso === "viso" && p.pelle.includes("viso")) s += 4;
        if (risposte.uso === "viso" && p.pelle.includes("scrub")) s -= 5;
        if (risposte.pelle === "sensibile" && p.pelle.includes("scrub")) s -= 5;
        if (p.preferito) s += 0.5;
        return s;
      };
      const [a, b] = saponi.sort((x, y) => punti(y) - punti(x));
      const blocco = (p, primo) => `<div class="esito"><img src="${p.img}" alt="Foto originale: ${p.nome}" width="300" height="300" loading="lazy"><div><p class="occhiello">${primo ? "Ti consigliamo" : "Da provare anche"}</p><h3>${p.nome}</h3><p style="color:var(--tenue);font-size:15px;margin-top:6px">${p.testo}</p><p style="font-size:14px;margin-top:6px">Profumo: ${p.note}</p></div></div>`;
      $("#quiz-risultato").innerHTML = blocco(a, true) + blocco(b, false);
      passi.forEach(p => (p.hidden = true));
      $("#quiz-esito").hidden = false;
    }
    mostra(0);
  }

  // ===== AVANZATO: bomboniere su misura =====
  const fb = $("#bomboniere-form");
  if (fb) {
    const comp = () => {
      const d = Object.fromEntries(new FormData(fb));
      $("#bomb-msg").value = `Ciao! Vorrei delle bomboniere in sapone per ${d.occasione || "(occasione)"}` +
        `${d.data ? ", il " + new Date(d.data).toLocaleDateString("it-IT") : ""}: circa ${d.quanti || "?"} pezzi, formato ${d.formato}.` +
        `${d.colori ? " Colori o profumi: " + d.colori + "." : ""} Possiamo sentirci per un preventivo?`;
    };
    fb.addEventListener("input", comp); comp();
    $("#bomb-copia").addEventListener("click", e => copia($("#bomb-msg").value, e.target));
  }
})();
