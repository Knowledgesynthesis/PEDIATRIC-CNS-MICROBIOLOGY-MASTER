import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { GraduationCap, Play, Target } from 'lucide-react'
import { loadAllQuestions } from '@/content/questions'
import { modules, moduleById } from '@/content/modules/meta'
import type { ModuleId, Question } from '@/content/types'
import { QuizRunner, type QuizResult } from '@/components/quiz/QuizRunner'
import { useProgress } from '@/store/progress'
import { newSeed, mulberry32, shuffle } from '@/lib/random'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

type Mode = 'tutor' | 'exam'
type Source = 'all' | 'missed'
const COUNTS = [10, 20, 40, 0] as const // 0 = all

export default function Assessment() {
  usePageTitle('Question bank')
  const [bank, setBank] = useState<Question[] | null>(null)
  const [picked, setPicked] = useState<Set<ModuleId>>(() => new Set(modules.map((m) => m.id)))
  const [count, setCount] = useState<(typeof COUNTS)[number]>(20)
  const [mode, setMode] = useState<Mode>('tutor')
  const [source, setSource] = useState<Source>('all')
  const [run, setRun] = useState<{ key: number; items: Question[] } | null>(null)
  const missed = useProgress((s) => s.missed)
  const assessments = useProgress((s) => s.assessments)
  const recordAssessment = useProgress((s) => s.recordAssessment)

  useEffect(() => {
    let alive = true
    loadAllQuestions().then((q) => alive && setBank(q))
    return () => {
      alive = false
    }
  }, [])

  const pool = (bank ?? []).filter((q) => picked.has(q.module) && (source === 'all' || (missed[q.id] ?? 0) > 0))
  const n = count === 0 ? pool.length : Math.min(count, pool.length)
  const missedCount = (bank ?? []).filter((q) => (missed[q.id] ?? 0) > 0).length

  const start = () => {
    const seed = newSeed()
    setRun({ key: seed, items: shuffle(pool, mulberry32(seed)).slice(0, n) })
  }

  const toggle = (id: ModuleId) =>
    setPicked((s) => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  // Aggregate performance across saved assessments.
  const agg = new Map<string, [number, number]>()
  for (const a of assessments) for (const [m, [c, t]] of Object.entries(a.byModule)) {
    const cur = agg.get(m) ?? [0, 0]
    agg.set(m, [cur[0] + c, cur[1] + t])
  }
  const weakest = [...agg.entries()].filter(([, [, t]]) => t >= 3).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 3)

  if (run) {
    return (
      <div className="mx-auto max-w-3xl animate-fade-in">
        <div className="mb-4 flex items-center justify-between gap-2">
          <button type="button" className="btn-ghost px-2" onClick={() => setRun(null)}>
            ← Change settings
          </button>
          <span className="muted text-sm">
            {mode === 'tutor' ? 'Tutor mode — feedback after each answer' : 'Exam mode — feedback at the end'}
          </span>
        </div>
        <QuizRunner
          key={run.key}
          questions={run.items}
          mode={mode}
          title="Question bank"
          onFinish={(r: QuizResult) => recordAssessment({ correct: r.correct, total: r.total, at: Date.now(), byModule: r.byModule })}
          onRestart={start}
        />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <GraduationCap className="size-4" aria-hidden /> Practice
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Question bank</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
          {bank ? bank.length : '…'} vignette questions with a rationale for every option. Answer order is shuffled on every run; keys 1–5 answer and Enter advances.
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="card p-5" aria-labelledby="setup-h">
          <h2 id="setup-h" className="font-semibold text-slate-900 dark:text-white">
            Build a set
          </h2>

          <fieldset className="mt-4">
            <legend className="flex w-full items-center justify-between text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Topics
              <span className="flex gap-2 normal-case">
                <button type="button" className="font-medium text-teal-700 hover:underline dark:text-teal-300" onClick={() => setPicked(new Set(modules.map((m) => m.id)))}>
                  All
                </button>
                <button type="button" className="font-medium text-teal-700 hover:underline dark:text-teal-300" onClick={() => setPicked(new Set())}>
                  None
                </button>
              </span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {modules.map((m) => {
                const on = picked.has(m.id)
                const available = (bank ?? []).filter((q) => q.module === m.id).length
                return (
                  <button key={m.id} type="button" aria-pressed={on} onClick={() => toggle(m.id)} className={cn('chip py-1', on && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                    {m.number} · {m.short}
                    {bank && <span className="ml-1 text-xs opacity-70">{available}</span>}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <fieldset>
              <legend className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Questions</legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COUNTS.map((c) => (
                  <button key={c} type="button" aria-pressed={count === c} onClick={() => setCount(c)} className={cn('chip py-1', count === c && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                    {c === 0 ? 'All' : c}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Mode</legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(['tutor', 'exam'] as const).map((m) => (
                  <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={cn('chip py-1 capitalize', mode === m && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                    {m}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Source</legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button type="button" aria-pressed={source === 'all'} onClick={() => setSource('all')} className={cn('chip py-1', source === 'all' && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                  All
                </button>
                <button type="button" aria-pressed={source === 'missed'} disabled={missedCount === 0} onClick={() => setSource('missed')} className={cn('chip py-1 disabled:opacity-50', source === 'missed' && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
                  Missed ({missedCount})
                </button>
              </div>
            </fieldset>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary" onClick={start} disabled={!bank || n === 0}>
              <Play className="size-4" aria-hidden /> Start {n > 0 ? `${n} question${n === 1 ? '' : 's'}` : ''}
            </button>
            {bank && n === 0 && <span className="muted text-sm">No questions match — pick at least one topic.</span>}
          </div>
        </section>

        <section className="card p-5" aria-labelledby="hist-h">
          <h2 id="hist-h" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <Target className="size-4 text-teal-600 dark:text-teal-300" aria-hidden /> Your performance
          </h2>
          {assessments.length === 0 ? (
            <p className="muted mt-2 text-sm">Finish a set to see your scores by topic here. Results stay on this device.</p>
          ) : (
            <>
              <ul className="mt-3 space-y-2">
                {[...agg.entries()]
                  .sort((a, b) => moduleById[a[0] as ModuleId].number - moduleById[b[0] as ModuleId].number)
                  .map(([m, [c, t]]) => {
                    const pct = Math.round((c / t) * 100)
                    const mod = moduleById[m as ModuleId]
                    return (
                      <li key={m}>
                        <div className="flex items-baseline justify-between text-sm">
                          <Link to={mod.path} className="font-medium text-slate-700 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-300">
                            {mod.number} · {mod.short}
                          </Link>
                          <span className="text-slate-500 tabular-nums">
                            {c}/{t} · {pct}%
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06]">
                          <div className={cn('h-1.5 rounded-full', pct >= 80 ? 'bg-emerald-500' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-500')} style={{ width: `${pct}%` }} />
                        </div>
                      </li>
                    )
                  })}
              </ul>
              {weakest.length > 0 && (
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                  Revisit first:{' '}
                  {weakest.map(([m], i) => (
                    <span key={m}>
                      {i > 0 && ', '}
                      <Link to={moduleById[m as ModuleId].path} className="font-medium text-teal-700 hover:underline dark:text-teal-300">
                        {moduleById[m as ModuleId].short}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
              <p className="mt-4 text-xs text-slate-500">
                Last {Math.min(assessments.length, 5)} sets: {assessments.slice(0, 5).map((a) => `${Math.round((a.correct / a.total) * 100)}%`).join(' · ')}
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
