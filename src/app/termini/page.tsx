import Link from 'next/link';

export const metadata = {
  title: 'Termini e condizioni generali di utilizzo · Impastario',
  description: 'Condizioni generali di utilizzo degli strumenti di calcolo, guide tecniche e proprietà intellettuale di Impastario.',
};

export default function TerminiPage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Termini e condizioni</h1>
          <p className="section-desc">
            Condizioni di accesso, utilizzo dei calcolatori e tutela della proprietà intellettuale.
          </p>
        </div>
      </div>

      <div className="editorial-page-grid">
        <div className="editorial-main-content">
          <h3>1. Oggetto e finalità del servizio</h3>
          <p>
            <strong className="notranslate" translate="no">Impastario</strong> è un registro indipendente di calcolatori e guide pratiche dedicato all’arte della panificazione e della pizza. Il servizio è fornito a titolo gratuito per supportare appassionati e professionisti nell’applicazione della percentuale del panettiere (<em>Baker&apos;s Math</em>), nel dimensionamento dei panetti e nel calcolo dei parametri di fermentazione.
          </p>

          <h3>2. Natura orientativa e scientifica dei calcoli</h3>
          <p>
            I risultati numerici generati dai calcolatori (grammi di acqua, sale, lievito, temperature dell’acqua e tempi di maturazione) sono basati su formule reologiche teoriche consolidate e standard professionali (Disciplinare AVPN, tabelle Chopin e Brabender).
          </p>
          <p>
            Tuttavia, la panificazione reale è influenzata da molteplici variabili non interamente prevedibili per via analitica, tra cui:
          </p>
          <ul>
            <li>Umidità relativa e temperatura reale del laboratorio o della cucina.</li>
            <li>Capacità di assorbimento effettivo dello specifico lotto di farina utilizzato.</li>
            <li>Vitalità e freschezza dei ceppi di lievito impiegati (Saccharomyces cerevisiae o microbiota del lievito madre).</li>
            <li>Caratteristiche costruttive ed inerzia termica del forno (forno domestico, fornetto a conchiglia o forno refrattario professionale).</li>
          </ul>
          <p>
            L’utente è tenuto a considerare le dosi come punto di partenza orientativo e a monitorare costantemente la corda dell’impasto e la fermentazione visiva della massa.
          </p>

          <h3>3. Limitazione di responsabilità</h3>
          <p>
            <span className="notranslate" translate="no">Impastario</span> e i suoi autori non potranno in alcun caso essere ritenuti responsabili per eventuali risultati insoddisfacenti nella panificazione, danni ad attrezzature (inclusi forni, pale o impastatrici) o sprechi di materie prime derivanti dall’applicazione delle stime fornite.
            Per le norme specifiche sulla sicurezza ad alte temperature, consulta il nostro{' '}
            <Link href="/disclaimer">Disclaimer e Note di Sicurezza</Link>.
          </p>

          <h3>4. Proprietà intellettuale e divieto di scraping</h3>
          <p>
            Tutti i marchi, il logo artigianale, i testi delle guide, il codice sorgente dell’interfaccia e l’impostazione grafica sono protetti dalle vigenti leggi sul diritto d’autore e sulla proprietà industriale.
          </p>
          <ul>
            <li>È consentito l’uso personale e professionale degli strumenti tramite la normale navigazione web.</li>
            <li>È severamente vietata la riproduzione non autorizzata, il reverse engineering, l’estrazione sistematica massiva di dati (<em>web scraping</em> o data mining aggressivo) e la redistribuzione a pagamento dei contenuti e delle formule senza preventivo consenso scritto della redazione.</li>
          </ul>

          <h3>5. Legge applicabile e foro competente</h3>
          <p>
            I presenti termini di utilizzo sono regolati dalla legge italiana. Per qualsiasi controversia inerente all’interpretazione, esecuzione o validità delle presenti condizioni, sarà competente il Foro stabilito dalla normativa applicabile.
          </p>
        </div>

        <aside className="editorial-meta-sidebar">
          <div className="editorial-sidebar-card">
            <h4>Condizioni del servizio</h4>
            <p>
              Servizio gratuito di calcolo tecnico offerto per finalità divulgative e professionali.
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/privacy-policy">Informativa Privacy</Link></li>
              <li><Link href="/cookie-policy">Informativa Cookie</Link></li>
              <li><Link href="/disclaimer">Sicurezza & Disclaimer</Link></li>
              <li><Link href="/contatti">Segnalazioni legali</Link></li>
            </ul>
          </div>

          <div className="editorial-sidebar-card">
            <h4>Contatto redazione</h4>
            <p>
              Per domande relative a licenze o utilizzi editoriali autorizzati scrivi a:
            </p>
            <p style={{fontWeight: 600, color: 'var(--color-ink)'}}>
              contact@impastario.bond
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
