import {Directory} from '@/components/Site';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Tutti i calcolatori per la pizza | 17 Pizza Dough Calculators',
  description: 'Cerca e filtra 17 strumenti gratuiti per impasto, idratazione, lievitazione, orari a ritroso, forno e pizzeria. Free pizza dough calculators with Baker’s Math.',
  keywords: 'calcolatori pizza, pizza dough calculator, calcolo idratazione pizza, lievitazione pizza, biga calculator, poolish calculator, sourdough pizza, pizza baking schedule',
  alternates: {
    canonical: '/calcolatori',
  },
};

export default function Page() {
  return <Directory />;
}
