import Link from 'next/link';

export const metadata = {
  title: 'Chi siamo · Metodologia ed etica editoriale · Impastario',
  description: 'Origine del registro Impastario, rigore scientifico della Baker’s Math, reologia delle farine e trasparenza editoriale.',
};

export default function ChiSiamoPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Chi siamo e Metodologia Scientifica · Impastario',
    description: 'Origine del registro Impastario, rigore scientifico della Baker’s Math, reologia delle farine (Scala W) e trasparenza editoriale.',
    url: 'https://impastario.bond/chi-siamo',
    mainEntity: {
      '@type': 'Organization',
      name: 'Impastario',
      url: 'https://impastario.bond',
      publishingPrinciples: 'https://impastario.bond/chi-siamo',
      knowsAbout: [
        'Baker’s Math',
        'Idratazione Impasti Pizza',
        'Cinetica della Fermentazione',
        'Reologia delle Farine (W e P/L)',
        'Disciplinare Verace Pizza Napoletana (AVPN)',
        'Maturazione a 4°C e Cinetica Enzimatica',
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Chi siamo e metodologia</h1>
          <p className="section-desc">
            Origine, rigore scientifico e trasparenza editoriale del registro <span className="notranslate" translate="no">Impastario</span>.
          </p>
        </div>
      </div>

      <div className="editorial-page-grid">
        <div className="editorial-main-content">
          <h3>1. La visione di <span className="notranslate" translate="no">Impastario</span></h3>
          <p>
            <strong className="notranslate" translate="no">Impastario</strong> nasce dalla passione per l’arte bianca e dalla volontà di fornire a chi prepara la pizza a casa, in pizzeria o in panificio uno strumento di calcolo matematico rigoroso, gratuito e privo di distrazioni pubblicitarie o paywall.
          </p>
          <p>
            Troppo spesso chi desidera migliorare i propri impasti si ritrova a destreggiarsi tra fogli di calcolo complessi, app con abbonamenti ricorrenti o formule empiriche contraddittorie trovate sui social. <span className="notranslate" translate="no">Impastario</span> riunisce la sapienza artigianale italiana e i principi della chimica della fermentazione in un’unica interfaccia pulita e immediata.
          </p>

          <h3>2. I pilastri della nostra metodologia</h3>
          <p>
            Tutti i 17 calcolatori della piattaforma poggiano su basi scientifiche e reologiche verificate:
          </p>
          <ul>
            <li>
              <strong>La percentuale del panettiere (Baker&apos;s Math)</strong>: la farina totale è sempre assunta come punto di riferimento assoluto pari al 100%. L’idratazione, la percentuale di sale marino e la quota di lievito sono calcolate rigorosamente sul peso della farina, garantendo la scalabilità perfetta da 2 a 500 panetti.
            </li>
            <li>
              <strong>Reologia e classificazione delle farine (W e P/L)</strong>: i nostri algoritmi considerano la forza alveografica W (lavoro di deformazione secondo l’alveografo di Chopin) e il rapporto di equilibrio tra tenacità ed estensibilità (P/L) per consigliare le finestre temporali di maturazione ottimali.
            </li>
            <li>
              <strong>Regola dei tre fattori per l’acqua</strong>: la temperatura finale dell’impasto all’uscita dalla madia (tipicamente 23-25°C) è garantita dal calcolo combinato di temperatura ambiente, temperatura della farina e attrito meccanico generato dall’impastatrice o dal banco.
            </li>
            <li>
              <strong>Cinetica enzimatica e fermentazione termocontrollata</strong>: distinguiamo nettamente la lievitazione biologica (produzione di anidride carbonica da parte di <em>Saccharomyces cerevisiae</em>) dalla maturazione enzimatica (idrolisi di amidi e scomposizione delle proteine del glutine operata da amilasi e proteasi).
            </li>
          </ul>

          <h3>3. Fonti bibliografiche e disciplinari di riferimento</h3>
          <p>
            Le nostre tabelle e costanti di calcolo traggono riferimento da documenti tecnici di comprovata autorevolezza:
          </p>
          <ul>
            <li>Disciplinare Internazionale dell’Associazione Verace Pizza Napoletana (AVPN) per parametri di idratazione (58-65%), sale (2.5-3%) e tempi di appretto.</li>
            <li>Tabelle tecniche e reologiche dell’Industria Molitoria Italiana (Chopin, Brabender, Indice di Caduta Hagberg).</li>
            <li>Linee guida dell’Istituto Nazionale di Ricerca per gli Alimenti e la Nutrizione per i valori di resa in cottura e assorbimento.</li>
          </ul>

          <h3>4. Trasparenza, privacy e calcolo lato client</h3>
          <p>
            Crediamo fermamente che uno strumento tecnico debba rispettare chi lo utilizza. Per questo motivo:
          </p>
          <ul>
            <li>I calcoli e le ricette salvate restano in locale sul tuo browser, senza bisogno di account.</li>
            <li>Nessun dato inserito nei calcolatori viene venduto o condiviso con terze parti.</li>
            <li>Eventuali statistiche aggregate di visita rispettano il consenso preventivo (Google Consent Mode v2).</li>
          </ul>

          <h3>5. Dialogo e miglioramento continuo</h3>
          <p>
            La panificazione è una disciplina viva e in continua evoluzione. Se hai suggerimenti su nuove formule, miglioramenti alle costanti di calcolo o vuoi segnalare una casistica specifica, scrivici attraverso la pagina <Link href="/contatti">Contatti</Link>.
          </p>
        </div>

        <aside className="editorial-meta-sidebar">
          <div className="editorial-sidebar-card">
            <h4>Metodo e formule</h4>
            <p>
              Progetto indipendente dedicato alla diffusione scientifica e accessibile della panificazione italiana.
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/calcolatori">Tutti i 17 calcolatori</Link></li>
              <li><Link href="/guide">Manuali e guide pratiche</Link></li>
              <li><Link href="/blog">Articoli scientifici</Link></li>
              <li><Link href="/contatti">Scrivi alla redazione</Link></li>
            </ul>
          </div>

          <div className="editorial-sidebar-card">
            <h4>Nessun tracciamento</h4>
            <p>
              I dati dei tuoi calcoli e le tue ricette rimangono unicamente nel tuo browser. Zero tracciamento.
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/privacy-policy">Informativa Privacy</Link></li>
              <li><Link href="/cookie-policy">Policy Cookie</Link></li>
              <li><Link href="/termini">Termini di Servizio</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
    </>
  );
}
