export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  tableOfContents: {id: string; title: string}[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    callout?: string;
  }[];
  hasTable?: boolean;
}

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

export const blogArticles: BlogArticle[] = [
  {
    slug: 'guida-idratazioni-alte-oltre-75',
    title: 'Come gestire impasti ad alta idratazione oltre il 75%',
    subtitle: 'Tecnica di incordatura a spirale, laminazione sul banco e pieghe di rinforzo a tre intervalli.',
    date: '18 Novembre 2026',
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
    hasTable: true,
  },
  {
    slug: 'maturazione-in-frigorifero-4-gradi',
    title: 'La maturazione a 4°C: differenze enzimatiche e tempi',
    subtitle: 'Perché la fermentazione e la maturazione viaggiano a velocità differenti al freddo.',
    date: '12 Novembre 2026',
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
  },
  {
    slug: 'biga-vs-poolish-guida-completa',
    title: 'Biga contro Poolish: guida comparativa ed effetti sul cornicione',
    subtitle: 'Preimpasto solido o liquido: aromi, acidità, elasticità e tenuta alla cottura a legna o elettrico.',
    date: '05 Novembre 2026',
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
  },
  {
    slug: 'temperatura-acqua-regola-del-55',
    title: 'La Regola del 55 e la temperatura dell’acqua negli impasti pizza',
    subtitle: 'Come calcolare la temperatura dell’acqua per chiudere l’impasto a 23-24°C considerando farina e attrito meccanico.',
    date: '20 Novembre 2026',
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
  },
  {
    slug: 'guida-pizza-in-teglia-alla-romana',
    title: 'Pizza in teglia alla romana: calcolo teglie, densità dell’impasto e cottura',
    subtitle: 'Formule matematiche per teglie 30x40 e 40x60 cm con idratazione all’80% e teglie in ferro blu.',
    date: '19 Novembre 2026',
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
  },
  {
    slug: 'guida-forno-pizza-temperature-e-piani',
    title: 'Guida alle temperature del forno per pizza: legna, elettrico e pietra refrattaria',
    subtitle: 'Curva termica, reazione di Maillard, conducibilità della pietra e gestione del calore tra cielo e platea.',
    date: '17 Novembre 2026',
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
  },
];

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
