import { useState } from 'react'
import { Baby } from 'lucide-react'
import { renderInline } from '@/lib/inline'
import { cn } from '@/lib/cn'

type Tier = 'leading' | 'common' | 'occasional' | 'rare'
interface Row {
  name: string
  tier: Tier
  note: string
}
interface Band {
  id: string
  label: string
  sub: string
  rows: Row[]
}

const WIDTH: Record<Tier, string> = { leading: 'w-full', common: 'w-2/3', occasional: 'w-1/3', rare: 'w-1/6' }
const COLOR: Record<Tier, string> = {
  leading: 'bg-rose-500',
  common: 'bg-amber-500',
  occasional: 'bg-sky-500',
  rare: 'bg-slate-400',
}

const BANDS: Band[] = [
  {
    id: 'preterm',
    label: 'Preterm',
    sub: 'Early-onset and NICU late-onset',
    rows: [
      { name: '*E. coli*', tier: 'leading', note: 'Leading early-onset pathogen in preterm infants; most neonatal meningitis strains carry the K1 capsule' },
      { name: 'GBS', tier: 'common', note: 'Still common, more so in term infants' },
      { name: 'Other Gram-negatives', tier: 'common', note: '*Klebsiella*, *Enterobacter*, *Serratia*, *Citrobacter* (abscesses), *Cronobacter*' },
      { name: 'Coagulase-negative staphylococci', tier: 'occasional', note: 'Central lines, shunts, late-onset' },
      { name: '*Candida*', tier: 'occasional', note: 'ELBW infants — half of Candida meningitis is blood-culture negative' },
      { name: '*Listeria*', tier: 'rare', note: 'Now rare in high-income countries' },
    ],
  },
  {
    id: 'term',
    label: '0–6 days',
    sub: 'Term early-onset',
    rows: [
      { name: 'GBS', tier: 'leading', note: '0.15 per 1,000 live births in 2024; half of term cases had negative maternal screening' },
      { name: '*E. coli*', tier: 'common', note: 'Second most common' },
      { name: 'HSV', tier: 'occasional', note: 'CNS disease usually presents later, at 2–3 weeks' },
      { name: '*Listeria*', tier: 'rare', note: 'Maternal–neonatal infection; fetal loss common' },
    ],
  },
  {
    id: 'late',
    label: '7–89 days',
    sub: 'Late-onset and young infants',
    rows: [
      { name: 'GBS (late-onset)', tier: 'leading', note: 'The meningitic form of GBS; not prevented by intrapartum prophylaxis' },
      { name: '*E. coli*', tier: 'leading', note: '33% of infant meningitis <90 days in one cohort (GBS 31%)' },
      { name: 'Enterovirus / parechovirus', tier: 'common', note: 'Parechovirus often shows no CSF pleocytosis' },
      { name: 'HSV', tier: 'occasional', note: 'Second–third week, often without vesicles' },
      { name: '*S. pneumoniae*, *N. meningitidis*', tier: 'occasional', note: 'Rising after 6–8 weeks' },
    ],
  },
  {
    id: 'child',
    label: '3 mo – 5 y',
    sub: 'Vaccine era',
    rows: [
      { name: '*S. pneumoniae*', tier: 'leading', note: 'Non-vaccine serotypes now predominate' },
      { name: '*N. meningitidis*', tier: 'leading', note: 'Serogroup B dominates infant disease in many countries' },
      { name: 'Enteroviruses', tier: 'common', note: 'Summer–autumn aseptic meningitis' },
      { name: '*H. influenzae* (NTHi, type a, b)', tier: 'occasional', note: 'Hib if unvaccinated; Hia in Indigenous communities' },
      { name: '*M. tuberculosis*', tier: 'occasional', note: '82% of pediatric TBM occurs before age 5 (endemic settings)' },
    ],
  },
  {
    id: 'older',
    label: '5–18 y',
    sub: 'School age and adolescents',
    rows: [
      { name: '*N. meningitidis*', tier: 'leading', note: 'Adolescent carriage and outbreaks' },
      { name: '*S. pneumoniae*', tier: 'leading', note: 'CSF leak, cochlear implant, asplenia' },
      { name: '*S. anginosus* group', tier: 'common', note: 'Sinogenic abscess and subdural empyema' },
      { name: 'HSV-1', tier: 'occasional', note: 'Temporal-lobe encephalitis' },
      { name: '*Naegleria fowleri*', tier: 'rare', note: 'Freshwater exposure; median age 12' },
    ],
  },
]

export default function AgePathogenExplorer() {
  const [band, setBand] = useState(BANDS[2].id)
  const current = BANDS.find((b) => b.id === band)!
  return (
    <section className="card overflow-hidden" aria-label="Age and pathogen explorer">
      <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Baby className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Age → likely organisms</h3>
      </div>
      <div className="p-4 sm:p-5">
        <div role="tablist" aria-label="Age band" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {BANDS.map((b) => (
            <button
              key={b.id}
              role="tab"
              aria-selected={band === b.id}
              onClick={() => setBand(b.id)}
              className={cn(
                'shrink-0 rounded-xl border px-3 py-2 text-left text-sm transition-colors',
                band === b.id ? 'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-400/10 dark:text-teal-100' : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:text-slate-400',
              )}
            >
              <span className="block font-semibold">{b.label}</span>
              <span className="block text-xs opacity-80">{b.sub}</span>
            </button>
          ))}
        </div>
        <ul className="mt-4 space-y-3" role="tabpanel" aria-label={current.label}>
          {current.rows.map((r) => (
            <li key={r.name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium text-slate-900 dark:text-white">{renderInline(r.name)}</span>
                <span className="text-xs text-slate-500 capitalize">{r.tier}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-100 dark:bg-white/[0.06]">
                <div className={cn('h-2 rounded-full', WIDTH[r.tier], COLOR[r.tier])} />
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{renderInline(r.note)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Relative frequency in high-income, vaccinated settings; local epidemiology differs. Sources: CDC ABCs 2024, Stoll 2020, Ouchenir 2017, Olarte 2015, Soeters 2018, van Well 2009, Capewell 2015.</p>
      </div>
    </section>
  )
}
