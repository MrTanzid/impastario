import Link from 'next/link';
import {Mail, MessageSquare, ShieldCheck, HelpCircle} from 'lucide-react';

export const metadata = {
  title: 'Contatti e segnalazioni tecniche · Impastario',
  description: 'Canali di contatto con la redazione tecnica di Impastario per supporto, segnalazione formule, proposte di calcolatori e privacy.',
};

export default function ContattiPage() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h1>Contatti e assistenza</h1>
          <p className="section-desc">
            Canali ufficiali per comunicare con la redazione tecnica di <span className="notranslate" translate="no">Impastario</span>.
          </p>
        </div>
      </div>

      <div className="editorial-main-content">
        <p>
          Siamo sempre aperti al confronto con panificatori, pizzaioli professionisti e appassionati di lievitazione. Per qualunque richiesta, segnalazione tecnica o suggerimento puoi fare riferimento ai canali sotto indicati:
        </p>

        <div className="tools-grid" style={{marginBlock: 'var(--space-xl)'}}>
          <div className="ledger-box">
            <div className="ledger-header">
              <h3>Supporto & Formule</h3>
              <span className="ledger-label">Tecnico</span>
            </div>
            <p className="section-desc">
              Per segnalare refusi nei calcoli, anomalie matematiche o proporre l&apos;integrazione di nuove ricette.
            </p>
            <div style={{marginTop: 'var(--space-md)'}}>
              <a href="mailto:contact@impastario.bond" className="btn btn-secondary btn-small">
                <Mail size={14} aria-hidden="true" />
                <span>contact@impastario.bond</span>
              </a>
            </div>
          </div>

          <div className="ledger-box">
            <div className="ledger-header">
              <h3>Redazione & Stampa</h3>
              <span className="ledger-label">Editoriale</span>
            </div>
            <p className="section-desc">
              Per collaborazioni editoriali, contributi scientifici sul nostro blog o informazioni sul progetto.
            </p>
            <div style={{marginTop: 'var(--space-md)'}}>
              <a href="mailto:contact@impastario.bond" className="btn btn-secondary btn-small">
                <Mail size={14} aria-hidden="true" />
                <span>contact@impastario.bond</span>
              </a>
            </div>
          </div>

          <div className="ledger-box">
            <div className="ledger-header">
              <h3>Privacy & Diritti</h3>
              <span className="ledger-label">Legale</span>
            </div>
            <p className="section-desc">
              Per domande relative alla gestione dei dati, all&apos;esercizio dei diritti GDPR o chiarimenti sulla memoria locale.
            </p>
            <div style={{marginTop: 'var(--space-md)'}}>
              <a href="mailto:contact@impastario.bond" className="btn btn-secondary btn-small">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>contact@impastario.bond</span>
              </a>
            </div>
          </div>
        </div>

        <h3>Tempistiche di risposta e gestione segnalazioni</h3>
        <p>
          La redazione esamina periodicamente ogni messaggio ricevuto. Le segnalazioni riguardanti l&apos;accuratezza delle formule matematiche o correzioni su tabelle delle farine vengono analizzate e rilasciate nel codice del sito con priorità.
        </p>
        <p>
          Per maggiori dettagli sulle modalità di erogazione e di navigazione, puoi consultare i nostri{' '}
          <Link href="/termini">Termini di utilizzo</Link> e la nostra{' '}
          <Link href="/privacy-policy">Informativa sulla privacy</Link>.
        </p>
      </div>
    </main>
  );
}
