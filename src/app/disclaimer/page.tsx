import Link from 'next/link';

export const metadata = {
  title: 'Disclaimer legale, allergeni e sicurezza forni · Impastario',
  description: 'Note di sicurezza alimentare, gestione delle alte temperature dei forni da pizza e avvertenze sugli allergeni alimentari.',
};

export default function DisclaimerPage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>Note legali e sicurezza forni</h2>
          <p className="section-desc">
            Avvertenze sulla sicurezza termica, allergeni e gestione degli impasti ad alta idratazione.
          </p>
        </div>
      </div>

      <div className="editorial-page-grid">
        <div className="editorial-main-content">
          <h3>1. Sicurezza termica e forni per pizza (400°C - 500°C)</h3>
          <p>
            La cottura della pizza napoletana e contemporanea richiede forni dedicati in grado di raggiungere temperature elevatissime, comprese tra <strong>400°C e 485°C</strong> (o superiori nei forni a legna tradizionali).
          </p>
          <div className="ledger-box" style={{marginBlock: 'var(--space-md)', borderLeft: 'var(--rule-bar) solid var(--color-accent)'}}>
            <p style={{margin: 0, fontWeight: 600}}>
              Avvertenza di sicurezza termica:
            </p>
            <p style={{margin: 0, fontSize: 'var(--text-xs)', color: 'var(--color-ink-2)'}}>
              L’uso di forni ad altissimo calore comporta rischi concreti di ustioni, fiammate da contatto con grassi o farine in eccesso e shock termico dei materiali refrattari.
            </p>
          </div>
          <ul>
            <li>Utilizza sempre guanti da forno professionali termoisolanti certificati per alte temperature.</li>
            <li>Rimuovi la semola o la farina in eccesso dalla pala e dal fondo del disco prima dell’infornata per evitare la combustione amara e la produzione di fumo tossico sulla pietra refrattaria.</li>
            <li>Non versare mai acqua o liquidi freddi sulla pietra refrattaria rovente: lo shock termico causa la frattura istantanea del piano di cottura.</li>
            <li>Mantieni distanze di sicurezza e opera in ambienti adeguatamente ventilati, lontano da bambini, animali domestici o materiali combustibili.</li>
          </ul>

          <h3>2. Allergeni alimentari e celiachia</h3>
          <p>
            Le ricette e le formule presenti su <span className="notranslate" translate="no">Impastario</span> prevedono l’impiego di farine di grano tenero (Tipo 00, Tipo 0, Tipo 1, Tipo 2 e Manitoba), le quali contengono naturalmente <strong>glutine</strong> (complessi proteici di gliadine e glutenine).
          </p>
          <ul>
            <li>Le preparazioni con farine convenzionali non sono idonee al consumo da parte di persone affette da celiachia o sensibilità al glutine non celiaca.</li>
            <li>Per la preparazione di pizze senza glutine, è indispensabile utilizzare miscele deglutinate certificate, farine alternative naturalmente prive di glutine e operare in ambienti rigorosamente decontaminati da polveri di farina volatile.</li>
            <li>I calcolatori di condimenti includono latticini (mozzarella, fior di latte) e pomodoro: verificare sempre le etichette dei produttori per allergeni secondari o tracce di soia e frutta a guscio.</li>
          </ul>

          <h3>3. Igiene della fermentazione e maturazione a 4°C</h3>
          <p>
            Gli impasti a lunga maturazione (24, 48 o 72 ore) richiedono il rispetto rigoroso della catena del freddo. Una temperatura di frigorifero superiore ai 4°C-5°C accelera la proliferazione di acido acetico e batteri lattici non controllati, compromettendo la struttura del glutine e la salubrità dell’impasto. Assicurati che il frigorifero sia pulito, a temperatura costante e che la madia o il contenitore dell’impasto sia ermeticamente sigillato per evitare contaminazioni crociate.
          </p>

          <h3>4. Disclaimer nutrizionale e food cost</h3>
          <p>
            Le tabelle di stima del food cost e dei condimenti fornite dal calcolatore sono puramente orientative e non costituiscono consulenza aziendale, fiscale o nutrizionale certificata. I valori nutrizionali effettivi variano a seconda dei marchi, delle schede tecniche delle farine e dei metodi di cottura impiegati.
          </p>

          <h3>5. Riferimenti e contatti</h3>
          <p>
            Per maggiori dettagli sulle modalità di trattamento dei dati tecnici consulta la nostra{' '}
            <Link href="/privacy-policy">Informativa sulla Privacy</Link> o contattaci a{' '}
            <a href="mailto:contact@impastario.bond">contact@impastario.bond</a>.
          </p>
        </div>

        <aside className="editorial-meta-sidebar">
          <div className="editorial-sidebar-card">
            <h4>Norme di laboratorio</h4>
            <p>
              La panificazione ad alte temperature e con fermentazioni prolungate richiede DPI idonei e rigore igienico.
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/termini">Termini generali</Link></li>
              <li><Link href="/privacy-policy">Privacy policy</Link></li>
              <li><Link href="/calcolatori">Calcolatori dosi</Link></li>
              <li><Link href="/contatti">Segnalazioni</Link></li>
            </ul>
          </div>

          <div className="editorial-sidebar-card">
            <h4>Celiachia e glutine</h4>
            <p>
              In caso di patologie o allergie alimentari, fare sempre riferimento a un medico specialista o nutrizionista.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
