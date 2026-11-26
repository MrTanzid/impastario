import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Impastario · Registro dell’Impasto per la Pizza',
    short_name: 'Impastario',
    description: 'Calcolatori tecnici gratuiti e guide di panificazione per pizza napoletana, teglia, tonda e lievito madre secondo la percentuale del panettiere.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f4ec',
    theme_color: '#242220',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
