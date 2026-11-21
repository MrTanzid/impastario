import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container page-section">
      <div className="section-masthead">
        <div>
          <h2>Pagina non trovata</h2>
          <p className="section-desc">L’indirizzo richiesto non è presente nel registro.</p>
        </div>
      </div>
      <div className="ledger-box" style={{maxWidth: '600px'}}>
        <p className="article-paragraph">
          Controlla il link oppure apri il registro generale con tutti i diciassette strumenti di calcolo.
        </p>
        <div style={{marginTop: 'var(--space-md)'}}>
          <Link className="btn" href="/calcolatori">
            Apri tutti i calcolatori
          </Link>
        </div>
      </div>
    </main>
  );
}
