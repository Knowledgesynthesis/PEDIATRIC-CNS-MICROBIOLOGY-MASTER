import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Compass, Eraser } from 'lucide-react'
import { COMPARTMENTS, HOSTS, PATTERNS, navigate, type Compartment, type Host, type Pattern, type Selection } from './pattern-data'
import { stains, type StainId } from '@/content/stains'
import { moduleById } from '@/content/modules/meta'
import { renderInline } from '@/lib/inline'
import { cn } from '@/lib/cn'

function ChipRow<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string }[]; value: T | null; onChange: (v: T | null) => void }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = value === o.id
          return (
            <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(on ? null : o.id)} className={cn('rounded-lg border px-2.5 py-1.5 text-sm transition-colors', on ? 'border-teal-500 bg-teal-50 font-medium text-teal-900 dark:bg-teal-400/10 dark:text-teal-100' : 'border-slate-200 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:text-slate-300')}>
              {o.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function PatternNavigator() {
  const [sel, setSel] = useState<Selection>({ compartment: null, pattern: null, host: null })
  const hits = useMemo(() => navigate(sel), [sel])
  const patternNote = PATTERNS.find((p) => p.id === sel.pattern)?.note

  const panel = useMemo(() => {
    const counts = new Map<StainId, number>()
    hits.slice(0, 6).forEach((h) => h.entity.stains.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)))
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s)
  }, [hits])

  return (
    <section className="card overflow-hidden" aria-label="Pattern navigator">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Compass className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Pattern navigator</h3>
        <button type="button" className="btn-ghost ml-auto px-3 py-1.5" onClick={() => setSel({ compartment: null, pattern: null, host: null })} disabled={!sel.compartment && !sel.pattern && !sel.host}>
          <Eraser className="size-4" /> Clear
        </button>
      </div>

      <div className="space-y-4 border-b border-slate-200 p-4 sm:p-5 dark:border-white/[0.07]">
        <ChipRow<Pattern> label="1 · Inflammatory pattern" options={PATTERNS} value={sel.pattern} onChange={(pattern) => setSel((s) => ({ ...s, pattern }))} />
        <ChipRow<Compartment> label="2 · Where is it?" options={COMPARTMENTS} value={sel.compartment} onChange={(compartment) => setSel((s) => ({ ...s, compartment }))} />
        <ChipRow<Host> label="3 · Host" options={HOSTS} value={sel.host} onChange={(host) => setSel((s) => ({ ...s, host }))} />
      </div>

      <div className="p-4 sm:p-5" aria-live="polite">
        {!sel.pattern && !sel.compartment ? (
          <p className="text-slate-600 dark:text-slate-400">Pick a pattern, a compartment, or both. Host refines the order.</p>
        ) : hits.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-400">No entity in this navigator combines that pattern and compartment — recheck the pattern, or consider a noninfectious process.</p>
        ) : (
          <>
            {patternNote && <p className="mb-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700 dark:bg-white/[0.04] dark:text-slate-300">{patternNote}</p>}
            {panel.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-1.5 text-sm">
                <span className="mr-1 font-semibold text-slate-900 dark:text-white">Starting panel:</span>
                <span className="chip py-0.5">H&amp;E levels</span>
                {panel.map((s) => (
                  <span key={s} className="chip border-teal-300 py-0.5 text-teal-800 dark:border-teal-400/30 dark:text-teal-200">
                    {stains[s].short}
                  </span>
                ))}
                <span className="chip py-0.5">Fresh tissue for culture / PCR</span>
              </div>
            )}
            <ol className="space-y-3">
              {hits.map((h, i) => {
                const e = h.entity
                const mod = moduleById[e.module]
                return (
                  <li key={e.id} className={cn('rounded-xl border p-3 sm:p-4', i === 0 ? 'border-teal-300 dark:border-teal-400/30' : 'border-slate-200 dark:border-white/10')}>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-slate-400 tabular-nums">{i + 1}.</span>
                      <p className="font-semibold text-slate-900 dark:text-white">{e.name}</p>
                      {h.atypicalHost && <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">Unusual in this host</span>}
                      <Link to={mod.path} className="ml-auto text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
                        Module {mod.number} →
                      </Link>
                    </div>
                    <p className="mt-1.5 text-[15px] text-slate-700 dark:text-slate-300">{renderInline(e.clue)}</p>
                    <dl className="mt-2 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
                      {(e.stains.length > 0 || e.ihc) && (
                        <>
                          <dt className="font-medium text-slate-500">Stains</dt>
                          <dd className="text-slate-700 dark:text-slate-300">
                            {[...e.stains.filter((s) => s !== 'ihc').map((s) => stains[s].short), ...(e.ihc ? [`IHC/ISH: ${e.ihc}`] : [])].join(' · ')}
                          </dd>
                        </>
                      )}
                      <dt className="font-medium text-slate-500">Tests</dt>
                      <dd className="text-slate-700 dark:text-slate-300">{renderInline(e.tests)}</dd>
                      <dt className="font-medium text-rose-600 dark:text-rose-300">Pitfall</dt>
                      <dd className="text-slate-700 dark:text-slate-300">{renderInline(e.pitfall)}</dd>
                    </dl>
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </div>
    </section>
  )
}
