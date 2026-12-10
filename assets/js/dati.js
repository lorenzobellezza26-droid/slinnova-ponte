/* SL Innova · dati del sito: lavori e quiz.
   Regola: nessun nome di cliente tranne Artide e LG Group (autorizzati 24/11/2026); schermate con nomi, indirizzi e cifre sostituiti o inventati. */
window.SL = {
  lavori: [
    {
      id: "artide", reale: true, tipo: "sito", etichetta: "Sito · Artide, gelateria e pasticceria",
      titolo: "Si entra nell'igloo, e il gelato nasce al freddo.",
      testo: "Un racconto a scorrimento porta dentro il laboratorio di Artide; poi i gusti di oggi, il banco e l'ordine da ritirare in negozio.",
      punti: ["Film a scorrimento dal fuori al laboratorio", "Gusti e banco del giorno sempre aggiornati", "Ordine su WhatsApp e ritiro in negozio"],
      pc: "assets/video/artide-pc.webp", tel: "assets/video/artide-tel.webp", video: "assets/video/artide",
      link: "https://artide-anteprima-sl.bnballoggi.chatgpt.site/avanzato/", linkTesto: "Apri il sito di Artide"
    },
    {
      id: "moda", reale: true, tipo: "sito", etichetta: "Sito · Moda uomo",
      titolo: "Il camerino, anche da casa.",
      testo: "Si entra nel negozio scorrendo e si veste il manichino con i capi veri, prima di passare a provarli.",
      punti: ["Dal portico al camerino, guidati dallo scroll", "Il manichino si veste con un tocco", "Il look si prenota e si prova in negozio"],
      pc: "assets/video/moda-pc.webp", tel: "assets/video/moda-tel.webp", video: "assets/video/moda",
      link: "demo/moda/", linkTesto: "Apri il sito (versione demo)", linkNota: "Copia dimostrativa: nome, indirizzo e contatti del negozio sono di fantasia."
    },
    {
      id: "cantiere", reale: true, tipo: "sito", etichetta: "Sito · LG Group, impresa edile",
      titolo: "Il cantiere che si costruisce mentre scorri.",
      testo: "Un film a scorrimento mostra la casa crescere fase per fase, dal disegno al tetto alla piscina.",
      punti: ["Ogni fase del cantiere, scorrendo la pagina", "Cosa si fa in ogni fase, in parole semplici", "Appuntamento richiesto da ogni schermata"],
      pc: "assets/video/cantiere-pc.webp", tel: "assets/video/cantiere-tel.webp", video: "assets/video/cantiere",
      link: "https://lggrouptorino.it/", linkTesto: "Apri il sito di LG Group"
    },
    {
      id: "saponi", reale: true, tipo: "sito", etichetta: "Sito · Laboratorio artigiano",
      titolo: "Il profumo che si vede.",
      testo: "Una scena da spot accoglie il visitatore: ingredienti veri che cadono sul sapone mentre scorre.",
      punti: ["Il sapone giusto con un quiz di tre domande", "Catalogo filtrato per tipo di pelle", "Come nasce ogni sapone, in laboratorio"],
      pc: "assets/video/saponi-pc.webp", tel: "assets/video/saponi-tel.webp", video: "assets/video/saponi",
      link: "demo/saponi/", linkTesto: "Apri il sito (versione demo)", linkNota: "Copia dimostrativa: nome, indirizzo e contatti del negozio sono di fantasia."
    },
    {
      id: "residence", reale: true, tipo: "sito", etichetta: "Sito · Residence sul mare",
      titolo: "Dal cantiere alle chiavi, scorrendo.",
      testo: "Il film costruisce la villa sotto gli occhi del visitatore, fino alla casa pronta da abitare con piscina sull'oceano.",
      punti: ["Il cantiere che cresce fase dopo fase", "Dotazioni chiare: piscina, fotovoltaico, 3 livelli", "Presentazione richiesta con un clic"],
      pc: "assets/video/residence-pc.webp", tel: "assets/video/residence-tel.webp", video: "assets/video/residence",
      link: "demo/residence/", linkTesto: "Apri il sito (versione demo)", linkNota: "Copia dimostrativa: nome, indirizzo e contatti del negozio sono di fantasia."
    },
    {
      id: "colazioni", reale: true, tipo: "sito", etichetta: "Sito · Colazioni e pancake",
      titolo: "Il pancake si scompone mentre scorri.",
      testo: "Sul computer e sul telefono ogni pancake si apre strato per strato mentre scorri, con gli ingredienti uno per uno.",
      punti: ["Cinque ricette che si aprono una dopo l'altra", "Ingredienti e descrizione di ogni piatto", "Foto vere dal bancone, prima di entrare"],
      pc: "assets/video/colazioni-pc.webp", tel: "assets/video/colazioni-tel.webp", video: "assets/video/colazioni",
      link: "demo/colazioni/", linkTesto: "Apri il sito (versione demo)", linkNota: "Copia dimostrativa: nome, indirizzo e contatti del negozio sono di fantasia."
    },
    {
      id: "barbiere", reale: true, tipo: "gestionale", etichetta: "Gestionale · Barbiere",
      titolo: "Il salone in tasca.",
      testo: "I clienti prenotano da soli dal link, l'agenda si riempie mentre si lavora, ogni cliente ha il suo taglio segnato.",
      punti: ["Agenda del giorno e del mese sul telefono", "Prenotazione online in 3 tocchi, senza app", "Scheda cliente con taglio, storico e note", "Promemoria e lista d'attesa automatici"],
      telefoni: ["assets/img/gestionali/barber-02.webp", "assets/img/gestionali/barber-05.webp", "assets/img/gestionali/barber-07.webp"],
      schermi: ["assets/img/gestionali/barber-02.webp", "assets/img/gestionali/barber-05.webp", "assets/img/gestionali/barber-07.webp", "assets/img/gestionali/barber-03.webp", "assets/img/gestionali/barber-06.webp", "assets/img/gestionali/barber-08.webp", "assets/img/gestionali/barber-10.webp", "assets/img/gestionali/barber-11.webp", "assets/img/gestionali/barber-01.webp", "assets/img/gestionali/barber-04.webp", "assets/img/gestionali/barber-09.webp", "assets/img/gestionali/barber-12.webp"],
      pdf: "assets/pdf/gestionale-barbiere.pdf", nota: "Nomi e dati di esempio."
    },
    {
      id: "tattoo", reale: true, tipo: "gestionale", etichetta: "Gestionale · Studio tattoo",
      titolo: "Ogni progetto, dalla caparra alla seduta.",
      testo: "Appuntamenti dei tatuatori, caparre, consensi firmati e foto di ogni progetto in un'unica app.",
      punti: ["Giornata dello studio a colpo d'occhio", "Caparra segnata e consenso firmato sul tablet", "Foto di riferimento, sedute e guarigione nella scheda"],
      telefoni: ["assets/img/gestionali/tattoo-01.webp", "assets/img/gestionali/tattoo-02.webp"],
      pdf: "assets/pdf/gestionale-tattoo.pdf", nota: "Nomi e dati di esempio."
    },
    {
      id: "sb", reale: true, tipo: "gestionale", etichetta: "Gestionale · Rete di partner beauty",
      titolo: "I centri partner, scelti con un punteggio.",
      testo: "Per una rete di centri estetici: candidature, valutazione criterio per criterio e cruscotto dei partner, sul computer e sul telefono.",
      punti: ["Nuovo centro aggiunto subito dopo la visita", "Ricerca e filtri per stato, comune o data", "Stato della candidatura cambiato dalla scheda", "Prossimo contatto sempre segnato"],
      telefoni: ["assets/img/gestionali/beauty-02.webp", "assets/img/gestionali/beauty-05.webp", "assets/img/gestionali/beauty-08.webp"],
      pdf: "assets/pdf/gestionale-partner-beauty.pdf",
      nota: "Centri, nomi e cifre di esempio."
    },
    {
      id: "affitti", reale: true, tipo: "gestionale", etichetta: "Gestionale · Affitti brevi",
      titolo: "La casa vacanze, dall'ospite ai conti.",
      testo: "Passaggi con l'ospite in ordine, compensi calcolati da soli, bonifici, fondi e scadenze in un'unica app.",
      punti: ["Totale ricevuto sul conto, inserito una volta", "Quote di pulizie e pacchetti indicate a parte", "Un tocco su Calcola: niente fogli di calcolo", "La quota di ciascuno, subito"],
      telefoni: ["assets/img/gestionali/casa-02.webp", "assets/img/gestionali/casa-03.webp", "assets/img/gestionali/casa-05.webp"],
      pdf: "assets/pdf/gestionale-affitti-brevi.pdf",
      nota: "Ospiti, nomi e importi di esempio."
    },
    {
      id: "qr", reale: true, realeM: true, film: true, tipo: "qr", etichetta: "Servizio · QR ai tavoli",
      didascalie: [[0.5, 4.5, "Al tavolo c’è il QR"], [5.1, 10.2, "Lo inquadra: il menu si apre, senza app"], [10.8, 15.0, "Ordina e paga dal telefono"], [15.4, 19.6, "L’ordine arriva in cassa, con il tavolo"], [20.2, 24.9, "Servito al tavolo 7"]],
      titolo: "Si ordina e si paga dal tavolo.",
      testo: "Il cliente inquadra il QR, sfoglia il menu e ordina. L'ordine arriva in cassa e in cucina; il conto si paga dal telefono.",
      punti: ["Menu sempre aggiornato, piatti esauriti in un tocco", "Ordine diretto in cassa e in cucina, con il numero del tavolo", "Nota per il bar e pagamento dal telefono"],
      demo: true, pdf: "assets/pdf/servizio-qr-tavoli.pdf",
      link: "demo/qr/esperienza.html", linkTesto: "Entrate nel locale e ordinate dal tavolo 7",
      linkNota: "Esperienza con un locale inventato: inquadrate il QR, ordinate dal telefono e vedete l'ordine arrivare in cassa."
    }
  ],

  /* quiz di vendita: 6 domande portano a sito, gestionale o entrambi; il progetto mostrato è un esempio reale di SL Innova */
  quiz: {
    settori: [
      { nome: "Bar e caffetteria", chi: "clienti", azione: "ordinare", cosa: "gli ordini", sito: "colazioni", gest: "qr" },
      { nome: "Ristorante", chi: "clienti", azione: "prenotare o ordinare", cosa: "prenotazioni e ordini", sito: "colazioni", gest: "qr" },
      { nome: "Salone e barbiere", chi: "clienti", azione: "prenotare", cosa: "gli appuntamenti", sito: "moda", gest: "barbiere" },
      { nome: "Centro estetico e benessere", chi: "clienti", azione: "prenotare", cosa: "gli appuntamenti", sito: "saponi", gest: "barbiere" },
      { nome: "Studio su appuntamento", chi: "clienti", azione: "fissare un appuntamento", cosa: "gli appuntamenti", sito: "saponi", gest: "tattoo" },
      { nome: "Negozio", chi: "clienti", azione: "ordinare o prenotare un prodotto", cosa: "gli ordini", sito: "moda", gest: "barbiere" },
      { nome: "Gelateria e pasticceria", chi: "clienti", azione: "ordinare da ritirare", cosa: "gli ordini", sito: "artide", gest: "qr" },
      { nome: "Struttura ricettiva", chi: "ospiti", azione: "prenotare", cosa: "prenotazioni e ospiti", sito: "residence", gest: "affitti" },
      { nome: "Impresa o azienda di servizi", chi: "clienti", azione: "chiedere un preventivo", cosa: "richieste e lavori", sito: "cantiere", gest: "sb" }
    ],
    /* ogni scelta: [testo, segnale]; i segnali sono sito, prenota, conti, ore */
    domande: [
      { testo: "Oggi un nuovo cliente come vi trova e vi sceglie?", scelte: [["Passaparola e scheda Google, senza sito", "sito"], ["Ho un sito, ma è vecchio o non porta clienti", "sito"], ["Solo dai social", "sito"], ["Ho un sito che funziona bene", null]] },
      { testo: "Prenotazioni, appuntamenti o ordini oggi come arrivano?", scelte: [["Telefono e WhatsApp, li segno a mano", "prenota"], ["Agenda di carta o un foglio", "prenota"], ["Un'app generica che non ci soddisfa", "prenota"], ["Online e senza problemi", null]] },
      { testo: "Clienti, incassi e scadenze: dove li tenete?", scelte: [["Quaderni e fogli Excel", "conti"], ["Sparsi tra telefono, carta e memoria", "conti"], ["Un programma che non usiamo davvero", "conti"], ["Un gestionale che funziona", null]] },
      { testo: "Quante ore a settimana vanno via tra telefonate, messaggi e conti a mano?", scelte: [["Meno di 2 ore", 1.5], ["Da 2 a 5 ore", 3.5], ["Più di 5 ore", 6], ["Non lo so", 3]] }
    ],
    aperta: "Con parole vostre: cosa vi fa perdere più tempo o più clienti?",
    /* parole della domanda aperta che aggiungono un segnale */
    parole: [
      [/prenot|appuntament|agenda|disdett|no.?show|buc|telefon|chiamat|whats|messagg|ordin/i, "prenota"],
      [/\bconti\b|fattur|incass|spese|contabil|scadenz|bonific|magazzin|scort|excel|foglio/i, "conti"],
      [/google|recension|nuovi clienti|visibil|social|instagram|online|sito|trovar/i, "sito"]
    ],
    /* cosa fa la soluzione, scritto per il titolare */
    righe: {
      prenota: ["i vostri {chi} possono **{azione} da soli**, anche alle 23, senza telefonarvi", "conferme e promemoria partono **in automatico**, così calano i buchi e le disdette"],
      conti: ["**clienti, incassi e scadenze** stanno in un'unica app sul telefono", "i conti di fine mese si fanno **con un tocco**, senza fogli sparsi"],
      gest: ["**è costruito su come lavorate voi** oggi: non siete voi ad adattarvi al programma"],
      sito: ["chi non vi conosce vede sul telefono **il locale e i prodotti veri**, e capisce subito perché scegliervi", "da ogni pagina si arriva a {azione} o a scrivervi **in un tocco**", "**è fatto per Google**: testi, velocità e scheda collegati, con le parole che cercano i vostri {chi}"]
    },
    dati: {
      gest: { dato: "Solo il 21,7% delle imprese italiane con almeno 10 addetti usa un software per gestire i clienti.", fonte: "ISTAT, Imprese e ICT, 2025" },
      sito: { dato: "Solo il 18,8% delle imprese italiane con 10-49 addetti vende online.", fonte: "ISTAT, Imprese e ICT, 2025" }
    }
  },

  /* metodo comune a ogni servizio: prima il business, poi la tecnologia */
  metodo: [
    ["Ascoltiamo", "Veniamo da voi o ci sentiamo: come lavorate oggi, chi sono i vostri clienti, cosa vi fa perdere tempo. Nessuna tecnologia sul tavolo, ancora."],
    ["Studiamo", "Guardiamo i vostri clienti, la vostra zona e dati verificati, con la fonte. Ci mettiamo nei panni di chi entra da voi per la prima volta."],
    ["Proponiamo solo ciò che serve", "Una proposta scritta, semplice, a prezzo fisso. Se una cosa non vi serve, ve lo diciamo, anche se ci conviene venderla."],
    ["Costruiamo e restiamo", "Firma e caparra del 50%: solo dopo partiamo. Vedete la prima versione e la correggiamo insieme; poi vi insegniamo a usarla e restiamo raggiungibili."]
  ],

  /* contenuto aperto cliccando ogni servizio */
  servizi: {
    siti: {
      titolo: "Siti web ed e-commerce",
      perche: "Chi non vi conosce vi cerca sul telefono e decide in pochi secondi. Il sito non serve a «essere online»: serve a far capire subito chi siete e perché vale la pena venire da voi.",
      cliente: "Vede il locale e i prodotti di oggi, poi prenota o ordina quando ha tempo, anche la sera a negozio chiuso.",
      titolare: "Aggiornate prodotti, prezzi e foto da un pannello semplice, oppure ce lo chiedete e lo facciamo noi.",
      esempio: "Una gelateria: scorrendo si entra nell'igloo, si vedono i gusti del giorno e si prenota la vaschetta da ritirare.",
      onesta: "Non promettiamo vendite né la prima posizione su Google. Vi diciamo cosa può cambiare e lo verifichiamo insieme con i vostri numeri. Se i clienti vi trovano già e il problema è altrove, partiamo da lì.",
      lavoro: ["sito", "artide"]
    },
    gestionali: {
      titolo: "Gestionali su misura",
      perche: "Agenda su carta, conti in fogli sparsi, messaggi persi: sono ore che non tornano al lavoro vero. Il gestionale nasce da come lavorate, non da un programma generico da imparare.",
      cliente: "Prenota da solo, riceve conferma e promemoria, e quando arriva trovate già la sua scheda.",
      titolare: "Dal telefono vedete agenda, clienti, incassi e scadenze; i conti di fine mese si fanno in un tocco.",
      esempio: "Una casa vacanze: l'ospite di oggi, i passaggi da fare in ordine e i compensi calcolati premendo un pulsante.",
      onesta: "Non vi facciamo cambiare abitudini per adattarvi al software. Se un programma già pronto vi basta, ve lo diciamo e vi aiutiamo a sceglierlo.",
      lavoro: ["gestionale", "affitti"]
    },
    qr: {
      titolo: "QR ai tavoli",
      perche: "Nelle ore di punta il personale va e torna per menu, ordini e conto, e i clienti aspettano. Il QR toglie i passaggi inutili, non il rapporto con il cliente.",
      cliente: "Inquadra il QR sul tavolo, sfoglia il menu con le foto, ordina e paga dal telefono, senza scaricare app.",
      titolare: "Gli ordini arrivano in cassa e in cucina con il numero del tavolo; piatti esauriti e prezzi si cambiano in un minuto.",
      esempio: "Tavolo 7: due cappuccini e un cornetto, nota «senza zucchero», pagato dal telefono. In cassa compare l'ordine, il cameriere porta e basta.",
      onesta: "Il QR non sostituisce il servizio: libera tempo per accogliere. Se i vostri clienti preferiscono ordinare al banco, lo valutiamo insieme prima di proporvelo.",
      lavoro: ["qr", "qr"]
    },
    ai: {
      titolo: "Automazioni e AI",
      perche: "Il telefono squilla mentre lavorate e le stesse domande arrivano ogni giorno. Un'automazione ben fatta risponde al posto vostro solo dove è sicuro farlo.",
      cliente: "Riceve subito una risposta chiara, anche fuori orario, e può prenotare senza aspettare che vi liberiate.",
      titolare: "Decidete voi cosa si risponde; i casi delicati passano sempre a una persona. Leggete tutto in un unico posto.",
      esempio: "Un salone: l'assistente risponde su orari e disponibilità e inserisce l'appuntamento in agenda; le richieste particolari arrivano a voi.",
      onesta: "L'AI non decide al posto vostro e non inventa: risponde solo con ciò che ci date. Se basta una risposta automatica semplice, non vi vendiamo l'intelligenza artificiale.",
      lavoro: null
    },
    google: {
      titolo: "Google e recensioni",
      perche: "Prima di entrare si leggono le recensioni. Molti clienti contenti non ne lasciano solo perché nessuno glielo chiede nel momento giusto.",
      cliente: "Dopo la visita riceve un messaggio con il link diretto: due tocchi e la recensione è scritta.",
      titolare: "Profilo con foto, orari e prodotti giusti; vi aiutiamo a rispondere a ogni recensione, anche a quelle critiche.",
      esempio: "Un bar: chi ha fatto colazione riceve un grazie la sera, con il link per raccontare com'è andata.",
      onesta: "Mai recensioni comprate o finte, mai filtri per nascondere i clienti scontenti: le critiche vere servono a migliorare.",
      lavoro: null
    },
    whatsapp: {
      titolo: "WhatsApp automatico",
      perche: "Conferme e promemoria scritti a mano, appuntamenti dimenticati, domande ripetute: il telefono vi tiene occupati mentre dovreste lavorare.",
      cliente: "Riceve conferma, promemoria il giorno prima e risposte alle domande frequenti, sulla app che usa già.",
      titolare: "I messaggi di routine partono da soli; voi rispondete solo dove serve davvero.",
      esempio: "Uno studio su appuntamento: il giorno prima parte il promemoria con «Confermo» o «Sposto», e l'agenda si aggiorna.",
      onesta: "Niente messaggi pubblicitari a raffica: solo quelli che il cliente si aspetta, con il suo consenso.",
      lavoro: ["gestionale", "tattoo"]
    },
    gift: {
      titolo: "Gift card e fidelity",
      perche: "Chi vorrebbe regalare un'esperienza da voi spesso non ha modo di farlo, e i clienti più fedeli non vengono riconosciuti.",
      cliente: "Compra un buono online e lo regala sul telefono; con i punti fedeltà sa sempre quanto manca al premio.",
      titolare: "Vedete buoni venduti e usati, senza tessere da stampare né timbri da controllare.",
      esempio: "Una pasticceria: il buono «colazione per due» comprato la sera di un compleanno e usato il sabato dopo.",
      onesta: "I premi li decidiamo con i vostri margini, non con percentuali di moda: una fidelity che vi fa perdere soldi non serve.",
      lavoro: null
    }
  }
};
