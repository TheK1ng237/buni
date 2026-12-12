// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export type Role = 'primary' | 'secondary' | 'accent' | 'neutral';

export interface ComboColor {
  role:    Role;
  name:    string;
  hex:     string;
  meaning: string;
  origin:  string;
  css:     string;
}

export interface Combo {
  id:          string;
  name:        string;
  origin:      string;
  description: string;
  patternCSS:  string;
  colors:      ComboColor[];
  accentClass: string;
  accentHex:   string;
  region?:     string;
  culture?:    string;
  theme?:      string;
}

export type ExportFormat = 'css' | 'json' | 'tailwind';
export type FilterType = 'region' | 'culture' | 'theme';
export type FilterValue = string;

// ─────────────────────────────────────────────────────────────────────────────
// DATA — palettes graphiques de démonstration AVS
// ─────────────────────────────────────────────────────────────────────────────

export const COMBOS: Combo[] = [
  {
    id: 'avs-core', name: 'Palette de base AVS', origin: 'Palette AVS',
    accentClass: 'text-avs-primary', accentHex: '#C0573E',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',   hex: '#C0573E', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS',    css: '--avs-primary'   },
      { role: 'secondary', name: 'Secondaire', hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',   origin: 'Palette AVS',      css: '--avs-secondary' },
      { role: 'accent',    name: 'Accent',    hex: '#1D1D1B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',   origin: 'Palette AVS',     css: '--avs-accent'    },
      { role: 'neutral',   name: 'Neutre',      hex: '#B0C4C8', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',       origin: 'Palette AVS', css: '--avs-mist'      },
    ],
  },
  {
    id: 'kente', name: 'Aperçu Kente AVS', origin: 'Palette AVS',
    accentClass: 'text-avs-kente', accentHex: '#D4A017',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-kente-royale',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',  hex: '#D4A017', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-kente'     },
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-secondary' },
      { role: 'accent',    name: 'Accent',  hex: '#1D1D1B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-accent'    },
      { role: 'neutral',   name: 'Neutre',    hex: '#C0573E', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-primary'   },
    ],
  },
  {
    id: 'ndop', name: 'Aperçu Ndop AVS', origin: 'Palette AVS',
    accentClass: 'text-avs-indigo', accentHex: '#2A4A6B',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-ndop-sultan',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#0D2340', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--ndop-indigo'  },
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-secondary'},
      { role: 'accent',    name: 'Accent', hex: '#C8A96E', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-raffia'   },
      { role: 'neutral',   name: 'Neutre',   hex: '#A8CCCC', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-nile'     },
    ],
  },
  {
    id: 'earth', name: 'Tons terre', origin: 'Palette AVS',
    accentClass: 'text-avs-earth', accentHex: '#8B4513',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-bogolan-fanga',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#8B4513', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-earth'    },
      { role: 'secondary', name: 'Secondaire',   hex: '#E8C99A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--earth-sand'   },
      { role: 'accent',    name: 'Accent', hex: '#5C3317', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--earth-baobab' },
      { role: 'neutral',   name: 'Neutre',   hex: '#D4A882', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--earth-clay'   },
    ],
  },
  {
    id: 'mali-mud', name: 'Aperçu bògòlanfini AVS', origin: 'Palette AVS',
    accentClass: 'text-avs-mud', accentHex: '#8B7355',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-bogolan-fanga',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',    hex: '#8B7355', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-mud-clay'   },
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-secondary'  },
      { role: 'accent',    name: 'Accent',   hex: '#2C2C2C', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-mud-black'  },
      { role: 'neutral',   name: 'Neutre',   hex: '#C8821A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-mud-ochre'  },
    ],
  },
  {
    id: 'ethiopia', name: 'Or et vert', origin: 'Palette AVS',
    accentClass: 'text-avs-ethiopia', accentHex: '#FFD700',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#FFD700', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',          origin: 'Palette AVS', css: '--avs-ethiopia-gold' },
      { role: 'secondary', name: 'Secondaire',hex: '#228B22', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',       css: '--avs-ethiopia-green'},
      { role: 'accent',    name: 'Accent',  hex: '#DC143C', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',    css: '--avs-ethiopia-red'  },
      { role: 'neutral',   name: 'Neutre',hex: '#F5F5DC', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',                   origin: 'Palette AVS',    css: '--avs-ethiopia-cream'},
    ],
  },
  {
    id: 'zulu-beads', name: 'Contraste multicolore', origin: 'Palette AVS',
    accentClass: 'text-avs-zulu', accentHex: '#1E90FF',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-ndop-sultan',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',   hex: '#1E90FF', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',       origin: 'Palette AVS',    css: '--avs-zulu-blue'   },
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',        origin: 'Palette AVS',         css: '--avs-secondary'   },
      { role: 'accent',    name: 'Accent',    hex: '#DC143C', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',         css: '--avs-zulu-red'    },
      { role: 'neutral',   name: 'Neutre',  hex: '#1D1D1B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',       css: '--avs-accent'      },
    ],
  },
  {
    id: 'sahara-sunset', name: 'Tons du désert', origin: 'Palette AVS',
    accentClass: 'text-avs-sunset', accentHex: '#FF6B35',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-bogolan-fanga',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#FF6B35', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',     origin: 'Palette AVS',    css: '--avs-sunset-orange'},
      { role: 'secondary', name: 'Secondaire',   hex: '#E8C99A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',     origin: 'Palette AVS',      css: '--earth-sand'      },
      { role: 'accent',    name: 'Accent', hex: '#4A2C6B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',      css: '--avs-sunset-purple'},
      { role: 'neutral',   name: 'Neutre',  hex: '#C8821A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',    css: '--avs-mud-ochre'   },
    ],
  },
  {
    id: 'congo-river', name: 'Bleu et vert profond', origin: 'Palette AVS',
    accentClass: 'text-avs-congo', accentHex: '#0066CC',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-ndop-sultan',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',  hex: '#0066CC', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',       css: '--avs-congo-blue'  },
      { role: 'secondary', name: 'Secondaire', hex: '#2E8B57', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',  css: '--avs-congo-green' },
      { role: 'accent',    name: 'Accent', hex: '#8B4513', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',    css: '--avs-earth'       },
      { role: 'neutral',   name: 'Neutre',  hex: '#6B8E23', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',          origin: 'Palette AVS',         css: '--avs-congo-moss'  },
    ],
  },
  {
    id: 'masai-red', name: 'Rouge et tons neutres', origin: 'Palette AVS',
    accentClass: 'text-avs-masai', accentHex: '#CC0000',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',    hex: '#CC0000', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',       origin: 'Palette AVS',     css: '--avs-masai-red'   },
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',      origin: 'Palette AVS',      css: '--avs-secondary'   },
      { role: 'accent',    name: 'Accent',  hex: '#1D1D1B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',      css: '--avs-accent'      },
      { role: 'neutral',   name: 'Neutre',  hex: '#8B4513', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',    origin: 'Palette AVS',       css: '--avs-earth'       },
    ],
  },
  {
    id: 'nubian-gold', name: 'Or et bleu profond', origin: 'Palette AVS',
    accentClass: 'text-avs-nubian', accentHex: '#DAA520',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-kente-royale',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',  hex: '#DAA520', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',          origin: 'Palette AVS',     css: '--avs-nubian-gold' },
      { role: 'secondary', name: 'Secondaire', hex: '#26619C', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',            origin: 'Palette AVS',css: '--avs-nubian-lapis'},
      { role: 'accent',    name: 'Accent', hex: '#1D1D1B', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',          origin: 'Palette AVS',             css: '--avs-accent'      },
      { role: 'neutral',   name: 'Neutre', hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',                  origin: 'Palette AVS',           css: '--avs-secondary'   },
    ],
  },
  {
    id: 'senegal-wax', name: 'Couleurs vives', origin: 'Palette AVS',
    accentClass: 'text-avs-wax', accentHex: '#FF4500',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',  hex: '#FF4500', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',        origin: 'Palette AVS',css: '--avs-wax-orange' },
      { role: 'secondary', name: 'Secondaire',hex: '#40E0D0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS', css: '--avs-wax-turquoise'},
      { role: 'accent',    name: 'Accent',  hex: '#FFD700', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',            css: '--avs-wax-yellow'  },
      { role: 'neutral',   name: 'Neutre',   hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',              css: '--avs-secondary'   },
    ],
  },
  {
    id: 'ivory-coast', name: 'Palette tricolore', origin: 'Palette AVS',
    accentClass: 'text-avs-ivory', accentHex: '#FF8C00',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#FF8C00', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',   css: '--avs-ivory-orange'},
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',   css: '--avs-secondary'   },
      { role: 'accent',    name: 'Accent',  hex: '#228B22', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',      origin: 'Palette AVS',   css: '--avs-ivory-green' },
      { role: 'neutral',   name: 'Neutre',   hex: '#DAA520', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',      origin: 'Palette AVS',css: '--avs-nubian-gold'},
    ],
  },
  {
    id: 'ghana-adinkra', name: 'Noir et ocre', origin: 'Palette AVS',
    accentClass: 'text-avs-adinkra', accentHex: '#000000',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-kente-royale',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#000000', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',        origin: 'Palette AVS',    css: '--avs-accent'      },
      { role: 'secondary', name: 'Secondaire',   hex: '#8B0000', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',         origin: 'Palette AVS',         css: '--avs-adinkra-red' },
      { role: 'accent',    name: 'Accent',  hex: '#FFD700', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',           origin: 'Palette AVS',          css: '--avs-wax-yellow'  },
      { role: 'neutral',   name: 'Neutre', hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',   origin: 'Palette AVS',     css: '--avs-secondary'   },
    ],
  },
  {
    id: 'namibia-desert', name: 'Sable et bleu', origin: 'Palette AVS',
    accentClass: 'text-avs-namibia', accentHex: '#DEB887',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-bogolan-fanga',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',    hex: '#DEB887', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',            origin: 'Palette AVS',    css: '--avs-namib-sand'   },
      { role: 'secondary', name: 'Secondaire',    hex: '#E9967A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',          origin: 'Palette AVS',       css: '--avs-namib-pink'   },
      { role: 'accent',    name: 'Accent',  hex: '#6A5ACD', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',   origin: 'Palette AVS',         css: '--avs-namib-purple' },
      { role: 'neutral',   name: 'Neutre',     hex: '#87CEEB', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',             origin: 'Palette AVS',   css: '--avs-namib-sky'    },
    ],
  },
  {
    id: 'madagascar-spice', name: 'Tons chauds', origin: 'Palette AVS',
    accentClass: 'text-avs-spice', accentHex: '#CD853F',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-ndop-sultan',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire', hex: '#CD853F', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',            origin: 'Palette AVS', css: '--avs-spice-cinnamon'},
      { role: 'secondary', name: 'Secondaire',  hex: '#F5EBE0', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',                origin: 'Palette AVS',  css: '--avs-secondary'    },
      { role: 'accent',    name: 'Accent',   hex: '#2F4F4F', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',     origin: 'Palette AVS',        css: '--avs-spice-pepper'  },
      { role: 'neutral',   name: 'Neutre',    hex: '#8B4513', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',      origin: 'Palette AVS',    css: '--avs-earth'         },
    ],
  },
  {
    id: 'seigensha-warm', name: 'Contraste chaud', origin: 'Palette AVS',
    accentClass: 'text-avs-etruscan', accentHex: '#B84A36',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-wax-dakar',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',  hex: '#B84A36', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',    origin: 'Palette AVS', css: '--avs-etruscan'  },
      { role: 'secondary', name: 'Secondaire', hex: '#BDD8DC', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',     origin: 'Palette AVS', css: '--avs-nile-blue' },
      { role: 'accent',    name: 'Accent',    hex: '#D4881A', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',    origin: 'Palette AVS', css: '--avs-golden'    },
      { role: 'neutral',   name: 'Neutre',  hex: '#C8B020', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',    origin: 'Palette AVS', css: '--avs-sulphine'  },
    ],
  },
  {
    id: 'seigensha-deep', name: 'Contraste profond', origin: 'Palette AVS',
    accentClass: 'text-avs-olive', accentHex: '#5A6320',
    description: 'Palette graphique de démonstration AVS, sans provenance ou signification culturelle attribuée.',
    patternCSS: 'avs-pattern-ndop-sultan',
    region: 'International', culture: 'Design AVS', theme: 'Design',
    colors: [
      { role: 'primary',   name: 'Primaire',       hex: '#5A6320', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',  origin: 'Palette AVS', css: '--avs-olive'      },
      { role: 'secondary', name: 'Secondaire',       hex: '#C8A020', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.', origin: 'Palette AVS', css: '--avs-ocher'      },
      { role: 'accent',    name: 'Accent', hex: '#1A1440', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',      origin: 'Palette AVS', css: '--avs-violet-nuit'},
      { role: 'neutral',   name: 'Neutre',  hex: '#B8C018', meaning: 'Couleur de design AVS; aucune signification culturelle attribuée.',origin: 'Palette AVS', css: '--avs-chartreuse' },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CULTURAL CONTEXT — informations sur la région et la culture
// ─────────────────────────────────────────────────────────────────────────────

export const CULTURAL_CONTEXT: Record<string, { description: string; significance: string }> = {
  'International': {
    description: 'Palettes de couleurs proposées comme options de design AVS.',
    significance: 'Aucune signification culturelle ou historique n’est attribuée aux couleurs sans référence précise.',
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// SWATCH LIBRARY — bibliothèque curatée pour choisir rapidement une couleur
// ─────────────────────────────────────────────────────────────────────────────

export interface SwatchFamily {
  id:     string;
  label:  string;
  swatches: { name: string; hex: string; meaning: string }[];
}

export const SWATCH_LIBRARY: SwatchFamily[] = [
  {
    id: 'terre', label: 'Terre & Ocre',
    swatches: [
      { name: 'Terracotta',   hex: '#C0573E', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Sienna',       hex: '#8B4513', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Ocre',         hex: '#C8821A', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Brun profond',       hex: '#5C3317', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Sable',        hex: '#E8C99A', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Argile',       hex: '#D4A882', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
    ],
  },
  {
    id: 'indigo', label: 'Indigo & Bleu',
    swatches: [
      { name: 'Indigo foncé',hex: '#0D2340', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Bleu profond',   hex: '#2A4A6B', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Bleu Nil',     hex: '#BDD8DC', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Antwarp',      hex: '#2070B8', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Bleu gris',  hex: '#B0C4C8', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
    ],
  },
  {
    id: 'or', label: 'Or & Jaune',
    swatches: [
      { name: 'Or chaud',     hex: '#D4A017', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Beige doré',       hex: '#C8A96E', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Jaune doré',   hex: '#D4881A', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Sulfin',       hex: '#C8B020', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Ocre olive',   hex: '#C8A020', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
    ],
  },
  {
    id: 'vert', label: 'Vert',
    swatches: [
      { name: 'Vert forêt',   hex: '#4A6741', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Olive',        hex: '#5A6320', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Chartreuse',   hex: '#B8C018', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
    ],
  },
  {
    id: 'neutre', label: 'Neutres',
    swatches: [
      { name: 'Noir graphite',   hex: '#1D1D1B', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Ivoire',  hex: '#F5EBE0', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Violet nuit',  hex: '#1A1440', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
      { name: 'Terracotta',     hex: '#B84A36', meaning: 'Couleur de démonstration AVS, sans interprétation culturelle.' },
    ],
  },
];
