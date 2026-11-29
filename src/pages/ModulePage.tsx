import { useEffect, useMemo, useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { ArrowLeft, ArrowRight, BookOpenCheck, CircleCheck, Clock, Hash, Layers, Target } from 'lucide-react'
import type { Block, ModuleContent, Question } from '@/content/types'
import { modules, moduleById } from '@/content/modules/meta'
import { references, refUrl } from '@/content/references'
import { moduleIcons, tools } from '@/app/nav'
import { BlockRenderer } from '@/components/content/BlockRenderer'
import { CiteContext } from '@/components/content/CiteContext'
import { QuizRunner } from '@/components/quiz/QuizRunner'
import { renderInline } from '@/lib/inline'
import { useProgress } from '@/store/progress'
import { cn } from '@/lib/cn'
import { usePageTitle } from '@/lib/usePageTitle'

export interface ModuleLoaderData {
  content: ModuleContent
  questions: Question[]
}

function collectCites(blocks: Block[], out: string[]) {
  for (const b of blocks) {
    if ('cite' in b && b.cite) out.push(...b.cite)
    if (b.kind === 'cards') b.items.forEach((c) => c.cite && out.push(...c.cite))
    if (b.kind === 'stats') b.items.forEach((s) => s.cite && out.push(...s.cite))
  }
}

export default function ModulePage() {
  const { content, questions } = useLoaderData() as ModuleLoaderData
  const meta = moduleById[content.id]
  const Icon = moduleIcons[content.id]
  usePageTitle(meta.title)
  const markVisited = useProgress((s) => s.markVisited)
  const completed = useProgress((s) => Boolean(s.completed[content.id]))
  const setComplete = useProgress((s) => s.setComplete)
  const recordQuiz = useProgress((s) => s.recordQuiz)
  const best = useProgress((s) => s.quiz[content.id])
  const [active, setActive] = useState(content.sections[0]?.id)

  useEffect(() => markVisited(content.id), [content.id, markVisited])

  const citeOrder = useMemo(() => {
    const all: string[] = []
    content.sections.forEach((s) => collectCites(s.blocks, all))
    questions.forEach((q) => q.cite && all.push(...q.cite))
    const map = new Map<string, number>()
    all.forEach((id) => {
      if (references[id] && !map.has(id)) map.set(id, map.size + 1)
    })
    return map
  }, [content, questions])

  useEffect(() => {
    const els = content.sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-80px 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [content])

  const idx = modules.findIndex((m) => m.id === content.id)
  const prev = modules[idx - 1]
  const next = modules[idx + 1]

  return (
    <CiteContext.Provider value={citeOrder}>
      <article className="animate-fade-in">
        <header className="max-w-3xl">
          <p className="eyebrow flex items-center gap-2">
            <Icon className="size-4" aria-hidden /> Module {meta.number}
            <span className="text-slate-400">·</span>
            <span className="inline-flex items-center gap-1 font-medium tracking-normal normal-case">
              <Clock className="size-3.5" aria-hidden /> {meta.minutes} min
            </span>
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-4xl dark:text-white">{meta.title}</h1>
          <p className="mt-3 text-lg text-pretty text-slate-600 dark:text-slate-400">{meta.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setComplete(content.id, !completed)}
              className={completed ? 'btn btn-secondary text-emerald-700 dark:text-emerald-300' : 'btn-secondary'}
              aria-pressed={completed}
            >
              <CircleCheck className={cn('size-4', completed && 'text-emerald-500')} /> {completed ? 'Completed' : 'Mark complete'}
            </button>
            {questions.length > 0 && (
              <a href="#self-check" className="btn-secondary">
                <BookOpenCheck className="size-4" /> Self-check ({questions.length})
              </a>
            )}
            <Link to={`/flashcards?module=${content.id}`} className="btn-secondary">
              <Layers className="size-4" /> Flashcards ({content.cards.length})
            </Link>
          </div>
        </header>

        <section className="card mt-8 max-w-3xl p-5 sm:p-6" aria-labelledby="objectives">
          <h2 id="objectives" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <Target className="size-5 text-teal-600 dark:text-teal-300" aria-hidden /> After this module you can
          </h2>
          <ol className="mt-3 space-y-2">
            {content.objectives.map((o, i) => (
              <li key={i} className="flex gap-3 text-[15px] text-slate-700 dark:text-slate-300">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-teal-100 text-[11px] font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">{i + 1}</span>
                {o}
              </li>
            ))}
          </ol>
        </section>

        <nav aria-label="On this page" className="no-print no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 xl:hidden">
          {content.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip shrink-0 py-1 hover:border-teal-400">
              {s.title}
            </a>
          ))}
        </nav>

        <div className="mt-10 xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-12">
          <div className="min-w-0 space-y-14">
            {content.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="group h-section flex items-center gap-2">
                  {s.title}
                  <a href={`#${s.id}`} className="opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" aria-label={`Link to ${s.title}`}>
                    <Hash className="size-5 text-slate-400" />
                  </a>
                </h2>
                <div className="mt-5 space-y-5">
                  {s.blocks.map((b, i) => (
                    <BlockRenderer key={i} block={b} />
                  ))}
                </div>
              </section>
            ))}

            <section id="takeaways" className="scroll-mt-24">
              <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-indigo-50 p-6 dark:border-teal-400/20 dark:from-teal-400/[0.07] dark:to-indigo-400/[0.07]">
                <h2 className="h-section">Take-home points</h2>
                <ul className="rich mt-4 space-y-2.5 text-[16px]">
                  {content.takeaways.map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <CircleCheck className="mt-1 size-4 shrink-0 text-teal-600 dark:text-teal-300" aria-hidden />
                      <span>{renderInline(t)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {questions.length > 0 && (
              <section id="self-check" className="scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <h2 className="h-section">Self-check</h2>
                  {best && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Best: {best.correct}/{best.total}
                    </p>
                  )}
                </div>
                <QuizRunner
                  key={content.id}
                  questions={questions}
                  mode="tutor"
                  onFinish={(r) => {
                    recordQuiz(content.id, r.correct, r.total)
                    if (r.correct / r.total >= 0.8) setComplete(content.id, true)
                  }}
                />
              </section>
            )}

            {meta.tools.length > 0 && (
              <section aria-labelledby="practice-h">
                <h2 id="practice-h" className="h-section">
                  Practise with the tools
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {meta.tools.map((t) => {
                    const tool = tools[t]
                    const TIcon = tool.icon
                    return (
                      <Link key={t} to={tool.to} className="card group flex gap-3 p-4 transition-colors hover:border-teal-400 dark:hover:border-teal-400/50">
                        <TIcon className="mt-0.5 size-5 shrink-0 text-teal-600 dark:text-teal-300" aria-hidden />
                        <span>
                          <span className="font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">{tool.label}</span>
                          <span className="mt-0.5 block text-sm text-slate-600 dark:text-slate-400">{tool.blurb}</span>
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            <section aria-labelledby="refs-h" className="border-t border-slate-200 pt-8 dark:border-white/[0.07]">
              <h2 id="refs-h" className="text-lg font-semibold text-slate-900 dark:text-white">
                References ({citeOrder.size})
              </h2>
              <ol className="mt-4 space-y-2 text-sm">
                {[...citeOrder.entries()].map(([id, n]) => {
                  const r = references[id]
                  return (
                    <li key={id} id={`ref-${id}`} className="flex gap-2 text-slate-600 dark:text-slate-400">
                      <span className="w-6 shrink-0 text-right font-semibold text-slate-500 tabular-nums">{n}.</span>
                      <span>
                        {r.authors} {r.title}. <em>{r.source}</em>.{' '}
                        <a href={refUrl(r)} target="_blank" rel="noreferrer" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
                          {r.url ? 'Source' : 'PubMed'}
                        </a>
                      </span>
                    </li>
                  )
                })}
              </ol>
            </section>

            <nav aria-label="Module navigation" className="no-print grid gap-3 sm:grid-cols-2">
              {prev ? (
                <Link to={prev.path} className="card group p-4 hover:border-teal-400 dark:hover:border-teal-400/50">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <ArrowLeft className="size-3.5" /> Previous
                  </span>
                  <span className="mt-1 block font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                    {prev.number}. {prev.short}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={next.path} className="card group p-4 text-right hover:border-teal-400 dark:hover:border-teal-400/50">
                  <span className="flex items-center justify-end gap-1 text-xs text-slate-500">
                    Next <ArrowRight className="size-3.5" />
                  </span>
                  <span className="mt-1 block font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                    {next.number}. {next.short}
                  </span>
                </Link>
              )}
            </nav>
          </div>

          <aside className="no-print hidden xl:block" aria-label="On this page">
            <div className="sticky top-10">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">On this page</p>
              <ul className="mt-3 space-y-1 border-l border-slate-200 dark:border-white/10">
                {content.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className={cn(
                        '-ml-px block border-l-2 py-1 pl-3 text-sm transition-colors',
                        active === s.id
                          ? 'border-teal-500 font-medium text-teal-700 dark:text-teal-300'
                          : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                      )}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#takeaways" className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                    Take-home points
                  </a>
                </li>
                {questions.length > 0 && (
                  <li>
                    <a href="#self-check" className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                      Self-check
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </CiteContext.Provider>
  )
}
