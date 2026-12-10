(function () {
  var C = window.OCEANO;
  var riduci = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // volo a scroll
  mountScrollWorld(document.getElementById('world'), C.volo);

  // numeri animati
  var griglia = document.getElementById('numeri');
  C.numeri.forEach(function (n) {
    var d = document.createElement('div'); d.className = 'numero rivela';
    d.innerHTML = '<b data-valore="' + n.valore + '" data-suffisso="' + n.suffisso + '">' + (riduci ? n.valore + n.suffisso : '0' + n.suffisso) + '</b><span>' + n.etichetta + '</span>';
    griglia.appendChild(d);
  });
  function conta(el) {
    var fine = +el.dataset.valore, suf = el.dataset.suffisso, t0 = null, durata = 1300;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / durata), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(fine * e) + suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  // comparsa e contatori quando entrano in vista
  var oss = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) {
      if (!v.isIntersecting) return;
      v.target.classList.add('visibile');
      var b = v.target.querySelector && v.target.querySelector('b[data-valore]');
      if (b && !riduci) conta(b);
      oss.unobserve(v.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.rivela').forEach(function (el) { oss.observe(el); });

  // WhatsApp: link reale se c'è il numero, altrimenti segnaposto dichiarato
  var wa = document.getElementById('wa');
  if (C.whatsapp.numero) wa.href = '#demo' + C.whatsapp.numero + '?text=' + encodeURIComponent(C.whatsapp.testo);
  else wa.addEventListener('click', function (e) { e.preventDefault(); alert('Anteprima: il numero WhatsApp verrà inserito nel sito definitivo.'); });

  // finestrella chat che "scrive"
  var chat = document.getElementById('wa-chat'), msg = chat.querySelector('.wa-msg'), punti = chat.querySelector('.wa-puntini');
  var testo = 'Ciao! Vuoi ricevere planimetrie e prezzi di Residence Oceano?';
  setTimeout(function () {
    chat.classList.add('aperta');
    setTimeout(function () {
      punti.hidden = true; var i = 0;
      (function scrivi() { msg.textContent = testo.slice(0, ++i); if (i < testo.length) setTimeout(scrivi, riduci ? 0 : 28); })();
      setTimeout(function () { chat.classList.remove('aperta'); }, 9000);
    }, 1400);
  }, 6000);
})();
