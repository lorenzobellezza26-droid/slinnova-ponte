/* La Via SL Innova: sequenza di fotogrammi guidata dallo scroll, con soste davanti alle vetrine.
   Ogni sosta mostra in primo piano l'anteprima del sito del settore; la vetrina è cliccabile. */
(function () {
  "use strict";
  const dati = window.SL_DATI;
  const via = document.querySelector("[data-via]");
  if (!via || !dati) return;

  const tela = via.querySelector("[data-tela]");
  const palco = tela.parentElement;
  const altezza = () => palco.offsetHeight || window.innerHeight;
  const ctx = tela.getContext("2d");
  const intro = via.querySelector("[data-intro]");
  const ingresso = via.querySelector("[data-ingresso]");
  const ora = via.querySelector("[data-ora]");
  const cartello = via.querySelector("[data-cartello]");
  const numero = via.querySelector("[data-numero]");
  const nomeSettore = via.querySelector("[data-settore-nome]");
  const zona = via.querySelector("[data-zona]");
  const scheda = via.querySelector("[data-scheda]");
  const fine = via.querySelector("[data-fine]");
  const tappe = via.querySelector("[data-tappe]");
  const barra = document.querySelector("[data-carica-barra]");
  const caricamento = document.querySelector("[data-caricamento]");
  const ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const telefonoScheda = window.matchMedia("(max-width: 760px)");

  // le vetrine della via: una per ogni sito demo, più lo studio SL Innova in fondo
  const VETRINE = (dati.vetrine || []).concat(dati.fine ? [dati.fine] : []);
  // i video possono stare su un altro indirizzo (window.SL_MEDIA, es. Cloudflare): le pagine restano leggere
  const media = (p) => (/^https?:/.test(p) ? p : (window.SL_MEDIA || "") + p);
  // video reali (interni vivi) per le vetrine che li hanno: file reale-<nome>.mp4
  const VIDEO_REALI = VETRINE.filter((v) => v.reale !== undefined).reduce((m, v) => {
    const nome = v.reale === true ? v.slug : v.reale;
    m[v.slug] = `assets/via/reale-${nome}${window.innerWidth < 760 ? "-m" : ""}.mp4?v=16`;
    return m;
  }, {});

  const VIAGGIO = 1.35;   // schermate di scroll per ogni tratto
  const SOSTA = 1.0;      // schermate di scroll ferme davanti alla vetrina
  const SOSTA_MONDO = 1.7; // davanti ai negozi con il loro mondo: entrata nel negozio + mondo vivo (sosta breve, 27/10/2026)
  const ENTRA = 0.6;      // parte della sosta in cui la camera entra nel negozio (il resto è il mondo vivo)
  const ESCE = 0.32;      // parte del tratto successivo in cui il mondo torna via
  // mondi dei negozi (Veo): passaggio da scorrere con lo scroll e mondo vivo in loop
  const MOBILE = window.innerWidth < 760;
  const ANCORA_X = 0.5;   // le immagini del telefono sono già centrate sulla TV di ogni negozio (verde_telefono.py)
  // sequenze di immagini per lo scroll (fluide anche sul telefono); senza, si usano i video (anteprima su claude.ai)
  const SEQ = (window.SL_PERCORSO || {}).sequenza || null;
  // l'anteprima su claude.ai usa una variante leggera ("-a"), il sito vero 2560 (computer) e 1280 (telefono)
  const SUF = window.SL_SUFFISSO_MONDI !== undefined ? window.SL_SUFFISSO_MONDI : (MOBILE ? "-m" : "");
  const MONDI = VETRINE.reduce((m, v) => {
    if (!v.mondo) return m;
    m[v.slug] = SEQ
      ? { seq: `${SEQ.mondi}${v.slug}/${MOBILE ? "t" : "d"}/`, vivo: `assets/via/mondi/${v.slug}-vivo${MOBILE ? "-t" : ""}.mp4?v=${SEQ.v}` }
      : { passa: `assets/via/mondi/${v.slug}-passaggio${SUF}.mp4?v=16`, vivo: `assets/via/mondi/${v.slug}-vivo${SUF}.mp4?v=16` };
    return m;
  }, {});
  const INTRO = 0.7;

  /* ---------- caricamento completo (26/11/2026) ----------
     Prima di camminare si scarica tutta la via (strada, interni dei negozi e video vivi) con una barra di avanzamento:
     poi lo scroll non aspetta più la rete. I pacchetti finiscono nella Cache del browser (su disco, non in memoria,
     così l'iPhone non si appesantisce) e alla visita successiva la via si apre subito. Il livello di nitidezza si
     sceglie misurando la rete, in modo che l'attesa resti sotto il minuto, e poi resta fisso. */
  const CACHE_VIA = "sl-via-" + (SEQ ? SEQ.v : "x");
  let pronto = !(SEQ && window.SL_PRECARICA);
  let livelloFisso = null;
  async function prendi(url, segnale) {
    if (window.caches) {
      try { const r = await (await caches.open(CACHE_VIA)).match(url); if (r) return r; } catch (e) { /* cache non disponibile */ }
    }
    return fetch(url, { mode: "cors", credentials: "omit", signal: segnale });
  }

  let percorso = null, pezzi = [], totale = 1, fotogrammi = [], N = 0, ultimoDisegnato = -1;
  const scaricati = new Set();
  let sostaAttiva = -2, cartella = window.innerWidth < 760 ? "640" : "1280";

  function costruisciPezzi() {
    pezzi = [];
    let u = 0;
    pezzi.push({ da: u, a: u + INTRO, f0: 1, f1: 1, sosta: -1 });
    u += INTRO;
    let fPrec = 1;
    percorso.soste.forEach((s, i) => {
      pezzi.push({ da: u, a: u + VIAGGIO, f0: fPrec, f1: s.fotogramma, verso: i });
      u += VIAGGIO;
      const lunga = MONDI[vetrinaDi(i).v.slug] ? SOSTA_MONDO : SOSTA;
      pezzi.push({ da: u, a: u + lunga, f0: s.fotogramma, f1: s.fotogramma, sosta: i });
      u += lunga;
      fPrec = s.fotogramma;
    });
    // ultimo tratto: verso lo studio SL Innova in fondo alla via
    pezzi.push({ da: u, a: u + VIAGGIO, f0: fPrec, f1: percorso.fine, verso: percorso.soste.length });
    u += VIAGGIO;
    // anche nello studio si entra, come nei negozi, quando ha il suo mondo
    const lungaFine = MONDI[vetrinaDi(percorso.soste.length).v.slug] ? SOSTA_MONDO : SOSTA * 1.2;
    pezzi.push({ da: u, a: u + lungaFine, f0: percorso.fine, f1: percorso.fine, sosta: percorso.soste.length });
    u += lungaFine;
    totale = u;
    via.style.height = (totale + 1) * 100 + "vh";
  }

  // vetrina i: il negozio, il suo settore e il suo sito
  function vetrinaDi(i) {
    const v = VETRINE[Math.min(i, VETRINE.length - 1)];
    const st = dati.settori.find((x) => x.slug === v.settore) || dati.settori[dati.settori.length - 1];
    return { v, st, pr: st.progetti[Math.min(v.progetto || 0, st.progetti.length - 1)] };
  }

  // dove si arriva con il menu: davanti ai negozi con il mondo, a mondo già acceso e scheda aperta
  function inizioSosta(i) {
    const p = pezzi.find((x) => x.sosta === i);
    if (!p) return 0;
    return MONDI[vetrinaDi(i).v.slug] ? p.da + (p.a - p.da) * (ENTRA + 0.06) : p.da + 0.15;
  }

  function scrollPer(u) {
    const alto = via.offsetTop;
    const corsa = via.offsetHeight - altezza();
    return alto + (u / totale) * corsa;
  }

  window.SL_VIA = {
    // stato per le prove automatiche (nessun effetto sulla pagina)
    stato() {
      let bm = 0; seq.pronte.forEach((v) => { if (v.bm) bm++; });
      return { f: fCorrente, disegnato: fDisegnato, pronte: seq.pronte.size, decodificate: bm, pacchi: [...seq.pacchi.entries()].map(([k, p]) => k + p.lv), scarto: ultimoScarto, scartoMondo: mondoDisegno.slug && mondoDisegno.op > 0.5 ? ultimoScartoMondo : null, velocita: Math.round(rete.velocita / 1e4) / 100, mondo: mondoDisegno.slug };
    },
    vaiA(slug, opz = {}) {
      // accetta il nome della vetrina oppure il settore (prima vetrina di quel settore); dal menu si cerca per settore
      let i = opz.settore ? VETRINE.findIndex((v) => v.settore === slug) : VETRINE.findIndex((v) => v.slug === slug);
      if (i < 0) i = opz.settore ? VETRINE.findIndex((v) => v.slug === slug) : VETRINE.findIndex((v) => v.settore === slug);
      if (i < 0 || !percorso) return false;
      // vicino: si cammina fino al negozio; lontano: si arriva subito, senza scaricare tutta la via in mezzo
      const lontano = Math.abs(inizioSosta(i) - progresso()) > (VIAGGIO + SOSTA_MONDO) * 2.2;
      window.scrollTo({ top: scrollPer(inizioSosta(i)), behavior: ridotto || lontano ? "auto" : "smooth" });
      return true;
    }
  };

  /* ---------- caricamento progressivo dei fotogrammi ---------- */
  function percorsoFile(n) { return `assets/via/f${cartella}/${String(n).padStart(4, "0")}.webp`; }

  function carica(n) {
    return new Promise((ok) => {
      if (fotogrammi[n]) return ok();
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { fotogrammi[n] = img; ok(); };
      img.onerror = () => ok();
      img.src = percorsoFile(n);
    });
  }

  async function caricaTutto() {
    const passi = [12, 6, 3, 1];
    let fatti = 0;
    const visti = new Set();
    for (const passo of passi) {
      const lista = [];
      for (let n = 1; n <= N; n += passo) if (!visti.has(n)) { visti.add(n); lista.push(n); }
      percorso.soste.forEach((s) => { if (!visti.has(s.fotogramma)) { visti.add(s.fotogramma); lista.unshift(s.fotogramma); } });
      for (let k = 0; k < lista.length; k += 8) {
        await Promise.all(lista.slice(k, k + 8).map(carica));
        fatti += Math.min(8, lista.length - k);
        if (passo === 12 && barra) barra.style.width = Math.min(100, (fatti / (N / 12)) * 100) + "%";
        disegnaOra();
      }
      if (passo === 12) chiudiCaricamento();
    }
  }

  function chiudiCaricamento() {
    if (!pronto) return;
    document.documentElement.classList.remove("via-in-carica");
    if (caricamento && !caricamento.classList.contains("fatto")) caricamento.classList.add("fatto");
  }

  /* ---------- disegno ---------- */
  function adattaTela() {
    let dpr = Math.min(window.devicePixelRatio || 1, 3);
    // la tela non serve più grande delle immagini più nitide (computer 1440 righe, telefono 2160): oltre, il disegno
    // costa di più senza guadagnare nitidezza
    const righe = MOBILE ? 2160 : 1440, colonne = MOBILE ? 1296 * 2 : 2560;
    if (SEQ) dpr = Math.min(dpr, righe / Math.max(1, tela.clientHeight), colonne / Math.max(1, tela.clientWidth));
    const w = Math.round(tela.clientWidth * dpr), h = Math.round(tela.clientHeight * dpr);
    // le barre di Safari che si aprono o chiudono non cambiano il palco: la tela non si rifà (niente lampi)
    if (w === tela.width && h === tela.height) return;
    tela.width = w; tela.height = h;
    ultimoDisegnato = -1;
  }

  /* modalità video: la via scorre con lo scroll. Il filmato può essere diviso in più parti
     ({src, da, a} = primo e ultimo fotogramma): ogni parte resta leggera e si carica da sola. */
  let parti = [], cercando = null, inAttesa = 0;
  function sorgenti() {
    const v = window.innerWidth < 760 ? percorso.video.telefono : percorso.video.computer;
    return Array.isArray(v) ? v : [{ src: v, da: 1, a: percorso.fotogrammi }];
  }
  // si caricano solo il tratto in cui si trova chi scorre e i due vicini: gli altri si liberano
  function attiva(i) {
    const p = parti[i];
    if (!p || p.attiva) return;
    p.attiva = true;
    p.v.src = media(p.src);
    p.v.load();
  }
  function tieniVicini(k) {
    parti.forEach((p, i) => {
      if (Math.abs(i - k) <= 1) attiva(i);
      else if (p.attiva && Math.abs(i - k) > 2 && cercando !== p) {
        p.attiva = false;
        p.v.removeAttribute("src");
        p.v.load();
      }
    });
  }
  function preparaFilmato() {
    parti = sorgenti().map((s, i) => {
      const v = document.createElement("video");
      v.muted = true; v.playsInline = true; v.preload = "auto";
      const parte = { ...s, v, attiva: false };
      v.addEventListener("seeked", () => {
        if (cercando === parte) cercando = null;
        dipingi(v, v.videoWidth, v.videoHeight);
        if (inAttesa) { const n = inAttesa; inAttesa = 0; cerca(n); }
      });
      if (i === 0) v.addEventListener("loadeddata", () => { chiudiCaricamento(); cerca(Math.max(1, ultimoDisegnato)); }, { once: true });
      v.addEventListener("loadedmetadata", () => { if (inAttesa) { const n = inAttesa; inAttesa = 0; cerca(n); } });
      return parte;
    });
    tieniVicini(0);
  }
  function cerca(n) {
    let k = parti.findIndex((p) => n >= p.da && n <= p.a);
    if (k < 0) k = parti.length - 1;
    tieniVicini(k);
    const parte = parti[k];
    if (!parte || parte.v.readyState < 1) { inAttesa = n; return; }
    if (cercando) { inAttesa = n; return; }
    cercando = parte;
    const t = (n - parte.da + 0.5) / (percorso.fps || 24);
    parte.v.currentTime = Math.min(parte.v.duration - 0.01, Math.max(0, t));
  }
  function dipingi(src, nw, nh) {
    if (!nw || !nh) return;
    const W = tela.width, H = tela.height;
    const sc = Math.max(W / nw, H / nh);
    const w = nw * sc, h = nh * sc;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(src, (W - w) * ANCORA_X, (H - h) / 2, w, h);
    tela.style.backgroundImage = "none";
  }

  /* ---------- modalità sequenza ----------
     Un'immagine ogni `passo` fotogrammi e sempre una sola alla volta (nessuna dissolvenza: niente immagini doppie). Le immagini arrivano a pacchetti (uno per tratto, letti mentre arrivano, prima le
     immagini rade e poi le fitte) e solo le più vicine vengono tenute già decodificate (ImageBitmap, decodifica fuori
     dal disegno): così ogni fotogramma costa solo il disegno, anche sui telefoni. I pacchetti lontani si liberano. */
  // immagini decodificate tenute pronte: sul telefono meno (le nitide sono 1296x2160, 11 MB l'una decodificate):
  // Safari su iPhone rallenta e può ricaricare la pagina se le immagini in memoria superano qualche centinaio di MB
  const BM_AVANTI = MOBILE ? 8 : 12, BM_DIETRO = MOBILE ? 3 : 4;
  const MONDO_AVANTI = MOBILE ? 4 : 8, MONDO_DIETRO = MOBILE ? 2 : 4;
  const seq = { pronte: new Map(), pacchi: new Map(), centro: -999, n: 0, fmt: "d", attivo: null, dir: 1, mosso: -1e9, quiete: 0 };
  /* livelli di immagini, dal più nitido al più leggero: computer d (2560), dm (1920) e dl (1280, reti deboli); telefono t (1440 righe),
     tm (1080) e tl (800, solo per le reti deboli). Si misura la velocità reale della rete mentre arrivano i pacchetti
     e si sceglie il livello che sta al passo, così lo scorrimento resta fluido. Appena chi scorre si ferma,
     il tratto dove si trova passa al livello migliore che la rete permette. */
  const rete = { campioni: [], velocita: 0 };
  // la stima di Chrome si ferma a 10 Mbps: da lì in su non dice nulla (rete veloce), conta solo se è più bassa
  { const c = navigator.connection; if (c && c.downlink && c.downlink < 9.5) { rete.velocita = c.downlink * 125000 * 0.8; rete.stima = true; } }
  const SOGLIE = MOBILE ? [4.2e6, 0.6e6] : [5e6, 1.6e6];   // byte al secondo per stare al passo con ciascun livello
  // sul telefono, mentre si scorre, ogni livello chiede più margine: con il 4G si cammina con le immagini leggere
  // (in movimento non si notano) e appena ci si ferma il tratto e l'entrata tornano al livello nitido
  const SOGLIE_MOTO = [6e6, 1.6e6];
  function livelli() { return (SEQ.livelli && (MOBILE ? SEQ.livelli.telefono : SEQ.livelli.computer)) || [seq.fmt, seq.fmt]; }
  function livello() {
    if (livelloFisso) return livelloFisso;
    const l = livelli();
    // rete non ancora misurata: Android dà una stima della rete e si usa quella; iPhone non la dà e si parte dal
    // livello medio (il leggero all'apertura si vedrebbe sgranato). Appena arrivano i primi byte si misura davvero.
    if (!rete.misurata && !rete.stima) return l[Math.min(1, l.length - 1)];
    const soglie = MOBILE && performance.now() - seq.mosso < 700 ? SOGLIE_MOTO : SOGLIE;
    for (let i = 0; i < l.length - 1; i++) if (rete.velocita >= soglie[i]) return l[i];
    return l[l.length - 1];
  }
  const rango = (lv) => livelli().indexOf(lv);
  // l'entrata nel negozio è un pacchetto grande: nitida solo se la rete ha margine, altrimenti un livello sotto
  function livelloMondo() {
    if (livelloFisso) return livelloFisso;
    const l = livelli(), lv = livello();
    // sul telefono l'entrata va nitida appena la rete regge il livello nitido: lì la TV è grande
    return !MOBILE && rango(lv) === 0 && rete.velocita < 2 * SOGLIE[0] && l.length > 1 ? l[1] : lv;
  }
  /* velocità della rete: byte arrivati diviso il tempo in cui c'era davvero almeno un download in corso (le pause
     senza niente da scaricare non contano), sugli ultimi 2 secondi di download. Prima si contava anche il tempo fermo:
     con una rete veloce i pacchetti arrivavano in un attimo e la velocità restava quella iniziale, troppo bassa. */
  rete.attivi = 0; rete.lavoro = 0; rete.ultimo = 0; rete.byte = 0; rete.misurata = false;
  function inizioDownload() { if (rete.attivi++ === 0) rete.ultimo = performance.now(); }
  function fineDownload() { tempoDownload(); rete.attivi = Math.max(0, rete.attivi - 1); }
  function tempoDownload() {
    const t = performance.now();
    if (rete.attivi > 0) rete.lavoro += t - rete.ultimo;
    rete.ultimo = t;
  }
  function misura(n) {
    tempoDownload();
    rete.byte += n;
    rete.campioni.push([rete.lavoro, rete.byte]);
    while (rete.campioni.length > 2 && rete.lavoro - rete.campioni[0][0] > 2000) rete.campioni.shift();
    const dt = (rete.lavoro - rete.campioni[0][0]) / 1000, db = rete.byte - rete.campioni[0][1];
    // con una rete veloce i pacchetti arrivano in meno di un quarto di secondo: allora basta più di 1 MB arrivato
    if (dt > 0.25 || (db > 1e6 && dt > 0.02)) { rete.velocita = db / dt; rete.misurata = true; }
  }
  // pacchetto = tante immagini WebP in un file (prima rade, poi fitte): si leggono mentre arrivano
  function leggiPacco(url, alArrivo, segnale) {
    inizioDownload();
    return prendi(url, segnale).finally(() => tempoDownload()).then(async (r) => {
      if (!r.ok || !r.body) throw new Error("pacchetto non disponibile");
      const lettore = r.body.getReader();
      let buf = new Uint8Array(1 << 20), pieno = 0, testa = null, offs = [], prossimo = 0;
      for (;;) {
        const { done, value } = await lettore.read();
        if (value) {
          misura(value.length);
          if (pieno + value.length > buf.length) {
            const nb = new Uint8Array(Math.max(buf.length * 2, pieno + value.length));
            nb.set(buf.subarray(0, pieno)); buf = nb;
          }
          buf.set(value, pieno); pieno += value.length;
        }
        if (!testa && pieno >= 4) {
          const lt = new DataView(buf.buffer, 0, 4).getUint32(0, true);
          if (pieno >= 4 + lt) {
            testa = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + lt)));
            let o = 4 + lt;
            offs = testa.lunghezze.map((l) => { const a = o; o += l; return a; });
          }
        }
        if (testa) {
          while (prossimo < testa.ordine.length && offs[prossimo] + testa.lunghezze[prossimo] <= pieno) {
            const a = offs[prossimo];
            alArrivo(testa.primo + testa.ordine[prossimo], new Blob([buf.slice(a, a + testa.lunghezze[prossimo])], { type: "image/webp" }));
            prossimo++;
          }
        }
        if (done) break;
      }
    }).finally(fineDownload);
  }
  // voce = { blob, bm (ImageBitmap già decodificata o null), inDecodifica }
  function decodifica(voce, poi) {
    if ((voce.bm && !voce.daSostituire) || voce.inDecodifica || !voce.blob) return;
    voce.inDecodifica = true;
    createImageBitmap(voce.blob).then((bm) => {
      voce.inDecodifica = false;
      // arrivata quando chi scorre è già lontano: non resta in memoria
      if (voce.via || (voce.fuori && voce.fuori())) { bm.close(); return; }
      const vecchio = voce.daSostituire ? voce.bm : null;
      voce.bm = bm; voce.daSostituire = false;
      poi();
      if (vecchio) chiudi(vecchio);
    }, () => { voce.inDecodifica = false; });
  }
  // un'immagine ancora sullo schermo si chiude solo quando lo schermo passa a un'altra
  const daChiudere = new Set();
  function chiudi(bm) { if (bm === ultimaBm) daChiudere.add(bm); else bm.close(); }
  function libera(voce) { if (voce.bm) { chiudi(voce.bm); voce.bm = null; } voce.daSostituire = false; }
  function finestraBitmap(mappa, c, avanti, dietro, poi) {
    mappa.forEach((voce, j) => {
      if (j >= c - dietro && j <= c + avanti) decodifica(voce, poi);
      else libera(voce);
    });
  }
  function urlPacco(nome) { return media(`${SEQ.pacchi}${nome}.bin?v=${SEQ.v}`); }
  /* Ordine di arrivo (27/10/2026). Ogni tratto è diviso in due file: «a» = un'immagine ogni quattro, «b» = le altre.
     Prima le «a» del tratto in cui si trova chi scorre e dei due davanti, poi le «b» vicine: con una rete lenta la camminata
     resta in moto (meno fluida per un attimo) invece di fermarsi, e si riempie appena chi scorre rallenta o si ferma.
     L'entrata nel negozio entra in coda solo quando il negozio è vicino; il suo mondo vivo (video) arriva per ultimo.
     Al massimo due file in arrivo insieme, così il primo della coda prende quasi tutta la banda. */
  const IN_ARRIVO = 2;
  function inArrivo() {
    let n = 0;
    seq.pacchi.forEach((pk) => { if (!pk.fatto) n++; });
    Object.values(mondiSeq).forEach((m) => Object.values(m.parti).forEach((pt) => { if (!pt.fatto) n++; }));
    return n;
  }
  // tratto (pacchetto) in cui la camera arriva davanti al negozio
  function paccoDelNegozio(slug) {
    const s = percorso && percorso.soste.find((x) => x.slug === slug);
    const f = s ? s.fotogramma : (percorso ? percorso.fine : 0);
    return Math.floor(f / SEQ.passo / SEQ.perPacco);
  }
  function coda() {
    const k = Math.floor(Math.max(0, seq.centro) / SEQ.perPacco), ultimo = Math.ceil(seq.n / SEQ.perPacco) - 1;
    const d = seq.dir < 0 ? -1 : 1, L = [];
    const via_ = (kk, p) => { if (kk >= 0 && kk <= ultimo) L.push({ k: kk, p }); };
    // il negozio verso cui si cammina: durante l'entrata viene prima di tutto, poco prima subito dopo le «a» davanti
    const vicino = Object.keys(mondiSeq).map((slug) => ({ slug, dist: (paccoDelNegozio(slug) - k) * d }))
      .filter((x) => x.dist >= 0).sort((a, b) => a.dist - b.dist)[0];
    // l'entrata nel negozio (pacchetto grande) si chiede solo dopo aver misurato la rete: così arriva al livello giusto
    const mondo_ = (p) => { if (vicino && rete.misurata) L.push({ slug: vicino.slug, p }); };
    if (vicino && (mondoDisegno.slug === vicino.slug || vicino.dist <= 0)) { mondo_("a"); mondo_("b"); }
    if (performance.now() - seq.mosso < 450) {
      // chi scorre è in moto: solo le immagini essenziali davanti, il riempimento («b») dopo
      // 28/10/2026: le entrate frontali sono pacchetti più pesanti; con la rete lenta l'entrata del negozio davanti
      // arrivava dopo il negozio stesso. Ora parte tre tratti prima e, vicino al negozio, subito dopo il tratto corrente.
      via_(k, "a");
      if (vicino && vicino.dist <= 1) mondo_("a");
      via_(k + d, "a");
      if (vicino && vicino.dist <= 3) mondo_("a");
      via_(k + 2 * d, "a");
      if (vicino && vicino.dist <= 1) mondo_("b");
      via_(k + 3 * d, "a"); via_(k + d, "b"); via_(k, "b");
    } else {
      // fermo o lento: le essenziali del tratto davanti arrivano insieme al riempimento di quello dove si trova
      // (chi riparte a scorrere le trova già qui), poi il resto
      via_(k, "a");
      if (vicino && vicino.dist <= 1) mondo_("a");
      via_(k + d, "a"); via_(k, "b");
      if (vicino && vicino.dist <= 3) mondo_("a");
      via_(k + d, "b"); via_(k + 2 * d, "a");
      if (vicino && vicino.dist <= 2) mondo_("b");
      via_(k + 3 * d, "a");
    }
    via_(k + 2 * d, "b"); via_(k - d, "a"); via_(k - d, "b");
    return { L, k, d, ultimo };
  }
  function prossimoPacco() {
    if (!pronto) return;
    if (!percorso) return;
    // un negozio già superato non prende più banda: si fermano le sue immagini ancora in arrivo
    const kq = Math.floor(Math.max(0, seq.centro) / SEQ.perPacco), dq = seq.dir < 0 ? -1 : 1;
    Object.entries(mondiSeq).forEach(([slug, m]) => {
      if ((paccoDelNegozio(slug) - kq) * dq >= 0) return;
      Object.values(m.parti).forEach((pt) => { if (!pt.fatto) pt.ctrl.abort(); });
    });
    // la rete si è rivelata più lenta: le immagini di riempimento («b») in arrivo a un livello più pesante si fermano
    // e ripartono al livello giusto (le «a», essenziali, finiscono)
    if (rete.misurata) {
      const lvOra = rango(livello());
      seq.pacchi.forEach((pk) => { if (!pk.fatto && pk.p === "b" && rango(pk.lv) < lvOra) pk.ctrl.abort(); });
    }
    // in moto: il riempimento di un tratto già superato non serve più e lascia la banda a quelli davanti
    if (performance.now() - seq.mosso < 450) {
      seq.pacchi.forEach((pk) => { if (!pk.fatto && pk.p === "b" && (pk.k - kq) * dq < 0) pk.ctrl.abort(); });
    }
    while (inArrivo() < IN_ARRIVO) {
      const { L, k, d, ultimo } = coda();
      const lv = livello();
      let voce = L.find((x) => (x.slug ? !mondiSeq[x.slug].parti[x.p] : !seq.pacchi.has(x.k + x.p)));
      // tutto il vicino è già qui: se la rete lo permette, il tratto corrente e il prossimo passano a un livello migliore
      if (!voce && inArrivo() === 0) {
        for (const kk of [k, k + d]) {
          if (kk < 0 || kk > ultimo) continue;
          const p = ["a", "b"].find((pp) => { const pk = seq.pacchi.get(kk + pp); return pk && pk.fatto && rango(pk.lv) > rango(lv); });
          if (p) { voce = { k: kk, p, rifai: true }; break; }
        }
      }
      if (!voce && inArrivo() === 0) {
        // l'entrata del negozio vicino, arrivata più leggera di quanto la rete ora permetta, passa al livello migliore
        const meglio = Object.entries(mondiSeq).find(([slug, m]) => {
          const dist = (paccoDelNegozio(slug) - k) * d;
          return dist >= 0 && dist <= 2 && m.lv && rango(m.lv) > rango(livelloMondo()) &&
            m.parti.a && m.parti.a.fatto && m.parti.b && m.parti.b.fatto;
        });
        if (meglio) { const m = meglio[1]; m.lv = livelloMondo(); m.parti = {}; continue; }
      }
      if (!voce) {
        // tutto il vicino è arrivato: è il momento del video del mondo vivo del negozio davanti
        const v = Object.keys(mondi).map((slug) => ({ slug, dist: (paccoDelNegozio(slug) - k) * d }))
          .filter((x) => x.dist >= 0 && x.dist <= 3).sort((a, b) => a.dist - b.dist)[0];
        if (v && mondi[v.slug].avvia) mondi[v.slug].avvia();
        return;
      }
      if (voce.slug) caricaMondo(voce.slug, voce.p);
      else caricaVia(voce.k, voce.p, lv);
    }
  }
  function caricaVia(kk, p, lv) {
    const chiave = kk + p, ctrl = new AbortController();
    seq.pacchi.set(chiave, { k: kk, p, ctrl, fatto: false, lv });
    leggiPacco(urlPacco(`via-${lv}-${String(kk).padStart(2, "0")}-${p}`), (j, blob) => {
      // se c'era la versione media resta visibile finché quella nitida non è decodificata
      const vecchia = seq.pronte.get(j);
      const voce = { blob, bm: null, fuori: () => j < centroBm - BM_DIETRO || j > centroBm + BM_AVANTI };
      if (vecchia) { voce.bm = vecchia.bm; voce.daSostituire = !!vecchia.bm; vecchia.bm = null; vecchia.via = true; }
      seq.pronte.set(j, voce);
      if (!voce.fuori()) decodifica(voce, ridisegna);
      if (j === 0) chiudiCaricamento();
    }, ctrl.signal).then(() => { const pk = seq.pacchi.get(chiave); if (pk && pk.ctrl === ctrl) pk.fatto = true; },
      () => { const pk = seq.pacchi.get(chiave); if (pk && pk.ctrl === ctrl) seq.pacchi.delete(chiave); })
      .finally(() => setTimeout(prossimoPacco, 0));
  }
  function caricaMondo(slug, p) {
    const m = mondiSeq[slug];
    if (!m.lv) m.lv = livelloMondo();
    const pt = m.parti[p] = { fatto: false, ctrl: new AbortController() };
    m.ctrl.signal.addEventListener("abort", () => pt.ctrl.abort(), { once: true });
    leggiPacco(urlPacco(`mondo-${slug}-${m.lv}-${p}`), (j, blob) => {
      if (m.fermo) return;
      const voce = { blob, bm: null, fuori: () => j > m.centro + MONDO_AVANTI || j < m.centro - MONDO_DIETRO };
      // la versione più leggera resta visibile finché quella migliore non è decodificata
      const vecchia = m.pronte.get(j);
      if (vecchia) { voce.bm = vecchia.bm; voce.daSostituire = !!vecchia.bm; vecchia.bm = null; vecchia.via = true; }
      m.pronte.set(j, voce);
      if (!voce.fuori()) decodifica(voce, () => { if (mondoDisegno.slug === slug) ridisegna(); });
    }, pt.ctrl.signal).then(() => { pt.fatto = true; },
      () => { if (m.parti[p] === pt) delete m.parti[p]; })
      .finally(() => setTimeout(prossimoPacco, 0));
  }
  let centroBm = -999;
  function pianifica(x) {
    const c = Math.floor(x);
    if (c !== centroBm) { centroBm = c; finestraBitmap(seq.pronte, c, BM_AVANTI, BM_DIETRO, ridisegna); }
    if (Math.abs(c - seq.centro) < 2) return;
    if (seq.centro > -999) { seq.dir = c > seq.centro ? 1 : -1; seq.mosso = performance.now(); }
    seq.centro = c;
    // appena chi scorre si ferma, si torna a riempire il tratto in cui si trova
    clearTimeout(seq.quiete); seq.quiete = setTimeout(prossimoPacco, 500);
    const k = Math.floor(c / SEQ.perPacco);
    // libera i pacchetti lontani (anche quelli ancora in arrivo) e le loro immagini
    seq.pacchi.forEach((pk, chiave) => {
      const kk = pk.k;
      if (kk < k - 1 || kk > k + 3) {
        if (!pk.fatto) pk.ctrl.abort();
        seq.pacchi.delete(chiave);
        for (let j = kk * SEQ.perPacco; j < (kk + 1) * SEQ.perPacco; j++) {
          const v = seq.pronte.get(j); if (v) { v.via = true; libera(v); seq.pronte.delete(j); }
        }
      }
    });
    prossimoPacco();
  }
  let scarto = 0;   // quante immagini di distanza ha quella mostrata da quella voluta (0 = esatta)
  function vicina(mappa, j, max) {
    for (let d = 1; d < max; d++) {
      const a = mappa.get(j - d); if (a && a.bm) { scarto = d; return a.bm; }
      const b = mappa.get(j + d); if (b && b.bm) { scarto = d; return b.bm; }
    }
    scarto = 99;
    return null;
  }
  let ultimaBm = null, ultimoScarto = 0, ultimoScartoMondo = 0;
  // sempre un solo fotogramma, il più vicino alla posizione: nessuna sovrapposizione, immagine nitida anche in movimento
  function dipingiDissolto(mappa, x, max, alfa) {
    const a = Math.round(x);
    const va = mappa.get(a);
    if (va && va.bm) scarto = 0;
    const ia = (va && va.bm) || vicina(mappa, a, max) || (alfa === 1 ? ultimaBm : null);
    if (alfa === 1) ultimoScarto = scarto; else if (alfa > 0.5) ultimoScartoMondo = scarto;
    if (!ia) return false;
    if (alfa === 1 && ia !== ultimaBm) {
      ultimaBm = ia;
      daChiudere.forEach((bm) => { if (bm !== ia) { bm.close(); daChiudere.delete(bm); } });
    }
    ctx.globalAlpha = alfa;
    dipingi(ia, ia.width, ia.height);
    ctx.globalAlpha = 1;
    return true;
  }
  // passaggio sosta -> mondo: immagini per negozio, messe in coda quando ci si avvicina (vedi coda())
  const mondiSeq = {};
  function mondoSeq(slug) {
    if (mondiSeq[slug]) return mondiSeq[slug];
    const m = { pronte: new Map(), fermo: false, centro: 0, ctrl: new AbortController(), parti: {}, lv: null };
    mondiSeq[slug] = m;
    setTimeout(prossimoPacco, 0);
    return m;
  }
  let mondoDisegno = { slug: null, q: 0, op: 0 };
  let fDisegnato = -1, qDisegnato = -1, sporco = false, fCorrente = 1;
  function disegnaSeq(f, forza) {
    const x = Math.max(0, f / SEQ.passo);
    pianifica(x);
    const md = mondoDisegno;
    const qq = md.slug ? md.q * 1000 + md.op : -1;
    if (!forza && Math.abs(f - fDisegnato) < 0.01 && qq === qDisegnato) return;
    if (dipingiDissolto(seq.pronte, x, 60, 1)) fDisegnato = f;
    if (md.slug && md.op > 0.001 && mondiSeq[md.slug]) {
      const m = mondiSeq[md.slug], xm = md.q * (SEQ.mondo - 1);
      if (Math.floor(xm) !== m.centro || !m.finestra) {
        m.centro = Math.floor(xm); m.finestra = true;
        finestraBitmap(m.pronte, m.centro, MONDO_AVANTI, MONDO_DIETRO, () => { if (mondoDisegno.slug === md.slug) ridisegna(); });
      }
      dipingiDissolto(m.pronte, xm, SEQ.mondo, md.op);
    }
    qDisegnato = qq;
  }
  function ridisegna() {
    if (sporco) return;
    sporco = true;
    requestAnimationFrame(() => { sporco = false; if (percorso) disegnaSeq(fCorrente, true); });
  }

  function disegna(n) {
    if (SEQ) return disegnaSeq(n);
    if (percorso && percorso.video) return cerca(Math.round(n));
    let img = fotogrammi[n];
    if (!img) {
      for (let d = 1; d < 40 && !img; d++) img = fotogrammi[n - d] || fotogrammi[n + d];
    }
    if (!img) return;
    dipingi(img, img.naturalWidth, img.naturalHeight);
  }

  function progresso() {
    const corsa = via.offsetHeight - altezza();
    const y = Math.min(Math.max(window.scrollY - via.offsetTop, 0), corsa);
    return corsa > 0 ? (y / corsa) * totale : 0;
  }

  function orologio(f) {
    const minuti = Math.round((f - 1) / Math.max(1, N - 1) * 239);
    const h = 20 + Math.floor(minuti / 60), m = minuti % 60;
    return `${String(h % 24).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function mostraSosta(i) {
    if (i === sostaAttiva) return;
    sostaAttiva = i;
    const fineVia = percorso && i === percorso.soste.length;
    if (i < 0) {
      scheda.classList.remove("aperta"); scheda.setAttribute("aria-hidden", "true"); scheda.inert = true;
      zona.classList.remove("attiva"); fine.classList.remove("visibile");
      return;
    }
    const { v: vt, st, pr } = vetrinaDi(i);
    const v = pr.versioni[pr.versioni.length - 1];
    // la scheda veste i colori e il carattere del sito del negozio
    const stile = vt.stile || {};
    [["--scheda-fondo", stile.fondo], ["--scheda-accento", stile.accento], ["--scheda-testo", stile.testo], ["--scheda-font", stile.font]]
      .forEach(([k, val]) => { if (val) scheda.style.setProperty(k, val); else scheda.style.removeProperty(k); });
    const img = scheda.querySelector("[data-scheda-img]");
    img.hidden = !pr.img;
    scheda.classList.toggle("senza-img", !pr.img);
    // sul telefono la scheda ha l'anteprima verticale 4:5 scattata come iPhone (assets/progetti/m)
    if (pr.img) img.src = `assets/progetti/${telefonoScheda.matches ? "m/" : ""}${pr.img}.webp?v=4`; else img.removeAttribute("src");
    scheda.querySelector("[data-scheda-img]").alt = `Anteprima: ${pr.titolo}`;
    // nessun indirizzo visibile: l'anteprima si apre cliccandoci sopra
    const link = scheda.querySelector("[data-scheda-link]");
    link.href = v.url;
    link.hidden = !pr.img;
    link.setAttribute("aria-label", `Apri ${pr.titolo}`);
    scheda.querySelector("[data-scheda-tipo]").textContent =
      `${st.nome}: ${st.progetti.length} ${st.progetti.length === 1 ? "progetto" : "progetti"}`;
    scheda.querySelector("[data-scheda-titolo]").textContent = pr.titolo;
    scheda.querySelector("[data-scheda-frase]").textContent = pr.testo || st.frase;
    const apri = scheda.querySelector("[data-scheda-apri]");
    apri.href = v.url;
    apri.textContent = pr.tipo.startsWith("Gestionale") ? "Apri il gestionale" : "Apri il sito";
    scheda.querySelector("[data-scheda-tutti]").href = `#settore-${st.slug}`;
    zona.href = v.url;
    zona.setAttribute("aria-label", `Apri ${pr.titolo}`);
    requestAnimationFrame(() => {
      scheda.classList.add("aperta"); scheda.setAttribute("aria-hidden", "false"); scheda.inert = false;
      zona.classList.add("attiva");
    });
    fine.classList.toggle("visibile", fineVia);
  }

  /* video reali (Veo): uno per vetrina, già caricati e in riproduzione prima dell'arrivo,
     così l'interno è vivo nell'istante in cui la camera si ferma (dissolvenza legata allo scroll) */
  const videi = {};
  function preparaVideo() {
    if (ridotto) return;
    Object.entries(VIDEO_REALI).forEach(([slug, src]) => {
      const v = document.createElement("video");
      v.className = "via__reale";
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
      v.setAttribute("aria-hidden", "true");
      v.src = media(src);
      v.style.opacity = "0";
      tela.after(v);
      videi[slug] = v;
    });
  }
  const liscio = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
  function aggiornaVideo(p, t) {
    let slug = null, op = 0;
    if (p.sosta !== undefined && p.sosta >= 0) { slug = vetrinaDi(p.sosta).v.slug; op = 1; }
    else if (p.verso !== undefined && p.verso >= 0) {
      if (t > 0.5) { slug = vetrinaDi(p.verso).v.slug; op = liscio((t - 0.5) / 0.42); }
      else if (t < 0.3 && p.verso > 0) { slug = vetrinaDi(p.verso - 1).v.slug; op = 1 - liscio(t / 0.3); }
    }
    Object.entries(videi).forEach(([s, v]) => {
      const o = s === slug ? op : 0;
      v.style.opacity = o.toFixed(3);
      if (o > 0.01) { if (v.paused) v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    });
  }

  /* mondi: elementi video creati solo vicino alla sosta (si caricano un negozio alla volta) */
  const mondi = {};
  function mondoDi(slug) {
    if (mondi[slug] || !MONDI[slug] || ridotto) return mondi[slug];
    if (SEQ) {
      mondoSeq(slug);
      const v = document.createElement("video");
      v.className = "via__mondo"; v.muted = true; v.playsInline = true; v.loop = true; v.preload = "none";
      v.setAttribute("aria-hidden", "true"); v.style.opacity = "0";
      tela.after(v);
      // il video del mondo vivo si scarica quando tutto il vicino è arrivato (o appena si entra nel negozio)
      const m = { vivo: v, avviato: false };
      // sul telefono: video nitido (1296x2160) con una rete veloce, medio (864x1440) con il 4G
      const vivoSrc = () => (MOBILE && SEQ && rango(livello()) > 0 ? MONDI[slug].vivo.replace("-vivo-t.mp4", "-vivo-tm.mp4") : MONDI[slug].vivo);
      m.avvia = () => { if (m.avviato) return; m.avviato = true; m.src = vivoSrc(); v.preload = "auto"; v.src = media(m.src); v.load(); };
      // scaricato quando la rete non era ancora misurata: se intanto si è dimostrata veloce, passa al video nitido
      m.meglio = () => { if (m.avviato && v.paused && vivoSrc() !== m.src) { m.src = vivoSrc(); v.src = media(m.src); v.load(); } };
      v.addEventListener("loadeddata", () => disegnaOra());
      mondi[slug] = m;
      setTimeout(prossimoPacco, 0);
      return m;
    }
    const crea = (src, loop) => {
      const v = document.createElement("video");
      v.className = "via__mondo"; v.muted = true; v.playsInline = true; v.loop = loop; v.preload = "auto";
      v.setAttribute("aria-hidden", "true"); v.src = media(src); v.style.opacity = "0";
      tela.after(v);
      return v;
    };
    const m = { passa: crea(MONDI[slug].passa, false), vivo: crea(MONDI[slug].vivo, true), cerca: false, voluto: -1, q: 0 };
    // appena il video è pronto si porta al punto giusto anche se lo scroll è fermo
    ["loadedmetadata", "canplay"].forEach((ev) => m.passa.addEventListener(ev, () => {
      m.cerca = false;
      if (m.q > 0) porta(m, m.q * (m.passa.duration - 0.05));
    }));
    m.passa.addEventListener("seeked", () => {
      m.cerca = false;
      if (m.voluto >= 0 && Math.abs(m.passa.currentTime - m.voluto) > 0.03) porta(m, m.voluto);
    });
    mondi[slug] = m;
    return m;
  }
  function porta(m, t) {
    m.voluto = t;
    if (m.cerca || m.passa.readyState < 1) return;
    m.cerca = true;
    m.passa.currentTime = t;
  }
  let mondoAttivo = null;
  function aggiornaMondi(p, t) {
    let k = -1, q = 0, vivo = false;
    if (p.sosta !== undefined && p.sosta >= 0 && MONDI[vetrinaDi(p.sosta).v.slug]) {
      k = p.sosta; q = Math.min(1, t / ENTRA); vivo = t > ENTRA;
    } else if (p.verso !== undefined && p.verso > 0 && t < ESCE && MONDI[vetrinaDi(p.verso - 1).v.slug]) {
      k = p.verso - 1; q = 1 - t / ESCE;
    }
    // solo i mondi vicini restano in memoria: quello verso cui si cammina e quello appena lasciato
    const vicini = new Set();
    const qui = p.sosta !== undefined && p.sosta >= 0 ? p.sosta : (p.verso !== undefined ? p.verso : -1);
    [qui, qui - 1].forEach((i) => { if (i >= 0 && i < VETRINE.length && MONDI[vetrinaDi(i).v.slug]) vicini.add(vetrinaDi(i).v.slug); });
    Object.keys(mondi).forEach((s_) => {
      if (vicini.has(s_)) return;
      [mondi[s_].passa, mondi[s_].vivo].forEach((v) => { if (!v) return; v.pause(); v.removeAttribute("src"); v.load(); v.remove(); });
      delete mondi[s_];
      if (mondiSeq[s_]) { const m = mondiSeq[s_]; m.fermo = true; m.ctrl.abort(); m.pronte.forEach((voce) => { voce.via = true; libera(voce); }); delete mondiSeq[s_]; }
    });
    vicini.forEach((s_) => mondoDi(s_));
    const slug = k >= 0 ? vetrinaDi(k).v.slug : null;
    if (SEQ) {
      // il passaggio si disegna nella tela sopra la via; il mondo vivo è un video che parte a passaggio finito
      const mv = slug && mondi[slug];
      // con la rete lenta (livello leggero) il video del mondo vivo parte solo quando chi scorre si ferma nel negozio:
      // chi passa oltre senza fermarsi lascia la banda all'entrata del negozio davanti (28/10/2026)
      const lento = rango(livello()) >= livelli().length - 1 && performance.now() - seq.mosso < 700;
      if (mv && mv.avvia && (vivo || q > 0.35) && !lento) { mv.meglio(); mv.avvia(); }
      // finché il video del mondo vivo non ha il primo fotogramma resta l'ultima immagine dell'entrata (mai la vetrina da fuori)
      const vivoPronto = !!(mv && mv.vivo.readyState >= 2);
      const passa = slug && (!vivo || !vivoPronto);
      mondoDisegno = { slug: passa ? slug : null, q: vivo ? 1 : q, op: passa ? (vivo ? 1 : liscio(q / 0.12)) : 0 };
      Object.entries(mondi).forEach(([s, m]) => {
        if (s === slug && vivo && !vivoPronto) { if (m.vivo.paused && m.avviato) m.vivo.play().catch(() => {}); m.vivo.style.opacity = "0"; return; }
        // negozio appena lasciato alle spalle: il suo mondo vivo non si vedrà più, il download si ferma e lascia la
        // banda all'entrata del negozio davanti (28/10/2026, rete lenta)
        if (s !== slug && m.avviato && p.verso !== undefined && p.verso > 0 && t >= ESCE &&
            vetrinaDi(p.verso - 1).v.slug === s && m.vivo.readyState < 4) {
          m.vivo.pause(); m.vivo.removeAttribute("src"); m.vivo.load(); m.avviato = false;
        }
        const on = s === slug && vivo;
        m.vivo.style.opacity = on ? "1" : "0";
        if (on) { if (m.vivo.paused) m.vivo.play().catch(() => {}); }
        else if (!m.vivo.paused) m.vivo.pause();
      });
      mondoAttivo = slug && vivo ? slug : null;
      return k >= 0;
    }
    Object.entries(mondi).forEach(([s, m]) => {
      const attivo = s === slug;
      const qq = attivo ? q : 0;
      // i primi istanti sfumano sulla camminata, così il passaggio parte senza scatti
      m.passa.style.opacity = attivo && !vivo ? liscio(qq / 0.12).toFixed(3) : "0";
      m.vivo.style.opacity = attivo && vivo ? "1" : "0";
      if (attivo) m.q = vivo ? 1 : qq;
      if (attivo && !vivo && m.passa.duration) porta(m, qq * (m.passa.duration - 0.05));
      if (attivo && vivo) { if (m.vivo.paused) m.vivo.play().catch(() => {}); }
      else if (!m.vivo.paused) m.vivo.pause();
    });
    mondoAttivo = slug && vivo ? slug : null;
    return k >= 0;
  }

  let uLiscio = 0;
  function aggiorna() {
    if (!percorso) return;
    const u = uLiscio;
    const p = pezzi.find((x) => u >= x.da && u < x.a) || pezzi[pezzi.length - 1];
    const t = p.a > p.da ? (u - p.da) / (p.a - p.da) : 0;
    const fx = p.f0 + (p.f1 - p.f0) * t;
    const f = Math.round(fx);
    fCorrente = fx;
    if (SEQ) { aggiornaMondi(p, t); disegna(fx); }
    else if (f !== ultimoDisegnato) { disegna(f); ultimoDisegnato = f; }
    ora.textContent = orologio(f);
    intro.classList.toggle("nascosta", u > INTRO * 0.55);
    if (ingresso) ingresso.classList.toggle("nascosta", u > INTRO * 0.4);
    const conMondo = (i) => i >= 0 && !!MONDI[vetrinaDi(i).v.slug];
    const arrivo = p.verso !== undefined && p.verso >= 0 && t > 0.82 && !conMondo(p.verso) ? p.verso : -1;
    const inSosta = p.sosta !== undefined ? (conMondo(p.sosta) && t < ENTRA * 0.85 ? -1 : p.sosta) : arrivo;
    mostraSosta(inSosta);
    ora.parentElement.classList.toggle("in-vetrina", (p.sosta !== undefined && p.sosta >= 0) || arrivo >= 0);
    aggiornaVideo(p, t);
    if (!SEQ) aggiornaMondi(p, t);
    const verso = p.sosta !== undefined && p.sosta >= 0 ? p.sosta : p.verso;
    if (verso !== undefined && verso >= 0) {
      const { v: vt, st } = vetrinaDi(verso);
      numero.textContent = `${String(verso + 1).padStart(2, "0")} / ${String(VETRINE.length).padStart(2, "0")} · ${st.nome}`;
      nomeSettore.textContent = vt.nome || st.nome;
      cartello.classList.toggle("visibile", !(percorso && verso === percorso.soste.length && fine.classList.contains("visibile")));
    } else cartello.classList.remove("visibile");
    tappe.querySelectorAll("button").forEach((b, k) => b.classList.toggle("attiva", k === verso));
    document.querySelector("[data-testata]")?.classList.toggle("solida", window.scrollY > via.offsetTop + via.offsetHeight - altezza());
  }

  function disegnaOra() { ultimoDisegnato = -1; fDisegnato = -1; aggiorna(); }

  let inMoto = false;
  function passo() {
    const obiettivo = progresso();
    const d = obiettivo - uLiscio;
    // morbido nello scorrimento normale; nei salti lunghi (menu, barra) si arriva subito, senza passare da tutta la via
    uLiscio = Math.abs(d) < 0.0005 || ridotto || Math.abs(d) > 2.5 ? obiettivo : uLiscio + d * 0.14;
    aggiorna();
    if (Math.abs(obiettivo - uLiscio) > 0.0005) requestAnimationFrame(passo);
    else inMoto = false;
  }
  function suScroll() {
    // anche dentro un negozio (la via è ferma ma si scorre l'entrata) chi scorre è «in moto» per l'ordine dei download
    if (SEQ) seq.mosso = performance.now();
    if (inMoto) return;
    inMoto = true;
    requestAnimationFrame(passo);
  }

  async function avvia() {
    // i dati del percorso sono anche in percorso.js: il sito si apre pure con doppio clic, senza server
    percorso = window.SL_PERCORSO || null;
    if (!percorso) {
      try {
        percorso = await (await fetch("assets/via/percorso.json", { cache: "no-cache" })).json();
      } catch (e) {
        chiudiCaricamento();
        return;
      }
    }
    N = percorso.fotogrammi;
    costruisciPezzi();
    VETRINE.forEach((vt, i) => {
      const { st, pr } = vetrinaDi(i);
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Vai alla vetrina: ${pr.titolo}`);
      b.title = `${st.nome} · ${pr.titolo}`;
      b.addEventListener("click", () => window.SL_VIA.vaiA(vt.slug));
      tappe.appendChild(b);
    });
    adattaTela();
    preparaVideo();
    uLiscio = progresso();
    window.addEventListener("scroll", suScroll, { passive: true });
    window.addEventListener("resize", () => { adattaTela(); disegnaOra(); });
    setTimeout(chiudiCaricamento, 6000);
    if (SEQ) {
      seq.n = SEQ.immagini;
      seq.fmt = MOBILE ? "t" : "d";
      if (!pronto) precaricaTutto();
      disegnaOra();
      return;
    }
    if (percorso.video) { preparaFilmato(); disegnaOra(); return; }
    await carica(1);
    disegnaOra();
    caricaTutto();
  }

  async function precaricaTutto() {
    const P = window.SL_PRECARICA, fam = livelli().filter((l) => P.pacchi[l]);
    const perc = document.querySelector("[data-carica-perc]"), testo = document.querySelector("[data-carica-testo]");
    const salta = document.querySelector("[data-carica-salta]");
    document.documentElement.classList.add("via-in-carica");
    if (caricamento) caricamento.classList.add("caricamento--completo");
    let cache = null;
    try {
      if (window.caches) {
        cache = await caches.open(CACHE_VIA);
        (await caches.keys()).forEach((k) => { if (k.startsWith("sl-via-") && k !== CACHE_VIA) caches.delete(k); });
      }
    } catch (e) { cache = null; }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* facoltativo */ }
    const segno = location.origin + "/via/__via-pronta";
    // i video vivi che il motore userà con quel livello (telefono: nitidi solo al livello più alto)
    const videoDi = (lv) => (MOBILE ? (rango(lv) > 0 ? P.video["-tm"] : P.video["-t"]) : P.video[""]) || [];
    const urlVideo = (f) => media(`assets/via/mondi/${f}?v=${SEQ.v}`);
    const totale = (lv) => P.pacchi[lv].reduce((s, x) => s + x[1], 0) + videoDi(lv).reduce((s, x) => s + x[1], 0);
    let fatti = 0, tot = 1, finito = false;
    const mostra = () => {
      const q = Math.min(1, fatti / tot);
      if (barra) barra.style.width = (q * 100).toFixed(1) + "%";
      if (perc) perc.textContent = Math.floor(q * 100) + "%";
      if (testo) testo.textContent = `${Math.round(fatti / 1048576)} di ${Math.round(tot / 1048576)} MB · poi si cammina senza pause`;
    };
    const fine = () => {
      if (finito) return;
      finito = true;
      pronto = true;
      if (perc) perc.textContent = "100%";
      if (testo) testo.textContent = "Pronto: buona passeggiata";
      if (barra) barra.style.width = "100%";
      prossimoPacco();
      setTimeout(chiudiCaricamento, 900);
    };
    // dopo 40 secondi chi ha fretta può entrare comunque (il resto arriva mentre cammina)
    const tSalta = setTimeout(() => { if (salta) salta.hidden = false; }, 40000);
    if (salta) salta.addEventListener("click", () => { clearTimeout(tSalta); fine(); });

    let lv = null;
    try { const s = cache && await cache.match(segno); if (s) { const l = await s.text(); if (fam.includes(l)) lv = l; } } catch (e) { /* prima visita */ }
    if (!lv) {
      // misura la rete: i due pacchetti del primo tratto al livello medio, scaricati insieme
      const prova = fam[Math.min(1, fam.length - 1)];
      const t0 = performance.now();
      let byte = 0;
      await Promise.all(["a", "b"].map(async (p) => {
        const url = urlPacco(`via-${prova}-00-${p}`);
        try {
          const r = await fetch(url, { mode: "cors", credentials: "omit" });
          const b = await r.arrayBuffer();
          byte += b.byteLength;
          if (cache && r.ok) await cache.put(url, new Response(b, { headers: { "Content-Type": "application/octet-stream" } }));
        } catch (e) { /* si riprova nel giro completo */ }
      }));
      const vel = byte / Math.max((performance.now() - t0) / 1000, 0.05);
      // il livello più nitido che si scarica tutto in meno di 45 secondi; con reti lente il più leggero
      lv = fam.find((l) => totale(l) / vel <= 45) || fam[fam.length - 1];
    }
    livelloFisso = lv;
    const lista = P.pacchi[lv].map((x) => ({ url: urlPacco(x[0]), n: x[1], pacco: true }))
      .concat(videoDi(lv).map((x) => ({ url: urlVideo(x[0]), n: x[1], pacco: false })));
    tot = lista.reduce((s, x) => s + x.n, 0);
    mostra();
    let i = 0;
    async function uno(x) {
      for (let tent = 0; tent < 3; tent++) {
        try {
          if (x.pacco && cache && await cache.match(x.url)) return;
          const r = await fetch(x.url, x.pacco ? { mode: "cors", credentials: "omit" } : { mode: "no-cors", credentials: "omit" });
          if (x.pacco && cache) { if (!r.ok) throw new Error(String(r.status)); await cache.put(x.url, r); }
          else await r.blob();   // senza Cache API (e per i video) resta nella cache normale del browser
          return;
        } catch (e) { await new Promise((ok) => setTimeout(ok, 800)); }
      }
    }
    await Promise.all(Array.from({ length: MOBILE ? 4 : 6 }, async () => {
      while (i < lista.length && !finito) { const x = lista[i++]; await uno(x); fatti += x.n; mostra(); }
    }));
    clearTimeout(tSalta);
    try { if (cache && !finito) await cache.put(segno, new Response(lv)); } catch (e) { /* alla prossima visita si rimisura */ }
    fine();
  }

  avvia();
})();
