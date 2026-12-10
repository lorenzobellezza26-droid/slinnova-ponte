/* SL Innova · scelta sui cookie (26/11/2026)
   Si apre alla prima visita, su ogni pagina del sito. «Accetta» e «Rifiuta» hanno lo stesso peso e la X equivale a
   «Rifiuta» (linee guida del Garante, 10 giugno 2021). Oggi il sito usa solo strumenti tecnici: le statistiche sono
   previste ma partono soltanto con il consenso (window.SL_CONSENSO.statistiche e l'evento «sl-consenso»).
   La scelta resta nel browser per 6 mesi; il link «Preferenze cookie» (data-preferenze-cookie) la riapre. */
(function () {
  "use strict";
  var CHIAVE = "sl-consenso", VERSIONE = 1, DURATA = 1000 * 60 * 60 * 24 * 182;
  function leggi() {
    try {
      var s = JSON.parse(localStorage.getItem(CHIAVE) || "null");
      if (s && s.v === VERSIONE && Date.now() - s.t < DURATA) return s;
    } catch (e) { /* nessuna scelta salvata */ }
    return null;
  }
  function salva(statistiche) {
    var s = { v: VERSIONE, t: Date.now(), statistiche: !!statistiche };
    try { localStorage.setItem(CHIAVE, JSON.stringify(s)); } catch (e) { /* navigazione privata: vale per questa pagina */ }
    window.SL_CONSENSO = s;
    try { window.dispatchEvent(new CustomEvent("sl-consenso", { detail: s })); } catch (e) { /* vecchi browser */ }
  }
  window.SL_CONSENSO = leggi();

  var css = "" +
    ".slc{position:fixed;z-index:2147483000;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translate(-50%,24px);width:min(560px,calc(100vw - 24px));" +
    "box-sizing:border-box;padding:22px 22px 18px;border-radius:24px;background:rgba(11,11,12,.94);color:#e9eaec;" +
    "box-shadow:0 30px 80px -20px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.14);" +
    "-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);font:400 14px/1.55 'Outfit','Inter',system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "opacity:0;transition:opacity .45s cubic-bezier(.22,1,.36,1),transform .45s cubic-bezier(.22,1,.36,1)}" +
    ".slc.slc--su{opacity:1;transform:translate(-50%,0)}" +
    ".slc *{box-sizing:border-box}" +
    ".slc__x{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:transparent;color:#cfd2d6;font:400 18px/1 system-ui,sans-serif;cursor:pointer}" +
    ".slc__x:hover{color:#fff;border-color:rgba(255,255,255,.4)}" +
    ".slc h2{margin:0 40px 8px 0;font:600 12px/1.3 'Outfit','Inter',system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fff}" +
    ".slc p{margin:0;color:#c9ccd1;font-size:14px}" +
    ".slc a{color:#fff;text-decoration:underline;text-underline-offset:3px}" +
    ".slc__azioni{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}" +
    ".slc__b{min-height:46px;padding:12px 16px;border-radius:999px;font:600 14px/1 'Outfit','Inter',system-ui,sans-serif;letter-spacing:.02em;cursor:pointer;" +
    "border:1px solid rgba(255,255,255,.55);background:#f4f5f7;color:#0b0b0c;transition:transform .2s cubic-bezier(.22,1,.36,1),background .2s}" +
    ".slc__b:hover{background:#fff}.slc__b:active{transform:scale(.98)}" +
    ".slc__personalizza{display:block;margin:12px auto 0;padding:6px 10px;background:none;border:0;color:#c9ccd1;font:400 13px/1 'Outfit','Inter',system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}" +
    ".slc__voci{display:none;margin-top:14px;border-top:1px solid rgba(255,255,255,.12)}" +
    ".slc--aperto .slc__voci{display:block}" +
    ".slc__voce{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.08)}" +
    ".slc__voce b{display:block;color:#fff;font-weight:600;font-size:14px}" +
    ".slc__voce span{display:block;color:#a9acb2;font-size:13px;line-height:1.45}" +
    ".slc__voce em{flex:none;font-style:normal;font-size:12px;color:#a9acb2;padding-top:2px}" +
    ".slc__interr{flex:none;position:relative;width:46px;height:26px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);cursor:pointer}" +
    ".slc__interr::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#c9ccd1;transition:transform .25s cubic-bezier(.22,1,.36,1),background .25s}" +
    ".slc__interr[aria-checked=true]{background:#e9eaec}.slc__interr[aria-checked=true]::after{transform:translateX(20px);background:#0b0b0c}" +
    ".slc__salva{display:none;width:100%;margin-top:12px}.slc--aperto .slc__salva{display:block}" +
    ".slc :focus-visible{outline:2px solid #fff;outline-offset:2px}" +
    "@media (max-width:420px){.slc{padding:20px 16px 14px}.slc__azioni{gap:8px}}" +
    "@media (prefers-reduced-motion:reduce){.slc{transition:none}}";

  var pannello = null;
  function apri(conPreferenze) {
    if (pannello) { pannello.remove(); pannello = null; }
    if (!document.getElementById("slc-stile")) {
      var st = document.createElement("style"); st.id = "slc-stile"; st.textContent = css; document.head.appendChild(st);
    }
    var att = window.SL_CONSENSO ? window.SL_CONSENSO.statistiche : false;
    var d = document.createElement("div");
    d.className = "slc" + (conPreferenze ? " slc--aperto" : "");
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "false");
    d.setAttribute("aria-labelledby", "slc-titolo");
    d.innerHTML =
      '<button class="slc__x" type="button" aria-label="Chiudi e rifiuta i cookie facoltativi" data-slc="rifiuta">×</button>' +
      '<h2 id="slc-titolo">Cookie e privacy</h2>' +
      '<p>Usiamo solo strumenti tecnici necessari al sito, per esempio per ricordare questa scelta e preparare la Via 3D. ' +
      'Nessuna pubblicità né profilazione. Le statistiche anonime partirebbero solo con il vostro consenso. ' +
      '<a href="/privacy.html#cookie">Cookie policy</a></p>' +
      '<div class="slc__voci">' +
      '<div class="slc__voce"><div><b>Necessari</b><span>Fanno funzionare il sito e ricordano la vostra scelta. Non si possono disattivare.</span></div><em>Sempre attivi</em></div>' +
      '<div class="slc__voce"><div><b>Statistiche</b><span>Conteggi anonimi delle visite per migliorare il sito. Oggi non sono attive.</span></div>' +
      '<button class="slc__interr" type="button" role="switch" aria-checked="' + att + '" aria-label="Statistiche" data-slc="interr"></button></div>' +
      "</div>" +
      '<div class="slc__azioni"><button class="slc__b" type="button" data-slc="rifiuta">Rifiuta</button><button class="slc__b" type="button" data-slc="accetta">Accetta</button></div>' +
      '<button class="slc__b slc__salva" type="button" data-slc="salva">Salva le preferenze</button>' +
      '<button class="slc__personalizza" type="button" data-slc="personalizza">' + (conPreferenze ? "Nascondi i dettagli" : "Personalizza") + "</button>";
    document.body.appendChild(d);
    pannello = d;
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("slc--su"); }); });
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-slc]"); if (!b) return;
      var a = b.getAttribute("data-slc");
      if (a === "interr") { b.setAttribute("aria-checked", b.getAttribute("aria-checked") === "true" ? "false" : "true"); return; }
      if (a === "personalizza") {
        var aperto = d.classList.toggle("slc--aperto");
        b.textContent = aperto ? "Nascondi i dettagli" : "Personalizza";
        return;
      }
      if (a === "accetta") salva(true);
      else if (a === "rifiuta") salva(false);
      else if (a === "salva") salva(d.querySelector("[data-slc=interr]").getAttribute("aria-checked") === "true");
      chiudi();
    });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") { salva(false); chiudi(); } });
  }
  function chiudi() {
    if (!pannello) return;
    var d = pannello; pannello = null;
    d.classList.remove("slc--su");
    setTimeout(function () { d.remove(); }, 450);
  }
  function avvia() {
    if (!window.SL_CONSENSO) apri(false);
    document.addEventListener("click", function (e) {
      var l = e.target.closest("[data-preferenze-cookie]");
      if (l) { e.preventDefault(); apri(true); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", avvia); else avvia();
})();
