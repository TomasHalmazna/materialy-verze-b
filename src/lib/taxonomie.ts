// Pevné číselníky. Témata a předměty jsou v src/data/*.yaml.

export const TYPY = {
  interaktivni: 'Interaktivní',
  vyklad: 'Výklad',
  priklady: 'Příklady',
  notebook: 'Notebook',
  pdf: 'PDF',
  projekt: 'Projekt',
  data: 'Data',
} as const;

export const CASY = {
  diskretni: 'Diskrétní čas',
  spojity: 'Spojitý čas',
} as const;

export const UROVNE = {
  zakladni: 'Základní',
  pokrocila: 'Pokročilá',
} as const;

export type Typ = keyof typeof TYPY;
export type Cas = keyof typeof CASY;
export type Uroven = keyof typeof UROVNE;
