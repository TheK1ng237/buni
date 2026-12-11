import { PATTERN_CATALOG, type Pattern } from '@buni-design/patterns';

/**
 * Pattern documentation data.
 * 
 * Add new patterns here with their documentation.
 * This file is separate from the component for easy maintenance.
 * 
 * Structure:
 * - id: unique identifier
 * - slug: URL slug
 * - nameFr: French name
 * - localName: Local name
 * - type: Pattern type (ndop, kente, etc.)
 * - cssClass: short CSS class used for the pattern preview (e.g., 'ndop')
 * - origin: Geographic and cultural origin
 * - era: Time period
 * - colors: Color palette with meanings
 * - summary: Brief description
 * - history: Historical background
 * - technique: How it's made
 * - symbolism: Symbolic meanings
 * - ceremonial: When/how it's used
 * - symbols: Individual pattern symbols
 * - sources: References and sources
 */




const PATTERN_DETAILS: Pattern[] = [
  {
    imgUrl: "",
    status: "published" as const,
    id: 'kente-asante',
    slug: 'kente-asante',
    name: 'Kente Asante',
    localName: 'Kente',
    type: 'kente',
    cssClass: 'kente',
    previewClass: 'avs-pattern-kente-royale',
    origin: {
      people: 'Peuple Akan — Ashanti',
      region: 'west-africa',
      country: 'Ghana',
      flag: '🇬🇭',
      coords: [6.6885, -1.6244],
    },
    era: 'Tradition vivante; pièce du Met consultée datée du XIXe siècle',
    license: 'cc-by',
    colors: [
      { hex: '#D4A017', name: 'Or AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      { hex: '#1D1D1B', name: 'Noir AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      { hex: '#C0573E', name: 'Rouge AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      { hex: '#4A6741', name: 'Vert AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
    ],
    summary: 'Le catalogue du Met documente un tissu de prestige masculin Asante-Akan du XIXe siècle, provenant de Kumasi et réalisé en coton et soie. L’aperçu CSS AVS est une interprétation graphique, pas la reproduction de cette pièce.',
    history: 'Les détails historiques varient selon les pièces et les traditions de tissage. Cette fiche s’appuie sur l’objet du Met no 85576, attribué à un artiste Asante-Akan et daté du XIXe siècle; elle ne reprend pas les récits d’origine comme des faits établis.',
    technique: 'Le Kente est décrit comme un textile composé de bandes étroites tissées séparément puis assemblées. La notice du Met pour l’objet no 85576 précise les matériaux coton et soie.',
    symbolism: {
      meaning: 'Des noms et compositions peuvent porter des significations propres à une pièce et à son contexte. Aucune signification universelle n’est attribuée ici aux couleurs de l’aperçu CSS AVS.',
      keywords: ['interprétation AVS', 'contexte à vérifier'],
      usage: 'À vérifier pour chaque pièce',
    },
    ceremonial: 'La notice du Met qualifie la pièce no 85576 de tissu de prestige; les usages ne sont pas généralisés à toutes les communautés ou à toutes les pièces.',
    symbols: [],
    sources: [
      'https://www.metmuseum.org/art/collection/search/85576',
    ],
    downloads: 0,
    views: 0,
    
    featured: false
  },



  
  {
    imgUrl: "",
    status: "published" as const,
    id: 'ndop-bamoum',
    slug: 'ndop-bamoum',
    name: 'Ndop des Grassfields',
    localName: 'Ndop',
    type: 'ndop',
    cssClass: 'ndop',
    previewClass: 'avs-pattern-ndop-sultan',
    origin: {
      people: 'Peuples des Grassfields (Bamiléké et Bamum selon les pièces)',
      region: 'central-africa',
      country: 'Cameroun',
      flag: '🇨🇲',
      coords: [5.7239, 10.9055],
    },
    era: 'Tradition vivante; pièces documentées des XIXe et XXe siècles',
    license: 'cc-by',
    colors: [
      {
        hex: '#0D2340',
        name: 'Indigo',
        meaning: 'Couleur de cette interprétation graphique AVS.',
      },
      { hex: '#C8A96E', name: 'Ocre AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      {
        hex: '#F5EBE0',
        name: 'Écru',
        meaning: 'Couleur de cette interprétation graphique AVS.',
      },
    ],
    summary: 'Le ndop est un textile de prestige des Grassfields camerounais. Une notice du Textile Museum of Canada documente une pièce en coton filé à la main, tissée en bandes, assemblée puis teinte à l’indigo par réserve cousue.',
    history: 'Le Textile Museum of Canada indique que les peuples bamileke et bamum importaient au XIXe siècle des étoffes de ndop de la région de Wukari, au Nigeria, où elles étaient fabriquées par les Jukun. Selon cette notice, vers 1910 le roi Njoya encouragea la production locale par des tisserands et teinturiers. Ces éléments ne justifient pas une origine exclusivement bamum.',
    technique: 'Des bandes de coton filé à la main sont assemblées; des réserves sont cousues avec du fil de raphia avant la teinture à l’indigo. Le fil de réserve est ensuite retiré pour révéler le motif.',
    symbolism: {
      meaning: 'Les significations doivent être rattachées à un motif, un objet et une communauté précis. Aucune signification traditionnelle n’est attribuée à la grille CSS AVS.',
      keywords: ['interprétation AVS', 'contexte à vérifier'],
      usage: 'À vérifier pour chaque pièce',
    },
    ceremonial: 'Des pièces documentées ont servi à délimiter des espaces royaux et rituels, à être portées comme étoffes de corps et de fond lors de cérémonies. Les usages précis dépendent de la pièce et du contexte.',
    symbols: [],
    sources: [
      'https://textilemuseum.ca/collection/royal-display-cloth-ndop-t94-3021/',
    ],
    downloads: 0,
    views: 0,
    
    featured: false
  },
  {
    imgUrl: "",
    status: "published" as const,
    id: 'bogolan-malien',
    slug: 'bogolan-malien',
    name: 'Bogolan (aperçu AVS)',
    localName: 'Bògòlanfini',
    type: 'bogolan',
    cssClass: 'bogolan',
    previewClass: 'avs-pattern-bogolan-fanga',
    origin: {
      people: 'Peuples Bamana, Mandé',
      region: 'west-africa',
      country: 'Mali',
      flag: '🇲🇱',
      coords: [13.46, -6.27],
    },
    era: 'Tradition vivante; pièce du Met consultée datée de la première moitié du XXe siècle',
    license: 'cc-by',
    colors: [
      { hex: '#8B4513', name: 'Brun AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      { hex: '#5C2E0E', name: 'Brun foncé AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
      { hex: '#F5EBE0', name: 'Écru AVS', meaning: 'Couleur de cette interprétation graphique AVS.' },
    ],
    summary: 'Le Met documente un bògòlanfini bamana du Mali, daté de la première moitié du XXe siècle. Sa notice décrit un tissu de coton tissé en bandes puis décoré par réserve avec des extraits végétaux et de la boue; l’aperçu CSS AVS n’est pas une reproduction de l’objet.',
    history: 'La pièce du Met no 312395 est datée de la première moitié du XXe siècle. Cette date concerne l’objet catalogué, et non l’ancienneté générale de la tradition.',
    technique: 'Dans la notice du Met, des bandes de coton tissées par des hommes sont assemblées, puis décorées par des femmes au moyen d’un procédé de réserve utilisant des extraits de plantes et de la boue.',
    symbolism: {
      meaning: 'Selon la notice du Met, des motifs précis peuvent représenter des objets du quotidien et, combinés, exprimer un proverbe, un chant, un message ou un événement historique. Ces significations ne sont pas transposées à l’aperçu CSS AVS.',
      keywords: ['motifs contextuels', 'interprétation AVS'],
      usage: 'À vérifier pour chaque pièce',
    },
    ceremonial: 'La notice du Met décrit un wrapper particulier porté lors de périodes de transition, notamment avant le mariage ou après un accouchement. Cet usage est rattaché à l’objet catalogué et n’est pas présenté comme universel.',
    symbols: [],
    sources: [
      'https://www.metmuseum.org/art/collection/search/312395',
    ],
    downloads: 0,
    views: 0,
    
    featured: false
  },
  {
    imgUrl: '',
    status: "published" as const,
    id: 'adinkra-akan',
    slug: 'adinkra-akan',
    name: 'Aperçu Adinkra AVS',
    localName: 'Adinkra',
    type: 'adinkra',
    cssClass: 'adinkra',
    previewClass: 'avs-pattern-adinkra-sankofa',
    origin: {
      people: 'Attribution à documenter',
      region: 'west-africa',
      country: 'À vérifier',
      flag: '',
    },
    era: 'À documenter',
    license: 'proprietary',
    colors: [
      {
        hex: '#1A0F00',
        name: 'Noir AVS',
        meaning: 'Couleur de l’aperçu AVS; aucune signification traditionnelle attribuée.',
      },
      { hex: '#D4A017', name: 'Or AVS', meaning: 'Couleur de l’aperçu AVS; aucune signification traditionnelle attribuée.' },
      { hex: '#C0573E', name: 'Rouge AVS', meaning: 'Couleur de l’aperçu AVS; aucune signification traditionnelle attribuée.' },
    ],
    summary: 'Aperçu graphique AVS. Les informations historiques, les techniques et les significations restent à vérifier à partir de références institutionnelles.',
    history: 'À documenter à partir de sources vérifiées; aucun récit d’origine n’est présenté comme un fait établi.',
    technique: 'À vérifier à partir d’une pièce textile et d’une référence documentées.',
    symbolism: {
      meaning: 'Aucune signification n’est attribuée sans référence précise à un symbole et à son contexte.',
      keywords: [],
      usage: 'À vérifier pour chaque symbole et chaque pièce.',
    },
    ceremonial: 'À vérifier selon la pièce, la période et le contexte documentés.',
    symbols: [],
    sources: [],
    downloads: 0,
    views: 0,
    
    featured: false
  },
  {
    imgUrl: '',
    status: 'published',
    id: 'kuba-kasai',
    slug: 'kuba-kasai',
    name: 'Kuba Kasai',
    localName: 'Kuba',
    type: 'kuba',
    cssClass: 'avs-pattern-kuba-kasai',
    previewClass: 'avs-pattern-kuba-kasai',
    origin: {
      people: 'Peuple Kuba',
      region: 'central-africa',
      country: 'République démocratique du Congo',
      flag: '🇨🇩',
    },
    era: 'À documenter',
    license: 'cc-by',
    colors: [
      { hex: '#8B7355', name: 'Brun', meaning: 'Palette de l’aperçu du motif.' },
      { hex: '#D2B48C', name: 'Beige', meaning: 'Palette de l’aperçu du motif.' },
      { hex: '#241C18', name: 'Brun foncé', meaning: 'Palette de l’aperçu du motif.' },
    ],
    summary: 'Aperçu Kuba Kasai de la galerie d’accueil. Les informations culturelles détaillées seront ajoutées après validation de sources documentaires.',
    symbolism: {
      meaning: 'À documenter à partir de sources culturelles vérifiées.',
      keywords: [],
      usage: 'À documenter',
    },
    symbols: [],
    sources: ['Galerie de motifs de la page d’accueil.'],
    downloads: 0,
    views: 0,
    featured: false,
  },
];

const detailsById = new Map(PATTERN_DETAILS.map((pattern) => [pattern.id, pattern]));

export const PATTERNS_DOCS: Pattern[] = PATTERN_CATALOG.map((catalogPattern) => {
  const details = detailsById.get(catalogPattern.id);
  if (details) {
    return {
      ...details,
      slug: catalogPattern.id,
      name: catalogPattern.name,
      type: catalogPattern.type,
      cssClass: catalogPattern.type,
      previewClass: catalogPattern.cssClass,
      origin: {
        ...details.origin,
        country: catalogPattern.origin,
        region: catalogPattern.region,
        flag: details.origin.flag ?? catalogPattern.flag,
      },
    };
  }

  return {
    id: catalogPattern.id,
    slug: catalogPattern.id,
    name: catalogPattern.name,
    localName: catalogPattern.name,
    type: catalogPattern.type,
    cssClass: catalogPattern.type,
    previewClass: catalogPattern.cssClass,
    imgUrl: '',
    status: 'published',
    origin: {
      people: catalogPattern.origin,
      region: catalogPattern.region,
      country: catalogPattern.origin,
      flag: catalogPattern.flag,
    },
    era: 'À documenter',
    license: 'cc-by',
    colors: catalogPattern.colors.map((hex) => ({
      hex,
      name: hex,
      meaning: 'Couleur présente dans le motif CSS.',
    })),
    summary: `Aperçu ${catalogPattern.name} du catalogue de motifs. Les informations historiques détaillées restent à documenter.`,
    symbolism: {
      meaning: 'À documenter à partir de sources culturelles vérifiées.',
      keywords: [],
      usage: 'À documenter',
    },
    symbols: [],
    sources: ['Catalogue de motifs @buni-design/patterns.'],
    downloads: 0,
    views: 0,
    featured: false,
  };
});