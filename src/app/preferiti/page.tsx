import type {Metadata} from 'next';
import {Favorites} from '@/components/Site';

export const metadata: Metadata = {
  title: 'Preferiti e Ricette Salvate',
  description: 'Le tue ricette e i tuoi calcoli salvati localmente nel browser.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <Favorites />;
}
