import { ColorsContent } from './colors-content';

export const metadata = {
  title: 'Palettes de couleurs AVS | Buni',
  description: 'Palettes de démonstration AVS. Aucune provenance ou signification culturelle n’est attribuée sans source vérifiable.',
  openGraph: {
    title: 'Palettes de couleurs AVS | Buni',
    description: 'Palettes de démonstration AVS, sans attribution culturelle non vérifiée.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Palettes de couleurs AVS | Buni',
    description: 'Palettes de démonstration AVS, sans attribution culturelle non vérifiée.',
  },
};

export default function ColorsPage() {
  return <ColorsContent />;
}
