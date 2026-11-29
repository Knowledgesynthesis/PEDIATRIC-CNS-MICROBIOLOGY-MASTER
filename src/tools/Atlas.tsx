import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Check, Images, Maximize2, RotateCcw, Target, X } from 'lucide-react'
import { Figure } from '@/figures/Figure'
import type { FigureId } from '@/figures/ids'
import { StainSlide } from '@/figures/organisms'
import { stains } from '@/content/stains'
import { moduleById } from '@/content/modules/meta'
import type { ModuleId } from '@/content/types'
import { newSeed } from '@/lib/random'
import { buildDrill, type DrillItem } from './atlas-drill'
import { renderInline, stripInline } from '@/lib/inline'
import { cn } from '@/lib/cn'

type Group = 'Inflammatory patterns' | 'Viral changes' | 'Organisms' | 'Anatomy & imaging'

const PLATES: { id: FigureId; title: string; group: Group; module: ModuleId; look: string }[] = [
  { id: 'meninges-purulent', title: 'Purulent leptomeningitis', group: 'Inflammatory patterns', module: 'bacterial', look: 'Neutrophils fill the subarachnoid space and track along vessels; the cortex below shows edema and early ischemia.' },
  { id: 'ventriculitis', title: 'Ventriculitis', group: 'Inflammatory patterns', module: 'bacterial', look: 'Ependymal loss, subependymal gliosis and pus in the ventricle — the neonatal lesion that drives hydrocephalus.' },
  { id: 'granuloma', title: 'Caseating granuloma', group: 'Inflammatory patterns', module: 'mycobacterial', look: 'Central caseation, epithelioid histiocytes, Langhans giant cells, lymphocyte cuff.' },
  { id: 'abscess-zones', title: 'Mature abscess', group: 'Inflammatory patterns', module: 'abscess', look: 'Necrotic center, granulation tissue, collagen capsule (thinner on the ventricular side), reactive gliosis.' },
  { id: 'spongiform', title: 'Spongiform change', group: 'Inflammatory patterns', module: 'prion', look: 'Small round vacuoles in neuropil without inflammation; florid plaques in variant CJD.' },
  { id: 'malaria-capillary', title: 'Cerebral malaria', group: 'Inflammatory patterns', module: 'parasitic', look: 'Parasitized red cells packed in capillaries, hemozoin pigment, ring hemorrhages.' },
  { id: 'viral-triad', title: 'Viral encephalitis triad', group: 'Viral changes', module: 'viral', look: 'Perivascular lymphocytic cuffs, microglial nodules and neuronophagia.' },
  { id: 'inclusions', title: 'Viral inclusions', group: 'Viral changes', module: 'viral', look: 'Cowdry A, owl-eye, Negri, smudged nuclei and ground-glass oligodendroglial nuclei.' },
  { id: 'gram-morphologies', title: 'Gram morphologies', group: 'Organisms', module: 'bacterial', look: 'Chains, lancet diplococci, kidney-bean diplococci, rods and coccobacilli.' },
  { id: 'yeast-compare', title: 'Yeast-like forms by size', group: 'Organisms', module: 'fungal', look: 'Histoplasma < Candida < Cryptococcus < Blastomyces < Coccidioides spherule.' },
  { id: 'hyphae-compare', title: 'Filaments compared', group: 'Organisms', module: 'fungal', look: 'Nocardia (thin, beaded) vs Aspergillus (septate, acute) vs Mucorales (broad ribbons).' },
  { id: 'amebae-compare', title: 'Amebae vs macrophage', group: 'Organisms', module: 'parasitic', look: 'Large karyosome in Naegleria/Acanthamoeba nuclei; macrophages have no karyosome.' },
  { id: 'toxo-forms', title: 'Toxoplasma forms', group: 'Organisms', module: 'parasitic', look: 'Crescent tachyzoites at the necrotic edge; tissue cyst packed with bradyzoites.' },
  { id: 'cysticercus', title: 'Cysticercus stages', group: 'Organisms', module: 'parasitic', look: 'Vesicular → colloidal → granular-nodular → calcified; scolex with hooklets.' },
  { id: 'nvu-entry', title: 'Routes of CNS entry', group: 'Anatomy & imaging', module: 'foundations', look: 'Transcellular, paracellular, Trojan horse, neural and direct-extension routes.' },
  { id: 'extra-axial', title: 'Extra-axial compartments', group: 'Anatomy & imaging', module: 'abscess', look: 'Epidural (lens, respects sutures) vs subdural (crescent) vs leptomeningeal pus.' },
  { id: 'tbm-base', title: 'Tuberculous meningitis', group: 'Anatomy & imaging', module: 'mycobacterial', look: 'Basal exudate, arteritis, basal ganglia infarcts and hydrocephalus.' },
  { id: 'calcification-patterns', title: 'Congenital calcification patterns', group: 'Anatomy & imaging', module: 'congenital', look: 'Periventricular (CMV), scattered (toxoplasma), subcortical band (Zika).' },
  { id: 'timing-lesions', title: 'Timing and lesion type', group: 'Anatomy & imaging', module: 'congenital', look: 'Before ~18 weeks: malformation; 18–24 weeks: polymicrogyria, schizencephaly; after 24 weeks: destruction and white-matter injury.' },
]

