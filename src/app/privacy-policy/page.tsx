import Link from 'next/link';

export const metadata = {
  title: 'Informativa sulla privacy (GDPR) · Impastario',
  description: 'Informativa completa sul trattamento dei dati personali ai sensi dell’art. 13 del Regolamento UE 2016/679 (GDPR). Nessuna raccolta di dati personali.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Informativa sulla privacy</h1>
          <p className="section-desc">
            Trasparenza e protezione dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR).
          </p>
        </div>
      </div>

      <div className="editorial-page-grid">
        <div className="editorial-main-content">
          <h3>1. Titolare del trattamento</h3>
          <p>
            Il titolare del trattamento dei dati per la piattaforma <strong className="notranslate" translate="no">Impastario</strong> (disponibile all’indirizzo{' '}
            <a href="https://impastario.bond">https://impastario.bond</a>) è la redazione di <span className="notranslate" translate="no">Impastario</span>, contattabile per qualsiasi chiarimento o richiesta all’indirizzo email{' '}
            <a href="mailto:contact@impastario.bond">contact@impastario.bond</a>.
          </p>

          <h3>2. Principi di privacy by design e assenza di account</h3>
          <p>
            <span className="notranslate" translate="no">Impastario</span> è progettato secondo i principi di <em>privacy by design</em> e minimizzazione dei dati (art. 5 GDPR):
          </p>
          <ul>
            <li>Non è richiesta alcuna registrazione né creazione di account per utilizzare i calcolatori.</li>
            <li>Non vengono richiesti nomi, numeri di telefono, indirizzi fisici o credenziali d’accesso.</li>
            <li>
              Tutti i calcoli (idratazione, grammature di farina, dosi di lievito, temperature) vengono eseguiti
              esclusivamente lato client tramite il motore JavaScript del tuo browser. Nessun dato inserito nei campi di calcolo viene trasmesso a server esterni.
            </li>
          </ul>

          <h3>3. Dati salvati localmente (LocalStorage)</h3>
          <p>
            Quando utilizzi la funzione di salvataggio delle ricette o selezioni dei calcolatori preferiti, tali informazioni vengono salvate
            esclusivamente nella memoria tecnica locale del tuo browser (<em>window.localStorage</em>). Questi dati rimangono memorizzati unicamente sul tuo dispositivo e possono essere eliminati in qualsiasi momento svuotando la cache del browser.
          </p>

          <h3>4. Dati di navigazione e log di sistema</h3>
          <p>
            I sistemi informatici e le procedure software preposte al funzionamento di questo sito acquisiscono, nel corso del loro normale esercizio, alcuni dati di trasmissione la cui trasmissione è implicita nell’uso dei protocolli di comunicazione di Internet (es. indirizzi IP anonimizzati, tipo di browser, timestamp della richiesta, URL richiesta). Questi dati vengono utilizzati al solo fine di ricavare informazioni statistiche anonime sull’uso del sito e per controllarne il corretto funzionamento e la sicurezza dell’infrastruttura.
          </p>

          <h3>5. Cookie, consenso e misurazione statistica</h3>
          <p>
            <span className="notranslate" translate="no">Impastario</span> integra Google Tag Manager con <strong>Google Consent Mode v2</strong> impostato di default su stato negato (<code>analytics_storage: denied</code>, <code>ad_storage: denied</code>). Eventuali rilevazioni statistiche aggregate vengono attivate solo previo consenso esplicito tramite il banner dedicato. Per i dettagli sulle chiavi tecniche in LocalStorage e sulla revoca del consenso, consulta la nostra{' '}
            <Link href="/cookie-policy">Informativa sui Cookie</Link>.
          </p>

          <h3>6. Base giuridica del trattamento</h3>
          <p>
            La base giuridica che legittima il trattamento dei dati tecnici di navigazione è il legittimo interesse del titolare a garantire la sicurezza, l’integrità tecnica e la corretta erogazione dei servizi web (art. 6, par. 1, lett. f del GDPR).
          </p>

          <h3>7. Diritti dell’interessato</h3>
          <p>
            Ai sensi degli articoli 15-22 del Regolamento UE 2016/679, l’interessato ha il diritto di chiedere al titolare l’accesso ai propri dati, la rettifica, la cancellazione o la limitazione del trattamento. Poiché <span className="notranslate" translate="no">Impastario</span> non conserva dati identificativi personali né associa i log tecnici a profili utente, l’esercizio dei diritti può essere inoltrato all’indirizzo <a href="mailto:contact@impastario.bond">contact@impastario.bond</a>.
          </p>
          <p>
            Resta salvo il diritto di proporre reclamo all’Autorità Garante per la Protezione dei Dati Personali (Piazza Venezia 11, 00187 Roma, <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>).
          </p>

          <h3>8. Modifiche a questa informativa</h3>
          <p>
            La presente informativa sulla privacy è aggiornata al mese di Novembre 2026. Eventuali aggiornamenti tecnici o normativi verranno pubblicati tempestivamente su questa pagina.
          </p>
        </div>

        <aside className="editorial-meta-sidebar">
          <div className="editorial-sidebar-card">
            <h4>Riferimenti del titolare</h4>
            <p>
              Per esercizio dei diritti GDPR o chiarimenti sulla gestione dei dati:
            </p>
            <p style={{fontWeight: 600, color: 'var(--color-ink)'}}>
              contact@impastario.bond
            </p>
            <ul className="editorial-quick-links">
              <li><Link href="/cookie-policy">Cookie Policy estesa</Link></li>
              <li><Link href="/termini">Termini e Condizioni</Link></li>
              <li><Link href="/disclaimer">Disclaimer e Note legali</Link></li>
              <li><Link href="/contatti">Canali di contatto</Link></li>
            </ul>
          </div>

          <div className="editorial-sidebar-card">
            <h4>Nessun tracciamento</h4>
            <p>
              Tutte le formule matematiche e i calcolatori operano offline e in locale. Nessun cookie di terze parti viene salvato.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
