import {
  extraBlogArticles,
  type BlogArticle,
  type BlogComparisonTable,
  type BlogFaq,
  type BlogRelatedTool,
  type BlogSource,
} from './blog-extra';

export type {
  BlogArticle,
  BlogComparisonTable,
  BlogFaq,
  BlogRelatedTool,
  BlogSource,
};

export interface TableRow {
  farina: string;
  forzaW: number;
  pl: string;
  idratazioneConsigliata: string;
  tempoMaturazione: string;
  stilePizza: string;
}

export const flourTableData: TableRow[] = [
  {
    farina: 'Farina Debole (Tipo 00 / 0)',
    forzaW: 160,
    pl: '0.45 - 0.55',
    idratazioneConsigliata: '55% - 58%',
    tempoMaturazione: '4 - 6 ore a T.A.',
    stilePizza: 'Biscotti, focacce veloci, piadine',
  },
  {
    farina: 'Farina Media (Tipo 00)',
    forzaW: 220,
    pl: '0.50 - 0.60',
    idratazioneConsigliata: '58% - 63%',
    tempoMaturazione: '8 - 12 ore a T.A.',
    stilePizza: 'Pizza tonda classica, pizza al piatto',
  },
  {
    farina: 'Farina di Forza (Tipo 0)',
    forzaW: 280,
    pl: '0.55 - 0.65',
    idratazioneConsigliata: '64% - 70%',
    tempoMaturazione: '24 ore (18h frigo + 6h T.A.)',
    stilePizza: 'Pizza napoletana contemporanea',
  },
  {
    farina: 'Farina Alta Forza (Tipo 0 / Manitoba)',
    forzaW: 340,
    pl: '0.60 - 0.75',
    idratazioneConsigliata: '72% - 82%',
    tempoMaturazione: '48 ore in frigo a 4°C',
    stilePizza: 'Pizza in teglia alla romana, pala',
  },
  {
    farina: 'Manitoba Pura',
    forzaW: 390,
    pl: '0.70 - 0.90',
    idratazioneConsigliata: '78% - 85%',
    tempoMaturazione: '72 ore in frigo o grandi lievitati',
    stilePizza: 'Biga al 100%, pinsa romana, grandi alveoli',
  },
];

