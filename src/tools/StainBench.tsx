import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink, FlaskConical, Grid2x2, Square } from 'lucide-react'
import { organisms, stains, type OrganismDef, type Result, type StainId } from '@/content/stains'
import { moduleById } from '@/content/modules/meta'
import { StainSlide } from '@/figures/organisms'
import { renderInline } from '@/lib/inline'
import { cn } from '@/lib/cn'

const RESULT: Record<Result, { label: string; cls: string }> = {
  positive: { label: 'Shows it', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200' },
  weak: { label: 'Weak / variable', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200' },
  negative: { label: 'Misses it', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200' },
}

const GROUPS = ['Bacteria', 'Mycobacteria & actinomycetes', 'Fungi', 'Parasites', 'Viral cytopathic effect'] as const

export default function StainBench({ embedded = false, initial = 'cryptococcus' }: { embedded?: boolean; initial?: string }) {
  const [orgId, setOrgId] = useState(initial)
  const org = organisms.find((o) => o.id === orgId) ?? organisms[0]
  const available = useMemo(() => Object.keys(org.reactions) as StainId[], [org])
  const [stainId, setStainId] = useState<StainId>(available[0])
  const [compare, setCompare] = useState(false)
  const activeStain = available.includes(stainId) ? stainId : available[0]
  const reaction = org.reactions[activeStain]!

  const pick = (o: OrganismDef) => {
    setOrgId(o.id)
    const keys = Object.keys(o.reactions) as StainId[]
    setStainId(keys.includes(activeStain) ? activeStain : keys[0])
  }

  return (
    <section className="card overflow-hidden" aria-label="Stain bench">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <FlaskConical className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Stain bench</h3>
        <div className="ml-auto flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-white/[0.06]" role="group" aria-label="View">
            <button type="button" onClick={() => setCompare(false)} aria-pressed={!compare} className={cn('inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium', !compare ? 'bg-white shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')}>
              <Square className="size-3.5" /> One stain
            </button>
            <button type="button" onClick={() => setCompare(true)} aria-pressed={compare} className={cn('inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium', compare ? 'bg-white shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')}>
              <Grid2x2 className="size-3.5" /> All stains
            </button>
          </div>
          {embedded && (
            <Link to={`/tools/stain-bench?o=${org.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
              Open <ExternalLink className="size-3.5" />
            </Link>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="border-b border-slate-200 p-3 lg:border-r lg:border-b-0 dark:border-white/[0.07]">
          <label className="block lg:hidden">
            <span className="sr-only">Organism</span>
            <select className="input" value={org.id} onChange={(e) => pick(organisms.find((o) => o.id === e.target.value)!)}>
              {GROUPS.map((g) => (
                <optgroup key={g} label={g}>
                  {organisms
                    .filter((o) => o.group === g)
                    .map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <nav aria-label="Organisms" className={cn('hidden overflow-y-auto lg:block', embedded ? 'max-h-[34rem]' : 'max-h-[44rem]')}>
            {GROUPS.map((g) => (
              <div key={g} className="mb-3">
                <p className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">{g}</p>
                {organisms
                  .filter((o) => o.group === g)
                  .map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => pick(o)}
                      aria-current={o.id === org.id}
                      className={cn('block w-full rounded-lg px-2 py-1.5 text-left text-sm', o.id === org.id ? 'bg-teal-50 font-medium text-teal-800 dark:bg-teal-400/10 dark:text-teal-200' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-white/[0.04]')}
                    >
                      {renderInline(o.name)}
                    </button>
                  ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{renderInline(org.name)}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {org.morphology} · {org.size}
          </p>

          {!compare ? (
            <>
              <div role="tablist" aria-label="Stain" className="no-scrollbar -mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1 pb-1">
                {available.map((s) => (
                  <button
                    key={s}
                    role="tab"
                    aria-selected={s === activeStain}
                    onClick={() => setStainId(s)}
                    className={cn('chip shrink-0 py-1', s === activeStain && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}
                  >
                    {stains[s].short}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="slide-frame overflow-hidden rounded-xl">
                  <StainSlide organism={org} stainId={activeStain} seed={5} />
                </div>
                <div className="space-y-3">
                  <div>
                    <span className={cn('inline-block rounded-md px-2 py-0.5 text-xs font-semibold', RESULT[reaction.result].cls)}>{RESULT[reaction.result].label}</span>
                    <p className="rich mt-2 text-[15px]">{renderInline(reaction.text)}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-white/[0.04]">
                    <p className="font-semibold text-slate-900 dark:text-white">{stains[activeStain].name}</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{stains[activeStain].principle}</p>
                  </div>
                  <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3 text-sm dark:border-teal-400/20 dark:bg-teal-400/[0.06]">
                    <p className="font-semibold text-teal-800 dark:text-teal-200">Pearl</p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{renderInline(org.pearl)}</p>
                    <Link to={moduleById[org.module].path} className="mt-2 inline-block font-medium text-teal-700 hover:underline dark:text-teal-300">
                      Read module {moduleById[org.module].number}: {moduleById[org.module].short} →
                    </Link>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {available.map((s) => {
                const r = org.reactions[s]!
                return (
                  <figure key={s} className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                    <div className="slide-frame">
                      <StainSlide organism={org} stainId={s} seed={5} />
                    </div>
                    <figcaption className="p-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">{stains[s].short}</span>
                        <span className={cn('rounded-md px-1.5 py-0.5 text-[11px] font-semibold', RESULT[r.result].cls)}>{RESULT[r.result].label}</span>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-400">{renderInline(r.text)}</p>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
