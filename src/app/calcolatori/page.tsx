import {Directory} from '@/components/Site';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Tutti i 17 Calcolatori per Impasto Pizza',
  description: 'Cerca e filtra 17 calcolatori gratuiti per impasto pizza, idratazione, lievitazione, orari a ritroso, biga, poolish, lievito madre e forno.',
  alternates: {
    canonical: '/calcolatori',
  },
  openGraph: {
    title: 'Tutti i 17 Calcolatori per Impasto Pizza · Impastario',
    description: 'Strumenti gratuiti basati sulla percentuale del panettiere per dosare farina, acqua, lievito e temperatura.',
    url: 'https://impastario.bond/calcolatori',
    images: [{url: '/og-image.png', width: 1200, height: 630, alt: 'Tutti i calcolatori pizza · Impastario'}],
  },
};

export default function Page() {
  return <Directory />;
}
