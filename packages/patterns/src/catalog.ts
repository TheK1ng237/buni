import type { PatternType, RegionType } from './registry';

export const PATTERN_CATALOG = [
  {
    id: 'kente-asante',
    type: 'kente',
    name: 'Kente Asante',
    cssClass: 'avs-pattern-kente-royale',
    origin: 'Ghana',
    region: 'west-africa',
    flag: 'GH',
    visualDescription: 'Interprétation graphique AVS',
    colors: ['#C0573E', '#D4A017', '#1D1D1B', '#F5EBE0'],
  },
  {
    id: 'ndop-bamoum',
    type: 'ndop',
    name: 'Ndop des Grassfields',
    cssClass: 'avs-pattern-ndop-sultan',
    origin: 'Cameroun',
    region: 'central-africa',
    flag: 'CM',
    visualDescription: 'Interprétation graphique AVS',
    colors: ['#2A4A6B', '#F5EBE0', '#8B4513', '#1D1D1B'],
  },
  {
    id: 'bogolan-malien',
    type: 'bogolan',
    name: 'Bogolan',
    cssClass: 'avs-pattern-bogolan-fanga',
    origin: 'Mali',
    region: 'west-africa',
    flag: 'ML',
    visualDescription: 'Interprétation graphique AVS',
    colors: ['#8B4513', '#D4A017', '#1D1D1B', '#F5EBE0'],
  },
  {
    id: 'adinkra-akan',
    type: 'adinkra',
    name: 'Aperçu Adinkra AVS',
    cssClass: 'avs-pattern-adinkra-sankofa',
    origin: 'À documenter',
    region: 'west-africa',
    flag: '',
    visualDescription: 'Composition graphique AVS',
    colors: ['#1D1D1B', '#C8A96E', '#F5EBE0', '#C0573E'],
  },
  {
    id: 'ndebele-amabhaxa',
    type: 'ndebele',
    name: 'Aperçu Ndebele AVS',
    cssClass: 'avs-pattern-ndebele-amabhaxa',
    origin: 'À documenter',
    region: 'south-africa',
    flag: '',
    visualDescription: 'Composition graphique AVS',
    colors: ['#4A6741', '#C0573E', '#D4A017', '#1D1D1B'],
  },
  {
    id: 'wax-dakar',
    type: 'wax',
    name: 'Aperçu Wax AVS',
    cssClass: 'avs-pattern-wax-dakar',
    origin: 'À documenter',
    region: 'west-africa',
    flag: '',
    visualDescription: 'Composition graphique AVS',
    colors: ['#C0573E', '#2A4A6B', '#D4A017', '#F5EBE0'],
  },
  {
    id: 'kuba-kasai',
    type: 'kuba',
    name: 'Aperçu Kuba AVS',
    cssClass: 'avs-pattern-kuba-kasai',
    origin: 'À documenter',
    region: 'central-africa',
    flag: '',
    visualDescription: 'Composition graphique AVS',
    colors: ['#4A6741', '#C8A96E', '#1D1D1B', '#F5EBE0'],
  },
  {
    id: 'berber-amazigh',
    type: 'berber',
    name: 'Aperçu Amazigh AVS',
    cssClass: 'avs-pattern-berber-amazigh',
    origin: 'À documenter',
    region: 'north-africa',
    flag: '',
    visualDescription: 'Composition graphique AVS',
    colors: ['#1D1D1B', '#C0573E', '#F5EBE0', '#D4A017'],
  },
] as const satisfies readonly {
  id: string;
  type: PatternType;
  name: string;
  cssClass: string;
  origin: string;
  region: RegionType;
  flag: string;
  visualDescription: string;
  colors: readonly [string, string, string, string];
}[];