const GROUPS: Group[] = ['Inflammatory patterns', 'Viral changes', 'Organisms', 'Anatomy & imaging']

export default function Atlas() {
  const [tab, setTab] = useState<'plates' | 'drill'>('plates')
  return (
    <section className="card overflow-hidden" aria-label="Morphology atlas">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Images className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Morphology atlas</h3>
        <div className="ml-auto inline-flex rounded-lg bg-slate-100 p-0.5 text-sm dark:bg-white/[0.06]" role="tablist" aria-label="Atlas view">
          {(
            [
              ['plates', 'Plates', Images],
              ['drill', 'Spot diagnosis', Target],
            ] as const
          ).map(([id, label, Icon]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn('inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium', tab === id ? 'bg-white shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')}>
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
      </div>
      {tab === 'plates' ? <Plates /> : <Drill />}
    </section>
  )
}

function Plates() {
  const [group, setGroup] = useState<Group | 'All'>('All')
  const [open, setOpen] = useState<FigureId | null>(null)
  const shown = PLATES.filter((p) => group === 'All' || p.group === group)
  const active = PLATES.find((p) => p.id === open)
  return (
    <div className="p-4 sm:p-5">
      <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter plates">
        {(['All', ...GROUPS] as const).map((g) => (
          <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={cn('chip shrink-0 py-1', group === g && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
            {g}
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-4 overflow-hidden rounded-xl border border-teal-300 dark:border-teal-400/30">
          <div className="flex items-start gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900 dark:text-white">{active.title}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{active.look}</p>
            </div>
            <Link to={moduleById[active.module].path} className="shrink-0 text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
              Module {moduleById[active.module].number} →
            </Link>
            <button type="button" className="btn-ghost shrink-0 p-1.5" onClick={() => setOpen(null)} aria-label="Close plate">
              <X className="size-4" />
            </button>
          </div>
          <div className="slide-frame">
            <Figure id={active.id} />
          </div>
        </div>
      )}

      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => setOpen(p.id)} aria-label={`Open plate: ${p.title}`} className={cn('group block w-full overflow-hidden rounded-xl border text-left transition-colors', open === p.id ? 'border-teal-500' : 'border-slate-200 hover:border-teal-400 dark:border-white/10 dark:hover:border-teal-400/50')}>
              <div className="slide-frame pointer-events-none h-44 overflow-hidden">
                <Figure id={p.id} compact />
              </div>
              <div className="flex items-start gap-2 border-t border-slate-200 p-3 dark:border-white/[0.07]">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">{p.group}</p>
                  <p className="font-semibold text-slate-900 dark:text-white">{p.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{p.look}</p>
                </div>
                <Maximize2 className="mt-1 size-4 shrink-0 text-slate-400 group-hover:text-teal-600" aria-hidden />
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------- drill */

function Drill() {
  const [seed, setSeed] = useState(newSeed)
  const items = useMemo(() => buildDrill(seed), [seed])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState<DrillItem[]>([])
  const done = idx >= items.length

  const restart = () => {
    setSeed(newSeed())
    setIdx(0)
    setPicked(null)
    setScore(0)
    setMissed([])
  }

  if (done) {
    return (
      <div className="p-4 sm:p-6">
        <p className="eyebrow">Round complete</p>
        <p className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">
          {score} / {items.length}
        </p>
        <p className="muted mt-1">{score === items.length ? 'Clean sweep — try another round to see other stains.' : 'Review the ones you missed, then run another round.'}</p>
        {missed.length > 0 && (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {missed.map((m) => (
              <li key={m.org.id} className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                <div className="slide-frame">
                  <StainSlide organism={m.org} stainId={m.stain} seed={m.seed} />
                </div>
                <div className="p-3 text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {renderInline(m.org.name)} · {stains[m.stain].short}
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-400">{renderInline(m.org.reactions[m.stain]!.text)}</p>
                  <Link to={`/tools/stain-bench?o=${m.org.id}`} className="mt-1 inline-block font-medium text-teal-700 hover:underline dark:text-teal-300">
                    Compare all stains →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn-primary mt-5" onClick={restart}>
          <RotateCcw className="size-4" /> New round
        </button>
      </div>
    )
  }

  const item = items[idx]
  const answered = picked !== null
  const choose = (id: string) => {
    if (answered) return
    setPicked(id)
    if (id === item.org.id) setScore((s) => s + 1)
    else setMissed((m) => [...m, item])
  }

  return (
    <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Slide {idx + 1} of {items.length}
          </span>
          <span className="muted tabular-nums">Score {score}</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06]">
          <div className="h-1.5 rounded-full bg-teal-500 transition-all" style={{ width: `${(idx / items.length) * 100}%` }} />
        </div>
        <div className="slide-frame mt-3 overflow-hidden rounded-xl">
          <StainSlide organism={item.org} stainId={item.stain} seed={item.seed} title={`Unknown organism, ${stains[item.stain].name}`} />
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Stain: <span className="font-semibold text-slate-800 dark:text-slate-200">{stains[item.stain].name}</span>
        </p>
      </div>
      <div>
        <p className="font-semibold text-slate-900 dark:text-white">What is it?</p>
        <ul className="mt-3 space-y-2" role="radiogroup" aria-label="Organism">
          {item.options.map((o) => {
            const correct = o.id === item.org.id
            const chosen = picked === o.id
            return (
              <li key={o.id}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={chosen}
                  disabled={answered}
                  onClick={() => choose(o.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-left text-[15px] font-medium transition-colors',
                    !answered && 'border-slate-200 hover:border-teal-400 dark:border-white/10',
                    answered && correct && 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100',
                    answered && chosen && !correct && 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-400/10 dark:text-rose-100',
                    answered && !chosen && !correct && 'border-slate-200 opacity-60 dark:border-white/10',
                  )}
                >
                  <span className="flex-1">{renderInline(o.name)}</span>
                  {answered && correct && <Check className="size-4" aria-label="Correct" />}
                  {answered && chosen && !correct && <X className="size-4" aria-label="Incorrect" />}
                </button>
              </li>
            )
          })}
        </ul>
        {answered && (
          <div className="mt-4 animate-fade-in rounded-xl bg-slate-50 p-3 text-sm dark:bg-white/[0.04]" aria-live="polite">
            <p className="font-semibold text-slate-900 dark:text-white">
              {picked === item.org.id ? 'Correct' : `It was ${stripInline(item.org.name)}`} — {item.org.morphology}, {item.org.size}.
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{renderInline(item.org.reactions[item.stain]!.text)}</p>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{renderInline(item.org.pearl)}</p>
            <button
              type="button"
              className="btn-primary mt-3"
              onClick={() => {
                setPicked(null)
                setIdx((i) => i + 1)
              }}
              autoFocus
            >
              {idx + 1 === items.length ? 'See results' : 'Next slide'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
