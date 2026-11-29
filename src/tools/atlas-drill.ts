import { organisms, type OrganismDef, type StainId } from '@/content/stains'
import { mulberry32, shuffle } from '@/lib/random'

export interface DrillItem {
  org: OrganismDef
  stain: StainId
  options: OrganismDef[]
  seed: number
}

export const ROUND = 10

/** Every organism × stain where the organism is actually visible. */
const VIEWS = organisms.flatMap((o) =>
  (Object.entries(o.reactions) as [StainId, NonNullable<OrganismDef['reactions'][StainId]>][])
    .filter(([, r]) => r.result === 'positive')
    .map(([s]) => ({ org: o, stain: s })),
)

export function buildDrill(seed: number, n = ROUND): DrillItem[] {
  const rand = mulberry32(seed)
  // One view per organism per round, so a round never repeats an organism.
  const eligible = organisms.filter((o) => VIEWS.some((v) => v.org.id === o.id))
  const byOrg = shuffle(eligible, rand).slice(0, n)
  return byOrg.map((org, i) => {
    const views = VIEWS.filter((v) => v.org.id === org.id)
    const view = views[Math.floor(rand() * views.length)]
    const sameGroup = shuffle(
      organisms.filter((o) => o.id !== org.id && o.group === org.group),
      rand,
    )
    const others = shuffle(
      organisms.filter((o) => o.id !== org.id && o.group !== org.group),
      rand,
    )
    const distractors = [...sameGroup, ...others].slice(0, 3)
    return { org, stain: view.stain, options: shuffle([org, ...distractors], rand), seed: (seed + i * 7919) % 997 }
  })
}
