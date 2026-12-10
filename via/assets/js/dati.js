/* Settori, siti e gestionali del portfolio SL Innova.
   Regola: nessun nome dei negozi dei clienti e nessun indirizzo; i titoli sono descrittivi.
   L'ordine dei settori segue le vetrine della Via SL Innova. */
window.SL_DATI = {
  settori: [
    {
      slug: "bar", nome: "Bar & Caffetterie", vetrina: "BAR & CAFFETTERIE",
      frase: "Menu, orari e richieste chiari già dal telefono, prima ancora di entrare.",
      progetti: [
        { tipo: "Sito", titolo: "Caffetteria e pizze al tegamino", img: "caffetteria",
          testo: "Dalla colazione alla pizza della sera, con un percorso per comporre l'ordine e tutte le funzioni del locale a portata di telefono.",
          versioni: [{ nome: "Intermedio", url: "https://progetto-caffetteria.slholding00.workers.dev/pack-2/" },
                     { nome: "Avanzato", url: "https://progetto-caffetteria.slholding00.workers.dev/pack-3/" }] },
        { tipo: "Sito", titolo: "Caffetteria a tema: dal caffè all'aperitivo", img: "caffe-a-tema",
          testo: "Un racconto illustrato che accompagna la giornata del locale: colazione, merenda, aperitivo e taglieri, ciascuno con il suo momento.",
          versioni: [{ nome: "Avanzato", url: "https://progetto-caffe-a-tema.slholding00.workers.dev/pack-3-avanzato/" }] },
        { tipo: "Sito", titolo: "Bar di paese: colazione, pranzo e servizi", img: "bar-di-paese",
          testo: "Listino della colazione, pranzo del giorno e oltre trenta servizi di sportello presentati in un'unica pagina, con contatto diretto su WhatsApp.",
          versioni: [{ nome: "Intermedio", url: "https://progetto-bar-intermedio.slholding00.workers.dev/" },
                     { nome: "Avanzato", url: "https://progetto-bar-avanzato.slholding00.workers.dev/" }] }
      ]
    },
    {
      slug: "parrucchieri", nome: "Parrucchieri & Barbieri", vetrina: "PARRUCCHIERI",
      frase: "Servizi e prezzi in vista, prenotazione in pochi passaggi.",
      progetti: [
        { tipo: "Sito", titolo: "Barber lounge: tagli, barba e rasatura", img: "barber-lounge",
          testo: "Listino con prezzi e durata di ogni servizio e prenotazione della poltrona in quattro passaggi: servizio, barbiere, giorno e dati.",
          versioni: [{ nome: "Demo", url: "https://rasoio-doro-demo.pages.dev" }] },
        { tipo: "Sito", titolo: "Salone di parrucchieri: colore, taglio, sposa", img: "salone",
          testo: "Dalla vetrina allo specchio con lo scroll: servizi, lavori realizzati, recensioni e prenotazione dell'appuntamento in tre passi.",
          versioni: [{ nome: "Intermedio", url: "https://progetto-salone.slholding00.workers.dev/intermedio" },
                     { nome: "Avanzato", url: "https://progetto-salone.slholding00.workers.dev/avanzato" }] }
      ]
    },
    {
      slug: "gelaterie", nome: "Gelaterie & Pasticcerie", vetrina: "GELATERIE",
      frase: "Il laboratorio raccontato, gli ordini delle torte già impostati.",
      progetti: [
        { tipo: "Sito", titolo: "Gelateria e pasticceria artigianale", img: "gelateria",
          testo: "Un percorso immersivo tra laboratorio, frutta modellata e banco, con la richiesta per ordinare una torta a portata di clic.",
          versioni: [{ nome: "Avanzato", url: "https://artide-anteprima-sl.bnballoggi.chatgpt.site/avanzato/" }] }
      ]
    },
    {
      slug: "negozi", nome: "Negozi & Abbigliamento", vetrina: "NEGOZI",
      frase: "I nuovi arrivi in vetrina anche quando il negozio è chiuso.",
      progetti: [
        { tipo: "Sito", titolo: "Negozio di abbigliamento fitness e running", img: "running-store",
          testo: "Si entra nel negozio con lo scroll: nuovi arrivi, bacheca della settimana, reparti e prenotazione della taglia.",
          versioni: [{ nome: "Avanzato", url: "https://progetto-running.slholding00.workers.dev/avanzato" }] }
      ]
    },
    {
      slug: "botteghe", nome: "Botteghe alimentari", vetrina: "BOTTEGHE",
      frase: "Il cliente arriva con la lista già pronta.",
      progetti: [
        { tipo: "Sito", titolo: "Macelleria di quartiere: dal taglio alla tavola", img: "macelleria",
          testo: "Si sceglie per quante persone si cucina, si trova il taglio adatto all'idea e si compone la grigliata, salvando tutto in una lista.",
          versioni: [{ nome: "Avanzato", url: "https://progetto-macelleria.slholding00.workers.dev/pack-3/" }] }
      ]
    },
    {
      slug: "immobiliare", nome: "Immobiliare & Costruzioni", vetrina: "IMMOBILIARE",
      frase: "Il progetto si vede prima che sia costruito; i contatti arrivano già qualificati.",
      progetti: [
        { tipo: "Sito", titolo: "Residence sul mare: dal cantiere alle chiavi", img: "residence",
          testo: "Scorrendo, il terreno diventa struttura e poi opera finita: fasi del cantiere, spazi e finiture, con la richiesta della presentazione.",
          versioni: [{ nome: "Anteprima", url: "https://residence-teranga-sl-innova.vercel.app/" }] },
        { tipo: "Gestionale", titolo: "EstateFlow AI: contatti e visite", img: "estateflow", gestionale: "estateflow",
          testo: "Profilo del contatto, immobili compatibili e appuntamenti in un solo ambiente, dalla prima richiesta alla visita.",
          versioni: [{ nome: "Prototipo", url: "https://realestateflowai.netlify.app/estateflow" }] }
      ]
    },
    {
      slug: "ospitalita", nome: "Ospitalità & Strutture ricettive", vetrina: "OSPITALITÀ",
      frase: "Gli extra del soggiorno si scelgono con una richiesta chiara.",
      progetti: [
        { tipo: "Sito realizzato", titolo: "Struttura ricettiva: servizi aggiuntivi", img: "suite-romantica",
          testo: "Pacchetti romantici, colazioni e orari flessibili in una pagina: l'ospite seleziona i servizi e prepara la richiesta da inviare nella chat della prenotazione.",
          versioni: [{ nome: "Online", url: "https://ilrusticoserviziaggiuntivi.netlify.app" }] }
      ]
    },
    {
      slug: "studi", nome: "Studi su appuntamento", vetrina: "STUDI",
      frase: "Il primo contatto arriva già organizzato.",
      progetti: [
        { tipo: "Gestionale", titolo: "VoiceDesk AI: accoglienza e agenda", img: "voicedesk", gestionale: "voicedesk",
          testo: "Un assistente vocale raccoglie la richiesta, gestisce l'appuntamento e lascia un riepilogo; i casi delicati passano al personale.",
          versioni: [{ nome: "Demo vocale", url: "https://voicedesk-ai-441.netlify.app/dashboard.html" }] }
      ]
    },
    {
      slug: "ecommerce", nome: "E-commerce & Esperienze", vetrina: "E-COMMERCE",
      frase: "Il cliente sceglie e vede il prezzo mentre decide.",
      progetti: [
        { tipo: "Sito", titolo: "PUREZA: prodotto configurabile", img: "pureza",
          testo: "Dal prodotto alla scelta del cliente: varianti, quantità e box si compongono in pagina, senza scambi di messaggi.",
          versioni: [{ nome: "Demo", url: "https://pureza-juice-558.netlify.app" }] },
        { tipo: "Sito", titolo: "Linea illuminante per capelli: negozio online", img: "hair-beauty",
          testo: "Prodotti, accessori e kit in vendita online con carrello, offerte, benefici spiegati e rivenditori sulla mappa: il lusso del prodotto in ogni schermata.",
          versioni: [{ nome: "Demo", url: "https://sb-beauty-shop.netlify.app" }] }
      ]
    },
    {
      slug: "aziende", nome: "Aziende & Servizi", vetrina: "SL INNOVA · GESTIONALI",
      frase: "Richieste, documenti e assistenza in un unico ambiente di lavoro.",
      progetti: [
        { tipo: "Gestionale", titolo: "OpsPilot AI: richieste e lavoro operativo", img: "opspilot", gestionale: "opspilot",
          testo: "Una richiesta entra e il lavoro prosegue: contatto, stato e prossimo passo in un percorso visibile, con l'approvazione della persona quando serve.",
          versioni: [{ nome: "Demo", url: "https://opspilot-ai-912.netlify.app/dashboard.html" }] },
        { tipo: "Gestionale", titolo: "KnowledgeDesk AI: OrbitOps", img: "orbitops", gestionale: "orbitops",
          testo: "Ricerca nei documenti con le fonti e richieste di assistenza in un unico punto: chi lavora vede la risposta e ciò che resta da gestire.",
          versioni: [{ nome: "Concept", url: "https://knowledgedesk-ai-orbitops.netlify.app" }] }
      ]
    }
  ],
  /* Gestionali: riassunto dello script di vendita (problema, soluzione, come funziona), ricavato dalla demo e dal video.
     video: true -> assets/video/<slug>.mp4 e <slug>-copertina.webp; senza video resta l'immagine assets/progetti/<img>.webp.
     Schermata interna: assets/progetti/<slug>-interno.webp (dashboard vera della demo); urlInterno = pagina della demo che mostra. */
  gestionali: [
    { slug: "opspilot", video: true, nome: "OpsPilot AI", per: "Per aziende di servizi", frase: "Una richiesta entra. Il lavoro prosegue.",
      problema: "Le richieste arrivano da email, WhatsApp e modulo del sito, ognuna in un posto diverso. Se la risposta tarda il cliente si raffredda, e preventivi e richiami restano negli appunti.",
      soluzione: "OpsPilot raccoglie le richieste in un unico pannello, risponde, aggiorna il CRM e prepara il passo successivo. Sconti, rimborsi e solleciti aspettano la vostra approvazione.",
      come: ["Riconosce il tipo di richiesta: preventivo, prenotazione, assistenza o pagamento", "Fissa l'appuntamento in calendario e programma i richiami", "Panoramica di ciò che attende una persona, con lo storico di ogni passaggio"],
      url: "https://opspilot-ai-912.netlify.app/dashboard.html", img: "opspilot",
      interno: "Dashboard di OpsPilot AI: indicatori della settimana, decisioni da approvare, contatti per canale e tipi di richiesta",
      didascalia: "Dentro la demo: la panoramica della settimana e le decisioni da approvare." },
    { slug: "voicedesk", video: true, nome: "VoiceDesk AI", per: "Per studi e saloni su appuntamento", frase: "Le chiamate trovano risposta anche mentre lavorate.",
      problema: "Mentre siete con un cliente o un paziente il telefono squilla e la chiamata resta senza risposta. Chi non riesce a parlarvi può rivolgersi altrove.",
      soluzione: "Mia, l'assistente vocale, risponde, capisce il motivo della chiamata e prenota, sposta o annulla l'appuntamento. Urgenze e domande cliniche passano subito al personale.",
      come: ["Ogni chiamata ha trascrizione, riepilogo e stato", "L'appuntamento va in calendario e i dati nella scheda del cliente", "Priorità e motivi delle chiamate raccolti in una schermata"],
      url: "https://voicedesk-ai-441.netlify.app/dashboard.html", img: "voicedesk",
      interno: "Pannello delle chiamate di VoiceDesk AI: elenco delle telefonate con stato e priorità, riepilogo della chiamata e prossime azioni",
      didascalia: "Dentro la demo: le chiamate gestite, ognuna con il suo riepilogo." },
    { slug: "estateflow", video: true, nome: "EstateFlow AI", per: "Per agenzie immobiliari", frase: "Ogni richiesta riceve risposta. All'agente arriva il contatto già qualificato.",
      problema: "Le richieste arrivano da sito, Facebook, Instagram e WhatsApp, spesso fuori orario. Rispondere a tutti e capire chi è pronto a comprare toglie tempo alle visite.",
      soluzione: "EstateFlow risponde subito, chiede budget, zona, tempi e mutuo, propone gli immobili adatti e fissa la visita nel calendario dell'agente.",
      come: ["Conversazione guidata per acquisto, vendita o affitto", "Contatto classificato con un riepilogo che si legge in pochi secondi", "Visite in calendario, conferme via WhatsApp o email e richiami programmati"],
      url: "https://realestateflowai.netlify.app/estateflow", urlInterno: "https://realestateflowai.netlify.app/estateflow/dashboard/", img: "estateflow",
      interno: "Dashboard dell'agente in EstateFlow AI: contatti qualificati con budget e tempi, riepilogo del contatto e prossimi appuntamenti",
      didascalia: "Dentro la demo: i contatti qualificati e le prossime visite dell'agente." },
    { slug: "orbitops", video: true, nome: "KnowledgeDesk AI: OrbitOps", per: "Per imprese con documenti e procedure", frase: "Le informazioni si trovano. Il lavoro continua.",
      problema: "Manuali, listini e procedure stanno in file diversi. Clienti e colleghi fanno le stesse domande e ogni volta qualcuno deve cercare la risposta giusta.",
      soluzione: "OrbitOps rende i documenti consultabili: risponde citando la fonte e, quando l'informazione non c'è, lo dice e apre una richiesta per il vostro team.",
      come: ["Caricate PDF, documenti, pagine del sito e FAQ", "Ogni risposta si apre sul passaggio originale", "Domande frequenti, lacune e ticket in un unico spazio di lavoro, con ruoli e permessi"],
      url: "https://knowledgedesk-ai-orbitops.netlify.app", urlInterno: "https://knowledgedesk-ai-orbitops.netlify.app/#/admin", img: "orbitops",
      interno: "Spazio di lavoro di OrbitOps: documenti collegati, domande con risposta, lacune da coprire e ticket aperti",
      didascalia: "Dentro la demo: la panoramica dello spazio di lavoro del supporto." }
  ],
  // la Via: una vetrina per ogni sito demo, nello stile del suo sito (ordine della camminata)
  vetrine: [
    { slug: "lodovica", nome: "Caffetteria", insegna: "CAFFETTERIA", settore: "bar", mondo: true, progetto: 0 , stile: { fondo: "rgba(24, 15, 9, .78)", accento: "#d8b07a", testo: "#f3eadb", font: "\"Cormorant Garamond\", Georgia, serif" } },
    { slug: "rasoio", nome: "Barber lounge", insegna: "BARBER LOUNGE", settore: "parrucchieri", mondo: true, progetto: 0 , stile: { fondo: "rgba(11, 10, 12, .8)", accento: "#e0913a", testo: "#efe7d8", font: "Anton, Impact, \"Arial Narrow\", sans-serif" } },
    { slug: "artide", nome: "Gelateria artigianale", insegna: "GELATERIA", settore: "gelaterie", mondo: true, progetto: 0 , stile: { fondo: "rgba(11, 21, 48, .78)", accento: "#f6b65c", testo: "#eef3ff", font: "Fraunces, Georgia, serif" } },
    { slug: "purple", nome: "Running store", insegna: "RUNNING STORE", settore: "negozi", mondo: true, progetto: 0 , stile: { fondo: "rgba(30, 14, 52, .78)", accento: "#c6f24a", testo: "#f8f6fc", font: "Archivo, \"Arial Black\", system-ui, sans-serif" } },
    { slug: "bottega", nome: "Macelleria", insegna: "MACELLERIA", settore: "botteghe", mondo: true, progetto: 0 , stile: { fondo: "rgba(14, 44, 41, .8)", accento: "#e8c98f", testo: "#f3ebd9", font: "Cormorant, Georgia, serif" } },
    { slug: "formisano", nome: "Salone di parrucchieri", insegna: "PARRUCCHIERI", settore: "parrucchieri", mondo: true, progetto: 1 , stile: { fondo: "rgba(20, 17, 14, .8)", accento: "#c98a4b", testo: "#f6f1ea", font: "\"Bodoni Moda\", Didot, serif" } },
    { slug: "alice", nome: "Caffè a tema", insegna: "CAFFÈ A TEMA", settore: "bar", mondo: true, progetto: 1 , stile: { fondo: "rgba(11, 34, 48, .78)", accento: "#f1d79a", testo: "#eef6f8", font: "Georgia, \"Times New Roman\", serif" } },
    { slug: "pureza", nome: "Succhi PUREZA", insegna: "PUREZA", settore: "ecommerce", mondo: true, progetto: 0 , stile: { fondo: "rgba(25, 9, 15, .8)", accento: "#ff8a2a", testo: "#ffffff", font: "Poppins, \"Segoe UI\", sans-serif" } },
    { slug: "rustico", nome: "Suite romantica", insegna: "SUITE ROMANTICA", settore: "ospitalita", mondo: true, progetto: 0 , stile: { fondo: "rgba(43, 16, 20, .78)", accento: "#e7b3b8", testo: "#f7efe4", font: "\"Cormorant Garamond\", Georgia, serif" } },
    { slug: "teranga", nome: "Residence sul mare", insegna: "RESIDENCE", settore: "immobiliare", mondo: true, progetto: 0, stile: { fondo: "rgba(12, 26, 30, .8)", accento: "#d9b98a", testo: "#f4efe6", font: "\"Cormorant Garamond\", Georgia, serif" } },
    { slug: "bar", nome: "Bar di paese", insegna: "BAR", settore: "bar", mondo: true, progetto: 2 , stile: { fondo: "rgba(38, 21, 13, .8)", accento: "#e3b98a", testo: "#f3eadf", font: "\"Playfair Display\", Georgia, serif" } },
    { slug: "sbbeauty", nome: "Hair beauty", insegna: "HAIR BEAUTY", settore: "ecommerce", mondo: true, progetto: 2, stile: { fondo: "rgba(10, 10, 10, .82)", accento: "#e8cf9a", testo: "#f5efe4", font: "\"Playfair Display\", Georgia, serif" } }
  ],
  fine: { slug: "aziende", nome: "Lo studio SL Innova", insegna: "SL INNOVA · GESTIONALI", settore: "aziende", progetto: 0, mondo: true }
};
