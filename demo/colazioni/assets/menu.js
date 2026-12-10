/* Pancake & Caffè — menu (dal listino esposto nel locale) e configuratore "Crea il tuo pancake". */
(() => {
  const eur = (n) => n.toFixed(2).replace(".", ",") + " €";
  const P3 = (a, b, c) => `<div class="prices"><span>1 pancake<b>${a} €</b></span><span>2 pancakes<b>${b} €</b></span><span>3 pancakes<b>${c} €</b></span></div>`;
  const card = (tag, name, desc, prices) =>
    `<article class="card"><span class="card__tag ${tag}">${tag}</span><h3>${name}</h3><p>${desc}</p>${prices}</article>`;
  const list = (rows) =>
    `<ul class="list">${rows.map(([n, p, d]) => `<li><span>${n}${d ? `<small>${d}</small>` : ""}</span><b>${p}</b></li>`).join("")}</ul>`;

  const TABS = [
    ["Pancake", `<div class="cards">
      ${card("dolce", "Pistacchio &amp; fragole", "Crema pasticcera, fragole, granella di pistacchio, salsa al pistacchio.", P3(6, 8, 10))}
      ${card("dolce", "Lotus &amp; banana", "Crema Lotus Biscoff, banana, granella di nocciole, salsa al cioccolato.", P3(6, 8, 10))}
      ${card("dolce", "Choco Oreo", "Nutella, Oreo sbriciolato, meringhette, salsa al cioccolato.", P3(6, 8, 10))}
      ${card("salato", "Zucchine e hummus", "Zucchine grigliate, rucola, hummus, granella di nocciole, glassa di aceto balsamico.", P3(7, 9, 11))}
      ${card("salato", "Pesto &amp; tacchino", "Pesto, tacchino, mozzarella, cipolle croccanti, salsa allo yogurt.", P3(7, 9, 11))}
      ${card("salato", "Salmone", "Philadelphia, salmone, avocado, semi di sesamo, salsa teriyaki.", P3(8, 10, 12))}
      ${card("dolce", "Il Classico", "Pancake e sciroppo d'acero.", P3(4, 6, 8))}
      ${card("dolce", "Per chi ama le cose semplici", "Pancake con una crema a scelta.", P3(3, 5, 7))}
    </div>`],
    ["Caffetteria", list([
      ["Espresso / macchiato", "1,30 €"], ["Espresso corretto", "2,00 €"], ["Espresso con panna", "2,00 €"], ["Decaffeinato", "1,60 €"],
      ["Caffè americano", "1,60 €"], ["Cappuccino", "1,80 €"], ["Cappuccino decaffeinato", "1,90 €"], ["Caffè leccese", "2,50 €"],
      ["Caffè con ghiaccio", "1,50 €"], ["Caffè shakerato", "3,00 €"], ["Caffè shakerato corretto", "4,00 €"], ["Latte macchiato", "2,50 €"],
      ["Iced latte", "3,00 €"], ["Marocchino", "2,50 €"], ["Marocchino con Nutella", "3,00 €"], ["Marocchino Nutella e panna", "3,50 €"],
      ["Orzo piccolo / grande", "1,70 / 1,90 €"], ["Ginseng piccolo / grande", "1,80 / 2,00 €"],
      ["Crema al caffè", "3,50 €"], ["Crema allo yogurt", "3,50 €", "con base croccante, granelle e topping a scelta"],
    ])],
    ["Special latte e cioccolate", `<h4>Special latte · 4 €</h4>${list([
      ["Matcha latte", "4 €"], ["Chai latte", "4 €"], ["Acai latte", "4 €"], ["Cinnamon latte", "4 €"], ["Vanilla latte", "4 €"],
      ["Caldo o freddo, con latte e ghiaccio", "—"], ["Panna montata", "+0,50 €"], ["Latte vegetale", "+0,50 €"],
    ])}<h4>Cioccolate · 4 €</h4>${list([
      ["Latte", "4 €", "Classica e cremosa"], ["Nocciola", "4 €", "Morbida, con note di nocciola"], ["Fondente", "4 €", "Intensa e dal gusto deciso"],
      ["Pistacchio", "4 €", "Cremosa, dal sapore pieno"], ["Bianca", "4 €", "Dolce e delicata"], ["Caramello salato", "4 €", "Avvolgente, con un tocco salato"],
      ["Extra: panna, marshmallow, granella", "+0,50 €"],
    ])}<h4>Tè e infusi · 3 €</h4>${list([
      ["Earl Grey", "3 €"], ["Earl Grey Night", "3 €"], ["Green Mint", "3 €"], ["Lemon Black", "3 €"], ["Ginger Lemon", "3 €"],
      ["Blueberry Cherry", "3 €"], ["English Breakfast", "3 €"], ["Red Fruit", "3 €"], ["Camomilla", "3 €"],
    ])}`],
    ["Bubble tea e bevande", `<h4>Bubble tea · 5 €</h4>${list([["Pesca", "5 €"], ["Fragola", "5 €"], ["Pink fruits", "5 €"], ["Tropical blue", "5 €"]])}
      <h4>Bevande fredde</h4>${list([
      ["Bottiglietta acqua", "1,50 €"], ["Bicchiere di latte", "1,50 €"], ["Acqua e menta", "1,50 €"], ["Latte e menta", "2,50 €"],
      ["Spremuta", "4,50 €"], ["Succo di frutta", "3,50 €"], ["Schweppes vetro 180 ml", "3,50 €"], ["Bibite in lattina", "3,50 €"],
      ["Coca-Cola vetro 330 ml", "3,80 €"], ["Lemonsoda vetro 200 ml", "3,50 €"], ["Chinotto Lurisia", "4,00 €"], ["Leffe bionda / rossa / ambrata", "4,50 €"],
    ])}`],
    ["Aperitivo", `<h4>Tagliere della casa · dalle 17:00 · 6 €</h4><p class="note" style="margin:0 0 10px">Mini pancake gourmet: salmone e Philadelphia, zucchine e hummus, tacchino e pesto, Nutella e banana.</p>
      <h4>Alcolici</h4>${list([
      ["Aperol Spritz", "6 €", "Aperol, Prosecco e acqua extra frizzante"], ["Campari Spritz", "6 €", "Campari, Prosecco e acqua extra frizzante"],
      ["Hugo", "7 €", "Sciroppo al sambuco, Prosecco, menta e lime"], ["Americano", "7 €", "Campari, vermouth rosso e acqua extra frizzante"],
      ["Negroni", "7 €", "Gin, Campari e vermouth rosso"], ["Gin tonic", "7 €", "Tanqueray, tonica, bacche di ginepro e rosmarino"],
      ["Fruit Bloom", "7 €", "Succo di pesca, sciroppo di fragola, Prosecco e un tocco di gin"], ["Cocco e zenzero", "7 €", "Ginger beer, rum e sciroppo di cocco"],
      ["Della casa", "7 €", "Vodka, tonica e un tocco di vaniglia"], ["Prosecco Valdobbiadene", "4 €"],
    ])}<h4>Analcolici</h4>${list([
      ["Virgin Hugo", "6 €", "Sciroppo al sambuco, acqua extra frizzante, menta e lime"], ["Fruit Bloom", "6 €", "Succo di pesca, sciroppo di fragola e acqua extra frizzante"],
      ["Cocco e zenzero", "6 €", "Ginger beer e sciroppo di cocco"], ["Gin tonic analcolico", "7 €", "Tanqueray 0.0, tonica, ginepro e rosmarino"], ["Crodino XL", "3,50 €"],
    ])}`],
    ["Bakery", list([
      ["Croissant al burro", "1,70 €"], ["Croissant al burro farciti", "1,80 €"], ["Croissant al burro mini", "1,20 €"], ["Cornetto / fagottino vegano", "1,70 €"],
      ["Ciambella zuccherata", "2,00 €"], ["Donuts", "3,50 €"], ["Donuts mini", "3,00 €"], ["Focaccia genovese", "2,50 €"],
      ["Focaccine", "1,50 €"], ["Panini / bagel farciti", "da 4,00 €"], ["Panini farciti mini", "da 2,00 €"], ["Prodotti da forno surgelati", "*"],
    ])],
  ];

  const tabs = document.getElementById("tabs");
  const panels = document.getElementById("tabpanels");
  TABS.forEach(([name, html], i) => {
    const b = document.createElement("button");
    b.className = "tab"; b.type = "button"; b.role = "tab"; b.textContent = name;
    b.setAttribute("aria-selected", i === 0);
    const p = document.createElement("div");
    p.className = "panel" + (i === 0 ? " on" : ""); p.role = "tabpanel"; p.innerHTML = html;
    b.onclick = () => {
      tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t === b));
      panels.querySelectorAll(".panel").forEach((x) => x.classList.toggle("on", x === p));
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    tabs.appendChild(b); panels.appendChild(p);
  });

  /* ---------- Crea il tuo pancake ---------- */
  const ING = {
    dolce: {
      creme: ["Marmellata di fragole", "Nutella", "Crema pasticcera", "Lotus Biscoff"],
      farciture: ["Banana", "Fragole", "Mirtilli", "Oreo sbriciolato"],
      topping: ["Meringhette", "Granella di nocciole", "Codette", "Crispies al cioccolato", "Granella di pistacchio"],
      salse: ["Fragola", "Pistacchio", "Cioccolato"],
      base: [6, 8, 10],
    },
    salato: {
      creme: ["Pesto", "Hummus", "Philadelphia", "Paté di olive"],
      farciture: ["Prosciutto cotto", "Tacchino", "Rucola", "Zucchine grigliate", "Pomodori secchi", "Mozzarella", "Salmone (+1 €)", "Avocado"],
      topping: ["Granella di nocciole", "Semi di papavero", "Cipolle fritte", "Granella di pistacchio"],
      salse: ["Teriyaki", "Glassa di aceto balsamico", "Salsa allo yogurt", "Salsa rosa"],
      base: [7, 9, 11],
    },
  };
  const st = { tipo: "dolce", n: 1, crema: null, farciture: [], topping: null, salsa: null };
  const steps = document.getElementById("creaSteps");
  if (!steps) return; // il configuratore c'è solo nell'Avanzato

  function chips(key, items, multi, max) {
    return items.map((it) => {
      const on = multi ? st[key].includes(it) : st[key] === it;
      return `<button type="button" class="chip" data-k="${key}" data-v="${it}" data-m="${multi ? max : 0}" aria-pressed="${on}">${it}</button>`;
    }).join("");
  }
  function render() {
    const I = ING[st.tipo];
    steps.innerHTML = `
      <li class="step"><div class="step__head">Dolce o salato?</div><div class="chips">
        ${["dolce", "salato"].map((t) => `<button type="button" class="chip" data-k="tipo" data-v="${t}" aria-pressed="${st.tipo === t}">${t === "dolce" ? "Dolce" : "Salato"}</button>`).join("")}</div></li>
      <li class="step"><div class="step__head">Quanti pancake?</div><div class="chips">
        ${[1, 2, 3].map((n) => `<button type="button" class="chip" data-k="n" data-v="${n}" aria-pressed="${st.n === n}">${n} · ${I.base[n - 1]} €</button>`).join("")}</div></li>
      <li class="step"><div class="step__head">Scegli la crema <small>1</small></div><div class="chips">${chips("crema", I.creme)}</div></li>
      <li class="step"><div class="step__head">Scegli le farciture <small>fino a 2</small></div><div class="chips">${chips("farciture", I.farciture, true, 2)}</div></li>
      <li class="step"><div class="step__head">Scegli il topping <small>1</small></div><div class="chips">${chips("topping", I.topping)}</div></li>
      <li class="step"><div class="step__head">Scegli la salsa <small>1</small></div><div class="chips">${chips("salsa", I.salse)}</div></li>`;
    summary();
  }
  function summary() {
    const I = ING[st.tipo];
    let tot = I.base[st.n - 1] + (st.farciture.some((f) => f.startsWith("Salmone")) ? 1 : 0);
    const rows = [
      ["Crema", st.crema], ["Farciture", st.farciture.join(", ")], ["Topping", st.topping], ["Salsa", st.salsa],
    ];
    document.getElementById("creaTitle").textContent = `${st.n} pancake ${st.tipo === "dolce" ? "dolc" + (st.n > 1 ? "i" : "e") : "salat" + (st.n > 1 ? "i" : "o")}`;
    document.getElementById("creaList").innerHTML = rows.map(([k, v]) => `<li>${k}: <b>${v || "—"}</b></li>`).join("");
    document.getElementById("creaPrice").textContent = eur(tot);
    const msg = `Ciao! Vorrei ${document.getElementById("creaTitle").textContent}: ` +
      rows.filter(([, v]) => v).map(([k, v]) => `${k.toLowerCase()} ${v}`).join(", ") + `. Totale ${eur(tot)}.`;
    document.getElementById("creaSend").href = "#demo" + encodeURIComponent(msg);
  }
  steps.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    const k = b.dataset.k, v = b.dataset.v;
    if (k === "tipo") { if (st.tipo !== v) Object.assign(st, { tipo: v, crema: null, farciture: [], topping: null, salsa: null }); }
    else if (k === "n") st.n = +v;
    else if (+b.dataset.m) {
      const a = st[k], i = a.indexOf(v);
      if (i >= 0) a.splice(i, 1); else { a.push(v); if (a.length > +b.dataset.m) a.shift(); }
    } else st[k] = st[k] === v ? null : v;
    render();
  });
  render();
})();
