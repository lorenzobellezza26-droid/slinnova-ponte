/* Menu completo, settori, gestionali, comparse e modulo contatti. */
(function () {
  "use strict";
  const dati = window.SL_DATI;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = "") => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (html) e.innerHTML = html;
    return e;
  };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const n2 = (i) => String(i + 1).padStart(2, "0");
  const conta = (s) => `${s.progetti.length} ${s.progetti.length === 1 ? "progetto" : "progetti"}`;
  // settori che hanno una vetrina nella via (gli altri non portano alla via)
  const conVetrina = new Set((dati.vetrine || []).map((v) => v.settore).concat(dati.fine ? [dati.fine.settore] : []));
  const vai = (slug) => window.SL_VIA && window.SL_VIA.vaiA(slug, { settore: true });

  /* ---------- menu completo ---------- */
  const menu = $("[data-menu]");
  const apri = $("[data-apri-menu]");
  const lista = $("[data-menu-settori]");
  dati.settori.filter((s) => conVetrina.has(s.slug)).forEach((s, i) => {
    const li = el("li");
    li.innerHTML = `<a href="#settore-${s.slug}" ${conVetrina.has(s.slug) ? `data-vetrina="${s.slug}"` : ""}><span class="n">${n2(i)}</span><span class="nome">${esc(s.nome)}</span><span class="conta">${conta(s)}</span></a>`;
    lista.appendChild(li);
  });
  function chiudiMenu() {
    menu.classList.remove("aperto");
    apri.setAttribute("aria-expanded", "false");
    apri.lastElementChild.textContent = "Menu";
    document.body.style.overflow = "";
    setTimeout(() => { menu.hidden = true; }, 400);
  }
  apri.addEventListener("click", () => {
    if (!menu.hidden) return chiudiMenu();
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("aperto"));
    apri.setAttribute("aria-expanded", "true");
    apri.lastElementChild.textContent = "Chiudi";
    document.body.style.overflow = "hidden";
    menu.querySelector("a")?.focus();
  });
  menu.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const slug = a.dataset.vetrina;
    chiudiMenu();
    if (slug && vai(slug)) e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") { chiudiMenu(); apri.focus(); return; }
    if (e.key !== "Tab") return;
    // il menu è una finestra: il Tab gira fra le sue voci e il pulsante Chiudi
    const voci = [apri, ...menu.querySelectorAll("a, button")];
    const i = voci.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); voci[voci.length - 1].focus(); }
    else if (!e.shiftKey && (i === voci.length - 1 || i < 0)) { e.preventDefault(); voci[0].focus(); }
  });

  // testata solida fuori dalla via
  const testata = $("[data-testata]");
  const viaSez = $("[data-via]");
  if (testata && viaSez) window.addEventListener("scroll", () => {
    testata.classList.toggle("solida", window.scrollY > viaSez.offsetTop + viaSez.offsetHeight - window.innerHeight - 10);
  }, { passive: true });

  /* ---------- settori e progetti (26/11/2026: la pagina della via ora ha solo la via e il menu dei siti) ---------- */
  const contSettori = $("[data-settori]");
  if (!contSettori) return;
  dati.settori.forEach((s, i) => {
    const sez = el("article", { class: "settore comparsa", id: `settore-${s.slug}` });
    sez.innerHTML = `
      <div class="settore__testa">
        <span class="settore__n">${n2(i)}</span>
        <h3>${esc(s.nome)}</h3>
        ${conVetrina.has(s.slug) ? `<a class="settore__vai" href="#via" data-vetrina="${s.slug}">Entra nella vetrina →</a>` : ""}
        <p>${esc(s.frase)}</p>
      </div>
      <div class="progetti"></div>`;
    const griglia = sez.querySelector(".progetti");
    s.progetti.forEach((p) => {
      const card = el("div", { class: "progetto", "data-tipo": p.tipo.startsWith("Gestionale") ? "Gestionale" : "Sito" });
      // la copertina del telefono dice «Apri il sito» (29/10/2026): l'anteprima apre la versione più completa
      const completa = p.versioni[p.versioni.length - 1];
      card.innerHTML = `
        ${p.img
          ? `<a class="progetto__img" href="${completa.url}" target="_blank" rel="noopener" aria-label="Apri il sito: ${esc(p.titolo)}"><picture><source media="(max-width: 759px)" srcset="assets/progetti/m/${p.img}.webp?v=4" width="1080" height="1350"><img src="assets/progetti/${p.img}.webp" alt="Anteprima: ${esc(p.titolo)}" loading="lazy" width="1200" height="636"></picture></a>`
          : `<div class="progetto__img"><div class="copertina" aria-hidden="true"><img src="assets/img/logo-sl-192.webp" alt="" width="44" height="44"><span>${esc(s.nome)}</span><b>${esc(p.titolo.split(" · ")[0])}</b><small>Demo dal vivo · apritela qui sotto</small></div></div>`}
        <div class="progetto__corpo">
          <span class="progetto__tipo">${esc(p.tipo)}${p.versioni.length > 1 ? " · " + p.versioni.length + " versioni" : ""}</span>
          <h4>${esc(p.titolo)}</h4>
          <p>${esc(p.testo)}</p>
          <div class="versioni">${p.versioni.map((v) => `<a href="${v.url}" target="_blank" rel="noopener">${esc(v.nome)}</a>`).join("")}</div>
        </div>`;
      griglia.appendChild(card);
    });
    contSettori.appendChild(sez);
  });
  contSettori.addEventListener("click", (e) => {
    const a = e.target.closest("[data-vetrina]");
    if (a && vai(a.dataset.vetrina)) e.preventDefault();
  });

  document.querySelectorAll("[data-filtro]").forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.filtro;
    document.querySelectorAll("[data-filtro]").forEach((x) => {
      x.classList.toggle("attivo", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    document.querySelectorAll(".progetto").forEach((c) => { c.hidden = f !== "tutti" && c.dataset.tipo !== f; });
    document.querySelectorAll(".settore").forEach((s) => { s.hidden = !s.querySelector(".progetto:not([hidden])"); });
  }));

  /* ---------- gestionali: stessa interfaccia per tutti ----------
     A sinistra (sopra sul telefono) il video verticale con la schermata della demo sfocata dietro;
     a destra lo script di vendita in breve, il pulsante della demo e la schermata interna del software.
     In dati.js «video: true»: file in assets/video/<slug>.mp4 e copertina <slug>-copertina.webp;
     senza video nello stesso riquadro resta l'immagine assets/progetti/<img>.webp. */
  const contGest = $("[data-gestionali]");
  dati.gestionali.forEach((g) => {
    const art = el("article", { class: "gestionale comparsa", id: `gestionale-${g.slug}` });
    const interno = `assets/progetti/${g.slug}-interno.webp`;
    art.innerHTML = `
      <div class="gestionale__media">
        ${g.video ? "" : `<img class="gestionale__immagine" src="assets/progetti/${g.img}.webp" alt="Pagina di presentazione di ${esc(g.nome)}" loading="lazy" width="1200" height="675">`}
      </div>
      <div class="gestionale__corpo">
        <p class="sopratitolo">${esc(g.per)}</p>
        <h3>${esc(g.nome)}</h3>
        <p class="frase">${esc(g.frase)}</p>
        <div class="gestionale__script">
          <div class="gestionale__blocco"><h4>Il problema</h4><p>${esc(g.problema)}</p></div>
          <div class="gestionale__blocco"><h4>La soluzione</h4><p>${esc(g.soluzione)}</p></div>
          <div class="gestionale__blocco"><h4>Come funziona</h4><ul>${g.come.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        </div>
        <a class="bottone bottone--vetro" href="${g.url}" target="_blank" rel="noopener">Prova la demo ↗</a>
        <figure class="gestionale__interno">
          <a href="${g.urlInterno || g.url}" target="_blank" rel="noopener">
            <img src="${interno}" alt="${esc(g.interno)}" loading="lazy" width="1200" height="750">
            <span class="nascosto">Apre la demo in una nuova scheda</span>
          </a>
          <figcaption>${esc(g.didascalia)}</figcaption>
        </figure>
      </div>`;
    contGest.appendChild(art);
    const media = art.querySelector(".gestionale__media");
    // dietro al video, sfocata, la dashboard vera della demo
    media.style.setProperty("--sfondo", `url("${new URL(interno, document.baseURI).href}")`);
    // video di presentazione del gestionale (con la voce): si avvia con il tocco, audio compreso.
    if (g.video) {
      const base = (window.SL_MEDIA || "") + `assets/video/${g.slug}`;
      const v = el("video", { src: `${base}.mp4`, controls: "", playsinline: "", preload: "metadata",
        poster: `assets/video/${g.slug}-copertina.webp`, "aria-label": `Video di presentazione di ${g.nome}, con voce` });
      media.appendChild(v);
      // un solo video alla volta; si ferma uscendo dallo schermo
      v.addEventListener("play", () => document.querySelectorAll(".gestionale video").forEach((x) => { if (x !== v) x.pause(); }));
      new IntersectionObserver(([x]) => { if (!x.isIntersecting) v.pause(); }, { threshold: 0.15 }).observe(v);
    }
  });

  /* ---------- modulo ---------- */
  const sel = $("[data-select-settore]");
  dati.settori.forEach((s) => sel.appendChild(el("option", { value: s.nome }, esc(s.nome))));
  const modulo = $("[data-modulo]");
  const esito = $("[data-esito]");
  modulo.addEventListener("submit", async (e) => {
    e.preventDefault();
    modulo.querySelectorAll("[aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
    modulo.querySelectorAll(".modulo__campo-esito").forEach((x) => x.remove());
    if (!modulo.checkValidity()) {
      const messaggi = { nome: "Scrivete nome e cognome.", email: "Scrivete un indirizzo email valido.", privacy: "Spuntate la casella dell'informativa privacy." };
      modulo.querySelectorAll(":invalid").forEach((x) => {
        x.setAttribute("aria-invalid", "true");
        const m = el("span", { class: "modulo__campo-esito", id: `errore-${x.name}` }, esc(messaggi[x.name] || "Controllate questo campo."));
        x.setAttribute("aria-describedby", m.id);
        (x.type === "checkbox" ? x.closest(".spunta") : x).after(m);
      });
      esito.textContent = "Mancano alcune informazioni: le trovate segnate qui sopra.";
      modulo.querySelector(":invalid")?.focus();
      return;
    }
    const corpo = new URLSearchParams(new FormData(modulo));
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: corpo.toString() });
      if (!r.ok) throw new Error(String(r.status));
      modulo.reset();
      esito.textContent = "Richiesta inviata. Vi ricontattiamo per fissare un primo confronto.";
    } catch (err) {
      const d = Object.fromEntries(new FormData(modulo));
      const testo = `Nome: ${d.nome}\nAzienda: ${d.azienda || "-"}\nEmail: ${d.email}\nTelefono: ${d.telefono || "-"}\nSettore: ${d.settore || "-"}\n\n${d.progetto || ""}`;
      window.location.href = `mailto:info@slinnova.it?subject=${encodeURIComponent("Richiesta di proposta")}&body=${encodeURIComponent(testo)}`;
      esito.textContent = "Si è aperta la vostra email con la richiesta già compilata.";
    }
  });

  /* ---------- comparse ---------- */
  const oss = new IntersectionObserver((voci) => voci.forEach((v) => {
    if (v.isIntersecting) { v.target.classList.add("vista"); oss.unobserve(v.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".sezione .titolo, .sezione .introduzione, .comparsa, .garanzia, .metodo li, .valori li, .servizi > div")
    .forEach((x) => { x.classList.add("comparsa"); oss.observe(x); });

})();
