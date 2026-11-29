import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, CircleCheck, CircleX, RotateCcw, Shuffle } from 'lucide-react'
import type { Question } from '@/content/types'
import { moduleById } from '@/content/modules/meta'
import { organismById } from '@/content/stains'
import { StainSlide } from '@/figures/organisms'
import { Figure } from '@/figures/Figure'
import { renderInline } from '@/lib/inline'
import { newSeed, optionOrder, hashString } from '@/lib/random'
import { cn } from '@/lib/cn'
import { useProgress } from '@/store/progress'
import { CiteChips, RefPanel } from '@/components/content/Cite'
import { CiteContext } from '@/components/content/CiteContext'

export interface QuizResult {
  correct: number
  total: number
  answers: Record<string, number>
  byModule: Record<string, [number, number]>
}

const LEVEL = ['', 'Recall', 'Application', 'Integration']

export function QuizRunner({
  questions,
  mode = 'tutor',
  title,
  onFinish,
  onRestart,
}: {
  questions: Question[]
  mode?: 'tutor' | 'exam'
  title?: string
  onFinish?: (r: QuizResult) => void
  onRestart?: () => void
}) {
  const [run, setRun] = useState(() => ({ seed: newSeed(), items: questions }))
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [revealed, setRevealed] = useState(false)
  const [finished, setFinished] = useState(false)
  const recordAnswer = useProgress((s) => s.recordAnswer)
  const topRef = useRef<HTMLDivElement>(null)

  const q = run.items[index]
  const order = useMemo(() => (q ? optionOrder(q.options.length, run.seed ^ hashString(q.id)) : []), [q, run.seed])
  const chosen = q ? answers[q.id] : undefined
  const showResult = mode === 'tutor' ? revealed : false

  const finish = useCallback(
    (final: Record<string, number>) => {
      const byModule: Record<string, [number, number]> = {}
      let correct = 0
      for (const item of run.items) {
        const ok = final[item.id] === item.answer
        if (ok) correct++
        const m = (byModule[item.module] ??= [0, 0])
        m[1]++
        if (ok) m[0]++
      }
      setFinished(true)
      onFinish?.({ correct, total: run.items.length, answers: final, byModule })
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [onFinish, run.items],
  )

  const choose = useCallback(
    (original: number) => {
      if (!q || (mode === 'tutor' && revealed)) return
      const next = { ...answers, [q.id]: original }
      setAnswers(next)
      if (mode === 'tutor') {
        setRevealed(true)
        recordAnswer(q.id, original === q.answer)
      }
    },
    [answers, mode, q, recordAnswer, revealed],
  )

  const advance = useCallback(() => {
    if (!q || answers[q.id] === undefined) return
    if (mode === 'exam') recordAnswer(q.id, answers[q.id] === q.answer)
    if (index + 1 >= run.items.length) finish(answers)
    else {
      setIndex((i) => i + 1)
      setRevealed(false)
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [answers, finish, index, mode, q, recordAnswer, run.items.length])

  useEffect(() => {
    if (finished) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return
      const k = e.key.toLowerCase()
      const n = '12345'.indexOf(k) >= 0 ? '12345'.indexOf(k) : 'abcde'.indexOf(k)
      if (n >= 0 && n < order.length) {
        e.preventDefault()
        choose(order[n])
      } else if (e.key === 'Enter' && chosen !== undefined) {
        e.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [advance, choose, chosen, finished, order])

  const citeNumbers = useMemo(() => {
    const m = new Map<string, number>()
    run.items.forEach((it) => it.cite?.forEach((c) => !m.has(c) && m.set(c, m.size + 1)))
    return m
  }, [run.items])

  if (!run.items.length) return <p className="muted">No questions available.</p>

  if (finished) {
    return (
      <div ref={topRef}>
        <QuizResults
          items={run.items}
          answers={answers}
          onRetryMissed={() => {
            const missed = run.items.filter((it) => answers[it.id] !== it.answer)
            setRun({ seed: newSeed(), items: missed })
            setIndex(0)
            setAnswers({})
            setRevealed(false)
            setFinished(false)
          }}
          onRestart={
            onRestart ??
            (() => {
              setRun({ seed: newSeed(), items: run.items })
              setIndex(0)
              setAnswers({})
              setRevealed(false)
              setFinished(false)
            })
          }
        />
      </div>
    )
  }

  const progress = (index + (chosen !== undefined ? 1 : 0)) / run.items.length

  return (
    <CiteContext.Provider value={citeNumbers}>
      <div ref={topRef} className="card scroll-mt-24 overflow-hidden">
        <div className="border-b border-slate-200 px-4 py-3 sm:px-6 dark:border-white/[0.07]">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {title && <span className="font-semibold text-slate-900 dark:text-white">{title}</span>}
            <span className="chip">{mode === 'tutor' ? 'Tutor mode' : 'Exam mode'}</span>
            <span className="chip">{LEVEL[q.level]}</span>
            <span className="chip">{moduleById[q.module]?.short}</span>
            <span className="ml-auto text-slate-500 tabular-nums dark:text-slate-400">
              {index + 1} / {run.items.length}
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Quiz progress">
            <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>

        <div className="space-y-5 p-4 sm:p-6">
          <p className="text-[17px] leading-relaxed font-medium text-slate-900 sm:text-lg dark:text-white">{renderInline(q.stem)}</p>
          {q.figure && (
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
              <Figure id={q.figure} compact />
            </div>
          )}
          {q.slide && organismById[q.slide.organism] && (
            <div className="slide-frame mx-auto max-w-md overflow-hidden rounded-xl">
              <StainSlide organism={organismById[q.slide.organism]} stainId={q.slide.stain as never} seed={7} title="Question image" />
            </div>
          )}

          <div role="radiogroup" aria-label="Answer options" className="space-y-2.5">
            {order.map((orig, pos) => {
              const isChosen = chosen === orig
              const isCorrect = orig === q.answer
              const state = showResult ? (isCorrect ? 'correct' : isChosen ? 'wrong' : 'dim') : isChosen ? 'chosen' : 'idle'
              return (
                <button
                  key={orig}
                  type="button"
                  role="radio"
                  aria-checked={isChosen}
                  onClick={() => choose(orig)}
                  disabled={mode === 'tutor' && revealed}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-[15px] transition-all disabled:cursor-default sm:text-base',
                    state === 'idle' && 'border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 dark:border-white/10 dark:hover:border-teal-400/60 dark:hover:bg-teal-400/[0.05]',
                    state === 'chosen' && 'border-teal-500 bg-teal-50 dark:border-teal-400 dark:bg-teal-400/10',
                    state === 'correct' && 'border-emerald-500 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-400/10',
                    state === 'wrong' && 'border-rose-500 bg-rose-50 dark:border-rose-400 dark:bg-rose-400/10',
                    state === 'dim' && 'border-slate-200 opacity-60 dark:border-white/10',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-7 shrink-0 place-items-center rounded-lg text-sm font-bold',
                      state === 'correct' ? 'bg-emerald-500 text-white' : state === 'wrong' ? 'bg-rose-500 text-white' : state === 'chosen' ? 'bg-teal-600 text-white dark:bg-teal-400 dark:text-ink-950' : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
                    )}
                    aria-hidden
                  >
                    {state === 'correct' ? <CircleCheck className="size-4" /> : state === 'wrong' ? <CircleX className="size-4" /> : String.fromCharCode(65 + pos)}
                  </span>
                  <span className="pt-0.5 text-slate-800 dark:text-slate-200">{renderInline(q.options[orig])}</span>
                </button>
              )
            })}
          </div>

          {showResult && chosen !== undefined && <Explanation q={q} chosen={chosen} />}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="hidden text-xs text-slate-500 sm:block dark:text-slate-400">Keys: 1–5 or A–E to answer · Enter to continue</p>
            <button type="button" className="btn-primary ml-auto" onClick={advance} disabled={chosen === undefined}>
              {index + 1 >= run.items.length ? 'See results' : mode === 'exam' ? 'Next' : 'Next question'}
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </CiteContext.Provider>
  )
}

function Explanation({ q, chosen }: { q: Question; chosen: number }) {
  const [open, setOpen] = useState(false)
  const ok = chosen === q.answer
  return (
    <div
      className={cn(
        'animate-fade-in rounded-xl border p-4',
        ok ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-400/20 dark:bg-emerald-400/[0.06]' : 'border-rose-200 bg-rose-50/70 dark:border-rose-400/20 dark:bg-rose-400/[0.06]',
      )}
      aria-live="polite"
    >
      <p className={cn('font-semibold', ok ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-800 dark:text-rose-200')}>
        {ok ? 'Correct.' : 'Not quite.'}{' '}
        {!ok && (
          <span className="font-normal text-slate-700 dark:text-slate-300">
            Answer: <strong>{renderInline(q.options[q.answer])}</strong>
          </span>
        )}
      </p>
      {!ok && q.whyNot?.[chosen] && <p className="rich mt-2 text-[15px]">{renderInline(q.whyNot[chosen])}</p>}
      <p className="rich mt-2 text-[15px]">
        {renderInline(q.explanation)}
        <CiteChips ids={q.cite} open={open} onToggle={() => setOpen((o) => !o)} />
      </p>
      {open && q.cite && <RefPanel ids={q.cite} />}
    </div>
  )
}

function QuizResults({ items, answers, onRetryMissed, onRestart }: { items: Question[]; answers: Record<string, number>; onRetryMissed: () => void; onRestart: () => void }) {
  const correct = items.filter((q) => answers[q.id] === q.answer).length
  const pct = Math.round((correct / items.length) * 100)
  const byModule = new Map<string, [number, number]>()
  items.forEach((q) => {
    const m = byModule.get(q.module) ?? [0, 0]
    m[1]++
    if (answers[q.id] === q.answer) m[0]++
    byModule.set(q.module, m)
  })
  const missed = items.filter((q) => answers[q.id] !== q.answer)
  const R = 46
  const C = 2 * Math.PI * R
  return (
    <div className="space-y-5">
      <div className="card flex flex-col items-center gap-5 p-6 sm:flex-row sm:p-8">
        <svg viewBox="0 0 120 120" className="size-32 shrink-0" aria-hidden>
          <circle cx="60" cy="60" r={R} fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-white/10" />
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${(C * pct) / 100} ${C}`}
            transform="rotate(-90 60 60)"
            className={pct >= 80 ? 'stroke-emerald-500' : pct >= 60 ? 'stroke-amber-500' : 'stroke-rose-500'}
          />
          <text x="60" y="66" textAnchor="middle" fontSize="24" fontWeight="700" className="fill-slate-900 dark:fill-white">
            {pct}%
          </text>
        </svg>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {correct} of {items.length} correct
          </p>
          <p className="muted mt-1">
            {pct >= 80 ? 'Strong — move on, and revisit the misses below.' : pct >= 60 ? 'Getting there. Review the misses, then retry them.' : 'Re-read the module sections linked below, then retry the misses.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            {missed.length > 0 && (
              <button type="button" className="btn-primary" onClick={onRetryMissed}>
                <RotateCcw className="size-4" /> Retry {missed.length} missed
              </button>
            )}
            <button type="button" className="btn-secondary" onClick={onRestart}>
              <Shuffle className="size-4" /> New attempt
            </button>
          </div>
        </div>
      </div>

      {byModule.size > 1 && (
        <div className="card p-5">
          <p className="font-semibold text-slate-900 dark:text-white">By topic</p>
          <ul className="mt-3 space-y-2.5">
            {[...byModule.entries()]
              .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
              .map(([mod, [c, t]]) => (
                <li key={mod} className="flex items-center gap-3 text-sm">
                  <span className="w-32 shrink-0 truncate text-slate-700 dark:text-slate-300">{moduleById[mod as keyof typeof moduleById]?.short}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <span className={cn('block h-full rounded-full', c / t >= 0.8 ? 'bg-emerald-500' : c / t >= 0.6 ? 'bg-amber-500' : 'bg-rose-500')} style={{ width: `${(c / t) * 100}%` }} />
                  </span>
                  <span className="w-12 text-right text-slate-500 tabular-nums">
                    {c}/{t}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="card divide-y divide-slate-200 dark:divide-white/[0.07]">
        <p className="px-5 py-4 font-semibold text-slate-900 dark:text-white">Review</p>
        {items.map((q, i) => {
          const ok = answers[q.id] === q.answer
          return (
            <details key={q.id} className="group px-5 py-3">
              <summary className="flex list-none items-start gap-3">
                {ok ? <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-500" aria-label="correct" /> : <CircleX className="mt-0.5 size-5 shrink-0 text-rose-500" aria-label="incorrect" />}
                <span className="text-[15px] text-slate-800 dark:text-slate-200">
                  <span className="mr-1 text-slate-400 tabular-nums">{i + 1}.</span>
                  {renderInline(q.stem.length > 160 ? q.stem.slice(0, 157) + '…' : q.stem)}
                </span>
              </summary>
              <div className="rich mt-2 space-y-1.5 pl-8 text-[15px]">
                {!ok && answers[q.id] !== undefined && (
                  <p>
                    <span className="text-rose-600 dark:text-rose-300">Your answer:</span> {renderInline(q.options[answers[q.id]])}
                  </p>
                )}
                <p>
                  <span className="text-emerald-700 dark:text-emerald-300">Answer:</span> <strong>{renderInline(q.options[q.answer])}</strong>
                </p>
                <p>{renderInline(q.explanation)}</p>
              </div>
            </details>
          )
        })}
      </div>
    </div>
  )
}
