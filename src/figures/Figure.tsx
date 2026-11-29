import type { ComponentType } from 'react'
import type { FigureId } from './ids'
import { cn } from '@/lib/cn'
import { Granuloma, Inclusions, MalariaCapillary, MeningesPurulent, Spongiform, ToxoForms, Ventriculitis, ViralTriad } from './histology'
import { AmebaeCompare, Cysticercus, GramMorphologies, HyphaeCompare, YeastCompare } from './organisms'
import { CalcificationPatterns, ExtraAxial, NvuEntry, TbmBase, TimingLesions } from './diagrams'
import { AbscessSvg } from './abscess'

const FIGURES: Record<FigureId, ComponentType> = {
  'nvu-entry': NvuEntry,
  'meninges-purulent': MeningesPurulent,
  ventriculitis: Ventriculitis,
  'viral-triad': ViralTriad,
  inclusions: Inclusions,
  'calcification-patterns': CalcificationPatterns,
  'timing-lesions': TimingLesions,
  'abscess-zones': () => <AbscessSvg day={21} title="Mature brain abscess: zones from center outward" />,
  'extra-axial': ExtraAxial,
  granuloma: Granuloma,
  'tbm-base': TbmBase,
  spongiform: Spongiform,
  cysticercus: Cysticercus,
  'malaria-capillary': MalariaCapillary,
  'amebae-compare': AmebaeCompare,
  'hyphae-compare': HyphaeCompare,
  'yeast-compare': YeastCompare,
  'toxo-forms': ToxoForms,
  'gram-morphologies': GramMorphologies,
}

export function Figure({ id, compact = false, className }: { id: FigureId; compact?: boolean; className?: string }) {
  const C = FIGURES[id]
  return (
    <div className={cn('mx-auto w-full', compact ? 'p-2' : 'p-3 sm:p-5', className)}>
      <C />
    </div>
  )
}
