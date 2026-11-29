export interface AbscessStage {
  key: 'early-cerebritis' | 'late-cerebritis' | 'early-capsule' | 'late-capsule'
  name: string
  days: string
  histology: string[]
  imaging: string[]
}

export const ABSCESS_STAGES: AbscessStage[] = [
  {
    key: 'early-cerebritis',
    name: 'Early cerebritis',
    days: 'Days 1–3',
    histology: [
      'Ill-defined focus of neutrophils, perivascular inflammation and marked edema',
      'Necrosis just beginning; organisms in tissue',
      'No capsule — infection is not walled off',
    ],
    imaging: ['Ill-defined low density (CT) / T2-FLAIR hyperintensity with marked edema', 'Enhancement can look ring-like as early as day 3 but fills in on delayed images'],
  },
  {
    key: 'late-cerebritis',
    name: 'Late cerebritis',
    days: 'Days 4–9',
    histology: [
      'Necrotic center enlarges and liquefies',
      'Macrophages and fibroblasts gather at the margin (fibroblasts by day 5); neovascularization',
      'Reticulin, not yet a collagen capsule',
    ],
    imaging: ['Thick, irregular ring enhancement', 'Contrast diffuses into the center on delayed images (no barrier yet)'],
  },
  {
    key: 'early-capsule',
    name: 'Early capsule',
    days: 'Days 10–13',
    histology: [
      'Fibroblasts lay down collagen around granulation tissue',
      'Capsule visibly thinner on the ventricular (medial) side',
      'Reactive gliosis outside the capsule',
    ],
    imaging: ['Well-defined ring; central pus restricts diffusion on DWI', 'T2-hypointense rim; delayed images no longer fill in'],
  },
  {
    key: 'late-capsule',
    name: 'Late capsule',
    days: 'Day 14 onward',
    histology: [
      'Five zones: necrotic center → inflammatory cells, macrophages, fibroblasts → collagen capsule → neovascularity and cerebritis → gliosis and edema',
      'Edema recedes; gemistocytic astrocytes outside the capsule',
      'Thin medial wall → daughter abscesses or intraventricular rupture',
    ],
    imaging: ['Thin smooth ring, thinnest medially', 'Restricted diffusion persists in the cavity; edema decreases'],
  },
]

export function stageForDay(day: number): AbscessStage {
  if (day <= 3) return ABSCESS_STAGES[0]
  if (day <= 9) return ABSCESS_STAGES[1]
  if (day <= 13) return ABSCESS_STAGES[2]
  return ABSCESS_STAGES[3]
}

