// Gestione recensioni (solo Lorenzo): crea i link privati con il progetto già impostato, segue lo stato,
// risponde in pubblico. Voti e testo dei clienti qui si leggono soltanto: non esiste un modo per cambiarli.
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var dati = null, inModifica = null, occupato = false;
  var MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

  function el(tag, attr, figli) {
    var e = document.createElement(tag);
    for (var k in attr || {}) {
      if (k === 'testo') e.textContent = attr[k];
      else if (k === 'classe') e.className = attr[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attr[k]);
      else e.setAttribute(k, attr[k]);
    }
    (figli || []).forEach(function (f) { if (f) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return e;
  }
  function mostra(n, si) { n.hidden = !si; }
  function avviso(t) { var e = $('[data-errore]'); e.textContent = t; mostra(e, !!t); if (t) e.scrollIntoView({ block: 'center' }); }
  function data(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(); }

  function api(metodo, percorso, corpo, tipo) {
    var ctrl = new AbortController(), t = setTimeout(function () { ctrl.abort(); }, 20000);
    var h = {};
    if (corpo !== undefined) h['content-type'] = tipo || 'application/json';
    return fetch('/api/gestione/' + percorso, { method: metodo, headers: h, credentials: 'same-origin', signal: ctrl.signal,
      body: corpo === undefined ? undefined : (tipo ? corpo : JSON.stringify(corpo)) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401 && percorso !== 'accesso' && percorso !== 'primo-avvio') { schermata('accesso'); throw new Error(j.errore || 'Accesso scaduto'); }
          if (!r.ok) throw new Error(j.errore || 'Errore ' + r.status);
          return j;
        });
      }, function () { throw new Error('Connessione assente o lenta: riprovate.'); })
      .finally(function () { clearTimeout(t); });
  }

  function schermata(quale, primo) {
    mostra($('[data-caricamento]'), false);
    mostra($('[data-accesso]'), quale === 'accesso');
    mostra($('[data-pannello]'), quale === 'pannello');
    if (quale === 'accesso') {
      mostra($('[data-primo]'), !!primo);
      $('[data-accesso]').dataset.primo = primo ? '1' : '';
      $('[data-accesso]').password.autocomplete = primo ? 'new-password' : 'current-password';
      $('[data-accesso] button').textContent = primo ? 'Attiva la gestione' : 'Entra';
    }
  }

  function linkDi(inv) { return location.origin + '/recensioni/scrivi/#t=' + inv.token; }

  function copia(testo, bottone) {
    var fatto = function () { var v = bottone.textContent; bottone.textContent = 'Copiato ✓'; setTimeout(function () { bottone.textContent = v; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(testo).then(fatto, function () { prompt('Copiate il link:', testo); });
    else prompt('Copiate il link:', testo);
  }

  function voti(inv) {
    return dati.categorie.map(function (c) { return c.nome + ' ' + inv[c.k]; }).join(' · ');
  }

  function scheda(inv) {
    var ha = !!inv.rid;
    var stato = el('span', { classe: 'gs-stato' + (ha ? ' gs-stato--ok' : ''), testo: ha ? (inv.visibile ? 'Recensione pubblicata' : 'Recensione nascosta') : 'In attesa del cliente' });
    var testa = el('h3', {}, [inv.attivita, stato]);
    var info = el('p', { classe: 'aiuto', testo: [inv.cliente, inv.tipo, inv.citta, inv.url].filter(Boolean).join(' · ') });
    var campoLink = el('input', { readonly: '', value: linkDi(inv), 'aria-label': 'Link privato per ' + inv.cliente });
    var bCopia = el('button', { classe: 'bottone bottone--nero', type: 'button', testo: 'Copia link' });
    bCopia.addEventListener('click', function () { copia(linkDi(inv), bCopia); });
    var testoWa = 'Buongiorno ' + inv.cliente.split(' ')[0] + ', ecco il link per lasciare la vostra recensione sul lavoro fatto insieme (' + inv.attivita + '). Ci vogliono due minuti e ci aiuta molto. Grazie!\n' + linkDi(inv);
    var bWa = el('a', { classe: 'bottone bottone--argento', href: 'https://wa.me/?text=' + encodeURIComponent(testoWa), target: '_blank', rel: 'noopener', testo: 'Invia su WhatsApp' });
    var s = el('article', { classe: 'gs-scheda' }, [testa, info, el('div', { classe: 'gs-link' }, [campoLink, bCopia]), el('div', { classe: 'riga' }, [bWa,
      el('button', { classe: 'bottone bottone--argento', type: 'button', testo: 'Modifica progetto', onclick: function () { apriDialogo(inv); } }),
      el('button', { classe: 'link-piccolo', type: 'button', testo: 'Nuovo link (annulla il vecchio)', onclick: function () { nuovoLink(inv); } }),
      el('button', { classe: 'link-piccolo', type: 'button', testo: 'Elimina', onclick: function () { elimina(inv); } })
    ])]);

    if (ha) {
      var r = el('div', { classe: 'gs-recensione' }, [
        el('p', {}, [el('b', { testo: '★'.repeat(inv.voto) + ' ' + inv.voto + '/5 · ' + inv.nome + (inv.ruolo ? ', ' + inv.ruolo : '') })]),
        el('p', { classe: 'aiuto', testo: voti(inv) }),
        el('p', { testo: inv.testo, style: 'white-space:pre-line' }),
        el('p', { classe: 'aiuto', testo: 'Scritta il ' + data(inv.r_creato) + (inv.modificato_il ? ' · modificata il ' + data(inv.modificato_il) : '') + ' · telefono ' + (inv.telefono_ok ? 'pubblico: ' + inv.telefono : 'non mostrato') })
      ]);
      var area = el('textarea', { maxlength: '1500', placeholder: 'Risposta pubblica di SL Innova (facoltativa)' });
      area.value = inv.risposta || '';
      var bRisp = el('button', { classe: 'bottone bottone--nero', type: 'button', testo: inv.risposta ? 'Aggiorna la risposta' : 'Pubblica la risposta' });
      bRisp.addEventListener('click', function () {
        if (occupato) return; occupato = true; bRisp.disabled = true;
        api('POST', 'recensione/' + inv.rid + '/risposta', { risposta: area.value })
          .then(carica, function (e) { avviso(e.message); })
          .finally(function () { occupato = false; bRisp.disabled = false; });
      });
      var bVis = el('button', { classe: 'link-piccolo', type: 'button', testo: inv.visibile ? 'Nascondi dalla pagina' : 'Mostra di nuovo' });
      bVis.addEventListener('click', function () {
        if (inv.visibile && !confirm('Nascondere questa recensione dalla pagina pubblica?')) return;
        api('POST', 'recensione/' + inv.rid + '/visibile', { visibile: !inv.visibile }).then(carica, function (e) { avviso(e.message); });
      });
      s.appendChild(r);
      s.appendChild(el('label', { classe: 'campo' }, [el('span', { testo: 'La vostra risposta pubblica' }), area]));
      s.appendChild(el('div', { classe: 'riga' }, [bRisp, bVis]));
    }
    return s;
  }

  function disegna() {
    var c = $('[data-schede]'); c.innerHTML = '';
    var n = dati.inviti.length, fatte = dati.inviti.filter(function (i) { return i.rid; }).length;
    $('[data-conteggio]').textContent = n ? (fatte === 1 ? '1 recensione ricevuta' : fatte + ' recensioni ricevute') + ' su ' + (n === 1 ? '1 cliente invitato' : n + ' clienti invitati') : 'Nessun cliente ancora: create il primo link.';
    dati.inviti.forEach(function (i) { c.appendChild(scheda(i)); });
    var m = $('[data-messaggi]'); m.innerHTML = '';
    var nuovi = dati.messaggi.filter(function (x) { return !x.letto; }).length;
    if (!dati.messaggi.length) m.appendChild(el('p', { classe: 'aiuto', testo: 'Nessuna richiesta per ora.' }));
    dati.messaggi.forEach(function (x) { m.appendChild(messaggio(x)); });
    if (nuovi) $('[data-conteggio]').textContent += ' · ' + nuovi + (nuovi === 1 ? ' richiesta nuova' : ' richieste nuove') + ' dal sito';
  }

  function messaggio(x) {
    var contatti = [el('a', { href: 'mailto:' + x.email, testo: x.email })];
    if (x.telefono) { contatti.push(' · '); contatti.push(el('a', { href: 'tel:' + x.telefono.replace(/[^+\d]/g, ''), testo: x.telefono })); }
    var s = el('article', { classe: 'gs-scheda' }, [
      el('h3', {}, [x.nome + (x.azienda ? ' · ' + x.azienda : ''), x.letto ? null : el('span', { classe: 'gs-stato gs-stato--ok', testo: 'Nuova' })]),
      el('p', { classe: 'aiuto', testo: data(x.creato_il) + ' · ' + (x.settore || 'Settore non indicato') }),
      el('p', {}, contatti),
      x.progetto ? el('div', { classe: 'gs-recensione' }, [el('p', { testo: x.progetto, style: 'white-space:pre-line' })]) : null
    ]);
    var riga = el('div', { classe: 'riga' });
    if (!x.letto) riga.appendChild(el('button', { classe: 'bottone bottone--argento', type: 'button', testo: 'Segna come letta', onclick: function () {
      api('POST', 'messaggio/' + x.id + '/letto').then(carica, function (e) { avviso(e.message); }); } }));
    riga.appendChild(el('button', { classe: 'link-piccolo', type: 'button', testo: 'Elimina', onclick: function () {
      if (confirm('Eliminare la richiesta di ' + x.nome + '? Non si potrà recuperare.')) api('DELETE', 'messaggio/' + x.id).then(carica, function (e) { avviso(e.message); }); } }));
    s.appendChild(riga);
    return s;
  }

  function carica() {
    return api('GET', 'dati').then(function (d) {
      dati = d;
      var sel = $('[data-tipi]');
      if (!sel.options.length) d.tipi.forEach(function (t) { sel.appendChild(el('option', { value: t, testo: t })); });
      schermata('pannello'); disegna();
    }, function (e) { if (!/Accesso/.test(e.message)) avviso(e.message); });
  }

  // ---- nuovo / modifica progetto ----
  var dlg = $('[data-dialogo]'), fm = $('[data-modulo-invito]'), avvInv = $('[data-avviso-invito]');
  function apriDialogo(inv) {
    inModifica = inv || null; fm.reset(); mostra(avvInv, false);
    $('[data-titolo-dialogo]').textContent = inv ? 'Modifica progetto' : 'Nuovo cliente';
    $('[data-salva-invito]').textContent = inv ? 'Salva' : 'Salva e crea il link';
    if (inv) ['cliente', 'attivita', 'citta', 'tipo', 'titolo', 'url', 'consegna'].forEach(function (k) { fm[k].value = inv[k] || ''; });
    dlg.showModal();
  }
  $('[data-nuovo]').addEventListener('click', function () { apriDialogo(null); });
  $('[data-chiudi]').addEventListener('click', function () { dlg.close(); });

  function rimpicciolisci(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var s = Math.min(1, 1280 / im.naturalWidth), cv = document.createElement('canvas');
        cv.width = Math.round(im.naturalWidth * s); cv.height = Math.round(im.naturalHeight * s);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(function (b) {
          if (b && b.type === 'image/webp') return ok(b);
          cv.toBlob(function (j) { j ? ok(j) : no(new Error('Immagine non leggibile')); }, 'image/jpeg', 0.85);
        }, 'image/webp', 0.84);
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error('Immagine non leggibile')); };
      im.src = url;
    });
  }

  fm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (occupato) return;
    var d = {}; ['cliente', 'attivita', 'citta', 'tipo', 'titolo', 'url', 'consegna'].forEach(function (k) { d[k] = fm[k].value; });
    var file = fm.immagine.files[0], bottone = $('[data-salva-invito]');
    occupato = true; bottone.disabled = true; mostra(avvInv, false);
    var passo = inModifica ? api('PUT', 'invito/' + inModifica.id, d).then(function () { return inModifica.id; })
      : api('POST', 'invito', d).then(function (j) { return j.id; });
    passo.then(function (id) {
      // da qui l'invito esiste: un nuovo «Salva» lo modifica invece di crearne un altro
      if (!inModifica) inModifica = { id: id };
      if (!file) return;
      return rimpicciolisci(file).then(function (b) { return api('PUT', 'invito/' + id + '/immagine', b, b.type); });
    }).then(function () { dlg.close(); return carica(); }, function (err) { avvInv.textContent = err.message; mostra(avvInv, true); })
      .finally(function () { occupato = false; bottone.disabled = false; });
  });

  function nuovoLink(inv) {
    if (!confirm('Creare un link nuovo per ' + inv.cliente + '? Il vecchio smetterà di funzionare.')) return;
    api('POST', 'invito/' + inv.id + '/nuovo-link').then(carica, function (e) { avviso(e.message); });
  }
  function elimina(inv) {
    if (!confirm('Eliminare ' + inv.attivita + '? Il link smette di funzionare' + (inv.rid ? ' e la recensione sparisce dalla pagina pubblica.' : '.'))) return;
    api('DELETE', 'invito/' + inv.id).then(carica, function (e) { avviso(e.message); });
  }

  // ---- accesso ----
  $('[data-accesso]').addEventListener('submit', function (e) {
    e.preventDefault();
    if (occupato) return;
    var f = e.target, primo = f.dataset.primo === '1';
    occupato = true; avviso('');
    api('POST', primo ? 'primo-avvio' : 'accesso', primo ? { codice: f.codice.value, password: f.password.value } : { password: f.password.value })
      .then(function () { f.reset(); return carica(); }, function (err) { avviso(err.message); })
      .finally(function () { occupato = false; });
  });
  $('[data-esci]').addEventListener('click', function () { api('POST', 'esci').finally(function () { schermata('accesso'); }); });

  function avvia(t) {
    api('GET', 'stato').then(function (s) {
      if (s.dentro) return carica();
      schermata('accesso', !s.configurata);
    }, function (e) {
      if (t < 2) return setTimeout(function () { avvia(t + 1); }, 1500);
      mostra($('[data-caricamento]'), false); avviso(e.message);
    });
  }
  avvia(0);
})();
