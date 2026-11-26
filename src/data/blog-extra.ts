export interface BlogComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogRelatedTool {
  slug: string;
  label: string;
  reason: string;
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogSource {
  label: string;
  note: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  subtitle: string;
  quickAnswer: string;
  date: string;
  dateUpdated?: string;
  readTime: string;
  category: string;
  tableOfContents: {id: string; title: string}[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    callout?: string;
  }[];
  comparisonTable?: BlogComparisonTable;
  faqs?: BlogFaq[];
  relatedTools?: BlogRelatedTool[];
  sources?: BlogSource[];
  hasTable?: boolean;
}

export const extraBlogArticles: BlogArticle[] = [
  {
    slug: 'farina-0-o-00-per-pizza-differenze-forza-w',
    title: 'Farina 0 o 00 per la pizza: differenze reali, forza W e quando usarle',
    seoTitle: 'Farina 0 o 00 per Pizza: Quale Scegliere e Forza W',
    seoDescription: 'Differenze pratiche tra farina tipo 0 e tipo 00 per pizza napoletana, in teglia e fatta in casa: raffinazione, forza W, proteine e tempi di lievitazione.',
    subtitle: 'Perché guardare solo lo "0" o lo "00" sul pacco porta fuori strada e come leggere W, proteine e P/L prima di impastare.',
    quickAnswer: 'La farina 00 è la più raffinata (senza crusca) ed è ideale per la pizza napoletana tradizionale con cornicione morbido ed estensibile; la farina tipo 0 trattiene una piccola quota di fibre ed è spesso preferita per alte idratazioni, pizza in teglia e lunghe maturazioni in frigo. Ciò che decide davvero la tenuta dell’impasto non è lo 0 o 00, ma la forza W (240–280 per 12–24h, 300–350 per 48h).',
    date: '26 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Farine e reologia',
    tableOfContents: [
      {id: 'cosa-cambia-davvero', title: 'Cosa cambia davvero tra farina 0 e 00'},
      {id: 'il-vero-parametro-forza-w', title: 'Il parametro che conta più della sigla: la forza W'},
      {id: 'quale-scegliere-per-stile', title: 'Quale scegliere per napoletana, tonda e teglia'},
      {id: 'come-leggere-etichetta-supermercato', title: 'Trucco pratico al supermercato se manca il W sul pacco'},
    ],
    sections: [
      {
        id: 'cosa-cambia-davvero',
        heading: 'Cosa cambia davvero tra farina 0 e 00',
        paragraphs: [
          'In Italia la legge classifica le farine di grano tenero in base al tasso di abburattamento, cioè alla quantità di crusca e germe lasciati dopo la macinazione, misurata tramite le ceneri residue.',
          'La tipo 00 viene setacciata più finemente fino al cuore amidaceo del chicco: al tatto è setosa, bianchissima e regala impasti lisci facili da stendere. La tipo 0 conserva una frazione leggermente maggiore delle parti esterne del chicco, assorbe un filo d’acqua in più e dona un profumo di grano più marcato in cottura.',
        ],
        callout: 'Errore comune: pensare che la farina 0 sia sempre "più forte" della 00. Esistono farine 00 tecniche da W 340 e farine 0 da supermercato con W 180.',
      },
      {
        id: 'il-vero-parametro-forza-w',
        heading: 'Il parametro che conta più della sigla: la forza W',
        paragraphs: [
          'Se prendi una 00 generica per dolci (spesso W 160–180) e provi una maturazione di 24 ore in frigorifero al 68% di idratazione, il giorno dopo troverai una massa collosa che si buca appena la sollevi dal banco.',
          'Al contrario, una buona 00 per pizzeria o una tipo 0 equilibrata (W 260–300, proteine 12–13%) crea una maglia glutinica elastica che trattiene i gas senza irrigidirsi. Oltre le 36–48 ore a 4°C o sopra il 75% di idratazione, conviene salire a W 320–350 o tagliare la farina base con una quota di Manitoba.',
        ],
      },
      {
        id: 'quale-scegliere-per-stile',
        heading: 'Quale scegliere per napoletana, tonda e teglia',
        paragraphs: [
          'Per la pizza napoletana classica cotta a 450–480°C, la tradizione premia una 00 di media forza (W 250–290): si apre con due tocchi senza opporre resistenza elastica e resta scioglievole al morso.',
          'Per la pizza in teglia alla romana (75–82% di idratazione) e per gli impasti casalinghi a lunga maturazione in frigo, una tipo 0 di forza o un blend 70% tipo 0 + 30% tipo 00 forte offre una crosta più croccante e una struttura alveolare capace di reggere tanta acqua.',
        ],
      },
      {
        id: 'come-leggere-etichetta-supermercato',
        heading: 'Trucco pratico al supermercato se manca il W sul pacco',
        paragraphs: [
          'Molti mulini non stampano il valore W sulle confezioni da 1 kg destinate alla GDO. In quel caso guarda la tabella nutrizionale alla voce "Proteine": sotto i 10,5 g per 100 g usala solo per impasti diretti brevi (4–6 ore, idratazione 58–60%).',
          'Tra 11,5 g e 12,5 g puoi gestire comodamente 18–24 ore fino al 65–68% di idratazione; da 13 g in su sei davanti a una farina di forza adatta a 48 ore, biga e teglia alta idratazione.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Confronto operativo tra Farina Tipo 00, Tipo 0 e miscele con Manitoba',
      headers: ['Tipologia', 'Raffinazione (ceneri max)', 'Proteine tipiche', 'Forza W consigliata', 'Uso ideale'],
      rows: [
        ['Tipo 00 comune', 'Molto alta (0,55%)', '9,5% – 10,8%', 'W 160 – 210', 'Impasti rapidi 4–6h, basse idratazioni (58%)'],
        ['Tipo 00 pizzeria', 'Alta (0,55%)', '11,8% – 13,0%', 'W 250 – 300', 'Pizza napoletana classica e contemporanea 24h'],
        ['Tipo 0 di forza', 'Media (0,65%)', '12,5% – 13,8%', 'W 290 – 340', 'Teglia romana 80%, pala, maturazioni 36–48h'],
        ['Taglio con Manitoba', 'Variabile', '13,5% – 15,0%', 'W 340 – 400', 'Biga al 100%, rinfreschi lunghi oltre 48h'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-miscela-farine-pizza', label: 'Calcola forza W miscela farine', reason: 'Trova la forza esatta tagliando due farine diverse.'},
      {slug: 'calcolo-idratazione-impasto-pizza', label: 'Calcolatore idratazione pizza', reason: 'Abbina l’acqua giusta alla forza della tua farina.'},
    ],
    faqs: [
      {
        q: 'Posso mescolare farina 0 e farina 00 nello stesso impasto?',
        a: 'Sì, è una pratica molto diffusa: ad esempio 70% tipo 00 per facilitare la stesura e 30% tipo 0 per aumentare assorbimento e gusto. Calcola prima il W medio ponderato per tarare le ore di frigo.',
      },
      {
        q: 'Cosa succede se uso una farina con W troppo alto per una lievitazione veloce?',
        a: 'Una farina W 360 fatta lievitare solo 4–6 ore non completa la maturazione proteica: il panetto oppone resistenza in stesura e la pizza cotta risulta gommosa e più pesante da digerire.',
      },
      {
        q: 'Qual è la farina prevista dal disciplinare della Verace Pizza Napoletana?',
        a: 'Il disciplinare AVPN prevede farina di grano tenero di tipo 00 (con ammissione di tipo 0 e piccole tolleranze di tipo 1), con W compreso tra 220 e 380 a seconda di tempi e temperatura.',
      },
    ],
    sources: [
      {label: 'D.P.R. 187/2001 (Normativa italiana sfarinati)', note: 'Classificazione legale ceneri massime per Tipo 00 (0,55%) e Tipo 0 (0,65%).'},
      {label: 'Disciplinare AVPN', note: 'Parametri tecnici farina per Verace Pizza Napoletana.'},
    ],
  },
  {
    slug: 'autolisi-pizza-cos-e-tempi-e-come-farla',
    title: 'Autolisi nella pizza: cos’è, quanto dura e quando conviene davvero farla',
    seoTitle: 'Autolisi Pizza: Cos’è, Tempi per Farina W e Come Farla',
    seoDescription: 'Guida pratica all’autolisi per pizza: quanta acqua usare, tempi esatti in base alla forza W della farina e perché evita che l’impasto si strappi.',
    subtitle: 'Il riposo silenzioso tra sola farina e acqua che abbatte i tempi di impastamento e rende la maglia elastica senza surriscaldare la massa.',
    quickAnswer: 'L’autolisi consiste nel mescolare grossolanamente tutta la farina con circa il 55% d’acqua (senza lievito né sale) e lasciare riposare da 30 minuti a 2 ore prima di chiudere l’impasto. In questa pausa gli enzimi attivano la formazione spontanea del glutine, migliorando assorbimento dell’acqua, estensibilità in stesura e digeribilità senza scaldare la massa.',
    date: '26 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '5 min',
    category: 'Tecnica di impasto',
    tableOfContents: [
      {id: 'come-funziona-autolisi', title: 'Cosa succede nella ciotola durante l’autolisi'},
      {id: 'tempi-in-base-alla-farina', title: 'Tempi corretti: perché non bisogna esagerare'},
      {id: 'procedimento-passo-passo', title: 'Procedimento pratico a mano o in planetaria'},
      {id: 'quando-evitarla', title: 'Quando l’autolisi NON serve (o fa danni)'},
    ],
    sections: [
      {
        id: 'come-funziona-autolisi',
        heading: 'Cosa succede nella ciotola durante l’autolisi',
        paragraphs: [
          'Quando versi l’acqua sulla farina e giri appena per due minuti con un cucchiaio fino a far sparire la polvere asciutta, sembra che non stia accadendo nulla. In realtà, appena le proteine gliadina e glutenina si idratano, iniziano a legarsi da sole.',
          'Allo stesso tempo le proteasi ammorbidiscono leggermente la tenacità iniziale del glutine. Quando torni dopo 45 minuti e aggiungi lievito, sale e la restante acqua, l’impasto incorda nella metà del tempo e resta molto più fresco.',
        ],
        callout: 'Se impasti a mano o con una planetaria domestica che tende a scaldare l’impasto oltre 26°C, l’autolisi è il trucco più efficace per incordare senza stress termico.',
      },
      {
        id: 'tempi-in-base-alla-farina',
        heading: 'Tempi corretti: perché non bisogna esagerare',
        paragraphs: [
          'Il tempo di autolisi non è uguale per tutte le farine. Con una farina medio-debole (W 200–240) bastano 20–40 minuti: andare oltre le 2 ore rischia di degradare eccessivamente il glutine.',
          'Con farine di forza (W 280–340) o farine tipo 0/tipo 1 più ricche di fibre, una pausa tra 45 minuti e 2 ore permette alle particelle di crusca di idratarsi completamente senza tagliare la maglia glutinica.',
        ],
      },
      {
        id: 'procedimento-passo-passo',
        heading: 'Procedimento pratico a mano o in planetaria',
        paragraphs: [
          'Su 1 kg di farina al 70% di idratazione (700 g d’acqua totali): versa nella ciotola tutti i 1.000 g di farina e circa 550 g d’acqua. Mescola per 1–2 minuti solo finché non vedi più farina asciutta, copri bene per non formare crosta e attendi 45–60 minuti.',
          'Trascorso il riposo, unisci il lievito sciolto in un po’ dell’acqua tenuta da parte (150 g), inizia a impastare e aggiungi il resto dell’acqua a filo insieme ai 25 g di sale negli ultimi minuti.',
        ],
      },
      {
        id: 'quando-evitarla',
        heading: 'Quando l’autolisi NON serve (o fa danni)',
        paragraphs: [
          'Non ha senso fare autolisi su impasti a bassa idratazione (55–58%) destinati a tonda romana croccante, dove già si chiudono in pochi minuti. Evitala anche quando usi una biga al 100%, perché tutta la farina è già stata idratata nel prefermento.',
          'Se l’ambiente supera i 26°C e vuoi fare un’autolisi lunga (oltre 2 ore), sposta il composto in frigorifero a 4°C per evitare fermentazioni spontanee indesiderate.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Tempi di autolisi consigliati per forza W e percentuale d’acqua iniziale',
      headers: ['Farina (Forza W)', 'Acqua in autolisi', 'Durata consigliata', 'Note pratiche'],
      rows: [
        ['Debole / Media (W 180–230)', '55% sul peso farina', '20 – 40 minuti', 'Non superare l’ora per evitare perdita di tenuta'],
        ['Media / Pizzeria (W 250–290)', '55% – 60%', '45 – 90 minuti', 'Ideale per impasti 24h al 65–70% di idratazione'],
        ['Alta forza / Tipo 0–1 (W 310–360)', '55% – 65%', '90 – 120 minuti (o 3–4h a 4°C)', 'Indispensabile per teglia romana all’80%'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-idratazione-impasto-pizza', label: 'Calcolatore idratazione pizza', reason: 'Dividi l’acqua totale tra quota autolisi e acqua residua.'},
      {slug: 'calcolo-temperatura-acqua-impasto-pizza', label: 'Temperatura acqua (Regola del 55)', reason: 'Chiudi l’impasto sotto i 24°C anche dopo il riposo.'},
    ],
    faqs: [
      {
        q: 'In autolisi si mette il sale o il lievito?',
        a: 'No: l’autolisi classica prevede esclusivamente farina e acqua. Il sale irrigidirebbe subito il glutine annullando l’effetto di rilassamento, mentre il lievito avvierebbe la fermentazione prima della chiusura.',
      },
      {
        q: 'Quanta acqua mettere rispetto al totale della ricetta?',
        a: 'In genere si utilizza il 55% di acqua sul peso della farina (es. 550 g su 1 kg di farina) tenendo il resto (100–250 g) per sciogliere lievito e sale al momento della chiusura.',
      },
      {
        q: 'Che differenza c’è tra autolisi e idrolisi o riposo dopo chiusura?',
        a: 'L’autolisi avviene prima di mettere sale e lievito per formare il glutine da solo; le pieghe dopo la chiusura invece danno forza meccanica a un impasto già completato.',
      },
    ],
    sources: [
      {label: 'Raymond Calvel, Le Goût du Pain', note: 'Principi originali del riposo autolitico su farina e acqua senza sale né lievito.'},
    ],
  },
  {
    slug: 'come-stendere-pizza-senza-bucarla-e-senza-farla-ritirare',
    title: 'Come stendere la pizza senza bucarla e senza farla ritirare sul banco',
    seoTitle: 'Come Stendere la Pizza Senza Bucarla o Farla Ritirare',
    seoDescription: 'Perché l’impasto della pizza si strappa o torna indietro a molla? Le 5 cause reali e la tecnica passo passo per stendere panetti perfetti.',
    subtitle: 'Dalla temperatura del panetto alla pressione dei polpastrelli: come risolvere il classico effetto molla e gli strappi al centro del disco.',
    quickAnswer: 'Se l’impasto si ritira a molla o si buca in stesura, quasi sempre i panetti sono ancora troppo freddi di frigo, hanno fatto un appretto troppo corto oppure hanno formato una crosticina secca in cassetta. Tira fuori i panetti almeno 4–5 ore prima di infornare, lavora su semola rimacinata spingendo l’aria dal centro al bordo senza premere il cornicione.',
    date: '26 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Tecnica di impasto',
    tableOfContents: [
      {id: 'perche-si-ritira', title: 'Perché il disco torna indietro a molla'},
      {id: 'perche-si-buca', title: 'Perché l’impasto si buca al centro'},
      {id: 'tecnica-stesura-4-mosse', title: 'La stesura corretta in 4 gesti semplici'},
      {id: 'soluzioni-emergenza', title: 'Cosa fare sul momento se il panetto è nervoso'},
    ],
    sections: [
      {
        id: 'perche-si-ritira',
        heading: 'Perché il disco torna indietro a molla',
        paragraphs: [
          'Un panetto che si restringe appena lo allarghi ha la maglia glutinica ancora tesa. Succede per tre motivi molto concreti: lo staglio è stato fatto troppo tardi (meno di 3 ore prima della cottura), il cuore del panetto è ancora sotto i 18°C perché uscito tardi dal frigo, oppure la farina scelta ha un rapporto P/L molto alto (troppa tenacità rispetto all’estensibilità).',
          'Forzarlo con le dita o peggio passare il mattarello sulla napoletana schiaccia tutti i gas e peggiora il ritorno elastico.',
        ],
        callout: 'Test pratico prima di stendere: premi piano il panetto con un polpastrello. Se il segno resta un paio di secondi e risale dolcemente, è pronto; se rimbalza subito, aspetta ancora 45–60 minuti.',
      },
      {
        id: 'perche-si-buca',
        heading: 'Perché l’impasto si buca al centro',
        paragraphs: [
          'Lo strappo al centro ha quasi sempre due colpevoli opposti. Il primo è l’eccesso di secchezza superficiale: se la cassetta non chiudeva bene, sulla pelle del panetto si crea una pellicina rigida che si spacca appena la tendi.',
          'Il secondo colpevole è l’impasto "passato" di maturazione (sovra-fermentato a caldo o oltre la tenuta W della farina): la rete di glutine si è sciolta, il panetto si appiattisce a frittella e al minimo sollevamento cede di colpo.',
        ],
      },
      {
        id: 'tecnica-stesura-4-mosse',
        heading: 'La stesura corretta in 4 gesti semplici',
        paragraphs: [
          '1. Spolvera il banco con semola rimacinata di grano duro (o un mix 50/50 farina e semola): i granelli tondi fanno scorrere il disco e non bruciano amari sul fondo come troppa farina 00.',
          '2. Capovolgi il panetto nella semola, poi appoggia i polpastrelli uniti a circa due centimetri dal bordo inferiore e premi delicatamente avanzando verso l’alto fino a fermarti due centimetri prima del bordo opposto. Ruota di 90 gradi e ripeti: così sposti l’anidride carbonica nel cornicione lasciando il centro uniforme (circa 2–3 mm, mai trasparente).',
        ],
      },
      {
        id: 'soluzioni-emergenza',
        heading: 'Cosa fare sul momento se il panetto è nervoso',
        paragraphs: [
          'Se hai ospiti in sala e i panetti oppongono ancora resistenza, stendi il disco fino a circa 22–24 cm, poi fermati e coprilo con un canovaccio o lascialo riposare 5–8 minuti mentre prepari gli altri dischi.',
          'Quel breve riposo rilassa le fibre di glutine allungate: quando riprendi il disco si allarga fino a 30–32 cm con un solo gesto senza tornare indietro.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Diagnosi immediata dei difetti di stesura sul banco',
      headers: ['Sintomo sul banco', 'Causa probabile', 'Soluzione immediata', 'Correzione al prossimo impasto'],
      rows: [
        ['Torna indietro a molla', 'Appretto corto o panetto freddo (<18°C)', 'Allarga a 22 cm, attendi 8 minuti e riprendi', 'Staglia 5–6 ore prima della cottura'],
        ['Si spacca sulla superficie', 'Pellicina secca per cassetta aperta', 'Stendi dal lato più umido senza tirare', 'Sigilla i contenitori e ungi leggermente'],
        ['Cede e si buca al tocco', 'Sovralievitazione o farina debole', 'Usa semola abbondante e non sollevare da un lato', 'Riduci lievito o ore a caldo; aumenta W'],
        ['Centro sottilissimo, bordo piatto', 'Schiacciato il cornicione con le dita', 'Lavora fermandoti a 2 cm dal bordo', 'Aumenta peso panetto di 15–20 g'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-peso-panetto-pizza', label: 'Calcolatore peso panetto', reason: 'Evita dischi troppo sottili calibrando i grammi sul diametro.'},
      {slug: 'calcolo-orari-impasto-lievitazione-pizza', label: 'Pianificatore orari impasto', reason: 'Programma uscita frigo e 5–6 ore di appretto a T.A.'},
    ],
    faqs: [
      {
        q: 'Meglio usare farina 00 o semola rimacinata per stendere la pizza?',
        a: 'La semola rimacinata (o un mix con farina 00) è superiore sul banco perché i granuli non vengono assorbiti subito dall’impasto umido e scivolano meglio sulla pala senza bruciare rapidamente sul biscotto.',
      },
      {
        q: 'A che temperatura deve essere il panetto quando lo stendo?',
        a: 'Tra i 18°C e i 22°C al cuore. Stendere un panetto tolto dal frigo da soli 30 minuti causa effetto molla e bolle bruciate in superficie.',
      },
      {
        q: 'Si può usare il mattarello per la pizza tonda?',
        a: 'Solo per la pizza tonda romana scrocchiarella a basso cornicione (idratazione 55–58%). Per la napoletana o la contemporanea il mattarello sgonfia il cornicione eliminando l’alveolatura.',
      },
    ],
    sources: [
      {label: 'Disciplinare AVPN — Fase di stesura', note: 'Regole sullo spessore centrale (max 0,25 cm) e formazione del cornicione (1–2 cm).'},
    ],
  },
  {
    slug: 'impasto-diretto-o-indiretto-pizza-quando-sceglierli',
    title: 'Impasto diretto o indiretto per la pizza: differenze, tempi e risultati',
    seoTitle: 'Impasto Diretto o Indiretto Pizza: Quale Scegliere',
    seoDescription: 'Confronto pratico tra impasto diretto e indiretto (biga e poolish) per la pizza: tempi, complessità, profumi, cornicione a canotto e digeribilità.',
    subtitle: 'Quando basta un buon impasto diretto a freddo e quando invece il prefermento con biga o poolish fa davvero la differenza nel piatto.',
    quickAnswer: 'Nell’impasto diretto tutti gli ingredienti vengono lavorati in una sola fase: è semplice, affidabile e perfetto per tonda classica, napoletana tradizionale e gestioni domestiche fino a 24–48h in frigo. L’impasto indiretto (biga o poolish) divide la lavorazione in due fasi con un preimpasto fermentato: regala profumi più intensi, migliore conservabilità e cornicioni a canotto più leggeri.',
    date: '26 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Preimpasti',
    tableOfContents: [
      {id: 'impasto-diretto-come-funziona', title: 'Cos’è l’impasto diretto e perché non va sottovalutato'},
      {id: 'impasto-indiretto-biga-poolish', title: 'Cos’è l’impasto indiretto: biga vs poolish'},
      {id: 'differenze-gusto-struttura', title: 'Differenze reali su cornicione, profumo e digeribilità'},
      {id: 'quale-scegliere', title: 'Come scegliere in base al tempo e al forno'},
    ],
    sections: [
      {
        id: 'impasto-diretto-come-funziona',
        heading: 'Cos’è l’impasto diretto e perché non va sottovalutato',
        paragraphs: [
          'L’impasto diretto è il metodo classico della verace pizza napoletana: farina, acqua, lievito e sale vengono uniti in un unico impastamento fino al punto di pasta, poi si passa a puntata, staglio e appretto.',
          'Molti pensano che per fare una pizza digeribile serva per forza la biga. In realtà un diretto ben chiuso a 23–24°C, con poca quantità di lievito e 24 ore di maturazione controllata a 4°C, produce una pizza pulita, scioglievole e difficilmente replicabile se il prefermento non è gestito alla temperatura giusta.',
        ],
      },
      {
        id: 'impasto-indiretto-biga-poolish',
        heading: 'Cos’è l’impasto indiretto: biga vs poolish',
        paragraphs: [
          'Nell’impasto indiretto prepari in anticipo una massa madre di lievito di birra (biga asciutta al 44–45% o poolish liquido al 100%) che fermenta da 8 a 24 ore prima di essere impastata con il resto degli ingredienti.',
          'Durante quelle ore il prefermento sviluppa acidi organici (acetico e lattico), composti aromatici e una predigestione naturale degli amidi che migliorano la spinta in forno e la croccantezza.',
        ],
        callout: 'Vuoi un cornicione altissimo stile "canotto"? Scegli Biga al 50–100%. Preferisci una pizza tonda facilissima da stendere e scioglievole? Scegli Poolish o Diretto 24h.',
      },
      {
        id: 'differenze-gusto-struttura',
        heading: 'Differenze reali su cornicione, profumo e digeribilità',
        paragraphs: [
          'La biga irrigidisce la struttura proteica grazie all’acido acetico: in forni oltre 430°C spinge verso l’alto creando grandi cavità aeree nel cornicione. Di contro, se hai una planetaria leggera, sciogliere e incordare una biga fredda al 45% può essere faticoso.',
          'Il poolish al 100% si incorpora in pochi minuti anche a mano, aumenta l’estensibilità e dona una doratura brillante persino nei forni elettrici meno potenti.',
        ],
      },
      {
        id: 'quale-scegliere',
        heading: 'Come scegliere in base al tempo e al forno',
        paragraphs: [
          'Se impasti a mano o hai poco tempo per controllare temperature tra 16 e 18°C, resta sul diretto a freddo (24 ore) o su un poolish al 30% di farina.',
          'Se possiedi una buona impastatrice a spirale, una cella o cantina intorno ai 18°C e punti alla pizza contemporanea o alla teglia ad alta idratazione, l’indiretto con biga ti offre un salto aromatico immediato.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Confronto diretto vs poolish vs biga per la scelta del metodo',
      headers: ['Metodo', 'Difficoltà lavorazione', 'Stesura sul banco', 'Risultato su cornicione', 'Forza W consigliata'],
      rows: [
        ['Diretto (24h frigo)', 'Bassa (anche a mano)', 'Molto equilibrata', 'Cornicione classico morbido', 'W 250 – 290'],
        ['Poolish (30–50%)', 'Media (si scioglie facile)', 'Estremamente estensibile', 'Alveoli regolari, crosta dorata', 'W 260 – 310'],
        ['Biga (50–100%)', 'Alta (serve buona corda)', 'Più tenace, va rilassata', 'Canotto molto pronunciato e croccante', 'W 320 – 360'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-biga-pizza', label: 'Calcolatore Biga Pizza', reason: 'Dosi esatte di biga al 45% e acqua di rinfresco.'},
      {slug: 'calcolo-poolish-pizza', label: 'Calcolatore Poolish Pizza', reason: 'Proporzioni 1:1 del prefermento liquido e chiusura.'},
      {slug: 'calcolo-lievito-pizza', label: 'Calcolatore lievito diretto', reason: 'Calcola i grammi esatti per impasto diretto 12–48h.'},
    ],
    faqs: [
      {
        q: 'Quale impasto digerisce meglio lo stomaco, diretto o indiretto?',
        a: 'La digeribilità dipende soprattutto dalla corretta maturazione degli amidi e delle proteine (24–48 ore) e dalla cottura completa, più che dal metodo in sé. Un indiretto ben eseguito facilita ulteriormente la scissione enzimatica grazie all’acidificazione.',
      },
      {
        q: 'Posso fare la biga senza cella di lievitazione a 18°C?',
        a: 'Sì: se in casa hai 22–24°C puoi avviare la biga a temperatura ambiente per 1–2 ore e poi spostarla in frigorifero a 4°C per 16–20 ore (metodo biga a freddo).',
      },
      {
        q: 'Qual è la percentuale più facile per iniziare con il poolish?',
        a: 'Inizia con il 30% della farina totale nel poolish per 12 ore a 20°C (es. 300 g farina, 300 g acqua, 0,3 g lievito fresco su 1 kg totale).',
      },
    ],
    sources: [
      {label: 'Giorilli & Lipetskaia, La lievitazione lenta', note: 'Analisi dell’equilibrio acetico/lattico tra biga e poolish.'},
    ],
  },
  {
    slug: 'lievito-madre-o-licoli-nella-pizza-dosi-e-scorporo',
    title: 'Lievito madre o Li.Co.Li nella pizza: dosi, percentuali e calcolo dello scorporo',
    seoTitle: 'Lievito Madre e Li.Co.Li Pizza: Dosi e Scorporo Esatto',
    seoDescription: 'Come usare pasta madre solida (50%) o Li.Co.Li (100%) nell’impasto della pizza senza sballare l’idratazione: formule di scorporo e tempi.',
    subtitle: 'Perché aggiungere il lievito naturale senza sottrarre acqua e farina trasforma l’impasto in una crema appiccicosa e come fare i conti esatti.',
    quickAnswer: 'Per la pizza con lievito naturale si usa dal 10% al 20% di lievito sul peso della farina totale (circa 150 g di Li.Co.Li o 180 g di pasta madre solida su 1 kg). Poiché il lievito madre contiene sia farina che acqua, devi sempre scorporarle dalla ricetta: il Li.Co.Li (100% idratazione) apporta 50% farina e 50% acqua; la pasta madre solida (50%) apporta 2/3 farina e 1/3 acqua.',
    date: '26 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Lievitazione',
    tableOfContents: [
      {id: 'licoli-vs-pasta-madre-solida', title: 'Li.Co.Li o Pasta Madre Solida: cosa cambia nella pizza'},
      {id: 'regola-dello-scorporo', title: 'La regola dello scorporo: esempio pratico su 1 kg'},
      {id: 'rinfresco-e-picco', title: 'Quando usare il lievito dopo il rinfresco'},
      {id: 'gestione-acidita-forno', title: 'Evitare il gusto troppo acido e il fondo bruciato'},
    ],
    sections: [
      {
        id: 'licoli-vs-pasta-madre-solida',
        heading: 'Li.Co.Li o Pasta Madre Solida: cosa cambia nella pizza',
        paragraphs: [
          'Il Li.Co.Li (Lievito in Coltura Liquida) è mantenuto al 100% di idratazione (stesso peso di farina e acqua). Nella pizza produce un’acidità lattica più dolce, si scioglie all’istante nell’acqua dell’impasto e dona grande estensibilità al disco.',
          'La pasta madre solida è idratata al 50% (es. 100 g farina e 50 g acqua): contiene una quota maggiore di batteri acetici che conferiscono struttura robusta e crosta croccante, ideale per pizze in teglia o lunghe lievitazioni miste.',
        ],
      },
      {
        id: 'regola-dello-scorporo',
        heading: 'La regola dello scorporo: esempio pratico su 1 kg',
        paragraphs: [
          'L’errore più comune passando dal lievito di birra al lievito madre è considerare "1.000 g farina + 650 g acqua + 200 g Li.Co.Li". Così facendo inserisci in realtà 1.100 g di farina e 750 g di acqua, portando l’idratazione effettiva al 68,2% senza saperlo!',
          'Con lo scorporo esatto per avere 1.000 g totali al 68% con il 15% di Li.Co.Li (150 g = 75 g farina + 75 g acqua): versi 925 g di farina nuova e 605 g di acqua nuova (680 − 75). Il totale resta esattamente 1.000 g di farina e 680 g di acqua.',
        ],
        callout: 'Con la pasta madre solida al 50%, ogni 150 g di lievito apportano 100 g di farina e 50 g di acqua da sottrarre alla ricetta.',
      },
      {
        id: 'rinfresco-e-picco',
        heading: 'Quando usare il lievito dopo il rinfresco',
        paragraphs: [
          'Non usare mai il lievito madre appena tirato fuori dal frigo o in fase calante: sarebbe troppo acido e povero di lieviti vivi. Rinfrescalo 1:1:1 (o 1:2:2) a 26–28°C e attendi che raddoppi o triplichi con una cupola convessa e microbolle regolari (di solito 3–4 ore).',
          'Per verificare la forza puoi fare un semplice test visivo: il Li.Co.Li al picco galleggia se lasciato cadere a cucchiaiate nell’acqua dell’impasto.',
        ],
      },
      {
        id: 'gestione-acidita-forno',
        heading: 'Evitare il gusto troppo acido e il fondo bruciato',
        paragraphs: [
          'Se il lievito naturale è troppo acido, i batteri indeboliscono la maglia glutinica facendo strappare la pasta in stesura e lasciando un retrogusto pungente. Mantieni l’impasto chiuso a 23–24°C e non superare i 26°C durante la puntata.',
          'Se cuoci in forno elettrico a 250–280°C, riduci la quota di lievito madre al 10–12% nelle stagioni calde per evitare che gli acidi organici brucino troppo velocemente la crosta.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Tabella di scorporo su 1.000 g di farina totale al 68% di idratazione (680 g acqua)',
      headers: ['Prefermento (15% = 150 g)', 'Farina nel lievito', 'Acqua nel lievito', 'Farina da aggiungere', 'Acqua da aggiungere'],
      rows: [
        ['Li.Co.Li (100% idr.)', '75 g', '75 g', '925 g', '605 g'],
        ['Pasta Madre Solida (50% idr.)', '100 g', '50 g', '900 g', '630 g'],
        ['Li.Co.Li al 20% (200 g)', '100 g', '100 g', '900 g', '580 g'],
      ],
    },
    relatedTools: [
      {slug: 'calcolatore-lievito-madre-licoli-pizza', label: 'Calcolatore Lievito Madre & Li.Co.Li', reason: 'Esegue automaticamente lo scorporo di farina e acqua.'},
      {slug: 'convertitore-lievito-pizza', label: 'Convertitore Lievito', reason: 'Passa da lievito di birra fresco/secco a pasta madre.'},
    ],
    faqs: [
      {
        q: 'Quanti grammi di Li.Co.Li servono per 1 kg di farina per pizza?',
        a: 'La dose media è tra 120 g e 200 g (12%–20% sulla farina totale) in base alla forza del tuo Li.Co.Li, alla temperatura ambiente e alle ore di lievitazione previste.',
      },
      {
        q: 'Posso convertire il mio lievito madre solido in Li.Co.Li?',
        a: 'Sì, aggiungendo gradualmente più acqua nei rinfreschi fino a raggiungere il rapporto 1:1 (100 g di lievito, 100 g di farina, 100 g di acqua) nel giro di 3–4 rinfreschi consecutivi.',
      },
      {
        q: 'Come mai la pizza con lievito madre non gonfia quanto quella con lievito di birra?',
        a: 'Il microbiota del lievito naturale ha un ritmo fermentativo più lento e richiede tempi di puntata e appretto più lunghi oppure l’uso del lievito esattamente al picco di attività dopo il rinfresco.',
      },
    ],
    sources: [
      {label: 'Marco Gobbetti & Carlo Giuseppe Rizzello', note: 'Microbiologia dei lieviti naturali e acidificazione lattica/acetica negli impasti da forno.'},
    ],
  },
];
