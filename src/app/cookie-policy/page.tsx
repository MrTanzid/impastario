import Link from 'next/link';

export const metadata = {
  title: 'Cookie policy ed esenzione banner · Impastario',
  description: 'Informativa estesa sull’utilizzo esclusivo di memoria locale tecnica e assenza di cookie di profilazione o terze parti.',
};

export default function CookiePolicyPage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Informativa sui cookie</h1>
          <p className="section-desc">
            Informazioni tecniche sulla gestione della memoria locale e conformità al Garante Privacy.
          </p>
        </div>
      </div>

      <div className="editorial-page-grid">
        <div className="editorial-main-content">
          <h3>1. Che cosa sono i cookie e la memoria locale</h3>
          <p>
            I cookie sono stringhe di testo di piccole dimensioni che i siti visitati dall’utente inviano al suo terminale, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla successiva visita.
            La memoria locale (<em>Web Storage / LocalStorage</em>) è una tecnologia moderna che consente al sito di salvare coppie chiave-valore nel browser dell’utente senza scambiarle continuamente con il server web ad ogni singola richiesta HTTP.
          </p>

          <h3>2. Gestione del consenso e Google Consent Mode v2</h3>
          <p>
            Il sito web <strong className="notranslate" translate="no">Impastario</strong> rispetta le Linee Guida del Garante Privacy e la normativa GDPR:
          </p>
          <ul>
            <li><strong>Zero cookie pubblicitari o di profilazione</strong>: non vendiamo né profiliamo i tuoi dati di calcolo.</li>
            <li><strong>Consenso preventivo per statistiche</strong>: Google Tag Manager è configurato con <em>Consent Mode v2</em> bloccato di default; i cookie statistici vengono attivati solo se selezioni &ldquo;Accetta statistiche&rdquo;.</li>
            <li><strong>Calcoli 100% locali</strong>: tutti gli ingredienti e le formule vengono elaborati nel tuo browser senza invio a database esterni.</li>
          </ul>

          <h3>3. Uso tecnico del LocalStorage su <span className="notranslate" translate="no">Impastario</span></h3>
          <p>
            La memorizzazione delle tue ricette e preferenze utilizza esclusivamente il <em>LocalStorage</em> del tuo browser:
          </p>
          <div className="ledger-box" style={{marginBlock: 'var(--space-md)'}}>
            <div className="ledger-row">
              <span className="ledger-row-title"><strong>pizza_tools_saved_recipes</strong></span>
              <span className="ledger-row-val">Memorizza l’elenco delle ricette salvate manualmente</span>
            </div>
            <div className="ledger-row">
              <span className="ledger-row-title"><strong>pizza_tools_recent_tools</strong></span>
              <span className="ledger-row-val">Memorizza gli ultimi calcolatori utilizzati sul dispositivo</span>
            </div>
            <div className="ledger-row">
              <span className="ledger-row-title"><strong>impastario_consent_v1</strong></span>
              <span className="ledger-row-val">Memorizza la tua scelta sul banner delle statistiche</span>
            </div>
          </div>
          <p>
            Questi dati non lasciano mai il tuo dispositivo e non sono accessibili ad altri siti web o a server esterni.
          </p>

          <h3>4. Come gestire o eliminare i dati memorizzati nel browser</h3>
          <p>
            Se desideri rimuovere i dati memorizzati nel tuo browser, puoi farlo in qualsiasi momento attraverso le impostazioni di sicurezza e cronologia del tuo programma di navigazione:
          </p>
          <ul>
            <li><strong>Google Chrome</strong>: Impostazioni → Privacy e sicurezza → Cancella dati di navigazione → Cookie e altri dati dei siti.</li>
            <li><strong>Mozilla Firefox</strong>: Impostazioni → Privacy e sicurezza → Cookie e dati dei siti web → Elimina dati.</li>
            <li><strong>Apple Safari</strong>: Preferenze → Privacy → Gestisci dati siti web → Rimuovi tutto.</li>
            <li><strong>Microsoft Edge</strong>: Impostazioni → Cookie e autorizzazioni sito → Gestisci ed elimina cookie e dati del sito.</li>
          </ul>

          <h3>5. Domande e chiarimenti</h3>
          <p>
            Per qualsiasi domanda relativa a questa informativa o alle scelte tecniche adottate, puoi consultare la nostra{' '}
            <Link href="/privacy-policy">Informativa sulla Privacy</Link> o scrivere alla redazione tecnica all’indirizzo{' '}
            <a href="mailto:contact@impastario.bond">contact@impastario.bond</a>.
          </p>
        </div>

        <aside className="editorial-meta-sidebar">
          <div className="editorial-sidebar-card">
            <h4>Esenzione banner</h4>
            <p>
              Poiché non utilizziamo cookie di profilazione né tracciamento di terzi, non è necessario alcun fastidioso banner di consenso bloccante.
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/privacy-policy">Informativa Privacy</Link></li>
              <li><Link href="/termini">Termini di Utilizzo</Link></li>
              <li><Link href="/contatti">Assistenza</Link></li>
            </ul>
          </div>

          <div className="editorial-sidebar-card">
            <h4>Memoria locale</h4>
            <p>
              Puoi azzerare ricette e preferiti in qualsiasi istante semplicemente svuotando la cache o la memoria locale del tuo browser.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
