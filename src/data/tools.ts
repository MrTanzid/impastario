export type Field = {
  key: string;
  label: string;
  type?: 'number' | 'select' | 'text' | 'datetime-local';
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  initial?: string | number;
};

export type FAQ = {
  q: string;
  a: string;
};

export type ToolPreset = {
  label: string;
  values: Record<string, string | number>;
};

export type Tool = {
  id: string;
  slug: string;
  name: string;
  seoTitle?: string;
  seoDescription?: string;
  short: string;
  category: string;
  keywords: string;
  intro: string;
  formula: string;
  fields: Field[];
  presets?: ToolPreset[];
  relatedToolIds?: string[];
  aeoCapsule: string;
  bakerTips: string[];
  faqs: FAQ[];
  relatedBlogSlug: string;
  isNew?: boolean;
  dateAdded?: string;
  order?: number;
};

const n = (
  key: string,
  label: string,
  unit = 'g',
  initial = 0,
  min = 0,
  max = 100000,
  step = 1
): Field => ({key, label, unit, initial, min, max, step});

const sel = (
  key: string,
  label: string,
  options: string[],
  initial = options[0]
): Field => ({key, label, type: 'select', options, initial});

export const tools: Tool[] = [
  {
    id: 'peso-panetto',
    slug: 'calcolo-peso-panetto-pizza',
    name: 'Peso panetto',
    seoTitle: 'Calcolo Peso Panetto Pizza: Grammatura per Stile e Diametro',
    seoDescription: 'Calcola il peso esatto del panetto per pizza napoletana, romana, tonda classica o in pala in base a diametro, spessore e idratazione.',
    short: 'Trova il peso indicativo dell’impasto per ogni pizza.',
    category: 'Impasto',
    keywords: 'peso panetto pizza grammatura diametro napoletana romana pala',
    intro: 'Stima il peso del panetto in base al diametro, allo stile e allo spessore desiderato.',
    formula: 'Superficie = π × (diametro / 2)². Il coefficiente cambia per stile e spessore; il peso proposto è un punto di partenza regolabile.',
    aeoCapsule: 'Il peso standard del panetto per pizza napoletana da 30-32 cm è tra 260g e 280g. Per la pizza romana al piatto scrocchiarella si usano 160-180g, mentre per la tonda classica da pizzeria il peso medio è 220-250g. Per le teglie rettangolari il peso si calcola moltiplicando l’area in cm² per il coefficiente di densità.',
    bakerTips: [
      'Per la pizza contemporanea con cornicione pronunciato mantieni 270-280g per 30cm di diametro.',
      'Se l’idratazione supera il 70%, aumenta il panetto di 15-20g per compensare l’evaporazione rapida in cottura.',
      'Formatura e staglio devono dare tensione alla superficie senza strappare la maglia glutinica.'
    ],
    faqs: [
      {
        q: 'Quanto deve pesare un panetto per pizza da 32 cm?',
        a: 'Per una pizza napoletana da 32 cm il peso ideale è tra 260 e 280 grammi, mentre per una pizza classica sottile bastano 220-240 grammi.'
      },
      {
        q: 'Come varia il peso del panetto con l’idratazione?',
        a: 'Impasti più idratati (70-75%) contengono più acqua libera che evapora violentemente nei forni ad alta temperatura; per ottenere la medesima struttura finale si consiglia di salire di 10-20 grammi.'
      },
      {
        q: 'Qual è il peso corretto per la pizza in teglia alla romana?',
        a: 'Per la teglia alla romana si moltiplica l’area della teglia per 0,55-0,60. Ad esempio per una teglia 30x40 cm (1200 cm²) servono circa 660 grammi di impasto.'
      }
    ],
    relatedBlogSlug: 'guida-pizza-in-teglia-alla-romana',
    relatedToolIds: ['idratazione', 'diametro', 'teglia'],
    presets: [
      {label: 'Napoletana 30 cm', values: {diametro: 30, stile: 'Napoletana', panetti: 4, idratazione: 68}},
      {label: 'Romana sottile 32 cm', values: {diametro: 32, stile: 'Romana', panetti: 4, idratazione: 58}},
      {label: 'Tonda classica 31 cm', values: {diametro: 31, stile: 'Tonda classica', panetti: 6, idratazione: 62}},
    ],
    fields: [
      n('diametro', 'Diametro pizza', 'cm', 30, 10, 60, 0.5),
      sel('stile', 'Stile', ['Napoletana', 'Romana', 'Tonda classica', 'Pizza in pala', 'Pizza in teglia'], 'Napoletana'),
      n('panetti', 'Numero di pizze', 'pz', 4, 1, 100, 1),
      n('idratazione', 'Idratazione', '%', 65, 40, 100, 1),
    ],
  },
  {
    id: 'lievitazione',
    slug: 'calcolo-lievito-pizza',
    name: 'Lievitazione',
    seoTitle: 'Calcolo Lievito Pizza: Dosi per 24h, Frigo e Temperatura',
    seoDescription: 'Calcola quanto lievito di birra fresco, secco o lievito madre usare per la pizza in base a ore di lievitazione, temperatura ambiente e frigo a 4°C.',
    short: 'Pianifica una dose iniziale di lievito e le fasi di fermentazione.',
    category: 'Lievitazione',
    keywords: 'calcolo lievito pizza quanto lievito 1 kg farina 24 ore frigo temperatura',
    intro: 'Una stima orientativa per organizzare l’impasto in base a tempo e temperatura.',
    formula: 'Dose fresca di partenza: 0,08% farina per 24 ore a 20 °C, corretta in modo semplificato per temperatura media e durata. Non predice la fermentazione reale.',
    aeoCapsule: 'La quantità ottimale di lievito di birra fresco per la pizza si attesta tra 0,8g e 2g per ogni chilo di farina su 24 ore di maturazione a 18-20°C. Con maturazioni prolungate a 4°C in frigorifero (48-72 ore), l’attività fermentativa rallenta permettendo la scomposizione enzimatica degli amidi senza sovralievitazione.',
    bakerTips: [
      'Usa sempre acqua fredda se impasti in estate per evitare che l’impasto chiuda oltre i 25°C.',
      'Dividi la maturazione in puntata (massa intera) e appretto (panetti singoli formati).',
      'Se usi lievito secco attivo, ricordati che il suo potere lievitante è circa tre volte superiore a parità di peso.'
    ],
    faqs: [
      {
        q: 'Quanto lievito di birra serve per 1 kg di farina?',
        a: 'Per una lievitazione di 24 ore a temperatura ambiente servono solo 1-1,5 grammi di lievito fresco. Per maturazioni veloci in 6-8 ore ne servono circa 3-5 grammi.'
      },
      {
        q: 'Qual è la differenza tra fermentazione e maturazione?',
        a: 'La fermentazione è la moltiplicazione dei lieviti con produzione di gas ed etanolo; la maturazione è la scissione enzimatica di zuccheri e proteine operata da amilasi e proteasi.'
      },
      {
        q: 'Come convertire il lievito fresco in secco?',
        a: 'Dividi il peso del lievito fresco per 3. Ad esempio 3 grammi di lievito fresco corrispondono a 1 grammo di lievito secco attivo o disidratato.'
      }
    ],
    relatedBlogSlug: 'maturazione-in-frigorifero-4-gradi',
    relatedToolIds: ['pianificatore-orari', 'convertitore-lievito', 'idratazione'],
    presets: [
      {label: '24h Frigo + T.A.', values: {farina: 1000, ore: 24, ambiente: 22, frigo: 4, idratazione: 68, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '48h Frigo Teglia', values: {farina: 1000, ore: 48, ambiente: 22, frigo: 4, idratazione: 80, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '12h Diretto T.A.', values: {farina: 1000, ore: 12, ambiente: 22, frigo: 4, idratazione: 62, lievito: 'Secco attivo', metodo: 'A temperatura ambiente'}},
    ],
    fields: [
      n('farina', 'Farina', 'g', 1000, 1),
      n('ore', 'Durata totale', 'ore', 24, 1, 96, 0.5),
      n('ambiente', 'Temperatura ambiente', '°C', 22, 5, 40, 0.5),
      n('frigo', 'Temperatura frigorifero', '°C', 4, 0, 12, 0.5),
      n('idratazione', 'Idratazione', '%', 65, 40, 100, 1),
      sel('lievito', 'Tipo di lievito', ['Fresco', 'Secco attivo', 'Istantaneo', 'Lievito madre']),
      sel('metodo', 'Metodo', ['A temperatura ambiente', 'Frigo + ambiente']),
    ],
  },
  {
    id: 'idratazione',
    slug: 'calcolo-idratazione-impasto-pizza',
    name: 'Idratazione impasto',
    seoTitle: 'Calcolo Idratazione Impasto Pizza & Percentuale Panettiere',
    seoDescription: 'Calcola la percentuale esatta di acqua, sale, lievito e olio sulla farina con il metodo Baker’s Math per pizza napoletana, teglia e tonda.',
    short: 'Calcola idratazione, ingredienti e peso totale dell’impasto.',
    category: 'Impasto',
    keywords: 'calcolo idratazione pizza percentuale panettiere bakers math acqua farina',
    intro: 'Calcola la percentuale d’acqua rispetto alla farina e scala gli ingredienti.',
    formula: 'Idratazione = acqua ÷ farina × 100. Peso totale = farina + acqua + sale + lievito. Le percentuali obiettivo consentono di stimare le dosi.',
    aeoCapsule: 'L’idratazione della pizza indica il rapporto percentuale tra il peso dell’acqua e il peso della farina secondo la Baker’s Percentage. Per la pizza napoletana classica l’idratazione consigliata è del 60-65%, per la contemporanea del 65-72%, e per la teglia romana ad alta idratazione sale al 75-85%.',
    bakerTips: [
      'Non superare il 65% di idratazione se usi farine deboli con W inferiore a 240.',
      'Aggiungi il 60% dell’acqua all’inizio e versa la quota rimanente solo a maglia glutinica formata.',
      'Il sale va inserito verso la fine dell’impasto per non disidratare precocemente il glutine.'
    ],
    faqs: [
      {
        q: 'Cos’è la Baker’s Percentage nell’impasto pizza?',
        a: 'È la notazione universale dei panificatori in cui il peso totale della farina rappresenta sempre il 100%, e tutti gli altri ingredienti (acqua, sale, lievito, olio) sono espressi come percentuale rispetto alla farina.'
      },
      {
        q: 'Quale idratazione scegliere per il forno domestico?',
        a: 'Nel forno di casa a 250-280°C l’idratazione consigliata per pizze tonde è 62-67%. L’acqua in più protegge l’impasto dall’asciugarsi nei 5-8 minuti di cottura necessari.'
      },
      {
        q: 'Come si calcola la quantità di acqua necessaria?',
        a: 'Moltiplica il peso della farina per la percentuale desiderata diviso 100. Ad esempio per 1000g di farina al 68% d’idratazione servono 680g d’acqua.'
      }
    ],
    relatedBlogSlug: 'guida-idratazioni-alte-oltre-75',
    relatedToolIds: ['peso-panetto', 'lievitazione', 'temperatura-acqua'],
    presets: [
      {label: 'Napoletana 65%', values: {farina: 1000, acqua: 650, target: 65, salePct: 2.5, lievitoPct: 0.2}},
      {label: 'Contemporanea 70%', values: {farina: 1000, acqua: 700, target: 70, salePct: 2.8, lievitoPct: 0.2}},
      {label: 'Teglia Romana 80%', values: {farina: 1000, acqua: 800, target: 80, salePct: 2.5, lievitoPct: 0.5}},
    ],
    fields: [
      n('farina', 'Farina', 'g', 1000, 1),
      n('acqua', 'Acqua usata', 'g', 700),
      n('target', 'Idratazione desiderata', '%', 70, 0, 100, 1),
      n('salePct', 'Sale sulla farina', '%', 2.5, 0, 10, 0.1),
      n('lievitoPct', 'Lievito sulla farina', '%', 0.3, 0, 10, 0.1),
      n('olioPct', 'Olio EVO sulla farina', '%', 0, 0, 15, 0.5),
    ],
  },
  {
    id: 'teglia',
    slug: 'calcolo-impasto-pizza-in-teglia',
    name: 'Impasto per teglia',
    seoTitle: 'Calcolo Impasto Pizza in Teglia: Dosi per 30×40 e 40×60 cm',
    seoDescription: 'Calcola i grammi esatti di impasto, farina, acqua e sale per pizza in teglia alla romana in base a dimensioni della teglia e densità.',
    short: 'Scala la quantità d’impasto sulla superficie della teglia.',
    category: 'Impasto',
    keywords: 'calcolo impasto pizza in teglia teglia romana 30x40 40x60 densita ferro blu',
    intro: 'Inserisci misure, densità desiderata e numero di teglie per stimare la massa necessaria.',
    formula: 'Area = lunghezza × larghezza. Impasto = area × densità selezionata.',
    aeoCapsule: 'Il calcolo dell’impasto per la pizza in teglia alla romana si basa sul coefficiente d’area: superficie della teglia (lunghezza × larghezza in cm) diviso 2 o moltiplicato per 0,55 per spessore standard, oppure per 0,60 per spessore alto e soffice. Per una teglia 30x40 cm occorrono 660-720 grammi di impasto.',
    bakerTips: [
      'Usa teglie in ferro blu trattate o alluminato per garantire una conduzione termica perfetta sul fondo.',
      'L’idratazione ideale per la teglia alla romana varia tra il 75% e l’80% con farina di forza W320-350.',
      'Fai riposare la stesura in teglia per 15-20 minuti prima di condire e infornare per evitare restringimenti.'
    ],
    faqs: [
      {
        q: 'Qual è la formula esatta per la pizza in teglia?',
        a: 'La formula classica è (Base × Altezza in cm) × 0,55 per una teglia romana ariosa e croccante, oppure (Base × Altezza) × 0,60 per una teglia più spessa e morbida.'
      },
      {
        q: 'A che temperatura va cotta la pizza in teglia?',
        a: 'La teglia alla romana richiede 250-280°C. Si posiziona inizialmente la teglia a contatto diretto con il fondo del forno per 8-10 minuti, poi si sposta a metà altezza per completare la doratura.'
      },
      {
        q: 'Che farina serve per la teglia con idratazione all’80%?',
        a: 'Serve una farina Tipo 0 di forza elevata (W 320-360) con proteine pari al 13-14%, capace di trattenere l’acqua nei due giorni di maturazione a freddo.'
      }
    ],
    relatedBlogSlug: 'guida-pizza-in-teglia-alla-romana',
    relatedToolIds: ['idratazione', 'lievitazione', 'forno'],
    presets: [
      {label: 'Teglia 30×40 (0,55)', values: {lunghezza: 30, larghezza: 40, densita: 0.55, teglie: 1, idratazione: 80}},
      {label: 'Teglia 40×60 (0,55)', values: {lunghezza: 40, larghezza: 60, densita: 0.55, teglie: 1, idratazione: 80}},
      {label: 'Alta & Soffice (0,60)', values: {lunghezza: 30, larghezza: 40, densita: 0.6, teglie: 2, idratazione: 78}},
    ],
    fields: [
      n('lunghezza', 'Lunghezza', 'cm', 30, 1, 150, 0.5),
      n('larghezza', 'Larghezza', 'cm', 40, 1, 150, 0.5),
      n('densita', 'Densità impasto', 'g/cm²', 0.55, 0.2, 1.5, 0.05),
      n('teglie', 'Numero di teglie', 'pz', 1, 1, 30, 1),
      n('idratazione', 'Idratazione', '%', 80, 40, 100, 1),
    ],
  },
  {
    id: 'forno',
    slug: 'temperatura-forno-pizza',
    name: 'Temperatura forno',
    seoTitle: 'Temperatura Forno Pizza: Tempi per Legna, Elettrico e Casa',
    seoDescription: 'Scopri temperatura e minuti di cottura ideali per pizza napoletana, teglia e tonda in forno a legna, elettrico professionale o domestico.',
    short: 'Confronta intervalli indicativi per stile e tipo di forno.',
    category: 'Forno',
    keywords: 'temperatura forno pizza legna elettrico domestico pietra refrattaria acciaio',
    intro: 'Un riferimento da adattare alla pietra, alla potenza del forno e allo spessore.',
    formula: 'Le fasce combinano stile e tipo di forno come punto di partenza; verifica sempre il comportamento del tuo forno.',
    aeoCapsule: 'La temperatura del forno determina tempi, reazione di Maillard ed espansione dei gas. La pizza napoletana cuoce a 430-480°C in 60-90 secondi su platea in biscotto di Sorrento. La pizza tonda classica cuoce a 320-360°C in 3-4 minuti, mentre la teglia e la pala richiedono 250-280°C per 10-14 minuti.',
    bakerTips: [
      'Nei forni domestici usa una pietra refrattaria o una piastra d’acciaio preriscaldata per almeno 45 minuti alla massima temperatura.',
      'Il biscotto d’argilla rilascia calore più dolcemente rispetto al mattone refrattario, evitando di bruciare il fondo oltre i 400°C.',
      'Non aprire lo sportello del forno nei primi 3 minuti di cottura per non disperdere la camera termica.'
    ],
    faqs: [
      {
        q: 'Come cuocere la pizza napoletana nel forno di casa?',
        a: 'Preriscalda la pietra refrattaria posizionata sul ripiano più alto vicino alla resistenza grill per 45 minuti a 250-275°C, inforna attivando il grill alla massima potenza.'
      },
      {
        q: 'Perché il fondo della pizza brucia prima del cornicione?',
        a: 'Succede quando la pietra o la platea accumula troppo calore rispetto al cielo della camera, oppure quando la pietra conduce il calore troppo in fretta (meglio usare argilla o biscotto a temperature sopra i 400°C).'
      },
      {
        q: 'Qual è il piano di cottura più efficiente per il forno domestico?',
        a: 'La piastra in acciaio da 6-8 mm (baking steel) ha una conducibilità termica 18 volte superiore alla pietra refrattaria, dimezzando i tempi di cottura a parità di temperatura.'
      }
    ],
    relatedBlogSlug: 'guida-forno-pizza-temperature-e-piani',
    fields: [
      sel('stile', 'Stile pizza', ['Napoletana', 'Romana', 'In teglia', 'Tonda classica']),
      sel('forno', 'Tipo di forno', ['Legna', 'Gas', 'Elettrico professionale', 'Domestico', 'Forno pizza dedicato']),
      n('spessore', 'Spessore impasto', 'mm', 5, 1, 40, 1),
      sel('piano', 'Superficie', ['Pietra', 'Acciaio', 'Teglia']),
    ],
  },
  {
    id: 'farine',
    slug: 'calcolo-miscela-farine-pizza',
    name: 'Miscela farine',
    seoTitle: 'Calcolo Forza W Miscela Farine: Taglio con Manitoba e Tipo 00',
    seoDescription: 'Calcola la forza W media ponderata e le percentuali quando misceli due farine diverse (es. Tipo 00 debole e Manitoba forte) per la pizza.',
    short: 'Calcola percentuali e forza W media ponderata della miscela.',
    category: 'Farine',
    keywords: 'calcolo forza w farine miscela manitoba taglio farina pizza',
    intro: 'Aggiungi le farine per ottenere pesi, percentuali e una media ponderata della forza W.',
    formula: 'W media = Σ(peso × W) ÷ peso totale. La media non descrive da sola assorbimento, elasticità o qualità della miscela.',
    aeoCapsule: 'La forza W media ponderata di una miscela di farine si calcola moltiplicando il peso di ogni farina per il rispettivo indice W e dividendo la somma per il peso totale. Miscelando 700g di farina W280 con 300g di farina W180 si ottiene una miscela equilibrata a W250 perfetta per fermentazioni di 18-24 ore.',
    bakerTips: [
      'Miscela sempre polveri asciutte prima di versare l’acqua per evitare zone con diverso assorbimento.',
      'Non confondere il W con il contenuto proteico totale: solo le proteine gliadina e glutenina creano glutine.',
      'Tagliare farine Manitoba forti con farine di grani antichi dona profumi intensi senza perdere tenuta.'
    ],
    faqs: [
      {
        q: 'Come si calcola il W di due farine miscelate?',
        a: 'Si applica la media ponderata: (Peso1 × W1 + Peso2 × W2) diviso il peso totale. Con 600g W350 e 400g W200, il risultato è (210000 + 80000)/1000 = W290.'
      },
      {
        q: 'Cosa indica l’indice W sulla confezione della farina?',
        a: 'Il valore W misura la capacità della farina di trattenere gas ed acqua, determinato con l’alveografo di Chopin. Sotto W200 la farina è debole; sopra W300 è di forza.'
      },
      {
        q: 'Quale rapporto P/L deve avere la farina per pizza?',
        a: 'Il rapporto P/L (tenacità/estensibilità) ideale per la pizza è compreso tra 0,50 e 0,65, garantendo stesura agevole senza che il disco si ritiri o si strappi.'
      }
    ],
    relatedBlogSlug: 'guida-idratazioni-alte-oltre-75',
    fields: [
      n('peso1', 'Farina 1 · peso', 'g', 700, 1),
      n('w1', 'Farina 1 · W', 'W', 280, 1, 500, 1),
      n('peso2', 'Farina 2 · peso', 'g', 300, 0),
      n('w2', 'Farina 2 · W', 'W', 180, 1, 500, 1),
    ],
  },
  {
    id: 'biga',
    slug: 'calcolo-biga-pizza',
    name: 'Calcolo biga',
    seoTitle: 'Calcolatore Biga Pizza: Dosi Prefermento 45% e Rinfresco Finale',
    seoDescription: 'Calcola farina, acqua al 45%, lievito e dosi di rinfresco finale per preparare la biga al 40%, 50% o 100% per pizza contemporanea.',
    short: 'Calcola la quota di farina e acqua per una biga.',
    category: 'Lievitazione',
    keywords: 'calcolatore biga pizza biga 100 prefermento acqua lievito rinfresco',
    intro: 'Imposta la quota di farina in biga, la sua idratazione e la dose di lievito.',
    formula: 'Farina biga = farina totale × percentuale. Acqua biga = farina biga × idratazione. I valori di fermentazione sono indicativi.',
    aeoCapsule: 'La biga è un preimpasto asciutto tipico italiano al 44-50% di idratazione con l’1% di lievito fresco calcolato sul peso della farina del prefermento. Viene lasciata maturare a 16-18°C per 16-24 ore, sviluppando acido acetico che dona tenacità, alveoli cavernosi e un cornicione esplosivo e friabile.',
    bakerTips: [
      'Non impastare a fondo la biga: la farina deve essere solo bagnata e presentarsi grezza e sgranata.',
      'La temperatura ottimale di chiusura della biga deve essere compresa rigorosamente tra 18°C e 20°C.',
      'Nel rinfresco finale inserisci prima la biga a pezzi con poca acqua per scioglierla, poi aggiungi il resto.'
    ],
    faqs: [
      {
        q: 'Che idratazione deve avere la biga classica?',
        a: 'La biga classica prevede un’idratazione rigida compresa tra il 44% e il 45% (ad esempio 1000g di farina di forza, 450g di acqua e 10g di lievito fresco).'
      },
      {
        q: 'Perché la biga non va impastata fino a lisciarla?',
        a: 'L’eccesso di lavorazione crea subito glutine fitto e compatto che surriscalda il prefermento, impedendo ai lieviti di respirare correttamente durante le 18 ore di fermentazione lenta.'
      },
      {
        q: 'Quale farina scegliere per preparare la biga?',
        a: 'Serve una farina con W superiore a 320 e P/L intorno a 0,60, resistente all’acidificazione acetica prolungata senza cedere enzimaticamente.'
      }
    ],
    relatedBlogSlug: 'biga-vs-poolish-guida-completa',
    relatedToolIds: ['poolish', 'farine', 'temperatura-acqua'],
    presets: [
      {label: 'Biga 100% (70% hyd)', values: {farina: 1000, percentuale: 100, idratazione: 45, lievito: 1, ore: 18, temperatura: 18, idratazioneFinale: 70}},
      {label: 'Biga 50% (68% hyd)', values: {farina: 1000, percentuale: 50, idratazione: 45, lievito: 0.8, ore: 18, temperatura: 18, idratazioneFinale: 68}},
    ],
    fields: [
      n('farina', 'Farina totale', 'g', 1000, 1),
      n('percentuale', 'Farina in biga', '%', 40, 1, 100, 1),
      n('idratazione', 'Idratazione biga', '%', 45, 35, 60, 1),
      n('idratazioneFinale', 'Idratazione finale impasto', '%', 68, 50, 90, 1),
      n('lievito', 'Lievito sulla farina biga', '%', 1, 0, 5, 0.1),
      n('ore', 'Ore di fermentazione', 'h', 18, 1, 48, 0.5),
      n('temperatura', 'Temperatura', '°C', 18, 5, 30, 0.5),
    ],
  },
  {
    id: 'poolish',
    slug: 'calcolo-poolish-pizza',
    name: 'Calcolo poolish',
    seoTitle: 'Calcolatore Poolish Pizza: Dosi Prefermento Liquido 100% e Chiusura',
    seoDescription: 'Calcola farina e acqua 1:1 del poolish liquido, percentuale di lievito e acqua residua per chiudere l’impasto alla tua idratazione target.',
    short: 'Scala poolish e impasto finale con idratazione configurabile.',
    category: 'Lievitazione',
    keywords: 'calcolatore poolish pizza prefermento liquido 100 acido lattico estensibilita',
    intro: 'Calcola farina, acqua e lievito del poolish e ciò che resta per l’impasto.',
    formula: 'Quota di farina nel poolish = farina totale × percentuale. L’acqua segue l’idratazione scelta.',
    aeoCapsule: 'Il poolish è un prefermento liquido ottenuto miscelando farina e acqua in parti uguali (idratazione al 100%) con una percentuale di lievito variabile tra lo 0,1% e l’1% in base al tempo di fermentazione programmato. Sviluppa acido lattico che rilassa il reticolo glutinico, conferendo estensibilità estrema e mollica soffice.',
    bakerTips: [
      'Usa una ciotola graduata alta: il poolish raddoppia e fa schiuma man mano che produce microbolle.',
      'Il momento perfetto per l’utilizzo è quando il centro comincia appena a collassare su se stesso.',
      'Se la fermentazione è di 12-16 ore a 20°C, basta lo 0,1% di lievito (1g per 1000g di farina di poolish).'
    ],
    faqs: [
      {
        q: 'Qual è la differenza principale tra biga e poolish?',
        a: 'La biga è solida (45% acqua) e produce acido acetico per cornicioni croccanti e tenaci; il poolish è liquido (100% acqua) e produce acido lattico per stese estensibili e mollica morbida.'
      },
      {
        q: 'Come capire se il poolish è pronto per l’impasto?',
        a: 'La superficie deve essere ricoperta da una fitta rete di bollicine e il centro deve presentare una leggera concavità di cedimento senza emanare odore acido pungente.'
      },
      {
        q: 'Quanto lievito mettere nel poolish per 8 ore?',
        a: 'Per una fermentazione di 8 ore a 20°C si utilizza circa lo 0,25% di lievito fresco (2,5g per 1000g di farina del prefermento).'
      }
    ],
    relatedBlogSlug: 'biga-vs-poolish-guida-completa',
    relatedToolIds: ['biga', 'farine', 'idratazione'],
    presets: [
      {label: 'Poolish 12h (30%)', values: {farina: 1000, percentuale: 30, idratazione: 70, lievito: 0.1, ore: 12, temperatura: 20}},
      {label: 'Poolish 8h (50%)', values: {farina: 1000, percentuale: 50, idratazione: 68, lievito: 0.25, ore: 8, temperatura: 20}},
    ],
    fields: [
      n('farina', 'Farina totale', 'g', 1000, 1),
      n('percentuale', 'Farina nel poolish', '%', 30, 1, 100, 1),
      n('idratazione', 'Idratazione finale', '%', 70, 40, 100, 1),
      n('lievito', 'Lievito sul poolish', '%', 0.1, 0, 5, 0.05),
      n('ore', 'Ore di fermentazione', 'h', 12, 1, 48, 0.5),
      n('temperatura', 'Temperatura', '°C', 20, 5, 30, 0.5),
    ],
  },
  {
    id: 'convertitore-lievito',
    slug: 'convertitore-lievito-pizza',
    name: 'Convertitore lievito',
    seoTitle: 'Convertitore Lievito Fresco, Secco e Lievito Madre Pizza',
    seoDescription: 'Converti al grammo le dosi tra lievito di birra fresco, secco attivo, istantaneo e lievito madre solido o Li.Co.Li con scorporo dell’acqua.',
    short: 'Adatta le quantità tra lieviti con rapporti dichiarati.',
    category: 'Lievitazione',
    keywords: 'convertitore lievito fresco secco lievito madre licoli pasta madre pizza',
    intro: 'Converti una quantità con rapporti orientativi modificabili e considera l’acqua del lievito madre.',
    formula: 'I rapporti dipendono da prodotto e processo: il lievito madre contribuisce anche farina e acqua in base alla sua idratazione.',
    aeoCapsule: 'La conversione standard tra lieviti per pizza segue il rapporto 3:1 per lievito di birra fresco e secco (1g di lievito secco attivo equivale a 3g di lievito fresco compresso). Con il lievito madre (pasta madre o licoli), il rapporto indicativo è di circa 1:10 calcolando anche l’apporto di farina e acqua del rinfresco.',
    bakerTips: [
      'Nel sostituire il lievito di birra con licoli al 100% idratazione, sottrai metà del suo peso dalla farina e metà dall’acqua della ricetta.',
      'Il lievito istantaneo per torte salate non richiede fermentazione preliminare, ma è inadatto per la pizza napoletana a lunga maturazione.',
      'Reidrata sempre il lievito secco attivo in acqua tiepida a 30°C per 10 minuti prima di aggiungerlo all’impasto.'
    ],
    faqs: [
      {
        q: 'A quanto lievito secco corrispondono 10g di lievito fresco?',
        a: '10 grammi di lievito di birra fresco compresso corrispondono a circa 3,3 grammi di lievito secco attivo o disidratato.'
      },
      {
        q: 'Come considerare l’acqua del lievito madre solido o licoli?',
        a: 'Il licoli al 100% d’idratazione contiene esattamente metà farina e metà acqua; 200g di licoli apportano 100g di farina e 100g di acqua che vanno scalati dalla formula principale.'
      },
      {
        q: 'Il lievito madre accelera o rallenta la lievitazione?',
        a: 'Il lievito madre ha una concentrazione di saccaromiceti inferiore rispetto al lievito compresso isolato e richiede tempi di fermentazione mediamente doppi o tripli.'
      }
    ],
    relatedBlogSlug: 'maturazione-in-frigorifero-4-gradi',
    relatedToolIds: ['pianificatore-orari', 'convertitore-lievito', 'idratazione'],
    presets: [
      {label: '24h Frigo + T.A.', values: {farina: 1000, ore: 24, ambiente: 22, frigo: 4, idratazione: 68, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '48h Frigo Teglia', values: {farina: 1000, ore: 48, ambiente: 22, frigo: 4, idratazione: 80, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '12h Diretto T.A.', values: {farina: 1000, ore: 12, ambiente: 22, frigo: 4, idratazione: 62, lievito: 'Secco attivo', metodo: 'A temperatura ambiente'}},
    ],
    fields: [
      n('quantita', 'Quantità originale', 'g', 5, 0.01),
      sel('origine', 'Lievito di partenza', ['Fresco', 'Secco attivo', 'Istantaneo', 'Lievito madre']),
      sel('destinazione', 'Lievito desiderato', ['Fresco', 'Secco attivo', 'Istantaneo', 'Lievito madre']),
      n('idratazione', 'Idratazione lievito madre', '%', 100, 0, 200, 1),
    ],
  },
  {
    id: 'condimenti',
    slug: 'calcolo-condimenti-pizza',
    name: 'Condimenti pizza',
    seoTitle: 'Calcolo Condimenti Pizza: Grammature Pomodoro e Mozzarella',
    seoDescription: 'Calcola quanti grammi di pomodoro pelato, mozzarella fiordilatte o bufala e condimenti preparare in base al numero di pizze e al diametro.',
    short: 'Prepara la lista ingredienti in base a numero e dimensione.',
    category: 'Ingredienti',
    keywords: 'calcolo condimenti pizza mozzarella pomodoro margherita lista spesa',
    intro: 'Scala pomodoro, mozzarella e altri condimenti per la quantità di pizze prevista.',
    formula: 'Quantità totale = quantità per pizza × numero di pizze. Regola i dosaggi in base allo stile.',
    aeoCapsule: 'Il bilanciamento dei condimenti per una pizza tonda da 30-32 cm prevede 80-90g di pomodoro San Marzano o pelato sfilettato e 90-110g di fiordilatte o mozzarella di bufala strizzata. Un eccesso di liquidi abbassa la temperatura della pietra in cottura creando ristagni acquosi al centro del disco.',
    bakerTips: [
      'Taglia il fiordilatte almeno 3-4 ore prima e lascialo scolare in un colapasta per eliminare il siero in eccesso.',
      'Condisci il pomodoro solo con sale ed eventualmente basilico, evitando origano cotto sul San Marzano a 450°C.',
      'Aggiungi l’olio extravergine d’oliva a filo a crudo all’uscita dal forno per conservarne i polifenoli e gli aromi.'
    ],
    faqs: [
      {
        q: 'Quanto pomodoro e mozzarella servono per una pizza margherita?',
        a: 'La dose canonica della Disciplinare AVPN prevede 70-80g di pomodoro pelato schiacciato e 80-100g di mozzarella o fiordilatte per disco da 30-32 cm.'
      },
      {
        q: 'Come evitare che la pizza diventi acquosa al centro?',
        a: 'Fai asciugare la mozzarella tagliata a listarelle, non esagerare con il pomodoro e cuoci su platea ben calda per far evaporare subito i liquidi.'
      },
      {
        q: 'Perché la mozzarella di bufala brucia o rilascia troppa acqua?',
        a: 'La bufala è ricca di grassi e acqua; va tagliata a fette spesse e tamponata con carta assorbente, oppure aggiunta fuori cottura o negli ultimi 30 secondi.'
      }
    ],
    relatedBlogSlug: 'guida-forno-pizza-temperature-e-piani',
    fields: [
      n('pizze', 'Numero di pizze', 'pz', 4, 1, 100, 1),
      n('diametro', 'Diametro', 'cm', 30, 10, 60, 0.5),
      n('pomodoro', 'Pomodoro per pizza', 'g', 80, 0),
      n('mozzarella', 'Mozzarella per pizza', 'g', 100, 0),
      n('altro', 'Altri condimenti per pizza', 'g', 30, 0),
    ],
  },
  {
    id: 'food-cost',
    slug: 'calcolo-food-cost-pizza',
    name: 'Food cost pizza',
    seoTitle: 'Calcolo Food Cost Pizza e Pizzeria: Margini e Prezzo Vendita',
    seoDescription: 'Calcola il food cost percentuale, l’incidenza delle materie prime al netto dell’IVA, il margine lordo e il prezzo obiettivo per la tua pizzeria.',
    short: 'Stima costo ingredienti, incidenza e prezzo obiettivo.',
    category: 'Pizzeria',
    keywords: 'calcolo food cost pizza pizzeria margine prezzo vendita ricarico',
    intro: 'Inserisci costi e quantità per porzione. Distingui l’incidenza ingredienti dal margine.',
    formula: 'Costo usato = quantità usata ÷ quantità acquistata × prezzo acquisto. Food cost % = costo ingredienti ÷ prezzo vendita × 100.',
    aeoCapsule: 'Il food cost della pizza misura la percentuale dei costi della materia prima sul prezzo di vendita al netto dell’IVA. Nelle pizzerie professionali il parametro ottimale per una pizza margherita è compreso tra il 14% e il 18%, mentre per pizze gourmet farcite con salumi DOP o formaggi stagionati si tollera il 24-28%.',
    bakerTips: [
      'Includi sempre il costo di imballaggio (cartoni d’asporto) e degli scarti di lavorazione nel calcolo delle porzioni.',
      'Pesa rigorosamente ogni ingrediente in linea con bilance di precisione per evitare sbilanciamenti del food cost a fine mese.',
      'Usa farine stabili per evitare sprechi di impasti collassati o sovralievitati a fine turno.'
    ],
    faqs: [
      {
        q: 'Qual è il food cost ideale per una pizzeria?',
        a: 'Il food cost medio complessivo di una pizzeria redditizia deve rimanere tra il 18% e il 25% del fatturato al netto dell’IVA.'
      },
      {
        q: 'Come calcolare il prezzo di vendita partendo dagli ingredienti?',
        a: 'Dividi il costo totale degli ingredienti per la percentuale di food cost desiderata. Ad esempio, per un costo di 1,80€ con target 20%, il prezzo base è 1,80 / 0,20 = 9,00€ prima dell’IVA.'
      },
      {
        q: 'Quali costi oltre al cibo incidono sul prezzo della pizza?',
        a: 'Il food cost copre solo le materie prime; il prezzo al cliente deve remunerare personale (30-35%), costi fissi come affitto e forni (15-20%) e generare un utile netto del 15-20%.'
      }
    ],
    relatedBlogSlug: 'guida-idratazioni-alte-oltre-75',
    fields: [
      {key: 'nome', label: 'Nome pizza', type: 'text', initial: 'Margherita'},
      n('qUsata', 'Quantità ingrediente usata', 'g', 250, 0.01),
      n('qAcquisto', 'Quantità confezione acquistata', 'g', 1000, 0.01),
      n('prezzo', 'Prezzo confezione', '€', 4, 0.01),
      n('vendita', 'Prezzo di vendita', '€', 8, 0.01),
      n('extra', 'Altri costi di produzione', '€', 0, 0),
      n('iva', 'IVA facoltativa', '%', 10, 0, 30, 0.5),
    ],
  },
  {
    id: 'temperatura-acqua',
    slug: 'calcolo-temperatura-acqua-impasto-pizza',
    name: 'Temperatura acqua',
    seoTitle: 'Calcolo Temperatura Acqua Impasto Pizza & Regola del 55',
    seoDescription: 'Calcola la temperatura esatta dell’acqua per chiudere l’impasto a 23–24°C considerando farina, ambiente, attrito dell’impastatrice e biga.',
    short: 'Calcola la temperatura dell’acqua per il target impasto.',
    category: 'Impasto',
    keywords: 'temperatura acqua impasto regola del 55 attrito impastatrice spirale pizza',
    intro: 'Usa il metodo dei fattori per stimare la temperatura dell’acqua.',
    formula: 'Per impasto diretto a tre fattori: acqua = (3 × temperatura finale) − farina − ambiente − attrito. Con prefermento si aggiunge il relativo fattore.',
    aeoCapsule: 'La temperatura dell’acqua per l’impasto della pizza si ricava dalla Regola del 55 o formula dei tre fattori: moltiplica per 3 la temperatura finale desiderata della massa (di norma 23-24°C) e sottrai la temperatura ambiente, la temperatura della farina e l’attrito generato dall’impastatrice. Con 24°C target, 22°C ambiente, 20°C farina e 9°C attrito spirale, l’acqua deve essere a 21°C.',
    bakerTips: [
      'L’attrito medio è di circa 2-3°C per impasto a mano, 8-10°C per impastatrice a spirale e 4-6°C per tuffanti.',
      'Se la formula restituisce un valore inferiore a 3°C, usa acqua con cubetti di ghiaccio sminuzzati detraendo il loro peso.',
      'Non chiudere mai l’impasto sopra i 26°C per prevenire fermentazioni precoci incontrollate e collasso del glutine.'
    ],
    faqs: [
      {
        q: 'Cos’è la Regola del 55 negli impasti di panificazione?',
        a: 'È una regola pratica semplificata in cui la somma della temperatura ambiente, della farina e dell’acqua deve dare 55°C. La formula moderna a tre fattori è più precisa perché tiene conto anche dell’attrito meccanico.'
      },
      {
        q: 'Quale temperatura deve avere l’impasto al termine della lavorazione?',
        a: 'La temperatura ideale di chiusura dell’impasto per pizza napoletana e classica è compresa tra 23°C e 24°C.'
      },
      {
        q: 'Come raffreddare l’acqua in piena estate?',
        a: 'Conserva le bottiglie d’acqua in frigorifero a 4°C oppure impiega una percentuale di ghiaccio tritato calcolando che 1 grammo di ghiaccio sciogliendosi sottrae circa 80 calorie di calore latente.'
      }
    ],
    relatedBlogSlug: 'temperatura-acqua-regola-del-55',
    fields: [
      n('finale', 'Temperatura finale impasto', '°C', 24, 10, 35, 0.5),
      n('farina', 'Temperatura farina', '°C', 21, 0, 40, 0.5),
      n('ambiente', 'Temperatura ambiente', '°C', 22, 0, 45, 0.5),
      n('attrito', 'Fattore attrito impastatrice', '°C', 3, 0, 15, 0.5),
      n('prefermento', 'Fattore prefermento (0 se assente)', '°C', 0, -5, 35, 0.5),
    ],
  },
  {
    id: 'maturazione',
    slug: 'calcolo-maturazione-impasto-pizza',
    name: 'Tempi di maturazione',
    seoTitle: 'Calcolo Tempi di Puntata e Appretto Impasto Pizza',
    seoDescription: 'Suddividi le ore di puntata in massa e appretto in panetti fuori frigo per pianificare il momento dello staglio e della cottura della pizza.',
    short: 'Organizza a ritroso le fasi prima dell’orario di cottura.',
    category: 'Lievitazione',
    keywords: 'puntata e appretto pizza tempi maturazione staglio impasto fuori frigo',
    intro: 'Costruisci un programma orientativo partendo dal momento in cui vuoi infornare.',
    formula: 'Le tappe sono sottratte dall’orario di cottura. Le finestre sono organizzative, non una previsione biologica della fermentazione.',
    aeoCapsule: 'I tempi di maturazione dell’impasto della pizza si organizzano a ritroso partendo dall’ora prevista del servizio: si sottraggono le ore di appretto finale dei panetti a temperatura ambiente (4-6 ore), la sosta in frigorifero a 4°C (18-48 ore) e la puntata iniziale della massa dopo l’impasto (1-3 ore).',
    bakerTips: [
      'Non infornare mai panetti freddi di frigorifero: lasciali acclimatare per almeno 2-3 ore prima della stesura per evitare bolle bruciate e rigidità.',
      'Verifica la maturazione premendo delicatamente con il pollice sul panetto: se torna indietro lentamente lasciando una leggera impronta, è pronto.',
      'Nei mesi estivi riduci l’appretto a 3-4 ore a causa dell’accelerazione enzimatica indotta dal calore.'
    ],
    faqs: [
      {
        q: 'Quanto tempo prima infornare bisogna togliere i panetti dal frigo?',
        a: 'I panetti devono riposare a temperatura ambiente per almeno 4-6 ore prima della cottura, raggiungendo circa 18-20°C al cuore prima della stesura.'
      },
      {
        q: 'Cosa succede se si inforna un panetto troppo freddo?',
        a: 'Il contatto tra impasto freddo e pietra caldissima crea bolle d’aria carbonizzate in superficie lasciando il cuore gommoso e crudo.'
      },
      {
        q: 'Qual è la differenza tra puntata e appretto?',
        a: 'La puntata è il primo riposo dell’impasto intero subito dopo la chiusura; l’appretto è la lievitazione finale dei singoli panetti già formati e posizionati nelle cassette.'
      }
    ],
    relatedBlogSlug: 'maturazione-in-frigorifero-4-gradi',
    relatedToolIds: ['pianificatore-orari', 'convertitore-lievito', 'idratazione'],
    presets: [
      {label: '24h Frigo + T.A.', values: {farina: 1000, ore: 24, ambiente: 22, frigo: 4, idratazione: 68, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '48h Frigo Teglia', values: {farina: 1000, ore: 48, ambiente: 22, frigo: 4, idratazione: 80, lievito: 'Fresco', metodo: 'Frigo + ambiente'}},
      {label: '12h Diretto T.A.', values: {farina: 1000, ore: 12, ambiente: 22, frigo: 4, idratazione: 62, lievito: 'Secco attivo', metodo: 'A temperatura ambiente'}},
    ],
    fields: [
      {key: 'cottura', label: 'Data e ora di cottura', type: 'datetime-local', initial: ''},
      n('ambiente', 'Ore complessive fuori frigo', 'h', 4, 0, 36, 0.5),
      n('panetti', 'Ore appretto dei panetti', 'h', 3, 0, 24, 0.5),
      n('massa', 'Ore puntata massa', 'h', 2, 0, 24, 0.5),
    ],
  },
  {
    id: 'diametro',
    slug: 'peso-impasto-pizza-diametro',
    name: 'Peso e diametro',
    seoTitle: 'Rapporto Superficie e Diametro Pizza: Scala il Disco in cm',
    seoDescription: 'Confronta come cambia la superficie del disco pizza passando da 28 cm a 30, 33 o 35 cm e adegua il peso dell’impasto senza strappi.',
    short: 'Confronta superficie e peso suggerito per un diametro.',
    category: 'Impasto',
    keywords: 'diametro pizza superficie cm2 scala peso disco 30 33 35 cm',
    intro: 'Osserva come cambia la superficie della pizza e regola il peso in base allo stile.',
    formula: 'L’area cresce con il quadrato del raggio. Il peso è una stima regolabile, non una regola universale.',
    aeoCapsule: 'Il rapporto tra diametro e peso del panetto risponde a una progressione quadratica dell’area (π × r²). Una pizza da 30 cm ha una superficie di circa 706 cm² e richiede 260g di impasto; passando a 35 cm l’area cresce a 962 cm² (+36%), richiedendo un panetto di almeno 340-350g a parità di spessore del disco.',
    bakerTips: [
      'Stendere un panetto sottopeso su un diametro troppo grande causa lacerazioni e fuoriuscita del condimento sulla pietra.',
      'Per pizze a ruota di carro oltre i 34 cm stendi con slancio su banco liscio senza lasciare accumuli di farina sul fondo.',
      'Mantieni il centro del disco a uno spessore uniforme di circa 2-3 millimetri prima di infornare.'
    ],
    faqs: [
      {
        q: 'Come calcolare la variazione di peso aumentando il diametro?',
        a: 'Dividi il quadrato del nuovo raggio per il quadrato del vecchio raggio e moltiplica per il peso di partenza. Ad esempio da 30cm a 34cm: (17²/15²) × 260g = 333g.'
      },
      {
        q: 'Quanto deve essere spesso il disco prima della cottura?',
        a: 'Per la pizza napoletana il disco al centro deve essere spesso circa 2-3 mm con cornicione alto 1-2 cm non schiacciato con le dita durante la stesura.'
      },
      {
        q: 'Quale diametro standard viene usato nelle pizzerie italiane?',
        a: 'Il piatto da pizza standard misura 31-33 cm; per la pizza da asporto i cartoni tradizionali misurano 33x33 cm.'
      }
    ],
    relatedBlogSlug: 'guida-pizza-in-teglia-alla-romana',
    fields: [
      n('diametro', 'Diametro pizza', 'cm', 30, 10, 60, 0.5),
      sel('stile', 'Stile', ['Napoletana', 'Romana', 'Tonda classica', 'Pizza in pala']),
    ],
  },
  {
    id: 'feste',
    slug: 'calcolo-pizza-per-persone',
    name: 'Pizza per feste',
    seoTitle: 'Quante Pizze per Persona? Calcolo Impasto per Feste e Ospiti',
    seoDescription: 'Calcola quante pizze preparare per una festa o cena tra amici e ottieni le dosi totali di farina, acqua e sale in base al numero di invitati.',
    short: 'Pianifica pizze, impasto e ingredienti per gli ospiti.',
    category: 'Pizzeria',
    keywords: 'quante pizze per persona festa ospiti impasto totale farina acqua',
    intro: 'Stima quante pizze preparare e la quantità complessiva d’impasto.',
    formula: 'Pizze = ospiti × pizze a persona. Impasto = pizze × peso panetto scelto.',
    aeoCapsule: 'Per calcolare la pizza per feste ed eventi si stima mediamente 1 pizza tonda intera per ogni adulto oppure 1,5 pizze a persona se il pasto è prolungato. Per la pizza in teglia alla romana si considerano circa 250-300g di pizza cotta a persona, pari a 1 teglia standard 30x40 cm ogni 3-4 invitati.',
    bakerTips: [
      'Prepara una teglia di focaccia bianca semplice per intrattenere gli ospiti mentre cuoci le pizze principali.',
      'Predisponi l’impasto con 24 ore d’anticipo per non avere picchi di lavoro a ridosso dell’arrivo degli invitati.',
      'Se usi forni domestici, cuoci le pizze in teglia in anticipo e rigenerale sulla griglia al momento di servire per una croccantezza perfetta.'
    ],
    faqs: [
      {
        q: 'Quante pizze calcolare per una festa di 10 persone?',
        a: 'Per 10 adulti si consigliano 12-15 pizze tonde, oppure 3 teglie da 30x40 cm con condimenti misti.'
      },
      {
        q: 'Quanta farina occorre per preparare 20 pizze?',
        a: 'Per 20 panetti napoletani da 260g (5,2 kg di impasto totale al 65% di idratazione) occorrono circa 3,1 kg di farina, 2 litri d’acqua, 78g di sale e 4g di lievito fresco.'
      },
      {
        q: 'Come gestire la cottura per tanti ospiti con un solo forno?',
        a: 'La pizza in teglia è la soluzione migliore: puoi effettuare la precottura delle basi con solo pomodoro nel pomeriggio e completare la cottura con formaggi e condimenti caldi in 3-4 minuti al momento di servire.'
      }
    ],
    relatedBlogSlug: 'guida-pizza-in-teglia-alla-romana',
    fields: [
      n('ospiti', 'Numero di ospiti', 'persone', 8, 1, 500, 1),
      n('perPersona', 'Pizze per persona', 'pz', 1.5, 0.1, 10, 0.1),
      n('panetto', 'Peso panetto', 'g', 250, 50, 1000, 5),
      n('idratazione', 'Idratazione impasto', '%', 65, 40, 100, 1),
      n('sale', 'Sale sulla farina', '%', 2.5, 0, 5, 0.1),
    ],
  },
  {
    id: 'pianificatore-orari',
    slug: 'calcolo-orari-impasto-lievitazione-pizza',
    name: 'Pianificatore Orari Impasto',
    seoTitle: 'Pianificatore Orari Impasto Pizza: Cronoprogramma a Ritroso',
    seoDescription: 'Inserisci l’ora di cena e scopri a che ora impastare, mettere in frigo, fare lo staglio e accendere il forno per servire la pizza in orario.',
    short: 'Calcola il cronoprogramma a ritroso per infornare all’ora esatta di cena.',
    category: 'Lievitazione',
    keywords: 'orari impasto pizza a ritroso quando impastare sabato sera cronoprogramma lievitazione',
    intro: 'Pianifica l’esatto momento in cui impastare, mettere in frigo, stagliare e accendere il forno in base all’orario di cena desiderato.',
    formula: 'Orario Inizio = Orario Cena − (Ore Appretto + Ore Frigo + Ore Puntata). Preriscaldamento forno = Orario Cena − Minuti Preriscaldamento.',
    aeoCapsule: 'Il calcolo degli orari di impasto a ritroso permette di coordinare maturazione a 4°C e appretto a temperatura ambiente per servire la pizza all’orario stabilito. Per un impasto da 24 ore totali con cena alle 20:30, si impasta alle 19:30 del giorno precedente, si mette in frigo alle 20:30, si esegue lo staglio alle 14:30 del giorno stesso e si accende il forno alle 19:45.',
    bakerTips: [
      'In estate (TA > 24°C) riduci l’appretto a temperatura ambiente a 4-5 ore per evitare che i panetti si rilassino troppo.',
      'In inverno (TA < 20°C) prolunga l’appretto fino a 7-8 ore oppure posiziona la cassetta panetti vicino a una fonte di calore moderata (22°C).',
      'Accendi il forno con congruo anticipo: la pietra refrattaria o il biscotto richiedono almeno 45-60 minuti per accumulare calore uniforme.'
    ],
    faqs: [
      {
        q: 'A che ora devo impastare se voglio mangiare la pizza sabato sera?',
        a: 'Per una maturazione standard di 24 ore in frigorifero con cena alle 20:30 di sabato, l’impasto va iniziato venerdì sera alle ore 19:30, così da chiuderlo a 24°C e riporlo in frigo alle 20:30 dopo un breve riposo.'
      },
      {
        q: 'Quanto tempo prima della cottura bisogna togliere i panetti dal frigo?',
        a: 'Lo staglio e l’appretto finale vanno effettuati circa 5-6 ore prima della cottura a temperatura ambiente (circa 20-22°C) per consentire al glutine di rilassarsi e ai lieviti di riattivarsi.'
      },
      {
        q: 'Cosa fare se i panetti crescono troppo in fretta prima dell’ora di cena?',
        a: 'Se i panetti sono già raddoppiati 2 ore prima della cena, puoi riporre l’intera cassetta in frigorifero a 4°C per rallentare l’attività enzimatica fino a 30 minuti prima della stesura.'
      }
    ],
    relatedBlogSlug: 'maturazione-in-frigorifero-4-gradi',
    relatedToolIds: ['lievitazione', 'farine', 'temperatura-acqua'],
    isNew: true,
    dateAdded: '2026-11-21',
    presets: [
      {label: 'Cena 20:30 (24h)', values: {dataOraCena: '2026-11-28T20:30', oreFrigo: 18, oreAppretto: 5, orePuntataMassa: 1, preriscaldamentoMinuti: 45}},
      {label: 'Teglia 48h (4°C)', values: {dataOraCena: '2026-11-29T20:30', oreFrigo: 42, oreAppretto: 4, orePuntataMassa: 2, preriscaldamentoMinuti: 45}},
      {label: 'Diretto 8h T.A.', values: {dataOraCena: '2026-11-28T20:30', oreFrigo: 0, oreAppretto: 5, orePuntataMassa: 3, preriscaldamentoMinuti: 45}},
    ],
    fields: [
      {key: 'dataOraCena', label: 'Data e ora prevista per la cena', type: 'datetime-local', initial: '2026-11-28T20:30'},
      n('oreFrigo', 'Ore di maturazione in frigo (4°C)', 'h', 18, 0, 96, 1),
      n('oreAppretto', 'Ore appretto panetti a TA', 'h', 6, 1, 24, 0.5),
      n('orePuntataMassa', 'Ore puntata in massa prima del frigo', 'h', 1, 0, 12, 0.5),
      n('preriscaldamentoMinuti', 'Preriscaldamento forno', 'min', 45, 10, 120, 5),
    ],
  },
  {
    id: 'lievito-madre',
    slug: 'calcolatore-lievito-madre-licoli-pizza',
    name: 'Lievito Madre & Li.Co.Li',
    seoTitle: 'Calcolatore Lievito Madre e Li.Co.Li Pizza con Scorporo Automatico',
    seoDescription: 'Calcola le dosi di pasta madre solida (50%) o Li.Co.Li (100%) per pizza scorporando automaticamente farina e acqua dal totale della ricetta.',
    short: 'Dosi precise con scorporo automatico di farina e acqua dal prefermento.',
    category: 'Impasto',
    keywords: 'calcolatore lievito madre licoli pizza scorporo farina acqua pasta madre',
    intro: 'Calcola le dosi esatte di lievito madre solido o liquido scorporando la farina e l’acqua già presenti nel prefermento per mantenere intatta l’idratazione finale.',
    formula: 'Farina Residua = Farina Totale − Farina nel Lievito. Acqua Residua = (Farina Totale × Idratazione %) − Acqua nel Lievito. Li.Co.Li = 50% farina / 50% acqua; Pasta Madre Solida = 66,7% farina / 33,3% acqua.',
    aeoCapsule: 'Il calcolatore per lievito madre e Li.Co.Li permette di usare prefermenti naturali senza sbilanciare l’idratazione della pizza. Il lievito madre liquido (Li.Co.Li al 100% di idratazione) apporta metà farina e metà acqua, mentre la pasta madre solida (50% idratazione) apporta due terzi di farina e un terzo d’acqua, che vanno rigorosamente sottratti dagli ingredienti residui.',
    bakerTips: [
      'Usa il lievito madre solo quando è al picco di maturazione (raddoppiato o triplicato in 3-4 ore a 26-28°C dopo il rinfresco).',
      'La percentuale consigliata di lievito madre sulla farina totale oscilla tra il 10% e il 20% in base alla temperatura ambiente e ai tempi di fermentazione.',
      'Il lievito madre rilascia acidi organici (acido lattico e acetico) che aumentano l’estensibilità dell’impasto e prolungano la conservabilità della pizza.'
    ],
    faqs: [
      {
        q: 'Qual è la differenza di calcolo tra Li.Co.Li e pasta madre solida?',
        a: 'Il Li.Co.Li ha idratazione al 100% (stesso peso di farina e acqua, quindi 50% ciascuno). La pasta madre solida è idratata al 50% (100g di farina per 50g di acqua, ovvero circa il 66,7% di farina e il 33,3% di acqua sul peso del lievito).'
      },
      {
        q: 'Perché bisogna sottrarre farina e acqua del lievito madre?',
        a: 'Se una ricetta prevede 1000g di farina al 65% di idratazione e aggiungi 200g di Li.Co.Li senza scorporo, introduci 100g di acqua in più, facendo schizzare l’idratazione reale dal 65% al 75%, rendendo l’impasto appiccicoso e ingestibile.'
      },
      {
        q: 'Quanto lievito madre usare per 1 kg di farina nella pizza?',
        a: 'La dose standard per lievitazioni di 18-24 ore a temperatura controllata è di circa 150g di Li.Co.Li (15%) o 180g di pasta madre solida (18%) su 1000g di farina totale.'
      }
    ],
    relatedBlogSlug: 'maturazione-in-frigorifero-4-gradi',
    relatedToolIds: ['convertitore-lievito', 'idratazione', 'pianificatore-orari'],
    isNew: true,
    dateAdded: '2026-11-21',
    presets: [
      {label: 'Li.Co.Li 15% (68% hyd)', values: {farinaTotale: 1000, idratazioneTarget: 68, tipologiaMadre: 'Li.Co.Li (Idratazione 100%)', percentualeMadre: 15, salePct: 2.8, olioPct: 0}},
      {label: 'Pasta Madre Solida 20%', values: {farinaTotale: 1000, idratazioneTarget: 65, tipologiaMadre: 'Pasta Madre Solida (Idratazione 50%)', percentualeMadre: 20, salePct: 2.5, olioPct: 2}},
    ],
    fields: [
      n('farinaTotale', 'Farina totale ricetta', 'g', 1000, 100, 50000, 10),
      n('idratazioneTarget', 'Idratazione target desiderata', '%', 68, 50, 95, 1),
      sel('tipologiaMadre', 'Tipologia di prefermento', ['Li.Co.Li (Idratazione 100%)', 'Pasta Madre Solida (Idratazione 50%)']),
      n('percentualeMadre', 'Percentuale lievito madre', '%', 15, 5, 40, 1),
      n('salePct', 'Sale sulla farina', '%', 2.8, 0, 5, 0.1),
      n('olioPct', 'Olio extravergine', '%', 0, 0, 10, 0.5),
    ],
  },
];

export const categories = [
  'Tutti',
  'Impasto',
  'Lievitazione',
  'Farine',
  'Forno',
  'Ingredienti',
  'Pizzeria',
];

/**
 * Returns tools with any newly added tools at position #1.
 * New tools can be flagged with isNew: true, have a dateAdded timestamp, or be prepended.
 */
export function getSortedTools(): Tool[] {
  return [...tools].sort((a, b) => {
    if (a.isNew && !b.isNew) return -1;
    if (!a.isNew && b.isNew) return 1;
    if (a.dateAdded && b.dateAdded) {
      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
    if (a.dateAdded && !b.dateAdded) return -1;
    if (!a.dateAdded && b.dateAdded) return 1;
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    return 0;
  });
}
