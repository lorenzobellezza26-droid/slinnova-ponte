/* Pancake & Caffè — film a scorrimento: fotogrammi reali (Veo) disegnati su canvas, guidati dallo scroll.
   Il pancake al salmone esplode, ruota diventando i dolci del menu e si richiude nel Classico. */
(() => {
  gsap.registerPlugin(ScrollTrigger);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // clip nell'ordine del film; "n" = numero di fotogrammi estratti (vedi assets/film/frames.json)
  const CLIPS = window.FILM_CLIPS || [];
  // sequenza: pause (h) sui fotogrammi chiave e clip (c), in unità di scroll
  const SEQ = [
    { h: [0, 0], u: 7 },            // pancake chiuso: titolo
    { c: 0, u: 15 },                // esplode
    { h: [0, -1], u: 9, k: 0 },     // salato esploso
    { c: 1, u: 11 }, { h: [1, -1], u: 9, k: 1 },
    { c: 2, u: 11 }, { h: [2, -1], u: 9, k: 2 },
    { c: 3, u: 11 }, { h: [3, -1], u: 9, k: 3 },
    { c: 4, u: 11 }, { h: [4, -1], u: 9, k: 4 },
    { c: 5, u: 15 },                // si richiude
    { h: [5, -1], u: 12, end: true },
  ];
  // etichette sugli strati: coordinate nel fotogramma 16:9 (0..1), lato del testo
  const POS = [
    { x: 0.592, y: 0.14, s: "r" },
    { x: 0.352, y: 0.37, s: "l" },
    { x: 0.668, y: 0.575, s: "r" },
    { x: 0.668, y: 0.79, s: "r" },
  ];
  const LABELS = [
    ["Uovo in camicia, aneto e teriyaki", "Salmone affumicato e sesamo", "Avocado a ventaglio", "Philadelphia"],
    ["Fragole e granella di pistacchio", "Fragole e salsa al pistacchio", "Granella di pistacchio", "Crema pasticcera"],
    ["Biscotto Lotus Biscoff", "Banana e salsa al cioccolato", "Granella di nocciole", "Crema Lotus Biscoff"],
    ["Oreo e meringhette", "Oreo sbriciolato e meringhette", "Salsa al cioccolato", "Nutella"],
    ["Banana e gocce di cioccolato", "Banana, cioccolato e zucchero a velo", "Sciroppo d'acero", "Pancake soffice"],
  ];

  const stage = document.getElementById("stage");
  const cv = document.getElementById("film");
  const cx = cv.getContext("2d");
  const hero = document.getElementById("hero");
  const hint = document.getElementById("scrollhint");
  const info = document.getElementById("info");
  const slides = [...document.querySelectorAll(".info__slide")];
  const infoNum = document.getElementById("infoNum");
  const rail = [...document.querySelectorAll("#rail li")];
  const fin = document.getElementById("finaleText");
  const labWrap = document.getElementById("labels");

  // ---------- etichette ----------
  const labs = POS.map((p) => {
    const d = document.createElement("div");
    d.className = "lab " + p.s;
    d.innerHTML = `<i></i><span class="t">${LABELS.map((r) => `<b>${r[POS.indexOf(p)]}</b>`).join("")}</span>`;
    labWrap.appendChild(d);
    return { el: d, words: [...d.querySelectorAll("b")] };
  });

  // ---------- fotogrammi ----------
  let portrait = false, set = "d";
  const cache = { d: [], m: [] };
  const total = CLIPS.reduce((a, c) => a + c.n, 0);
  const startOf = CLIPS.map((_, i) => CLIPS.slice(0, i).reduce((a, c) => a + c.n, 0));
  const src = (s, g) => {
    let i = 0; while (i < CLIPS.length - 1 && g >= startOf[i + 1]) i++;
    return `assets/film/${s}/${CLIPS[i].id}_${String(g - startOf[i] + 1).padStart(3, "0")}.webp`;
  };
  function want(s, g) {
    let im = cache[s][g];
    if (!im) { im = cache[s][g] = new Image(); im.decoding = "async"; im.src = src(s, g); im.onload = () => { if (g === cur) draw(); }; }
    return im;
  }
  function preload(s, onFirstClip) {
    // prima la prima clip (serve subito), poi il resto in ordine, 6 alla volta
    let next = 0, active = 0, done = 0;
    const first = CLIPS[0] ? CLIPS[0].n : 0;
    const pump = () => {
      while (active < 6 && next < total) {
        const g = next++; active++;
        const im = want(s, g);
        const fin = () => { active--; done++; loadBar(done / total); if (done === first && onFirstClip) onFirstClip(); pump(); };
        im.complete ? setTimeout(fin) : (im.addEventListener("load", fin, { once: true }), im.addEventListener("error", fin, { once: true }));
      }
    };
    pump();
  }
  const bar = document.getElementById("loaderBar");
  const filmLoad = document.querySelector("#filmLoad i");
  function loadBar(f) { if (filmLoad) filmLoad.style.width = (f * 100).toFixed(1) + "%"; if (f >= 1) document.getElementById("filmLoad").classList.add("done"); }

  // ---------- disegno ----------
  let cur = 0, dpr = 1, rect = { x: 0, y: 0, w: 0, h: 0, fx0: 0, fw: 1 };
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const w = stage.clientWidth, h = stage.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const was = portrait;
    portrait = w / h < 0.86;
    set = portrait ? "m" : "d";
    if (was !== portrait || !cache[set].length) preload(set);
    stage.classList.toggle("is-portrait", portrait);
  }
  const avg = (im, y) => {
    const c = document.createElement("canvas"); c.width = 16; c.height = 1;
    const x = c.getContext("2d"); x.drawImage(im, 0, y * im.naturalHeight, im.naturalWidth, 4, 0, 0, 16, 1);
    const d = x.getImageData(0, 0, 16, 1).data; let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    return `rgb(${(r / 16) | 0},${(g / 16) | 0},${(b / 16) | 0})`;
  };
  let edge = null;
  function draw() {
    let g = cur, im = cache[set][g];
    // se il fotogramma non è ancora arrivato usa il più vicino già caricato
    for (let k = 1; (!im || !im.complete || !im.naturalWidth) && k < 40; k++) {
      im = cache[set][g - k] && cache[set][g - k].complete ? cache[set][g - k] : cache[set][g + k];
    }
    if (!im || !im.complete || !im.naturalWidth) return;
    const cw = cv.width, ch = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
    let s, x, y;
    if (portrait) {
      const tablet = cw / ch > 0.6; // iPad in verticale: un po' di respiro sopra e sotto
      s = tablet ? (cw / iw) * 0.9 : Math.max(cw / iw, Math.min(ch / ih, (cw / iw) * 1.25));
      x = (cw - iw * s) / 2; y = (ch - ih * s) * (tablet ? 0.42 : 0.58);
      if (!edge) edge = [avg(im, 0.01), avg(im, 0.985)];
      const gr = cx.createLinearGradient(0, 0, 0, ch);
      gr.addColorStop(0, edge[0]); gr.addColorStop(1, edge[1]);
      cx.fillStyle = gr; cx.fillRect(0, 0, cw, ch);
    } else {
      // desktop: leggermente più grande e spostato a destra, così il titolo a sinistra resta libero
      s = Math.max(cw / iw, ch / ih);
      x = Math.min(0, Math.max(cw - iw * s, cw * 0.6 - (iw * s) / 2)); y = (ch - ih * s) / 2;
    }
    cx.drawImage(im, x, y, iw * s, ih * s);
    if (portrait && y > 0) {
      // sfuma i bordi alto/basso del fotogramma nel colore di fondo
      const f = ih * s * 0.08;
      const fade = (y0, y1, c) => { const q = cx.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, c); q.addColorStop(1, c.replace("rgb", "rgba").replace(")", ",0)")); cx.fillStyle = q; cx.fillRect(0, Math.min(y0, y1), cw, Math.abs(y1 - y0)); };
      fade(y, y + f, edge[0]); fade(y + ih * s, y + ih * s - f, edge[1]);
    }
    rect = { x: x / dpr, y: y / dpr, w: (iw * s) / dpr, h: (ih * s) / dpr };
  }

  // ---------- regia dello scroll ----------
  const U = SEQ.reduce((a, s) => a + s.u, 0);
  const at = []; { let a = 0; for (const s of SEQ) { at.push(a); a += s.u; } }
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  let lastK = -1;
  function frameFor(p) {
    let i = SEQ.length - 1; while (i > 0 && p < at[i]) i--;
    const s = SEQ[i], t = clamp((p - at[i]) / s.u);
    if (s.c !== undefined) return startOf[s.c] + Math.round(smooth(t) * (CLIPS[s.c].n - 1));
    const [c, f] = s.h; return startOf[c] + (f < 0 ? CLIPS[c].n - 1 : f);
  }
  function update(p) {
    const g = clamp(frameFor(p), 0, total - 1);
    if (g !== cur) { cur = g; draw(); }
    // titolo iniziale
    const h = 1 - clamp((p - 5) / 5);
    hero.style.opacity = h; hero.style.transform = `translateY(${(1 - h) * -30}px)`;
    hint.style.opacity = 1 - clamp(p / 3);
    // gusto corrente: cambia a metà di ogni clip di trasformazione
    const k = p < at[3] + SEQ[3].u * 0.5 ? 0 : p < at[5] + SEQ[5].u * 0.5 ? 1 : p < at[7] + SEQ[7].u * 0.5 ? 2 : p < at[9] + SEQ[9].u * 0.5 ? 3 : 4;
    if (k !== lastK) {
      lastK = k;
      slides.forEach((s, i) => s.classList.toggle("on", i === k));
      rail.forEach((r, i) => r.classList.toggle("on", i === k));
      infoNum.textContent = String(k + 1).padStart(2, "0");
      labs.forEach((l) => l.words.forEach((w, i) => w.classList.toggle("on", i === k)));
    }
    const infoOn = clamp((p - at[1] - SEQ[1].u * 0.6) / 4) * (1 - clamp((p - at[11]) / 4));
    info.style.opacity = infoOn; document.getElementById("rail").style.opacity = infoOn;
    // etichette visibili solo nelle pause sugli esplosi
    let lo = 0;
    for (const i of [2, 4, 6, 8, 10]) { const a = at[i], b = a + SEQ[i].u; lo = Math.max(lo, clamp((p - a + 0.5) / 2) * (1 - clamp((p - b + 1.5) / 2))); }
    labWrap.style.opacity = portrait ? 0 : lo;
    placeLabels();
    // chiusura
    const e = clamp((p - at[12] - 2) / 4);
    fin.style.opacity = e; fin.style.transform = `translateY(${(1 - e) * 24}px)`; fin.style.pointerEvents = e > 0.5 ? "auto" : "none";
  }
  function placeLabels() {
    labs.forEach((l, i) => {
      const P = POS[i];
      const lx = rect.x + P.x * rect.w;
      const ly = rect.y + P.y * rect.h;
      // posizione su pixel interi, niente translate a metà pixel: il testo resta nitido
      l.el.style.left = Math.round(P.s === "r" ? lx : lx - l.el.offsetWidth) + "px";
      l.el.style.top = Math.round(ly - l.el.offsetHeight / 2) + "px";
      // il testo non deve mai uscire dallo schermo: se lo spazio è poco va su due righe
      const room = (P.s === "r" ? stage.clientWidth - lx : lx) - 70 - 14;
      l.el.style.setProperty("--room", Math.max(120, Math.min(360, room)) + "px");
    });
  }

  const state = { p: 0 };
  ScrollTrigger.create({
    trigger: "#show", start: "top top", end: "bottom bottom", scrub: reduce ? true : 0.6,
    onUpdate: (st) => { gsap.to(state, { p: st.progress * U, duration: reduce ? 0 : 0.35, ease: "power2.out", overwrite: true, onUpdate: () => update(state.p) }); },
  });

  // ---------- avvio ----------
  size();
  let started = false;
  const start = () => {
    if (started) return; started = true;
    document.getElementById("loader").classList.add("is-done");
    draw(); update(0);
    if (!reduce) gsap.from(".hero > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", delay: 0.15 });
  };
  // il primo fotogramma basta per partire, la prima clip arriva subito dopo
  const first = want(set, 0);
  first.complete ? start() : first.addEventListener("load", start, { once: true });
  bar && (bar.style.width = "100%");
  setTimeout(start, 6000);

  // ---------- scroll morbido e ancore ----------
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href");
      const el = id === "#top" ? document.body : document.querySelector(id);
      if (!el) return;
      ev.preventDefault();
      lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
    })
  );
  const nav = document.getElementById("nav");
  ScrollTrigger.create({ trigger: "#menu", start: "top 70px", end: "max", onToggle: (s) => nav.classList.toggle("is-solid", s.isActive) });
  addEventListener("resize", () => { size(); edge = null; draw(); update(state.p); });
})();
