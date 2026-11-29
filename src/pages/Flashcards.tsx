import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Layers, RotateCcw } from 'lucide-react'
import { modules, moduleById, moduleLoaders } from '@/content/modules/meta'
import type { Flashcard, ModuleId } from '@/content/types'
import { useProgress, type Grade, MAX_BOX } from '@/store/progress'
import { newSeed, mulberry32, shuffle } from '@/lib/random'
import { renderInline } from '@/lib/inline'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

type Card = Flashcard & { module: ModuleId }

const GRADES: { grade: Grade; label: string; hint: string; cls: string }[] = [
  { grade: 'again', label: 'Again', hint: 'Forgot — see it again this session', cls: 'border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-400/30 dark:text-rose-300 dark:hover:bg-rose-400/10' },
  { grade: 'hard', label: 'Hard', hint: 'Recalled with effort', cls: 'border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-400/30 dark:text-amber-300 dark:hover:bg-amber-400/10' },
  { grade: 'good', label: 'Good', hint: 'Recalled', cls: 'border-teal-300 text-teal-700 hover:bg-teal-50 dark:border-teal-400/30 dark:text-teal-300 dark:hover:bg-teal-400/10' },
  { grade: 'easy', label: 'Easy', hint: 'Instant — space it out further', cls: 'border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-400/30 dark:text-emerald-300 dark:hover:bg-emerald-400/10' },
]

