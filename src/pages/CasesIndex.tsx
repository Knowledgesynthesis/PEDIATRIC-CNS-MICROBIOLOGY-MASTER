import { useState } from 'react'
import { Link } from 'react-router'
import { CircleCheck, Stethoscope } from 'lucide-react'
import { cases } from '@/content/cases'
import { modules, moduleById } from '@/content/modules/meta'
import type { AgeBand, ModuleId } from '@/content/types'
import { useProgress } from '@/store/progress'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

const AGES: AgeBand[] = ['Fetus', 'Neonate', 'Infant', 'Child', 'Adolescent']
const LEVEL = ['', 'Core', 'Applied', 'Advanced']

export default function CasesIndex() {
  usePageTitle('Case bank')
  const done = useProgress((s) => s.cases)
  const [mod, setMod] = useState<ModuleId | 'all'>('all')
  const [age, setAge] = useState<AgeBand | 'all'>('all')
  const shown = cases.filter((c) => (mod === 'all' || c.module === mod) && (age === 'all' || c.age === age))
  const presentAges = AGES.filter((a) => cases.some((c) => c.age === a))
  const completed = cases.filter((c) => done[c.id]).length

  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Stethoscope className="size-4" aria-hidden /> Practice
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Case bank</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
          {cases.length} stepwise cases. Each one reveals the story a step at a time and asks you to commit before moving on. {completed > 0 && `You have completed ${completed}.`}
        </p>
      </header>

      <div className="mt-6 space-y-3">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by module">
          <button type="button" aria-pressed={mod === 'all'} onClick={() => setMod('all')} className={cn('chip shrink-0 py-1', mod === 'all' && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
            All modules
          </button>
          {modules
            .filter((m) => cases.some((c) => c.module === m.id))
            .map((m) => (
              <button key={m.id} type="button" aria-pressed={mod === m.id} onClick={() => setMod(m.id)} className={cn('chip shrink-0 py-1', mod === m.id && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                {m.number} · {m.short}
              </button>
            ))}
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by age">
          {(['all', ...presentAges] as const).map((a) => (
            <button key={a} type="button" aria-pressed={age === a} onClick={() => setAge(a)} className={cn('chip py-1', age === a && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
              {a === 'all' ? 'All ages' : a}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="muted mt-8">No cases match these filters.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((c) => {
            const rec = done[c.id]
            const m = moduleById[c.module]
            return (
              <li key={c.id}>
                <Link to={`/cases/${c.id}`} className="card group flex h-full flex-col p-5 transition-colors hover:border-teal-400 dark:hover:border-teal-400/50">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">{c.age}</span>
                    <span className="text-slate-500">{LEVEL[c.level]}</span>
                    {rec && (
                      <span className="ml-auto inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                        <CircleCheck className="size-3.5" aria-hidden /> {rec.correct}/{rec.total}
                      </span>
                    )}
                  </div>
                  <span className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-teal-800 dark:text-white dark:group-hover:text-teal-200">{c.title}</span>
                  <span className="mt-auto pt-3 text-sm text-slate-500">
                    Module {m.number} · {m.short} · {c.steps.length} steps
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
