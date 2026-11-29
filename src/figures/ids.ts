/** Schematic figures used inside lessons, cases and questions. */
export const figureIds = [
  'nvu-entry',
  'meninges-purulent',
  'ventriculitis',
  'viral-triad',
  'inclusions',
  'calcification-patterns',
  'timing-lesions',
  'abscess-zones',
  'extra-axial',
  'granuloma',
  'tbm-base',
  'spongiform',
  'cysticercus',
  'malaria-capillary',
  'amebae-compare',
  'hyphae-compare',
  'yeast-compare',
  'toxo-forms',
  'gram-morphologies',
] as const

export type FigureId = (typeof figureIds)[number]
