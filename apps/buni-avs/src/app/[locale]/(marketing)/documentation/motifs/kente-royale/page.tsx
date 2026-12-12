import type { Metadata } from 'next';
import { DocPageTemplate, type DocTocEntry } from '../../doc-page-template';
import { MotifSheet, type MotifData } from '../../motif-sheet';
import { useTranslations } from '@/i18n';

export const metadata: Metadata = { title: 'Kente Asante', description: 'Présentation documentée du kente et de son aperçu graphique AVS.' };

export default function KenteRoyalePage() {
  const t = useTranslations('documentation.motifs.kenteRoyale');
  const motif: MotifData = {
    name: t('title'),
    pattern: 'avs-pattern-kente-royale',
    origin: t('origin'),
    ethnicGroup: 'Akan',
    country: t('country'),
    region: t('region'),
    meaning: t('meaning'),
    uses: [t('uses.ceremonial'), t('uses.wedding'), t('uses.regalia'), t('uses.diplomacy')],
    symbolism: t('symbolism'),
    history: t('history'),
    variants: [
      { name: t('variants.adweneasa'), pattern: 'avs-pattern-kente-royale', note: t('variantNote') },
      { name: t('variants.oyokoman'), pattern: 'avs-pattern-kente-royale', note: t('variantNote') },
      { name: t('variants.sikaFreMogya'), pattern: 'avs-pattern-kente-royale', note: t('variantNote') },
    ],
    bibliography: [
      { label: 'The Metropolitan Museum of Art — Kente, objet 85576', url: 'https://www.metmuseum.org/art/collection/search/85576' },
    ],
  };
  const toc: DocTocEntry[] = [
    { id: 'exemples', label: t('toc.sheet'), level: 2 },
    { id: 'bonnes-pratiques', label: t('toc.practices'), level: 2 },
  ];

  return (
    <DocPageTemplate
      space={{ label: t('space'), color: '#D4A017', icon: 'th-large' }}
      title={t('title')}
      summary={t('summary')}
      explanation={<p>{t('explanation')}</p>}
      interactive={<MotifSheet motif={motif} />}
      bestPractices={<p>{t('practice')}</p>}
      toc={toc}
      prev={{ href: '/documentation/motifs/ndop-bamoum', title: t('prev') }}
      next={{ href: '/documentation/motifs/bogolan-fanga', title: t('next') }}
    />
  );
}