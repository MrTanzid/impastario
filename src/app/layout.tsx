import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { SiteHeader } from '@/components/SiteHeader';
import { BackToTop } from '@/components/BackToTop';
import { CommandMenu } from '@/components/CommandMenu';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#faf6ee',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://impastario.bond'),
  title: {
    default: 'Impastario · Registro & Calcolatori per la Pizza | Pizza Dough Calculator',
    template: '%s · Impastario',
  },
  description: 'Registro italiano e calcolatori gratuiti per impasti, idratazione, lievitazione, preimpasti e gestione del forno. Free professional pizza dough calculator, baker’s math, fermentation and hydration tools.',
  keywords: 'calcolatore pizza, pizza dough calculator, idratazione pizza, pizza hydration calculator, lievitazione pizza, pizza fermentation calculator, biga pizza calculator, poolish calculator, baker math, lievito madre pizza, sourdough pizza dough, peso panetto, dough ball weight, teglia alla romana, pizza pan calculator',
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Impastario',
    title: 'Impastario · Registro & Calcolatori per la Pizza',
    description: 'Registro di precisione per impasti, idratazione, lievitazione e cottura della pizza.',
    url: 'https://impastario.bond',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Impastario · Registro & Calcolatori per la Pizza',
      },
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        type: 'image/svg+xml',
        alt: 'Impastario · Registro & Calcolatori per la Pizza',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Impastario · Registro & Calcolatori per la Pizza',
    description: 'Calcoli al grammo per impasti pizza, idratazione e maturazione.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon-48x48.png" sizes="48x48" type="image/png" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        {/* Brand identity protection against browser auto-translation */}
        <meta name="application-name" content="Impastario" translate="no" className="notranslate" />
        <meta name="apple-mobile-web-app-title" content="Impastario" translate="no" className="notranslate" />
        <meta property="og:site_name" content="Impastario" translate="no" className="notranslate" />
        <meta name="brand" content="Impastario" translate="no" className="notranslate" />
        <meta name="brand_name" content="Impastario" translate="no" className="notranslate" />
        <meta name="author" content="Impastario" translate="no" className="notranslate" />
        <meta name="publisher" content="Impastario" translate="no" className="notranslate" />
        <meta name="copyright" content="Impastario" translate="no" className="notranslate" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Narrow:ital,wght@0,400..700;1,400..700&family=Bevan:ital@0;1&family=Six+Caps&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://impastario.bond/#organization',
                  name: 'Impastario',
                  alternateName: ['Impastario Pizza Tools', 'Pizza Dough Calculator'],
                  url: 'https://impastario.bond',
                  logo: {
                    '@type': 'ImageObject',
                    '@id': 'https://impastario.bond/#logo',
                    url: 'https://impastario.bond/logo-512x512.png',
                    contentUrl: 'https://impastario.bond/logo-512x512.png',
                    caption: 'Impastario · Registro dell’Impasto',
                    width: 512,
                    height: 512,
                  },
                  image: 'https://impastario.bond/logo-512x512.png',
                  description: 'Registro di calcolo e formule scientifiche per la panificazione e la pizza italiana. Free precision pizza dough calculator and baker’s math tools.',
                  email: 'contact@impastario.bond',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://impastario.bond/#website',
                  url: 'https://impastario.bond',
                  name: 'Impastario · Registro & Calcolatori per la Pizza',
                  alternateName: ['Impastario', 'Pizza Dough Calculator', 'Calcolatore Pizza'],
                  publisher: { '@id': 'https://impastario.bond/#organization' },
                  inLanguage: ['it-IT', 'en-US'],
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: 'https://impastario.bond/calcolatori?q={search_term_string}',
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {/* Google Analytics / Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5P9PXBRT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        <SiteHeader />

        {children}

        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col">
                <Logo href="/" />
                <p className="section-desc" style={{ marginTop: 'var(--space-sm)' }}>
                  Registro di strumenti per pianificare impasti, idratazione, curve di lievitazione e gestione forno. Nessun account richiesto, ricette salvate localmente nel browser.
                </p>
              </div>
              <div className="footer-col">
                <h3>Esplora</h3>
                <nav className="footer-nav" aria-label="Menu navigazione footer">
                  <Link className="footer-link" href="/calcolatori">Tutti i 17 calcolatori</Link>
                  <Link className="footer-link" href="/calcolo-idratazione-impasto-pizza">Calcolo idratazione</Link>
                  <Link className="footer-link" href="/calcolo-orari-impasto-lievitazione-pizza">Pianificatore orari impasto</Link>
                  <Link className="footer-link" href="/calcolatore-lievito-madre-licoli-pizza">Lievito madre & Li.Co.Li</Link>
                  <Link className="footer-link" href="/glossario">Glossario tecnico della pizza</Link>
                  <Link className="footer-link" href="/blog">Blog di panificazione</Link>
                  <Link className="footer-link" href="/guide">Guide pratiche</Link>
                  <Link className="footer-link" href="/preferiti">Ricette salvate</Link>
                </nav>
              </div>
              <div className="footer-col">
                <h3>Informazioni</h3>
                <nav className="footer-nav" aria-label="Menu informazioni legali">
                  <Link className="footer-link" href="/chi-siamo">Chi siamo</Link>
                  <Link className="footer-link" href="/contatti">Contatti</Link>
                  <Link className="footer-link" href="/privacy-policy">Privacy policy</Link>
                  <Link className="footer-link" href="/cookie-policy">Cookie policy</Link>
                  <Link className="footer-link" href="/termini">Termini di utilizzo</Link>
                  <Link className="footer-link" href="/disclaimer">Note legali & sicurezza</Link>
                </nav>
              </div>
            </div>

            <div className="footer-colophon">
              <div>
                © {new Date().getFullYear()} <span className="notranslate" translate="no">Impastario</span> · Formule e registro per la panificazione italiana.
              </div>
              <div className="photo-credits">
                Fotografie documentarie: <a href="https://commons.wikimedia.org/wiki/File:Baker_woman%27s_hands_kneading_bread_dough.jpg" rel="noopener noreferrer" target="_blank">Shixart1985</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Pizza_baker_woman_stone_oven_2.jpg" rel="noopener noreferrer" target="_blank">Øyvind Holmstad</a> (CC BY-SA 4.0).
              </div>
            </div>
          </div>
        </footer>

        {/* Floating Back to Top Button and Global Command Menu (Cmd+K) */}
        <BackToTop />
        <CommandMenu />

        <script
          dangerouslySetInnerHTML={{
            __html: `window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector('[data-slot="' + k + '"]'); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } }; document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });`,
          }}
        />
      </body>
    </html>
  );
}
