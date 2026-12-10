/* Demo "QR ai tavoli" di SL Innova: dati del locale inventato "Caffè Aurora", illustrazioni e canale fra cliente e cassa.
   Nessuna richiesta esterna: tutto resta nel browser (BroadcastChannel + localStorage). */
window.QR = (() => {
  const fmt = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
  const euro = (n) => fmt.format(Math.round(n * 100) / 100);

  const CATEGORIE = [
    { id: 'colazione', nome: 'Colazione' },
    { id: 'pranzo', nome: 'Pranzo' },
    { id: 'aperitivo', nome: 'Aperitivo' },
    { id: 'bevande', nome: 'Bevande' }
  ];

  const MENU = [
    { id: 'cornetto', cat: 'colazione', nome: 'Cornetto artigianale', desc: 'Sfoglia al burro: vuoto, crema, pistacchio o integrale al miele', prezzo: 1.4, ill: 'cornetto' },
    { id: 'saccottino', cat: 'colazione', nome: 'Saccottino al cioccolato', desc: 'Fondente al 60%, sfornato ogni mattina', prezzo: 1.6, ill: 'saccottino' },
    { id: 'bowl', cat: 'colazione', nome: 'Bowl yogurt e frutti', desc: 'Yogurt greco, granola della casa, frutti di bosco', prezzo: 6.5, ill: 'bowlYogurt' },
    { id: 'pancake', cat: 'colazione', nome: 'Pancake con sciroppo', desc: 'Tre pancake soffici, burro e sciroppo d’acero', prezzo: 7, ill: 'pancake' },

    { id: 'toast', cat: 'pranzo', nome: 'Toast farcito', desc: 'Prosciutto cotto e fontina, pane in cassetta', prezzo: 4.5, ill: 'toast' },
    { id: 'focaccia', cat: 'pranzo', nome: 'Focaccia farcita', desc: 'Mortadella, stracciatella e granella di pistacchio', prezzo: 7.5, ill: 'focaccia' },
    { id: 'farro', cat: 'pranzo', nome: 'Bowl di farro e verdure', desc: 'Farro, ceci, pomodorini, zucchine grigliate', prezzo: 9, ill: 'bowlFarro' },
    { id: 'poke', cat: 'pranzo', nome: 'Poke di salmone', desc: 'Riso, salmone marinato, avocado, edamame', prezzo: 11.5, ill: 'bowlPoke' },

    { id: 'spritz', cat: 'aperitivo', nome: 'Spritz', desc: 'Bitter all’arancia, prosecco e soda', prezzo: 6, ill: 'spritz' },
    { id: 'prosecco', cat: 'aperitivo', nome: 'Calice di prosecco', desc: 'Valdobbiadene DOCG, extra dry', prezzo: 5, ill: 'flute' },
    { id: 'tagliere', cat: 'aperitivo', nome: 'Tagliere misto', desc: 'Salumi, formaggi, olive e grissini, per due', prezzo: 14, ill: 'tagliere' },
    { id: 'analcolico', cat: 'aperitivo', nome: 'Analcolico agli agrumi', desc: 'Pompelmo rosa, limone, menta e tonica', prezzo: 5, ill: 'tumbler' },

    { id: 'cappuccino', cat: 'bevande', nome: 'Cappuccino', desc: 'Espresso e latte montato a mano, anche di avena', prezzo: 1.6, ill: 'cappuccino' },
    { id: 'espresso', cat: 'bevande', nome: 'Caffè espresso', desc: 'Miscela 80% arabica, tostatura media', prezzo: 1.2, ill: 'espresso' },
    { id: 'spremuta', cat: 'bevande', nome: 'Spremuta d’arancia', desc: 'Arance di Sicilia spremute al momento', prezzo: 3.5, ill: 'spremuta' },
    { id: 'matcha', cat: 'bevande', nome: 'Matcha latte', desc: 'Tè verde matcha e latte, caldo o freddo', prezzo: 4, ill: 'matcha' },
    { id: 'acqua', cat: 'bevande', nome: 'Acqua minerale', desc: 'Naturale o frizzante, 50 cl', prezzo: 1.5, ill: 'acqua' }
  ];
  const PER_ID = Object.fromEntries(MENU.map((m) => [m.id, m]));

  /* ---------- illustrazioni (SVG disegnati qui, nessuna foto, nessun marchio) ---------- */
  const svg = (inner) => `<svg viewBox="5 5 70 70" aria-hidden="true" focusable="false">${inner}</svg>`;
  const ombra = (cx = 40, cy = 64, rx = 26) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4.5" fill="#3a2a1a" opacity=".08"/>`;

  const tazza = (s = 1, schiuma = true) => {
    const t = `translate(${40 - 40 * s} ${44 - 44 * s}) scale(${s})`;
    return `<g transform="${t}">
      <ellipse cx="40" cy="62" rx="27" ry="7" fill="#e6ddd0"/>
      <ellipse cx="40" cy="60.4" rx="27" ry="7" fill="#fbf8f3"/>
      <ellipse cx="40" cy="60.4" rx="15" ry="3.6" fill="#efe8de"/>
      <path d="M58.5 38.5c7.5-.6 10 3.6 8.8 7.6-1.2 3.8-5.6 6.4-11.6 6.2" fill="none" stroke="#d8cdbd" stroke-width="6.2" stroke-linecap="round"/><path d="M58.5 38.5c7.5-.6 10 3.6 8.8 7.6-1.2 3.8-5.6 6.4-11.6 6.2" fill="none" stroke="#f7f3ec" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M19 34h42c0 14.5-7.4 25.4-21 25.4S19 48.5 19 34z" fill="#fffdfa" stroke="#e3dacd" stroke-width=".8"/>
      <path d="M46 34h15c0 14.5-7.4 25.4-21 25.4 8-3 6.6-14 6-25.4z" fill="#efe8dd" opacity=".75"/>
      <ellipse cx="40" cy="34" rx="21" ry="6" fill="#efe5d6"/>
      <ellipse cx="40" cy="34.6" rx="18.6" ry="4.8" fill="${schiuma ? '#b47c4e' : '#5b331d'}"/>
      ${schiuma
        ? '<ellipse cx="40" cy="34.7" rx="12.5" ry="3.1" fill="#d9b48c"/><path d="M40 37.7c-3.3-1.7-5.6-3-5.6-4.6 0-1.3 1.1-2.1 2.4-2.1 1.3 0 2.3.7 3.2 1.8.9-1.1 1.9-1.8 3.2-1.8 1.3 0 2.4.8 2.4 2.1 0 1.6-2.3 2.9-5.6 4.6z" fill="#f8eddc"/>'
        : '<ellipse cx="40" cy="34.7" rx="13" ry="3" fill="#8a5530"/><ellipse cx="37" cy="34" rx="5" ry="1.1" fill="#b98457" opacity=".8"/>'}
    </g>`;
  };

  const ciotola = (fondo, guarnizioni) => `${ombra(40, 64, 27)}
    <path d="M12 40h56c0 15-12.5 24-28 24S12 55 12 40z" fill="#fbf8f3"/>
    <path d="M48 40h20c0 15-12.5 24-28 24 9-4 8.6-12 8-24z" fill="#ebe3d7" opacity=".8"/>
    <path d="M19 52c6 4 36 4 42 0" stroke="#d8cfc1" stroke-width="1.4" fill="none" opacity=".7"/>
    <ellipse cx="40" cy="40" rx="28" ry="7.2" fill="#efe7db"/>
    <ellipse cx="40" cy="40.6" rx="25.4" ry="5.6" fill="${fondo}"/>
    ${guarnizioni}`;

  const ILL = {
    cappuccino: svg(tazza(1, true)),
    espresso: svg(tazza(.78, false)),
    cornetto: svg(`${ombra(40, 61, 28)}
      <ellipse cx="15.5" cy="51" rx="9.5" ry="6" transform="rotate(-38 15.5 51)" fill="#c27a35"/>
      <ellipse cx="64.5" cy="51" rx="9.5" ry="6" transform="rotate(38 64.5 51)" fill="#c27a35"/>
      <ellipse cx="25.5" cy="42.5" rx="11.5" ry="9.2" transform="rotate(-24 25.5 42.5)" fill="#d38f45"/>
      <ellipse cx="54.5" cy="42.5" rx="11.5" ry="9.2" transform="rotate(24 54.5 42.5)" fill="#d38f45"/>
      <ellipse cx="40" cy="38" rx="13" ry="12.4" fill="#e0a456"/>
      <path d="M31 33c4-4.6 13.6-4.6 18 0" stroke="#f6d39c" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M18.6 38.4c2.6-2.6 7-3.4 10-2.4" stroke="#eebd7c" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M61.4 38.4c-2.6-2.6-7-3.4-10-2.4" stroke="#eebd7c" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M10.6 47.6c1.4-1.6 3.6-2.2 5.4-1.8M69.4 47.6c-1.4-1.6-3.6-2.2-5.4-1.8" stroke="#dc9b55" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <path d="M33 48.8c4.4 1.8 9.6 1.8 14 0" stroke="#b86f2c" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".6"/>`),
    saccottino: svg(`${ombra(40, 62, 28)}
      <rect x="10" y="40" width="10" height="8" rx="3.5" fill="#5a3320"/>
      <rect x="60" y="40" width="10" height="8" rx="3.5" fill="#5a3320"/>
      <rect x="15" y="29" width="50" height="29" rx="11" fill="#d1893f"/>
      <rect x="15" y="29" width="50" height="16" rx="8" fill="#e3a45a"/>
      <path d="M29 32.5l-4.2 21.5M41 32.5l-4.2 21.5M53 32.5l-4.2 21.5" stroke="#b56d2b" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
      <path d="M22 35c8-3 28-3 36 0" stroke="#f5cf93" stroke-width="2" stroke-linecap="round" fill="none" opacity=".9"/>`),
    bowlYogurt: svg(ciotola('#fffefb', `
      <g fill="#c99352"><circle cx="27" cy="39.5" r="2.2"/><circle cx="31.5" cy="38.2" r="1.9"/><circle cx="29" cy="42.4" r="1.9"/><circle cx="33.6" cy="41.6" r="2.1"/><circle cx="24.6" cy="42.6" r="1.6"/></g>
      <g fill="#3f3a7d"><circle cx="45" cy="38.4" r="2.6"/><circle cx="50.4" cy="40.6" r="2.4"/><circle cx="46.6" cy="43" r="2.2"/></g>
      <g fill="#c83f57"><circle cx="54.6" cy="37.6" r="3"/><circle cx="39.4" cy="42.8" r="2.7"/></g>
      <path d="M36.5 36.2c2.4-2.6 5.6-2.6 7.4 0-2 1.6-5.2 1.6-7.4 0z" fill="#7fae55"/>`)),
    bowlFarro: svg(ciotola('#d8b778', `
      <g fill="#7da55a"><path d="M24 37c3-4 8-4 10 0-3 3-7 3-10 0z"/><path d="M47 43c3-4 8-4 10 0-3 3-7 3-10 0z"/></g>
      <g fill="#e05a43"><circle cx="38" cy="38.2" r="3"/><circle cx="54" cy="37.6" r="2.7"/><circle cx="31" cy="43" r="2.6"/></g>
      <g fill="#ecd29c"><circle cx="44" cy="39.6" r="2"/><circle cx="47.6" cy="37.6" r="1.9"/><circle cx="41.4" cy="43.2" r="2"/></g>
      <path d="M22 42.4l8-1.4M58 41l-6 3" stroke="#8a9c45" stroke-width="2.4" stroke-linecap="round"/>`)),
    bowlPoke: svg(ciotola('#f7f3ea', `
      <path d="M24 36.4h14v7H24z" rx="2" fill="#f0875d"/><path d="M25.5 38.4h11M25.5 41h11" stroke="#f8b89a" stroke-width="1.2"/>
      <path d="M42 36.6c3-3 10-3 13 0v5c-3 3-10 3-13 0z" fill="#a9c565"/><path d="M44 38c2-1.4 6.6-1.4 9 0" stroke="#d9e8a8" stroke-width="1.4" fill="none"/>
      <g fill="#6fa64f"><ellipse cx="33" cy="45" rx="2.6" ry="1.8"/><ellipse cx="38.4" cy="45.4" rx="2.6" ry="1.8"/><ellipse cx="57" cy="42.6" rx="2.4" ry="1.7"/></g>
      <g fill="#2b2a28"><circle cx="30" cy="38" r=".7"/><circle cx="34" cy="40.4" r=".7"/><circle cx="48" cy="44" r=".7"/></g>`)),
    pancake: svg(`${ombra(40, 63, 27)}
      <ellipse cx="40" cy="58" rx="27" ry="6.6" fill="#f6f1ea"/>
      ${[0, 1, 2].map((i) => { const y = 52 - i * 7.5; return `<path d="M17 ${y}c0-3.2 10.3-5.6 23-5.6s23 2.4 23 5.6v3.6c0 3.2-10.3 5.6-23 5.6s-23-2.4-23-5.6z" fill="#c98a43"/><ellipse cx="40" cy="${y}" rx="23" ry="5.6" fill="#e5b06a"/>`; }).join('')}
      <path d="M22 37c3.5-3.4 32.5-3.4 36 0 .2 2-1.6 3.2-3.2 3.2-1.4 0-1.2 5.2-3.4 5.2s-1.8-4-3.6-4-2.4 6.4-4.8 6.4-2.2-6.2-4.8-6.2-2.6 3.4-4.8 3.4-5.6-3.6-11.4-8z" fill="#9b5a20" opacity=".9"/>
      <rect x="35.5" y="30.6" width="9" height="6" rx="1.6" fill="#f6e3a3"/><rect x="35.5" y="30.6" width="9" height="2.4" rx="1.2" fill="#fbf0c8"/>`),
    toast: svg(`${ombra(40, 63, 26)}
      <path d="M16 56 L40 22 L64 56 Z" fill="#efc55b" stroke="#efc55b" stroke-width="6" stroke-linejoin="round" transform="translate(0 5)"/>
      <path d="M16 56 L40 22 L64 56 Z" fill="#e8a3a1" stroke="#e8a3a1" stroke-width="6" stroke-linejoin="round" transform="translate(0 2.6)"/>
      <path d="M16 56 L40 22 L64 56 Z" fill="#c98c4c" stroke="#c98c4c" stroke-width="7" stroke-linejoin="round"/>
      <path d="M22.6 52.6 L40 28.6 L57.4 52.6 Z" fill="#f1d6a4" stroke="#f1d6a4" stroke-width="4" stroke-linejoin="round"/>
      <path d="M29 46l11-11.6M33.4 51.4l13-13.6M42.6 52l8.6-9" stroke="#c98a45" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>`),
    focaccia: svg(`${ombra(40, 63, 29)}
      <rect x="11" y="47" width="58" height="12" rx="6" fill="#d39c52"/>
      <path d="M12 46c4 3 52 3 56 0v4H12z" fill="#ebb5b0"/>
      <path d="M12 45.6c6-2 14 1.6 20-.4s14 2 20 0 12 1.6 16 .2v2.6H12z" fill="#f5f0e6"/>
      <rect x="11" y="27" width="58" height="19" rx="8" fill="#dfa95c"/>
      <rect x="11" y="27" width="58" height="9" rx="6" fill="#ebbd70"/>
      <g fill="#c48a3e" opacity=".75"><ellipse cx="22" cy="34" rx="2.2" ry="1.4"/><ellipse cx="33" cy="31.6" rx="2.2" ry="1.4"/><ellipse cx="45" cy="34.4" rx="2.2" ry="1.4"/><ellipse cx="57" cy="31.8" rx="2.2" ry="1.4"/><ellipse cx="28" cy="39.6" rx="2" ry="1.3"/><ellipse cx="51" cy="39.4" rx="2" ry="1.3"/></g>
      <g fill="#86ad4f"><circle cx="20" cy="46.4" r="1.3"/><circle cx="30" cy="47.2" r="1.2"/><circle cx="41" cy="46.6" r="1.3"/><circle cx="52" cy="47.2" r="1.2"/><circle cx="61" cy="46.4" r="1.2"/></g>
      <path d="M38 30.4l5 2.6M40 29.4l-.6 4" stroke="#6f8f3a" stroke-width="1.4" stroke-linecap="round"/>`),
    spritz: svg(`${ombra(40, 65, 16)}
      <rect x="38.6" y="50" width="2.8" height="13" rx="1.2" fill="#dfe3e8"/>
      <ellipse cx="40" cy="63.6" rx="11" ry="2.6" fill="#e2e6eb"/>
      <path d="M23.6 14h32.8s3.2 10.6 3.2 17c0 10.6-8.6 18.6-19.6 18.6S20.4 41.6 20.4 31c0-6.4 3.2-17 3.2-17z" fill="#ffffff" opacity=".7" stroke="#d9dee5" stroke-width="1.4"/>
      <path d="M21.4 27h37.2c.6 1.6.9 2.9.9 4 0 9.6-8 16.8-19.5 16.8S20.5 40.6 20.5 31c0-1.1.3-2.4.9-4z" fill="#ee7a31"/>
      <ellipse cx="40" cy="27.2" rx="18.6" ry="2.6" fill="#f6a265"/>
      <g fill="#fff" opacity=".5"><rect x="27" y="29" width="8" height="8" rx="2" transform="rotate(14 31 33)"/><rect x="40" y="31" width="8" height="8" rx="2" transform="rotate(-10 44 35)"/></g>
      <path d="M27 18c-1.6 5-2 10-1.2 14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <circle cx="55" cy="20" r="8.6" fill="#f29a30"/><circle cx="55" cy="20" r="6.8" fill="#ffd27e"/>
      <path d="M55 13.6v12.8M48.6 20h12.8M50.4 15.4l9.2 9.2M59.6 15.4l-9.2 9.2" stroke="#f6b552" stroke-width="1.1"/>`),
    flute: svg(`${ombra(40, 66, 14)}
      <rect x="38.7" y="47" width="2.6" height="17" rx="1.2" fill="#dfe3e8"/>
      <ellipse cx="40" cy="64.4" rx="10" ry="2.4" fill="#e2e6eb"/>
      <path d="M32.6 10h14.8s1.6 14 1.6 22c0 9-4 15.6-9 15.6S31 41 31 32c0-8 1.6-22 1.6-22z" fill="#fff" opacity=".7" stroke="#d9dee5" stroke-width="1.3"/>
      <path d="M31.8 21h16.4c.5 4 .8 8 .8 11 0 9-4 15.4-9 15.4S31 41 31 32c0-3 .3-7 .8-11z" fill="#f1d77c"/>
      <ellipse cx="40" cy="21.2" rx="8.2" ry="1.5" fill="#f8e7a8"/>
      <g fill="#fff" opacity=".85"><circle cx="37" cy="40" r="1"/><circle cx="41.6" cy="35" r=".9"/><circle cx="38.6" cy="30" r=".8"/><circle cx="42.4" cy="26" r=".7"/><circle cx="36.4" cy="24.6" r=".6"/></g>
      <path d="M34.6 14c-.8 6-1 12-.6 17" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>`),
    tagliere: svg(`${ombra(40, 62, 30)}
      <rect x="62" y="40.5" width="13" height="7" rx="3.5" fill="#b88052"/>
      <rect x="8" y="32" width="58" height="24" rx="10" fill="#c99463"/>
      <rect x="8" y="32" width="58" height="20" rx="9" fill="#d6a574"/>
      <path d="M14 40c10-1.4 24-1.4 46 0" stroke="#c48e5d" stroke-width="1.2" fill="none" opacity=".7"/>
      <g><path d="M14 46 L27 36 L29 47 Z" fill="#f2cf78"/><path d="M14 46 L29 47 L29 49.4 L14 48.4 Z" fill="#e2b85c"/></g>
      <g><circle cx="37" cy="42" r="6" fill="#b73a47"/><circle cx="37" cy="42" r="6" fill="none" stroke="#8e2a35" stroke-width="1"/><g fill="#f3d6d0"><circle cx="35" cy="40.6" r=".9"/><circle cx="38.6" cy="43.6" r=".9"/><circle cx="39" cy="39.8" r=".7"/><circle cx="35.4" cy="44.4" r=".7"/></g></g>
      <g><circle cx="47" cy="45" r="5.4" fill="#c4434f"/><g fill="#f3d6d0"><circle cx="45.4" cy="44" r=".8"/><circle cx="48.4" cy="46.4" r=".8"/><circle cx="48.6" cy="43" r=".6"/></g></g>
      <g fill="#7b8636"><ellipse cx="55" cy="38.6" rx="2.6" ry="2"/><ellipse cx="59" cy="42" rx="2.6" ry="2"/><ellipse cx="54.4" cy="43" rx="2.4" ry="1.9"/></g>`),
    tumbler: svg(`${ombra(40, 65, 17)}
      <path d="M24 16h32l-3 46.4c-.2 2-1.8 3.6-3.8 3.6H30.8c-2 0-3.6-1.6-3.8-3.6z" fill="#fff" opacity=".7" stroke="#d9dee5" stroke-width="1.4"/>
      <path d="M25.2 30h29.6l-2.2 32.4c-.1 1.6-1.4 2.8-3 2.8H30.4c-1.6 0-2.9-1.2-3-2.8z" fill="#f4b8a4"/>
      <path d="M25.2 30h29.6l-.6 9H25.8z" fill="#f7cdb8"/>
      <g fill="#fff" opacity=".55"><rect x="30" y="35" width="9" height="9" rx="2" transform="rotate(12 34.5 39.5)"/><rect x="41" y="41" width="9" height="9" rx="2" transform="rotate(-14 45.5 45.5)"/></g>
      <circle cx="51" cy="22" r="8" fill="#f2d65c"/><circle cx="51" cy="22" r="6.3" fill="#fbeea2"/>
      <path d="M51 16v12M45 22h12M46.8 17.8l8.4 8.4M55.2 17.8l-8.4 8.4" stroke="#f4dc6e" stroke-width="1"/>
      <path d="M31 26c2-5 7-7 11-5-2 4-6 6-11 5z" fill="#5f9b4c"/><path d="M31.4 25.6c3-2.4 6.4-3.6 9.4-4.2" stroke="#8cc274" stroke-width="1" fill="none"/>`),
    spremuta: svg(`${ombra(36, 65, 20)}
      <path d="M22 14h26l-2.6 48.4c-.1 2-1.8 3.6-3.8 3.6H28.4c-2 0-3.7-1.6-3.8-3.6z" fill="#fff" opacity=".7" stroke="#d9dee5" stroke-width="1.4"/>
      <path d="M23.1 24h23.8l-2 38.2c-.1 1.6-1.4 2.8-3 2.8H28.1c-1.6 0-2.9-1.2-3-2.8z" fill="#f39a26"/>
      <path d="M23.1 24h23.8l-.3 5H23.4z" fill="#fbbf5a"/>
      <path d="M27 19c-.6 12-.4 28 .4 40" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      <path d="M50 54a12 12 0 0 1 24 0z" fill="#f08a1e"/><path d="M52.2 54a9.8 9.8 0 0 1 19.6 0z" fill="#ffc764"/>
      <path d="M62 54V44.4M62 54l-6.8-6.8M62 54l6.8-6.8M62 54h-9.6M62 54h9.6" stroke="#f9a93c" stroke-width="1.1"/>`),
    matcha: svg(`${ombra(40, 65, 17)}
      <path d="M24 16h32l-3 46.4c-.2 2-1.8 3.6-3.8 3.6H30.8c-2 0-3.6-1.6-3.8-3.6z" fill="#fff" opacity=".7" stroke="#d9dee5" stroke-width="1.4"/>
      <path d="M25.6 24h28.8l-.9 14H26.5z" fill="#f4f6ec"/>
      <path d="M26.5 38h27l-1.5 24.4c-.1 1.6-1.4 2.8-3 2.8H31c-1.6 0-2.9-1.2-3-2.8z" fill="#8fb862"/>
      <path d="M26.5 38c5 2.4 22 2.4 27 0v3.6c-5 2.2-22 2.2-27 0z" fill="#b8d48e" opacity=".9"/>
      <ellipse cx="40" cy="24" rx="14.4" ry="2.4" fill="#fbfcf6"/>
      <path d="M30 20c-.8 12-.4 28 .4 40" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`),
    acqua: svg(`${ombra(40, 66, 15)}
      <rect x="35" y="8" width="10" height="5" rx="1.6" fill="#9bb7cf"/>
      <path d="M36 13h8v5c0 2 7 5 7 11v32c0 2.6-2 4.6-4.6 4.6H33.6C31 65.6 29 63.6 29 61V29c0-6 7-9 7-11z" fill="#e7f1f8" stroke="#c6d8e6" stroke-width="1.3"/>
      <path d="M29.6 34h20.8v20H29.6z" fill="#fff"/>
      <path d="M33 39.6h14M33 44h10M33 48.4h12" stroke="#c4d6e4" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M33.4 22c-1 4-1.2 8-1 12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`)
  };
  // le illustrazioni più larghe vengono ridotte un poco, così non toccano i bordi della piastrella
  const stringi = (k, sc, dx = 0) => { ILL[k] = ILL[k].replace(/(<svg[^>]*>)([\s\S]*)(<\/svg>)/, `$1<g transform="translate(${40 + dx} 40) scale(${sc}) translate(-40 -40)">$2</g>$3`); };
  stringi('cornetto', .86); stringi('spremuta', .86, -2); stringi('tagliere', .88, -1);
  // foto vere dei piatti (Unsplash, licenza libera anche per uso commerciale: fonti in strumenti/foto-menu/FONTI.txt)
  const base = (document.currentScript && document.currentScript.src) ? new URL('foto/', document.currentScript.src).href : 'foto/';
  const disegno = (id) => PER_ID[id] ? `<img src="${base}${id}.webp" alt="${PER_ID[id].nome}" loading="lazy" decoding="async">` : '';

  /* ---------- canale fra le due viste (stessa origine, stesso browser) ---------- */
  const NOME = 'sl-qr-aurora';
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel(NOME) : null;
  const invia = (msg) => {
    if (bc) bc.postMessage(msg);
    else try { localStorage.setItem(NOME + '-msg', JSON.stringify({ ...msg, _t: Date.now() })); } catch (e) {}
  };
  const ascolta = (fn) => {
    if (bc) bc.addEventListener('message', (e) => fn(e.data));
    else window.addEventListener('storage', (e) => { if (e.key === NOME + '-msg' && e.newValue) try { fn(JSON.parse(e.newValue)); } catch (er) {} });
  };
  // coda persistente: gli ordini fatti con la cassa chiusa compaiono quando la si apre
  const leggiCoda = () => { try { return JSON.parse(localStorage.getItem(NOME + '-coda') || '[]'); } catch (e) { return []; } };
  const scriviCoda = (lista) => { try { localStorage.setItem(NOME + '-coda', JSON.stringify(lista.slice(-30))); } catch (e) {} };
  const prossimoNumero = () => {
    let n = 127;
    try { n = (parseInt(localStorage.getItem(NOME + '-num'), 10) || 127) + 1; localStorage.setItem(NOME + '-num', String(n)); } catch (e) { n = 128 + Math.floor(Math.random() * 20); }
    return n;
  };

  return { euro, CATEGORIE, MENU, PER_ID, ILL, disegno, invia, ascolta, leggiCoda, scriviCoda, prossimoNumero };
})();
