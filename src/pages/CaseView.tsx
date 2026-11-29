import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Check, CircleCheck, CircleX, Lightbulb, RotateCcw, X } from 'lucide-react'
import { cases } from '@/content/cases'
import { moduleById } from '@/content/modules/meta'
import { organismById, stains, type StainId } from '@/content/stains'
import type { CaseQuestion, ClinicalCase } from '@/content/types'
import { StainSlide } from '@/figures/organisms'
import { Figure } from '@/figures/Figure'
import { CiteContext } from '@/components/content/CiteContext'
import { CiteChips, RefPanel } from '@/components/content/Cite'
import { renderInline } from '@/lib/inline'
import { hashString, newSeed, optionOrder } from '@/lib/random'
import { usePageTitle } from '@/lib/usePageTitle'
import { useProgress } from '@/store/progress'
import { cn } from '@/lib/cn'
import NotFound from './NotFound'

export default function CaseView() {
  const { caseId } = useParams()
  const c = cases.find((x) => x.id === caseId)
  if (!c) return <NotFound />
  return <CasePlayer key={c.id} c={c} />
}

function CasePlayer({ c }: { c: ClinicalCase }) {
  usePageTitle(c.title)
  const recordCase = useProgress((s) => s.recordCase)
  const [seed, setSeed] = useState(newSeed)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [refsOpen, setRefsOpen] = useState(false)
  const idx = cases.findIndex((x) => x.id === c.id)
  const next = cases[idx + 1]
  const mod = moduleById[c.module]
  const questionSteps = c.steps.map((s, i) => (s.question ? i : -1)).filter((i) => i >= 0)
  const finished = step >= c.steps.length
  const citeOrder = useMemo(() => new Map((c.cite ?? []).map((id, i) => [id, i + 1])), [c])

  const current = c.steps[step]
  const blocked = !finished && current?.question !== undefined && answers[step] === undefined

  const advance = () => {
    const n = step + 1
    setStep(n)
    if (n >= c.steps.length) {
      const correct = questionSteps.filter((i) => answers[i] === c.steps[i].question!.answer).length
      recordCase(c.id, correct, questionSteps.length)
    }
  }

  const restart = () => {
    setSeed(newSeed())
    setStep(0)
    setAnswers({})
  }

  const score = questionSteps.filter((i) => answers[i] === c.steps[i].question!.answer).length

  return (
    <CiteContext.Provider value={citeOrder}>
      <article className="mx-auto max-w-4xl animate-fade-in">
        <Link to="/cases" className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-teal-700 dark:hover:text-teal-300">
          <ArrowLeft className="size-4" aria-hidden /> Case bank
        </Link>
        <header className="mt-3">
          <p className="eyebrow">
            {c.age} · Module {mod.number}: {mod.short}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{c.title}</h1>
        </header>

        <ol className="mt-4 flex gap-1.5" aria-label="Progress">
          {c.steps.map((s, i) => (
            <li key={s.label} className={cn('h-1.5 flex-1 rounded-full', i < step ? 'bg-teal-500' : i === step ? 'bg-teal-300 dark:bg-teal-600' : 'bg-slate-200 dark:bg-white/[0.08]')}>
              <span className="sr-only">
                Step {i + 1}: {s.label}
                {i < step ? ' (done)' : i === step ? ' (current)' : ''}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-6 space-y-4">
          {c.steps.slice(0, Math.min(step + 1, c.steps.length)).map((s, i) => (
            <section key={s.label} className={cn('card overflow-hidden', i < step && 'opacity-90')} aria-label={s.label}>
              <div className="border-b border-slate-200 px-4 py-2.5 sm:px-5 dark:border-white/[0.07]">
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-300">
                  Step {i + 1} · {s.label}
                </p>
              </div>
              <div className={cn('grid gap-4 p-4 sm:p-5', (s.slide || s.figure) && 'md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
                <div>
                  <ul className="rich space-y-1.5 text-[15px]">
                    {s.findings.map((f) => (
                      <li key={f}>• {renderInline(f)}</li>
                    ))}
                  </ul>
                  {s.question && (
                    <StepQuestion
                      q={s.question}
                      seed={seed ^ hashString(`${c.id}-${i}`)}
                      chosen={answers[i]}
                      onChoose={(k) => setAnswers((a) => (a[i] === undefined ? { ...a, [i]: k } : a))}
                    />
                  )}
                </div>
                {(s.slide || s.figure) && (
                  <div className="slide-frame self-start overflow-hidden rounded-xl">
                    {s.slide && organismById[s.slide.organism] ? (
                      <>
                        <StainSlide organism={organismById[s.slide.organism]} stainId={s.slide.stain as StainId} seed={hashString(c.id) % 97} title={`${stains[s.slide.stain as StainId].name} — ${c.title}`} />
                        <p className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400">{stains[s.slide.stain as StainId].name}</p>
                      </>
                    ) : (
                      s.figure && <Figure id={s.figure} compact />
                    )}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        {!finished && (
          <div className="mt-4 flex items-center gap-3">
            <button type="button" className="btn-primary" onClick={advance} disabled={blocked}>
              {step + 1 < c.steps.length ? 'Reveal next step' : 'See the diagnosis'} <ArrowRight className="size-4" aria-hidden />
            </button>
            {blocked && <span className="muted text-sm">Commit to an answer first.</span>}
          </div>
        )}

        {finished && (
          <section className="mt-6 animate-fade-in space-y-4" aria-label="Diagnosis and teaching">
            <div className="card border-teal-300 p-5 dark:border-teal-400/30">
              <div className="flex flex-wrap items-center gap-2">
                <p className="eyebrow">Diagnosis</p>
                {questionSteps.length > 0 && (
                  <span className="ml-auto text-sm font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                    {score}/{questionSteps.length} decisions correct
                  </span>
                )}
              </div>
              <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                {renderInline(c.diagnosis)}
                <CiteChips ids={c.cite} open={refsOpen} onToggle={() => setRefsOpen((o) => !o)} />
              </p>
              {refsOpen && c.cite && <RefPanel ids={c.cite} />}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="card p-5">
                <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <Lightbulb className="size-4 text-amber-500" aria-hidden /> Teaching points
                </p>
                <ul className="rich mt-2 space-y-1.5 text-[15px]">
                  {c.teaching.map((t) => (
                    <li key={t}>• {renderInline(t)}</li>
                  ))}
                </ul>
              </div>
              <div className="card p-5">
                <p className="font-semibold text-slate-900 dark:text-white">Differential — and why not</p>
                <dl className="mt-2 space-y-2 text-[15px]">
                  {c.ddx.map((d) => (
                    <div key={d.dx}>
                      <dt className="font-medium text-slate-900 dark:text-white">{renderInline(d.dx)}</dt>
                      <dd className="text-slate-600 dark:text-slate-400">{renderInline(d.why)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-secondary" onClick={restart}>
                <RotateCcw className="size-4" aria-hidden /> Try again
              </button>
              <Link to={mod.path} className="btn-secondary">
                Review Module {mod.number}
              </Link>
              {next && (
                <Link to={`/cases/${next.id}`} className="btn-primary">
                  Next case <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </div>
          </section>
        )}
      </article>
    </CiteContext.Provider>
  )
}

function StepQuestion({ q, seed, chosen, onChoose }: { q: CaseQuestion; seed: number; chosen?: number; onChoose: (k: number) => void }) {
  const order = useMemo(() => optionOrder(q.options.length, seed), [q, seed])
  const answered = chosen !== undefined
  return (
    <div className="mt-4 rounded-xl bg-slate-50 p-3 sm:p-4 dark:bg-white/[0.03]">
      <p className="font-semibold text-slate-900 dark:text-white">{renderInline(q.prompt)}</p>
      <ul className="mt-3 space-y-2" role="radiogroup" aria-label={q.prompt}>
        {order.map((k) => {
          const correct = k === q.answer
          const picked = chosen === k
          return (
            <li key={k}>
              <button
                type="button"
                role="radio"
                aria-checked={picked}
                disabled={answered}
                onClick={() => onChoose(k)}
                className={cn(
                  'flex w-full items-start gap-2 rounded-lg border-2 bg-white px-3 py-2 text-left text-[15px] transition-colors dark:bg-transparent',
                  !answered && 'border-slate-200 hover:border-teal-400 dark:border-white/10',
                  answered && correct && 'border-emerald-500 bg-emerald-50 dark:bg-emerald-400/10',
                  answered && picked && !correct && 'border-rose-500 bg-rose-50 dark:bg-rose-400/10',
                  answered && !picked && !correct && 'border-slate-200 opacity-60 dark:border-white/10',
                )}
              >
                <span className="flex-1">{renderInline(q.options[k])}</span>
                {answered && correct && <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-label="Correct answer" />}
                {answered && picked && !correct && <X className="mt-0.5 size-4 shrink-0 text-rose-600" aria-label="Your answer" />}
              </button>
            </li>
          )
        })}
      </ul>
      {answered && (
        <div className="mt-3 flex animate-fade-in gap-2 text-[15px]" aria-live="polite">
          {chosen === q.answer ? <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden /> : <CircleX className="mt-0.5 size-5 shrink-0 text-rose-600" aria-hidden />}
          <p className="text-slate-700 dark:text-slate-300">
            <span className="font-semibold">{chosen === q.answer ? 'Correct. ' : 'Not quite. '}</span>
            {renderInline(q.explanation)}
          </p>
        </div>
      )}
    </div>
  )
}