export const baseBlogArticles: BlogArticle[] = [
  {
    slug: 'guida-idratazioni-alte-oltre-75',
    title: 'Come gestire impasti ad alta idratazione oltre il 75%',
    seoTitle: 'Impasti ad Alta Idratazione oltre il 75%: Farine e Pieghe',
    seoDescription: 'Come lavorare impasti pizza al 75–85% di idratazione senza farli collassare: scelta della farina W, inserimento acqua a filo e pieghe sul banco.',
    subtitle: 'Tecnica di incordatura a spirale, laminazione sul banco e pieghe di rinforzo a tre intervalli.',
    quickAnswer: 'Per gestire un impasto oltre il 75% di idratazione senza ottenere una pasta appiccicosa servono una farina di forza W 320–360 (13–14,5% di proteine), l’inserimento dell’acqua in due fasi (60–65% iniziale fino a incordatura, poi il resto a filo) e tre serie di pieghe sul banco ogni 20–30 minuti mantenendo la chiusura sotto i 24°C.',
    date: '18 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Tecnica di impasto',
    tableOfContents: [
      {id: 'perche-alta-idratazione', title: 'Perché spingere l’idratazione oltre il 75%'},
      {id: 'scelta-della-farina', title: 'La farina adatta: proteine insolubili e W'},
      {id: 'metodo-a-fasi', title: 'Il metodo di inserimento dell’acqua a filo'},
      {id: 'pieghe-laminazione', title: 'Pieghe di rinforzo e laminazione sul banco'},
      {id: 'errori-comuni', title: 'Errori tipici: collasso della maglia glutinica'},
    ],
    sections: [
      {
        id: 'perche-alta-idratazione',
        heading: 'Perché spingere l’idratazione oltre il 75%',
        paragraphs: [
          'Salire oltre il 70% di acqua sul peso della farina permette di ottenere una mollica estremamente leggera, alveoli allungati e una digeribilità superiore grazie alla maggiore espansione dei gas in fase di cottura.',
          'Tuttavia, l’acqua libera in eccesso indebolisce la resistenza meccanica dell’impasto. Senza una tecnica rigorosa, l’impasto risulta appiccicoso, ingestibile in stesura e incline a collassare in forno.',
        ],
        callout: 'Regola aurea: non aggiungere acqua oltre il 65% finché la maglia glutinica iniziale non è perfettamente liscia e compatta.',
      },
      {
        id: 'scelta-della-farina',
        heading: 'La farina adatta: proteine insolubili e W',
        paragraphs: [
          'Non tutte le farine possono reggere alte idratazioni. Serve una farina con forza W di almeno 300-340 e una percentuale proteica compresa tra il 13% e il 14.5%.',
          'Le gliadine conferiscono estensibilità, mentre le glutenine garantiscono la tenacità. Un corretto equilibrio P/L (intorno a 0.55-0.65) evita che l’impasto diventi troppo gommoso o eccessivamente cedevole.',
        ],
      },
      {
        id: 'metodo-a-fasi',
        heading: 'Il metodo di inserimento dell’acqua a filo',
        paragraphs: [
          'Inizia impastando tutta la farina con il 60-65% di acqua fredda (4-6°C). L’acqua fredda serve a compensare il calore generato dall’attrito meccanico della spirale o delle mani.',
          'Solo quando l’impasto ha incordato e si stacca dalle pareti della ciotola, inizia ad aggiungere la restante acqua a filo, a piccoli incrementi di 20-30 grammi per volta, attendendo che ogni dose sia completamente assorbita.',
        ],
      },
      {
        id: 'pieghe-laminazione',
        heading: 'Pieghe di rinforzo e laminazione sul banco',
        paragraphs: [
          'Dopo l’impasto, trasferisci la massa su un banco leggermente unto d’olio o inumidito con acqua. Esegui 3 serie di pieghe a tre (slap and fold o coil fold) a distanza di 20-30 minuti ciascuna.',
          'Ogni serie allinea le catene proteiche e intrappola microbolle d’aria, trasformando una massa liquida in un impasto lucido, sodo e dotato di eccezionale tensione superficiale.',
        ],
      },
      {
        id: 'errori-comuni',
        heading: 'Errori tipici: collasso della maglia glutinica',
        paragraphs: [
          'L’errore più frequente è scaldare l’impasto oltre i 25-26°C durante la lavorazione: a temperature elevate il glutine perde elasticità e rilascia acqua.',
          'Il secondo errore è stendere con il mattarello o schiacciare il cornicione: gli impasti ad alta idratazione vanno allargati con la punta delle dita, spingendo l’aria delicatamente dal centro verso l’esterno.',
        ],
      },
    ],
    relatedTools: [
      {slug: 'calcolo-idratazione-impasto-pizza', label: 'Calcolo idratazione pizza', reason: 'Dosa acqua, sale e lievito al 75–85% su misura.'},
      {slug: 'calcolo-miscela-farine-pizza', label: 'Miscela farine W', reason: 'Taglia una farina media con Manitoba per reggere l’acqua.'},
    ],
    faqs: [
      {
        q: 'Quale farina serve per fare un impasto all’80% di idratazione?',
        a: 'Serve una farina Tipo 0 o Manitoba con forza W compresa tra 320 e 360 e un contenuto proteico del 13–14,5%, capace di assorbire i liquidi durante 24–48 ore a 4°C.',
      },
      {
        q: 'Perché l’impasto al 75% resta appiccicoso anche dopo 15 minuti?',
        a: 'Spesso è stata versata tutta l’acqua all’inizio prima di formare la maglia glutinica, oppure la temperatura della massa ha superato i 26°C facendo cedere il reticolo proteico.',
      },
    ],
    hasTable: true,
  },
  {
    slug: 'maturazione-in-frigorifero-4-gradi',
    title: 'La maturazione a 4°C: differenze enzimatiche e tempi',
    seoTitle: 'Maturazione Impasto Pizza in Frigo a 4°C: Tempi ed Enzimi',
    seoDescription: 'Perché la maturazione in frigorifero a 4°C rende la pizza più digeribile: ruolo di amilasi e proteasi, puntata in blocco e reazione di Maillard.',
    subtitle: 'Perché la fermentazione e la maturazione viaggiano a velocità differenti al freddo.',
    quickAnswer: 'A 4°C in frigorifero i lieviti entrano quasi in quiescenza rallentando la produzione di gas, mentre gli enzimi della farina (amilasi e proteasi) continuano a scindere amidi e proteine del glutine in zuccheri semplici e amminoacidi. Il risultato dopo 24–48 ore è una pizza più leggera, estensibile e ben colorata in cottura.',
    date: '12 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '5 min',
    category: 'Fermentazione',
    tableOfContents: [
      {id: 'fermentazione-vs-maturazione', title: 'Fermentazione e maturazione: due processi distinti'},
      {id: 'cosa-accade-a-4-gradi', title: 'Cosa accade nel frigorifero a 4°C'},
      {id: 'gestione-dello-staglio', title: 'Staglio a freddo o a temperatura ambiente'},
      {id: 'cottura-e-digestione', title: 'Impatto su zuccheri residui e colore in cottura'},
    ],
    sections: [
      {
        id: 'fermentazione-vs-maturazione',
        heading: 'Fermentazione e maturazione: due processi distinti',
        paragraphs: [
          'Spesso usati come sinonimi, fermentazione e maturazione sono fenomeni chimico-biologici distinti. La fermentazione è l’attività dei lieviti che producono gas (CO2) ed etanolo dagli zuccheri semplici.',
          'La maturazione è l’attività degli enzimi endogeni della farina (amilasi e proteasi) che scompongono gli amidi complessi in zuccheri semplici e le proteine in amminoacidi.',
        ],
      },
      {
        id: 'cosa-accade-a-4-gradi',
        heading: 'Cosa accade nel frigorifero a 4°C',
        paragraphs: [
          'A 4°C i saccaromiceti (lieviti) riducono drasticamente il loro metabolismo, entrando quasi in quiescenza. La produzione di anidride carbonica rallenta fino a quasi arrestarsi.',
          'Al contrario, gli enzimi idrolitici continuano a lavorare, seppure a ritmo ridotto. Questo divario temporale permette alla maturazione di raggiungere il livello ottimale senza che l’impasto sovralieviti.',
        ],
        callout: 'In un impasto ben maturato a freddo, la scomposizione enzimatica pre-digerisce il glutine, riducendo il senso di pesantezza post-pasto.',
      },
      {
        id: 'gestione-dello-staglio',
        heading: 'Staglio a freddo o a temperatura ambiente',
        paragraphs: [
          'Ci sono due scuole di pensiero: stagliare subito dopo l’impasto e mettere i panetti singoli in frigo (appretto a freddo), oppure mettere l’intera massa in frigo (puntata a freddo) e formare i panetti il giorno della cottura.',
          'La puntata a freddo in blocco garantisce una maturazione più omogenea e rende più facile calibrare l’apertura dei panetti prima del servizio.',
        ],
      },
      {
        id: 'cottura-e-digestione',
        heading: 'Impatto su zuccheri residui e colore in cottura',
        paragraphs: [
          'Un impasto lasciato maturare 24-48 ore conserva un equilibrio di zuccheri semplici che reagiscono durante la cottura tramite la reazione di Maillard.',
          'Il risultato è una crosta con maculatura pronunciata (leoparding), una consistenza friabile e un profumo profondo di grano tostato.',
        ],
      },
    ],
    relatedTools: [
      {slug: 'calcolo-orari-impasto-lievitazione-pizza', label: 'Pianificatore orari impasto', reason: 'Programma le ore in frigo e l’uscita per lo staglio.'},
      {slug: 'calcolo-lievito-pizza', label: 'Calcolatore lievito 24/48h', reason: 'Calibra il lievito su temperatura frigo e ambiente.'},
    ],
    faqs: [
      {
        q: 'Meglio far maturare in frigo tutta la massa o i singoli panetti?',
        a: 'La puntata in blocco (massa intera) garantisce una maturazione più uniforme e protegge dall’essiccazione; lo staglio a freddo 5–6 ore prima della cena permette poi una spinta regolare.',
      },
      {
        q: 'Quante ore può stare l’impasto in frigo a 4°C?',
        a: 'Con una farina W 260–290 l’ideale è 18–24 ore; con una W 320–360 si arriva senza problemi a 48–72 ore.',
      },
    ],
  },
  {
    slug: 'biga-vs-poolish-guida-completa',
    title: 'Biga contro Poolish: guida comparativa ed effetti sul cornicione',
    seoTitle: 'Biga vs Poolish Pizza: Differenze, Dosi e Quando Sceglierli',
    seoDescription: 'Confronto tecnico tra biga (45% acqua) e poolish (100% acqua): acidità acetica contro lattica, forza W richiesta ed effetti su cornicione e stesura.',
    subtitle: 'Preimpasto solido o liquido: aromi, acidità, elasticità e tenuta alla cottura a legna o elettrico.',
    quickAnswer: 'La biga è un preimpasto solido al 44–45% di acqua con l’1% di lievito fresco che genera acidità acetica: crea una maglia tenace perfetta per cornicioni a canotto croccanti. Il poolish è liquido al 100% (1:1 farina e acqua) con lo 0,1–0,5% di lievito: sviluppa acidità lattica che dona estensibilità immediata e mollica scioglievole.',
    date: '05 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '7 min',
    category: 'Preimpasti',
    tableOfContents: [
      {id: 'identita-dei-preimpasti', title: 'Identità e formule di base'},
      {id: 'differenze-strutturali', title: 'Differenze strutturali: idratazione e acidità'},
      {id: 'quando-usare-la-biga', title: 'Quando preferire la biga'},
      {id: 'quando-usare-il-poolish', title: 'Quando preferire il poolish'},
      {id: 'tabella-confronto', title: 'Matrice comparativa diretta'},
    ],
    sections: [
      {
        id: 'identita-dei-preimpasti',
        heading: 'Identità e formule di base',
        paragraphs: [
          'La biga tradizionale italiana è un preimpasto asciutto (44-50% di idratazione) con l’1% di lievito compresso sul peso della farina del preimpasto, fermentato tipicamente a 18°C per 16-24 ore.',
          'Il poolish è un preimpasto liquido al 100% di idratazione (stesso peso di farina e acqua) con dosi minime di lievito (dallo 0.1% al 1%), di origine polacca perfezionato in Francia.',
        ],
      },
      {
        id: 'differenze-strutturali',
        heading: 'Differenze strutturali: idratazione e acidità',
        paragraphs: [
          'La biga sviluppa prevalentemente acido acetico, che conferisce all’impasto una maglia glutinica tenace, resistente alla distensione e capace di un enorme sviluppo verticale in cottura.',
          'Il poolish sviluppa invece una maggiore acidità lattica, che rilassa il glutine rendendo l’impasto morbidissimo, estensibile e molto facile da stendere senza effetto molla.',
        ],
      },
      {
        id: 'quando-usare-la-biga',
        heading: 'Quando preferire la biga',
        paragraphs: [
          'La biga è imbattibile per la pizza contemporanea con cornicione a canotto, per la pizza in teglia e per pani con grandi caverne alveolari.',
          'Dona un cornicione leggero come una nuvola, ma croccante e asciutto all’esterno, con un profumo intenso e leggermente aromatico.',
        ],
      },
      {
        id: 'quando-usare-il-poolish',
        heading: 'Quando preferire il poolish',
        paragraphs: [
          'Il poolish è la scelta d’elezione per la pizza tonda classica, la pizza napoletana a ruota di carro e la pala romana che richiede estensibilità immediata.',
          'Garantisce una stesura rapida, una mollica fondente che non risulta mai gommosa e tempi di chiusura dell’impasto più rapidi rispetto alla biga.',
        ],
      },
      {
        id: 'tabella-confronto',
        heading: 'Matrice comparativa diretta',
        paragraphs: [
          'Usa il nostro calcolatore dedicato della biga o del poolish nella sezione Calcolatori per dosare acqua, lievito e rinfresco con esattezza matematica.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Matrice comparativa tra Biga e Poolish nella panificazione pizza',
      headers: ['Parametro', 'Biga Italiana', 'Poolish Liquido'],
      rows: [
        ['Idratazione prefermento', '44% – 45% (asciutto, sgranato)', '100% (pari farina e acqua)'],
        ['Lievito fresco sul prefermento', '1% (10 g / kg farina biga)', '0,1% – 0,5% (in base alle ore)'],
        ['Temperatura e ore', '16–18°C per 16–24 ore', '20–22°C per 6–16 ore'],
        ['Acidità dominante', 'Acetica (maglia tenace)', 'Lattica (maglia estensibile)'],
        ['Effetto in cottura', 'Spinta verticale, canotto arioso', 'Stesura rapida, morso fondente'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-biga-pizza', label: 'Calcolatore Biga Pizza', reason: 'Calcola biga 45%, rinfresco e acqua residua.'},
      {slug: 'calcolo-poolish-pizza', label: 'Calcolatore Poolish Pizza', reason: 'Calcola poolish 1:1 e chiusura dell’impasto.'},
    ],
    faqs: [
      {
        q: 'Qual è più facile da impastare a mano tra biga e poolish?',
        a: 'Il poolish: essendo liquido al 100%, si amalgama in un minuto con la restante farina senza richiedere un’impastatrice potente.',
      },
      {
        q: 'Quando il poolish è pronto per fare l’impasto finale?',
        a: 'Quando la superficie è coperta di bollicine e il centro inizia appena a formare una lieve concavità senza odore acido pungente.',
      },
    ],
  },
  {
    slug: 'temperatura-acqua-regola-del-55',
    title: 'La Regola del 55 e la temperatura dell’acqua negli impasti pizza',
    seoTitle: 'Temperatura Acqua Impasto Pizza e Regola del 55',
    seoDescription: 'Come calcolare la temperatura dell’acqua per chiudere l’impasto a 23–24°C con la formula dei tre fattori, attrito impastatrice e ghiaccio estivo.',
    subtitle: 'Come calcolare la temperatura dell’acqua per chiudere l’impasto a 23-24°C considerando farina e attrito meccanico.',
    quickAnswer: 'Per chiudere l’impasto tra 23°C e 24°C usa la formula dei tre fattori: Temperatura Acqua = (3 × Temperatura Target) − Temp. Ambiente − Temp. Farina − Attrito Impastatrice (circa 2°C a mano, 8–10°C in spirale). Nei mesi caldi, se il risultato scende sotto i 4°C, sostituisci parte dell’acqua con ghiaccio tritato.',
    date: '20 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Tecnica di impasto',
    tableOfContents: [
      {id: 'perche-temperatura-chiusura', title: 'Perché la temperatura finale dell’impasto decide la lievitazione'},
      {id: 'formula-dei-tre-fattori', title: 'La formula dei tre fattori e la Regola del 55'},
      {id: 'coefficienti-attrito', title: 'Calcolare l’attrito meccanico tra spirale, braccia tuffanti e mano'},
      {id: 'gestione-estiva-ghiaccio', title: 'Gestione estiva: quando e come usare il ghiaccio a scaglie'},
    ],
    sections: [
      {
        id: 'perche-temperatura-chiusura',
        heading: 'Perché la temperatura finale dell’impasto decide la lievitazione',
        paragraphs: [
          'Chiudere l’impasto alla corretta temperatura finale (compresa tra 23°C e 24°C per la pizza napoletana e classica) è il requisito primario per una fermentazione regolare e controllabile.',
          'Se l’impasto esce dalla macchina a 27°C o più, i lieviti iniziano a moltiplicarsi in modo frenetico prima ancora che la maglia glutinica possa distendersi, portando a panetti tenaci che si strappano in stesura e si colorano troppo presto in forno.',
        ],
        callout: 'La temperatura di chiusura ideale è 23-24°C: ogni grado in più dimezza i tempi di raddoppio e accelera l’acidificazione.',
      },
      {
        id: 'formula-dei-tre-fattori',
        heading: 'La formula dei tre fattori e la Regola del 55',
        paragraphs: [
          'La formula moderna per impasto diretto calcola la temperatura dell’acqua moltiplicando per 3 la temperatura finale desiderata, sottraendo poi la temperatura ambiente, la temperatura della farina e l’attrito della macchina.',
          'Ad esempio, se vuoi chiudere a 24°C (3 × 24 = 72), con temperatura ambiente di 22°C, farina a 20°C e attrito di 9°C, la temperatura dell’acqua deve essere: 72 − 22 − 20 − 9 = 21°C.',
        ],
      },
      {
        id: 'coefficienti-attrito',
        heading: 'Calcolare l’attrito meccanico tra spirale, braccia tuffanti e mano',
        paragraphs: [
          'L’attrito termico varia in base al tipo di movimento meccanico e alla velocità della macchina. Un impasto lavorato a mano genera circa 2°C di calore; un’impastatrice a spirale moderna genera tra gli 8°C e i 10°C su impasti di 15 minuti.',
          'Le braccia tuffanti lavorano a una velocità più moderata e ossigenano la massa generando solo 4-6°C di attrito, rendendosi ideali per grandi lievitati e impasti delicati ad alta idratazione.',
        ],
      },
      {
        id: 'gestione-estiva-ghiaccio',
        heading: 'Gestione estiva: quando e come usare il ghiaccio a scaglie',
        paragraphs: [
          'Quando la temperatura ambiente supera i 28°C e la farina in magazzino è a 26°C, l’applicazione della formula richiede acqua a temperature prossime a 0°C o negative.',
          'In questo caso è necessario sostituire una quota dell’acqua totale con ghiaccio tritato finemente. Un grammo di ghiaccio a 0°C sottrae circa 80 calorie di calore latente sciogliendosi nell’impasto.',
        ],
      },
    ],
    relatedTools: [
      {slug: 'calcolo-temperatura-acqua-impasto-pizza', label: 'Calcolatore temperatura acqua', reason: 'Inserisci farina, stanza e macchina per avere i °C esatti.'},
    ],
    faqs: [
      {
        q: 'Che temperatura deve avere l’impasto della pizza a fine lavorazione?',
        a: 'Idealmente tra 23°C e 24°C. Sopra i 26–27°C i lieviti accelerano prematuramente e il glutine inizia a perdere elasticità.',
      },
    ],
  },
  {
    slug: 'guida-pizza-in-teglia-alla-romana',
    title: 'Pizza in teglia alla romana: calcolo teglie, densità dell’impasto e cottura',
    seoTitle: 'Pizza in Teglia alla Romana: Dosi per 30×40 e Cottura',
    seoDescription: 'Formula esatta per pizza in teglia romana (Area × 0,55 g/cm²), idratazione all’80% con farina W340, bruciatura teglie in ferro blu e doppia cottura.',
    subtitle: 'Formule matematiche per teglie 30x40 e 40x60 cm con idratazione all’80% e teglie in ferro blu.',
    quickAnswer: 'Per calcolare l’impasto della pizza in teglia alla romana moltiplica la superficie della teglia in cm² per 0,55 g/cm² (spessore classico arioso) o 0,60 g/cm² (più alta e soffice): una teglia 30×40 cm richiede 660–720 g di impasto all’80% di idratazione, maturato 48 ore a 4°C e cotto a 250–280°C.',
    date: '19 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '7 min',
    category: 'Stili di pizza',
    tableOfContents: [
      {id: 'formula-densita-teglia', title: 'La formula della densità: coefficiente 0,55 contro 0,60'},
      {id: 'farine-idratazione-80', title: 'La gestione dell’idratazione all’80% con farina W350'},
      {id: 'trattamento-ferro-blu', title: 'Bruciatura e manutenzione delle teglie in ferro blu'},
      {id: 'tecnica-doppia-cottura', title: 'Cottura sul fondo e finitura per una croccantezza duratura'},
    ],
    sections: [
      {
        id: 'formula-densita-teglia',
        heading: 'La formula della densità: coefficiente 0,55 contro 0,60',
        paragraphs: [
          'Il calcolo dell’impasto per teglia alla romana parte dall’area della teglia calcolata in centimetri quadrati. Per una teglia standard 30x40 cm l’area è pari a 1200 cm².',
          'Moltiplicando l’area per 0,55 si ottiene un impasto di 660 grammi, ideale per una pizza in teglia leggera, sottile e ricca di grandi caverne alveolari. Moltiplicando per 0,60 si ottengono 720 grammi per una consistenza più alta e soffice.',
        ],
        callout: 'Formula rapida: Base (cm) × Altezza (cm) × 0,55 = grammi di impasto crudo da versare in teglia.',
      },
      {
        id: 'farine-idratazione-80',
        heading: 'La gestione dell’idratazione all’80% con farina W350',
        paragraphs: [
          'La pizza in teglia alla romana richiede un’idratazione tra il 75% e l’82%. Per trattenere questa quantità di liquido senza formare un impasto molle serve una farina di tipo 0 di elevata forza (W compreso tra 320 e 360).',
          'La lavorazione prevede una chiusura rapida a spirale, 3 serie di pieghe a tre a intervalli di 20 minuti e una maturazione in blocco a 4°C per almeno 48 ore.',
        ],
      },
      {
        id: 'trattamento-ferro-blu',
        heading: 'Bruciatura e manutenzione delle teglie in ferro blu',
        paragraphs: [
          'Le teglie in lamiera di ferro blu sono lo standard professionale per la pizza in teglia romana grazie alla loro conducibilità termica rapida che trasmette calore istantaneo al fondo dell’impasto.',
          'Prima dell’uso vanno bruciate in forno a 250°C spennellate con un velo sottilissimo di olio di semi di lino o girasole, creando una patina polimerizzata antiaderente naturale.',
        ],
      },
      {
        id: 'tecnica-doppia-cottura',
        heading: 'Cottura sul fondo e finitura per una croccantezza duratura',
        paragraphs: [
          'La cottura ideale avviene a 250-280°C. Si inforna la teglia posizionandola a contatto diretto con il fondo del forno per i primi 8-10 minuti, permettendo la spinta violenta del vapore che crea l’alveolatura.',
          'Successivamente si sposta la teglia a metà altezza per altri 4-6 minuti per asciugare l’umidità residua della mollica e dorare il condimento.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Grammature standard per teglie rettangolari in ferro blu',
      headers: ['Misura Teglia', 'Area (cm²)', 'Standard (0,55 g/cm²)', 'Alta e soffice (0,60 g/cm²)'],
      rows: [
        ['30 × 40 cm (forno di casa)', '1.200 cm²', '660 g impasto', '720 g impasto'],
        ['35 × 45 cm', '1.575 cm²', '866 g impasto', '945 g impasto'],
        ['40 × 60 cm (professionale)', '2.400 cm²', '1.320 g impasto', '1.440 g impasto'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-impasto-pizza-in-teglia', label: 'Calcolatore impasto in teglia', reason: 'Inserisci le misure della tua teglia in cm e ottieni farina e acqua.'},
    ],
    faqs: [
      {
        q: 'Perché cuocere la pizza in teglia prima sul fondo del forno?',
        a: 'Il contatto diretto con il piano basso trasmette calore immediato attraverso il ferro blu, generando la spinta di vapore verticale che apre gli alveoli prima che la crosta sigilli.',
      },
    ],
  },
  {
    slug: 'guida-forno-pizza-temperature-e-piani',
    title: 'Guida alle temperature del forno per pizza: legna, elettrico e pietra refrattaria',
    seoTitle: 'Temperature Forno Pizza: Legna, Elettrico, Biscotto e Acciaio',
    seoDescription: 'Finestre termiche e tempi di cottura per pizza napoletana, tonda e teglia: biscotto di Casapulla contro cordierite e piastra d’acciaio per forno di casa.',
    subtitle: 'Curva termica, reazione di Maillard, conducibilità della pietra e gestione del calore tra cielo e platea.',
    quickAnswer: 'La pizza napoletana cuoce a 430–485°C in 60–90 secondi su biscotto d’argilla; la tonda classica cuoce a 300–350°C in 3–5 minuti; la teglia alla romana a 250–280°C in 12–15 minuti. Nel forno di casa limitato a 250°C, una piastra in acciaio da 6–8 mm trasferisce il calore 18 volte più veloce della cordierite.',
    date: '17 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Cottura e forni',
    tableOfContents: [
      {id: 'curva-termica-stili', title: 'La curva termica ottimale per stile di pizza'},
      {id: 'biscotto-vs-refrattaria', title: 'Biscotto d’argilla contro mattone refrattario tradizionale'},
      {id: 'bilanciamento-cielo-platea', title: 'Bilanciamento termico tra resistenza superiore e inferiore'},
      {id: 'ottimizzare-forno-domestico', title: 'Come trasformare un forno da cucina in un forno per pizza'},
    ],
    sections: [
      {
        id: 'curva-termica-stili',
        heading: 'La curva termica ottimale per stile di pizza',
        paragraphs: [
          'Ogni stile di pizza possiede una finestra termica ideale: la pizza napoletana esige 430-480°C per cuocere in 60-90 secondi, preservando l’idratazione interna e mantenendo la morbidezza tipica a libretto.',
          'La pizza tonda classica cuoce a 320-350°C in 3 minuti per asciugare la pasta, mentre la teglia e la pala necessitano di 250-280°C per consentire ai gas di cuocere uniformemente una massa più spessa.',
        ],
        callout: 'Più alta è la temperatura di cottura, minore deve essere il tempo di permanenza per evitare di bruciare gli zuccheri di superficie.',
      },
      {
        id: 'biscotto-vs-refrattaria',
        heading: 'Biscotto d’argilla contro mattone refrattario tradizionale',
        paragraphs: [
          'Il mattone refrattario comune in cordierite ha un coefficiente di trasmissione termica molto alto: a temperature superiori a 400°C brucia in pochi secondi il fondo della pizza.',
          'Il biscotto di Sorrento o di Casapulla, realizzato con argille alluvionali e cotto a legna, possiede micro-porosità che rilasciano calore per conduzione in modo graduale, consentendo cotture a 480°C senza bruciature.',
        ],
      },
      {
        id: 'bilanciamento-cielo-platea',
        heading: 'Bilanciamento termico tra resistenza superiore e inferiore',
        paragraphs: [
          'Nei forni elettrici professionali la potenza è divisa tra cielo (resistenza superiore) e platea (resistenza inferiore). Il rapporto ottimale per la pizza tonda è generalmente 70% cielo e 30% platea.',
          'Un errore comune è impostare la platea troppo alta: la pietra accumula energia e non dissipa calore, mentre il cielo ha bisogno di calore radiante continuo per gonfiare il cornicione.',
        ],
      },
      {
        id: 'ottimizzare-forno-domestico',
        heading: 'Come trasformare un forno da cucina in un forno per pizza',
        paragraphs: [
          'Nei forni domestici limitati a 250°C, il trucco più efficace è impiegare una piastra d’acciaio spesso 6 o 8 mm invece della pietra refrattaria.',
          'L’acciaio conduce il calore con un’efficienza 18 volte superiore rispetto alla cordierite, regalando una spinta termica immediata che simula la cottura di un forno professionale.',
        ],
      },
    ],
    relatedTools: [
      {slug: 'temperatura-forno-pizza', label: 'Calcolatore temperatura forno', reason: 'Trova temperatura e minuti per il tuo tipo di forno.'},
    ],
  },
  {
    slug: 'impasto-pizza-forno-domestico-250-gradi',
    title: 'Impasto pizza per forno domestico a 250°C: idratazione, malto e cottura',
    seoTitle: 'Impasto Pizza Forno Domestico 250°C: Dosi e Trucchi Cottura',
    seoDescription: 'Come fare un impasto pizza perfetto nel forno di casa a 250°C: perché alzare l’idratazione al 66%, usare 2% olio EVO, piastra in acciaio e grill finale.',
    subtitle: 'Come calibrare acqua, zuccheri e piano di cottura per ottenere un cornicione dorato e mai gommoso nel forno di casa.',
    quickAnswer: 'Per evitare che la pizza nel forno di casa a 250°C diventi secca o gommosa nei 5–7 minuti di cottura, alza l’idratazione al 65–68%, aggiungi il 2% di olio extravergine (20 g/kg) e usa una piastra d’acciaio o pietra refrattaria preriscaldata 45 minuti sul ripiano più alto con grill finale.',
    date: '24 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '6 min',
    category: 'Cottura e forni',
    tableOfContents: [
      {id: 'sfida-forno-casa', title: 'Perché l’impasto da pizzeria fallisce a 250°C'},
      {id: 'idratazione-olio-malto', title: 'Idratazione, olio e malto diastasico nel forno elettrico'},
      {id: 'piastra-acciaio-grill', title: 'Piastra in acciaio e tecnica del grill combinato'},
      {id: 'tabella-dosi-casa', title: 'Dosi consigliate su 1 kg di farina'},
    ],
    sections: [
      {
        id: 'sfida-forno-casa',
        heading: 'Perché l’impasto da pizzeria fallisce a 250°C',
        paragraphs: [
          'Un disciplinare napoletano pensato per 480°C (60–90 secondi di cottura) ha idratazione intorno al 60–62% e zero grassi. Inserito in un forno domestico a 250°C, impiega 6–8 minuti a cuocere e disperde troppa acqua, trasformando il cornicione in una crosta secca o gommosa.',
          'Adattare la formula significa trattenere umidità in cottura e aiutare la caramellizzazione superficiale a temperature dimezzate.',
        ],
        callout: 'Nel forno di casa alza l’idratazione al 65–68% e aggiungi il 2% di olio extravergine d’oliva o l’1% di malto diastasico.',
      },
      {
        id: 'idratazione-olio-malto',
        heading: 'Idratazione, olio e malto diastasico nel forno elettrico',
        paragraphs: [
          'L’olio extravergine (20 g per kg di farina) lubrifica la maglia glutinica e rallenta la perdita d’umidità durante i minuti extra in camera. Un pizzico di malto diastasico (o 5–8 g di miele) reintegra gli zuccheri semplici per favorire la doratura anche senza fiamma viva.',
          'Preferisci farine di forza media (W 250–280) con maturazioni di 18–24 ore a 4°C per evitare che tutti gli zuccheri vengano consumati dai lieviti.',
        ],
      },
      {
        id: 'piastra-acciaio-grill',
        heading: 'Piastra in acciaio e tecnica del grill combinato',
        paragraphs: [
          'Posiziona una piastra in acciaio (6–8 mm) o pietra refrattaria sul ripiano più alto, a circa 8–10 cm dalla resistenza superiore, e preriscalda per almeno 45 minuti al massimo.',
          'Inforna prima il disco con il solo pomodoro per 3 minuti, poi estrai rapidamente, aggiungi il fiordilatte ben scolato e attiva il grill massimo per gli ultimi 2 minuti.',
        ],
      },
      {
        id: 'tabella-dosi-casa',
        heading: 'Dosi consigliate su 1 kg di farina',
        paragraphs: [
          'Per 6 panetti da 280 g: 1.000 g farina Tipo 0 (W 260–280), 660 g acqua (66%), 25 g sale (2,5%), 20 g olio EVO (2%), 2 g lievito fresco (per 20h frigo + 4h T.A.). Verifica subito le varianti nel nostro calcolatore di idratazione.',
        ],
      },
    ],
    relatedTools: [
      {slug: 'calcolo-idratazione-impasto-pizza', label: 'Calcolatore idratazione & olio', reason: 'Calcola le dosi al 66% con 2% olio EVO per forno domestico.'},
      {slug: 'temperatura-forno-pizza', label: 'Guida cottura forno di casa', reason: 'Verifica tempi esatti tra pietra refrattaria e piastra d’acciaio.'},
    ],
  },
  {
    slug: 'quanto-lievito-usare-impasto-pizza-24-ore',
    title: 'Quanto lievito usare per la pizza a 24 ore: tabella temperature e frigo',
    seoTitle: 'Quanto Lievito per Pizza 24 Ore: Dosi Ambiente e Frigo 4°C',
    seoDescription: 'Dosi esatte di lievito di birra fresco, secco e Li.Co.Li per 1 kg di farina su 24 ore: differenze tra 22°C ambiente, estate 28°C e maturazione in frigo.',
    subtitle: 'Guida al dosaggio preciso di lievito fresco, secco e lievito madre in base alla temperatura ambiente e alla sosta a 4°C.',
    quickAnswer: 'Per 1 kg di farina su 24 ore servono circa 0,8–1,2 g di lievito di birra fresco se lavori tutto a 20–22°C, oppure 2–2,5 g se fai 18–20 ore in frigorifero a 4°C più 4–6 ore di appretto. Se usi lievito secco attivo, dividi semplicemente la dose del fresco per 3.',
    date: '25 Novembre 2026',
    dateUpdated: '26 Novembre 2026',
    readTime: '5 min',
    category: 'Fermentazione',
    tableOfContents: [
      {id: 'regola-24-ore', title: 'Perché 24 ore non hanno una sola dose fissa'},
      {id: 'ambiente-vs-frigo', title: '24 ore a temperatura ambiente contro 24 ore con frigo'},
      {id: 'estate-inverno', title: 'Come correggere il lievito tra estate (28°C) e inverno (18°C)'},
      {id: 'conversione-fresco-secco', title: 'Tabella di conversione fresco, secco e Li.Co.Li'},
    ],
    sections: [
      {
        id: 'regola-24-ore',
        heading: 'Perché 24 ore non hanno una sola dose fissa',
        paragraphs: [
          'La velocità di moltiplicazione dei lieviti (Saccharomyces cerevisiae) segue una curva esponenziale legata alla temperatura: ogni aumento di circa 8–10°C raddoppia l’attività fermentativa.',
          'Dosare a occhio "un cubetto da 25 g per 1 kg di farina" è l’errore principale degli impasti casalinghi: su 24 ore porta a sovralievitazione acida, collasso del glutine e sapore sgradevole.',
        ],
        callout: 'Su 1 kg di farina per 24 ore servono tra 0,8 g (a 22°C continui) e 2–2,5 g (con 18–20 ore in frigo a 4°C).',
      },
      {
        id: 'ambiente-vs-frigo',
        heading: '24 ore a temperatura ambiente contro 24 ore con frigo',
        paragraphs: [
          'Se gestisci tutte le 24 ore a 20°C fuori frigo, ti occorre pochissimo lievito fresco (circa 0,8–1 g su 1 kg di farina) e una farina con forza W 280–300.',
          'Se invece utilizzi la maturazione mista (18–20 ore a 4°C in frigorifero seguite da 4–6 ore di appretto a 22°C), il freddo quasi blocca la spinta dei lieviti: conviene salire a 2–2,5 g di lievito fresco per avere panetti ben sviluppati al momento dello staglio.',
        ],
      },
      {
        id: 'estate-inverno',
        heading: 'Come correggere il lievito tra estate (28°C) e inverno (18°C)',
        paragraphs: [
          'In estate con cucina a 27–28°C riduci il lievito del 40–50% e usa acqua fredda di frigorifero per chiudere l’impasto a 23–24°C. In inverno sotto i 19°C puoi aumentarlo del 25–30% o allungare l’appretto finale.',
          'Usa il nostro calcolatore di lievitazione e il pianificatore orari a ritroso per adattare automaticamente grammi e tempi alla tua stanza.',
        ],
      },
      {
        id: 'conversione-fresco-secco',
        heading: 'Tabella di conversione fresco, secco e Li.Co.Li',
        paragraphs: [
          'Quando la dose di lievito fresco scende sotto 1 g, una normale bilancia da cucina fatica a misurarlo: passa al lievito secco attivo (rapporto 1:3, quindi 0,33 g per 1 g fresco) oppure sciogli 2 g di fresco in 100 ml d’acqua usando esattamente 50 ml della soluzione.',
        ],
      },
    ],
    comparisonTable: {
      caption: 'Dosi indicative su 1 kg di farina per 24 ore totali',
      headers: ['Scenario (24 ore)', 'Lievito fresco', 'Lievito secco attivo', 'Farina consigliata'],
      rows: [
        ['24h a temperatura ambiente (20–22°C)', '0,8 – 1,2 g', '0,3 – 0,4 g', 'W 270 – 300'],
        ['18h frigo (4°C) + 6h appretto (22°C)', '2,0 – 2,5 g', '0,7 – 0,8 g', 'W 260 – 290'],
        ['Estate (27–28°C) con 18h frigo', '1,0 – 1,5 g', '0,35 – 0,5 g', 'W 280 – 310'],
      ],
    },
    relatedTools: [
      {slug: 'calcolo-lievito-pizza', label: 'Calcolatore lievito pizza', reason: 'Inserisci temperatura della tua stanza e ore di frigo.'},
      {slug: 'convertitore-lievito-pizza', label: 'Convertitore fresco ↔ secco', reason: 'Converti al grammo tra fresco, secco e madre.'},
    ],
  },
];

export const blogArticles: BlogArticle[] = [...baseBlogArticles, ...extraBlogArticles];

const italianMonths: Record<string, string> = {
  gennaio: '01',
  febbraio: '02',
  marzo: '03',
  aprile: '04',
  maggio: '05',
  giugno: '06',
  luglio: '07',
  agosto: '08',
  settembre: '09',
  ottobre: '10',
  novembre: '11',
  dicembre: '12',
};

export function parseBlogDate(dateStr: string): number {
  try {
    const parts = dateStr.trim().split(/\s+/);
    if (parts.length >= 3) {
      const day = parts[0].padStart(2, '0');
      const month = italianMonths[parts[1].toLowerCase()] || '01';
      const year = parts[2];
      return new Date(`${year}-${month}-${day}T00:00:00Z`).getTime();
    }
  } catch {}
  return 0;
}

/**
 * Returns articles sorted so newly published articles are always at position #1.
 */
export function getSortedBlogArticles(): BlogArticle[] {
  return [...blogArticles].sort((a, b) => {
    const timeA = parseBlogDate(a.date);
    const timeB = parseBlogDate(b.date);
    if (timeB !== timeA) return timeB - timeA;
    return blogArticles.indexOf(b) - blogArticles.indexOf(a);
  });
}
