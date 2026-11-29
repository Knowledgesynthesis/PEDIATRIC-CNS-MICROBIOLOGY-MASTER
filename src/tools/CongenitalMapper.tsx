import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Baby, Eraser } from 'lucide-react'
import { FINDINGS, PRESETS, findingById, rankAgents, type FindingGroup } from './congenital-data'
import { moduleById } from '@/content/modules/meta'
import { cn } from '@/lib/cn'

const GROUPS: FindingGroup[] = ['Brain imaging', 'Eye', 'Hearing & heart', 'Skin & skeleton', 'Blood, liver & CSF', 'Exposure & family history']
const WEIGHT_LABEL = { 1: 'compatible', 2: 'typical', 3: 'characteristic' } as const

export default function CongenitalMapper() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const ranked = useMemo(() => rankAgents(selected), [selected])
  const top = ranked[0]?.score ?? 1
  const mod = moduleById.congenital

  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <section className="card overflow-hidden" aria-label="Congenital infection mapper">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Baby className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Congenital mapper</h3>
        <button type="button" className="btn-ghost ml-auto px-3 py-1.5" onClick={() => setSelected(new Set())} disabled={selected.size === 0}>
          <Eraser className="size-4" /> Clear
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 px-4 py-2.5 text-sm sm:px-5 dark:border-white/[0.07]">
        <span className="mr-1 text-xs font-semibold tracking-wider text-slate-500 uppercase">Try</span>
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className="chip py-1" onClick={() => setSelected(new Set(p.ids))}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="max-h-none border-b border-slate-200 p-4 sm:p-5 lg:max-h-[46rem] lg:overflow-y-auto lg:border-r lg:border-b-0 dark:border-white/[0.07]">
          {GROUPS.map((g) => (
            <fieldset key={g} className="mb-4 last:mb-0">
              <legend className="mb-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">{g}</legend>
              <div className="flex flex-wrap gap-1.5">
                {FINDINGS.filter((f) => f.group === g).map((f) => {
                  const on = selected.has(f.id)
                  return (
                    <label key={f.id} className={cn('cursor-pointer rounded-lg border px-2.5 py-1.5 text-sm transition-colors select-none', on ? 'border-teal-500 bg-teal-50 font-medium text-teal-900 dark:bg-teal-400/10 dark:text-teal-100' : 'border-slate-200 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:text-slate-300')}>
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(f.id)} />
                      {f.label}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="p-4 sm:p-5" aria-live="polite">
          {ranked.length === 0 ? (
            <div className="text-slate-600 dark:text-slate-400">
              <p className="font-medium text-slate-900 dark:text-white">Select findings or load an example.</p>
              <p className="mt-1 text-sm">Each finding is weighted 1 (compatible), 2 (typical) or 3 (characteristic) for each agent. The ranking orders the differential; testing makes the diagnosis.</p>
            </div>
          ) : (
            <ol className="space-y-3">
              {ranked.slice(0, 5).map((r, i) => (
                <li key={r.agent.id} className={cn('rounded-xl border p-3', i === 0 ? 'border-teal-300 bg-teal-50/40 dark:border-teal-400/30 dark:bg-teal-400/[0.05]' : 'border-slate-200 dark:border-white/10')}>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      <span className="mr-1.5 text-slate-400 tabular-nums">{i + 1}.</span>
                      {r.agent.name}
                    </p>
                    <span className="text-sm text-slate-500 tabular-nums">{r.score} pts</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06]">
                    <div className={cn('h-1.5 rounded-full', i === 0 ? 'bg-teal-500' : 'bg-slate-400')} style={{ width: `${(r.score / top) * 100}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-medium">Fits: </span>
                    {r.matched.map((f) => `${f.label.toLowerCase()} (${WEIGHT_LABEL[f.w[r.agent.id]!]})`).join('; ')}
                  </p>
                  {r.lookFor.length > 0 && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      <span className="font-medium">Look for: </span>
                      {r.lookFor.map((f) => f.label.toLowerCase()).join('; ')}
                    </p>
                  )}
                  {i < 3 && (
                    <details className="mt-2 text-sm" open={i === 0}>
                      <summary className="cursor-pointer font-medium text-teal-700 dark:text-teal-300">Tissue and tests</summary>
                      <p className="mt-1.5 text-slate-700 dark:text-slate-300">{r.agent.tissue}</p>
                      <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
                        {r.agent.tests.map((t) => (
                          <li key={t}>• {t}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </li>
              ))}
            </ol>
          )}
          {[...selected].some((id) => findingById[id]?.note) && (
            <div className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-400">
              {[...selected]
                .map((id) => findingById[id])
                .filter((f) => f?.note)
                .map((f) => (
                  <p key={f.id}>
                    <span className="font-medium text-slate-800 dark:text-slate-200">{f.label}:</span> {f.note}
                  </p>
                ))}
            </div>
          )}
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Weights condense the evidence in{' '}
            <Link to={mod.path} className="font-medium text-teal-700 hover:underline dark:text-teal-300">
              Module {mod.number}
            </Link>{' '}
            (Moore 2017, Fink 2010, Bonthius 2012, Crow 2015, Henneke 2009, CDC syphilis and Zika guidance).
          </p>
        </div>
      </div>
    </section>
  )
}