export default function Flashcards() {
  usePageTitle('Flashcards')
  const [params, setParams] = useSearchParams()
  const filter = (params.get('module') as ModuleId | null) ?? null
  const scope: ModuleId | 'all' = filter && moduleById[filter] ? filter : 'all'
  const [deck, setDeck] = useState<Card[] | null>(null)
  const states = useProgress((s) => s.cards)
  const reviewCard = useProgress((s) => s.reviewCard)
  const [now, setNow] = useState(Date.now)
  const [queue, setQueue] = useState<string[] | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [reviewed, setReviewed] = useState(0)

  useEffect(() => {
    let alive = true
    Promise.all(modules.map((m) => moduleLoaders[m.id]().then((x) => x.default.cards.map((c) => ({ ...c, module: m.id }))))).then((parts) => alive && setDeck(parts.flat()))
    return () => {
      alive = false
    }
  }, [])

  const inScope = useMemo(() => (deck ?? []).filter((c) => scope === 'all' || c.module === scope), [deck, scope])
  const due = inScope.filter((c) => !states[c.id] || states[c.id].due <= now)
  const fresh = inScope.filter((c) => !states[c.id]).length
  const mastered = inScope.filter((c) => (states[c.id]?.box ?? 0) >= 4).length
  const byId = useMemo(() => new Map((deck ?? []).map((c) => [c.id, c])), [deck])

  const startSession = (ids: string[]) => {
    setQueue(shuffle(ids, mulberry32(newSeed())).slice(0, 30))
    setFlipped(false)
    setReviewed(0)
  }

  const current = queue && queue.length > 0 ? byId.get(queue[0]) : undefined

  const grade = useCallback(
    (g: Grade) => {
      if (!queue || !current) return
      reviewCard(current.id, g)
      setReviewed((r) => r + 1)
      setFlipped(false)
      setNow(Date.now())
      const rest = queue.slice(1)
      setQueue(g === 'again' ? [...rest, current.id] : rest)
    },
    [current, queue, reviewCard],
  )

  useEffect(() => {
    if (!current) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (flipped && '1234'.includes(e.key)) {
        e.preventDefault()
        grade(GRADES[Number(e.key) - 1].grade)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, flipped, grade])

  const boxes = Array.from({ length: MAX_BOX + 1 }, (_, b) => inScope.filter((c) => (states[c.id]?.box ?? 0) === b).length)

  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Layers className="size-4" aria-hidden /> Practice
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Flashcards</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">Spaced repetition: cards you know come back after days or weeks; cards you miss come back in minutes. Progress stays on this device.</p>
      </header>

      <div className="no-scrollbar -mx-1 mt-6 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="Deck">
        <button type="button" aria-pressed={scope === 'all'} onClick={() => (setParams({}), setQueue(null))} className={cn('chip shrink-0 py-1', scope === 'all' && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
          All modules
        </button>
        {modules.map((m) => (
          <button key={m.id} type="button" aria-pressed={scope === m.id} onClick={() => (setParams({ module: m.id }), setQueue(null))} className={cn('chip shrink-0 py-1', scope === m.id && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}>
            {m.number} · {m.short}
          </button>
        ))}
      </div>

      {!deck ? (
        <div className="card mt-6 h-64 animate-pulse" />
      ) : queue === null || (queue.length === 0 && reviewed === 0) ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <section className="card p-5">
            <p className="text-sm text-slate-500">{scope === 'all' ? 'All modules' : `Module ${moduleById[scope].number}: ${moduleById[scope].title}`}</p>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              {[
                [due.length, 'due now'],
                [fresh, 'new'],
                [mastered, 'well known'],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.04]">
                  <p className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white">{v}</p>
                  <p className="text-xs text-slate-500">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn-primary" disabled={due.length === 0} onClick={() => startSession(due.map((c) => c.id))}>
                Review {Math.min(due.length, 30)} due
              </button>
              <button type="button" className="btn-secondary" disabled={inScope.length === 0} onClick={() => startSession(inScope.map((c) => c.id))}>
                Cram the whole deck
              </button>
            </div>
            {due.length === 0 && <p className="muted mt-3 text-sm">Nothing due — come back later, or cram the deck.</p>}
          </section>
          <section className="card p-5" aria-label="Leitner boxes">
            <p className="font-semibold text-slate-900 dark:text-white">Where your cards are</p>
            <ul className="mt-3 space-y-2 text-sm">
              {boxes.map((n, b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-slate-500">{b === 0 ? 'Not seen' : `Box ${b}`}</span>
                  <span className="h-2 flex-1 rounded-full bg-slate-100 dark:bg-white/[0.06]">
                    <span className={cn('block h-2 rounded-full', b === 0 ? 'bg-slate-400' : b < 3 ? 'bg-amber-500' : 'bg-emerald-500')} style={{ width: `${inScope.length ? (n / inScope.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-8 text-right text-slate-600 tabular-nums dark:text-slate-400">{n}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">Intervals: box 1 = 10 minutes, 2 = 1 day, 3 = 3 days, 4 = 1 week, 5 = 3 weeks.</p>
          </section>
        </div>
      ) : !current ? (
        <div className="card mt-6 p-6 text-center">
          <p className="text-2xl font-semibold text-slate-900 dark:text-white">Session complete</p>
          <p className="muted mt-1">{reviewed} reviews. Missed cards will return in about 10 minutes.</p>
          <div className="mt-4 flex justify-center gap-3">
            <button type="button" className="btn-secondary" onClick={() => setQueue(null)}>
              <RotateCcw className="size-4" aria-hidden /> Back to deck
            </button>
            <Link to="/assessment" className="btn-primary">
              Try questions
            </Link>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-6 max-w-2xl">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>
              {queue.length} left · Module {moduleById[current.module].number}
            </span>
            <button type="button" className="btn-ghost px-2 py-1" onClick={() => setQueue(null)}>
              End session
            </button>
          </div>
          <button type="button" onClick={() => setFlipped((f) => !f)} aria-label={flipped ? 'Show question' : 'Show answer'} className="card mt-2 flex min-h-[15rem] w-full flex-col justify-center p-6 text-left transition-colors hover:border-teal-300 sm:p-8 dark:hover:border-teal-400/40">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">{flipped ? 'Answer' : 'Question'}</span>
            <span className="mt-2 text-xl leading-snug font-semibold text-slate-900 dark:text-white">{renderInline(current.front)}</span>
            {flipped && <span className="mt-4 animate-fade-in border-t border-slate-200 pt-4 text-lg text-slate-700 dark:border-white/10 dark:text-slate-300">{renderInline(current.back)}</span>}
            {!flipped && <span className="mt-6 text-sm text-slate-400">Tap or press Space to reveal</span>}
          </button>
          {flipped && (
            <div className="mt-4 grid animate-fade-in grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="How well did you recall it?">
              {GRADES.map((g, i) => (
                <button key={g.grade} type="button" title={g.hint} onClick={() => grade(g.grade)} className={cn('rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition-colors', g.cls)}>
                  {g.label} <span className="ml-1 text-xs font-normal opacity-60">{i + 1}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
