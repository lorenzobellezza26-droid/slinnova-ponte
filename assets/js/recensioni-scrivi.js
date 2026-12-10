// Pagina del link privato: il cliente vede il proprio progetto, dà le stelle e scrive la recensione.
// Il codice del link sta dopo il # (non arriva nei registri del server né ad altri siti).
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var token = (location.hash.match(/t=([A-Za-z0-9_-]{20,64})/) || [])[1] || '';
  var form = $('[data-modulo]'), avviso = $('[data-avviso]'), invia = $('[data-invia]');
  var voti = {}, sceltaTel = '', haRecensione = false, occupato = false;

  function testo(el, t) { el.textContent = t; }
  function mostra(el, si) { el.hidden = !si; }
  function errore(t) {
    mostra($('[data-caricamento]'), false);
    var e = $('[data-errore]'); testo(e, t); mostra(e, true);
  }
  function chiama(metodo, dati) {
    var ctrl = new AbortController(), tempo = setTimeout(function () { ctrl.abort(); }, 15000);
    return fetch('/api/invito', {
      method: metodo, signal: ctrl.signal,
      headers: { 'x-invito': token, 'content-type': 'application/json' },
      body: dati ? JSON.stringify(dati) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.errore || 'Qualcosa non ha funzionato. Riprovate tra poco.');
        return j;
      });
    }, function () { throw new Error('Connessione assente o lenta. Controllate la rete e riprovate.'); })
      .finally(function () { clearTimeout(tempo); });
  }

  function stelle(contenitore, chiave, nome) {
    var g = 'v-' + chiave;
    contenitore.setAttribute('role', 'radiogroup');
    contenitore.setAttribute('aria-label', nome);
    for (var i = 1; i <= 5; i++) {
      var id = g + '-' + i, inp = document.createElement('input'), lab = document.createElement('label');
      inp.type = 'radio'; inp.name = g; inp.id = id; inp.value = i;
      lab.htmlFor = id; lab.textContent = '★';
      lab.title = i === 1 ? '1 stella' : i + ' stelle';
      lab.setAttribute('aria-label', lab.title);
      contenitore.appendChild(inp); contenitore.appendChild(lab);
      inp.addEventListener('change', (function (n) { return function () { voti[chiave] = n; accendi(contenitore, n); }; })(i));
      lab.addEventListener('mouseenter', (function (n) { return function () { accendi(contenitore, n); }; })(i));
    }
    contenitore.addEventListener('mouseleave', function () { accendi(contenitore, voti[chiave] || 0); });
  }
  function accendi(c, n) {
    var l = c.querySelectorAll('label');
    for (var i = 0; i < l.length; i++) l[i].classList.toggle('acceso', i < n);
  }
  function imposta(chiave, n) {
    var inp = document.getElementById('v-' + chiave + '-' + n);
    if (inp) { inp.checked = true; voti[chiave] = n; accendi(inp.parentNode, n); }
  }
  function scegliTel(v) {
    sceltaTel = v;
    var b = document.querySelectorAll('[data-tel]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-tel') === v));
    mostra($('[data-campo-tel]'), v === 'si');
    if (v === 'si') form.telefono.focus();
  }
  function mese(am) {
    var m = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
    return /^\d{4}-\d{2}$/.test(am || '') ? m[Number(am.slice(5)) - 1] + ' ' + am.slice(0, 4) : '';
  }

  function progetto(p) {
    var box = $('[data-progetto]'), fig = document.createElement('figure'), div = document.createElement('div');
    if (p.immagine) { var im = new Image(); im.src = p.immagine; im.alt = ''; fig.appendChild(im); }
    else { fig.innerHTML = '<span class="rc-progetto__iniziale" aria-hidden="true"></span>'; testo(fig.firstChild, (p.attivita || '?').charAt(0).toUpperCase()); }
    var sm = document.createElement('small'); testo(sm, [p.tipo, p.citta].filter(Boolean).join(' · '));
    var h = document.createElement('h2'); h.style.cssText = 'font-size:26px;margin-top:4px'; testo(h, p.attivita);
    div.appendChild(sm); div.appendChild(h);
    if (p.titolo) { var t = document.createElement('p'); testo(t, p.titolo); div.appendChild(t); }
    if (mese(p.consegna)) { var c = document.createElement('p'); c.className = 'aiuto'; testo(c, 'Consegnato a ' + mese(p.consegna)); div.appendChild(c); }
    if (p.url) { var a = document.createElement('a'); a.href = p.url; a.target = '_blank'; a.rel = 'noopener'; testo(a, 'Guarda il lavoro ↗'); div.appendChild(a); }
    var nota = document.createElement('p'); nota.className = 'aiuto'; nota.style.marginTop = '8px';
    testo(nota, 'Questo è il lavoro che comparirà accanto alla vostra recensione.'); div.appendChild(nota);
    box.appendChild(fig); box.appendChild(div); mostra(box, true);
  }

  function avvia(d) {
    mostra($('[data-caricamento]'), false);
    if (d.cliente) testo($('[data-saluto]'), 'Buongiorno ' + d.cliente.split(' ')[0] + ', grazie per il tempo che ci dedicate. Il vostro giudizio sincero aiuta altri titolari a scegliere.');
    progetto(d.progetto);
    stelle(form.querySelector('[data-voto="voto"]'), 'voto', 'Giudizio generale');
    var box = $('[data-categorie]');
    d.categorie.forEach(function (c) {
      var r = document.createElement('div'), n = document.createElement('span'), a = document.createElement('small'), s = document.createElement('div');
      r.className = 'rc-voto'; s.className = 'scegli';
      testo(n, c.nome); testo(a, c.aiuto);
      r.appendChild(n); r.appendChild(s); r.appendChild(a); box.appendChild(r);
      stelle(s, c.k, c.nome);
    });
    var r = d.recensione;
    if (r) {
      haRecensione = true;
      imposta('voto', r.voto);
      d.categorie.forEach(function (c) { imposta(c.k, r[c.k]); });
      form.testo.value = r.testo; form.nome.value = r.nome; form.ruolo.value = r.ruolo || '';
      if (r.telefonoOk) { form.telefono.value = r.telefono; }
      scegliTel(r.telefonoOk ? 'si' : 'no');
      form.consenso.checked = true;
      testo(invia, 'Salva le modifiche');
      mostra($('[data-ritira]'), true);
      testo($('[data-saluto]'), 'La vostra recensione è già pubblicata. Qui potete correggerla o ritirarla.');
    }
    conta();
    mostra(form, true);
  }

  function conta() { testo($('[data-conta]'), form.testo.value.length + ' / 2000'); }
  form.testo.addEventListener('input', conta);
  // l'avviso d'errore sparisce appena il cliente corregge
  form.addEventListener('input', function () { mostra(avviso, false); });
  var bt = document.querySelectorAll('[data-tel]');
  for (var i = 0; i < bt.length; i++) bt[i].addEventListener('click', function () { scegliTel(this.getAttribute('data-tel')); });

  function problema() {
    if (!voti.voto) return 'Date il giudizio generale con le stelle.';
    var c = form.querySelectorAll('[data-categorie] .scegli');
    for (var i = 0; i < c.length; i++) if (!c[i].querySelector('input:checked')) return 'Manca il voto per ' + c[i].getAttribute('aria-label').toLowerCase() + '.';
    if (form.testo.value.trim().length < 30) return 'Scrivete almeno qualche riga sulla vostra esperienza (minimo 30 caratteri).';
    if (form.nome.value.trim().length < 2) return 'Scrivete il nome con cui firmare la recensione.';
    if (!sceltaTel) return 'Scegliete se mostrare o no il vostro numero di telefono.';
    if (sceltaTel === 'si' && (!/^\+?[\d\s.\-()\/]{9,20}$/.test(form.telefono.value.trim()) || form.telefono.value.replace(/\D/g, '').length < 9)) return 'Scrivete un numero di telefono valido (almeno 9 cifre).';
    if (!form.consenso.checked) return 'Per pubblicare serve il consenso (la casella in fondo).';
    return '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (occupato) return;
    var p = problema();
    if (p) { testo(avviso, p); mostra(avviso, true); avviso.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    mostra(avviso, false);
    var dati = { voto: voti.voto, testo: form.testo.value, nome: form.nome.value, ruolo: form.ruolo.value,
      telefonoScelta: sceltaTel, telefono: form.telefono.value, consenso: form.consenso.checked };
    form.querySelectorAll('[data-categorie] .scegli').forEach(function (c) {
      var k = c.querySelector('input').name.slice(2); dati[k] = Number(c.querySelector('input:checked').value);
    });
    occupato = true; invia.disabled = true; testo(invia, 'Pubblicazione…');
    chiama('POST', dati).then(function (j) {
      mostra(form, false); mostra($('[data-progetto]'), false);
      testo($('[data-saluto]'), 'Grazie per il tempo che ci avete dedicato.');
      var f = $('[data-fatto]');
      f.innerHTML = '';
      var t = document.createElement('p'); testo(t, j.modificata ? 'Modifiche salvate. Grazie!' : 'Grazie! La vostra recensione è pubblicata.');
      t.style.fontWeight = '500';
      var a = document.createElement('p'); a.style.marginTop = '8px';
      a.innerHTML = 'La trovate su <a href="/recensioni/">slinnova.it/recensioni</a>. Tenete questo link: serve per correggerla o ritirarla quando volete.';
      f.appendChild(t); f.appendChild(a); mostra(f, true);
      scrollTo({ top: 0, behavior: 'smooth' });
    }, function (err) {
      testo(avviso, err.message); mostra(avviso, true);
    }).finally(function () {
      occupato = false; invia.disabled = false; testo(invia, haRecensione ? 'Salva le modifiche' : 'Pubblica la recensione');
    });
  });

  $('[data-ritira]').addEventListener('click', function () {
    if (occupato || !confirm('Ritirare la recensione? Sparirà subito da slinnova.it. Con questo link potrete scriverne una nuova.')) return;
    occupato = true;
    chiama('DELETE').then(function () {
      mostra(form, false); mostra($('[data-progetto]'), false);
      testo($('[data-saluto]'), 'La vostra recensione non è più visibile.');
      var f = $('[data-fatto]'); testo(f, 'Recensione ritirata. Se cambiate idea, riaprite questo stesso link.'); mostra(f, true);
    }, function (err) { testo(avviso, err.message); mostra(avviso, true); })
      .finally(function () { occupato = false; });
  });

  function carica(tentativo) {
    chiama('GET').then(avvia, function (err) {
      if (tentativo < 2 && /Connessione/.test(err.message)) return setTimeout(function () { carica(tentativo + 1); }, 1500);
      errore(err.message);
    });
  }
  if (!token) errore('Questo link non è completo. Riaprite il link che vi ha mandato SL Innova, oppure chiedetene uno nuovo.');
  else carica(0);
})();
