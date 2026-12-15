/* slinnova.it/recensioni/ servita dal ponte (GitHub Pages): le recensioni si prendono dal Worker a ogni visita,
   cosi' quelle nuove compaiono da sole. Mentre aspetta mostra «Stiamo caricando le recensioni…» (mai «nessuna recensione»:
   quella frase arriva solo dalla risposta del Worker). Tempo massimo 8 s; se il Worker non risponde, un messaggio onesto e il link.
   Il contenuto entra dentro [data-recensioni-zona] (aria-live, resta sempre): il lettore di schermo lo annuncia. */
(function () {
  var box = document.querySelector('[data-recensioni-vive]');
  var zona = document.querySelector('[data-recensioni-zona]');
  if (!box || !zona) return;
  var BASE = 'https://slinnova.slholding00.workers.dev';
  var ctrl = 'AbortController' in window ? new AbortController() : null;
  var tempo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
  // ricarica a meta' pagina: la posizione si rimette dopo l'arrivo delle recensioni, non prima
  var yRicarica = null;
  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload' && 'scrollRestoration' in history) { history.scrollRestoration = 'manual'; yRicarica = Number(sessionStorage.getItem('rc-y')) || 0; }
    addEventListener('pagehide', function () { try { sessionStorage.setItem('rc-y', String(scrollY)); } catch (e) {} });
  } catch (e) {}
  function dopo() {
    var h = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (h) h.scrollIntoView();
    else if (yRicarica) scrollTo(0, yRicarica);
  }
  function riserva() {
    zona.innerHTML = '<div class="rc-vuoto"><p>In questo momento non riusciamo a caricare le recensioni.</p>' +
      '<p class="rc-vuoto__link"><a href="' + BASE + '/recensioni/">Aprite qui l\'elenco aggiornato delle recensioni</a></p></div>';
    dopo();
  }
  fetch(BASE + '/api/recensioni-html', { mode: 'cors', credentials: 'omit', cache: 'no-cache', signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then(function (html) {
      if (html.indexOf('rc-') < 0) throw new Error('risposta inattesa');
      zona.innerHTML = html;
      dopo();
    })
    .catch(riserva)
    .finally(function () { clearTimeout(tempo); });
})();
