import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, BookOpenCheck, CircleCheck, Clock, GraduationCap, Layers, ListChecks, Sparkles, Stethoscope } from 'lucide-react'
import { modules } from '@/content/modules/meta'
import { moduleIcons, tools } from '@/app/nav'
import { STATS } from '@/content/stats'
import { useProgress } from '@/store/progress'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

const UPDATES: { text: string; to: string }[] = [
  { text: 'WHO issued its first-ever meningitis guideline (April 2025): LP before antibiotics where safe; no single CSF test rules meningitis in or out.', to: '/csf#lab-toolbox' },
  { text: 'Measles is back: Canada (Nov 2025) and the United States (Nov 2026) lost elimination status — SSPE risk is highest after infancy infection (≈1 in 600).', to: '/viral#measles' },
  { text: 'Influenza-associated acute necrotizing encephalopathy in US children: 27% mortality; 34% of those tested carried RANBP2 variants (JAMA 2025).', to: '/viral#encephalopathies' },
  { text: 'US congenital syphilis reached 3,941 cases in 2024 — the 12th straight annual rise; T. pallidum crosses the placenta at any gestational age.', to: '/torch#syphilis' },
  { text: 'E. coli has overtaken GBS as the leading cause of early-onset sepsis in preterm infants; Cronobacter became nationally notifiable in 2024.', to: '/bacterial#age' },
  { text: 'Clinical metagenomics on CSF: 63% sensitivity, 99.6% specificity over seven years — a rescue test, not a screening test (Nat Med 2024).', to: '/stains-ihc-em#molecular' },
  { text: 'ESCMID’s 2024 brain-abscess guideline: aspirate for culture and molecular diagnosis; Streptococcus anginosus group leads in children.', to: '/abscess#sources' },
  { text: 'Neonatal herpes: HSV-1 now causes a rising share of cases worldwide (2026 meta-analysis).', to: '/viral#hsv' },
]

export default function Home() {
  usePageTitle()
  const completed = useProgress((s) => s.completed)
  const visited = useProgress((s) => s.visited)
  const quiz = useProgress((s) => s.quiz)
  const cards = useProgress((s) => s.cards)
  const doneCount = modules.filter((m) => completed[m.id]).length
  const [now] = useState(Date.now)
  const dueCards = Object.values(cards).filter((c) => c.due <= now).length
  const lastVisited = Object.entries(visited).sort((a, b) => b[1] - a[1])[0]?.[0]
  const resume = modules.find((m) => m.id === lastVisited && !completed[m.id]) ?? modules.find((m) => !completed[m.id]) ?? modules[0]
  const started = Object.keys(visited).length > 0

  return (
    <div className="animate-fade-in space-y-14">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-10 sm:px-10 sm:py-14 dark:border-white/[0.07] dark:bg-ink-900">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-400/15" />
        <div className="relative max-w-3xl">
          <p className="eyebrow">Pediatric neuropathology · microbiology</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:text-5xl dark:text-white">
            Master pediatric CNS infections — from the CSF tube to the slide.
          </h1>
          <p className="mt-5 text-lg text-pretty text-slate-600 dark:text-slate-300">
            Twelve evidence-based modules, interactive tools, stepwise cases and spaced repetition. Every claim is linked to a verified source and current to November 2026.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={resume.path} className="btn-primary px-5 py-2.5 text-base">
              {started ? `Continue: ${resume.number}. ${resume.short}` : 'Start with module 1'} <ArrowRight className="size-4" />
            </Link>
            <Link to="/assessment" className="btn-secondary px-5 py-2.5 text-base">
              <GraduationCap className="size-4" /> Test yourself
            </Link>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              [STATS.modules, 'modules'],
              [STATS.questions, 'questions'],
              [STATS.cases, 'stepwise cases'],
              [STATS.cards, 'flashcards'],
              [STATS.tools, 'interactive tools'],
              [STATS.references, 'verified references'],
              [STATS.glossary, 'glossary terms'],
            ].map(([n, l]) => (
              <div key={l as string}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="text-xl font-bold text-slate-900 tabular-nums dark:text-white">{n}</span> <span className="muted">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {started && (
        <section aria-labelledby="progress-h" className="grid gap-3 sm:grid-cols-3">
          <h2 id="progress-h" className="sr-only">
            Your progress
          </h2>
          <div className="card p-5">
            <p className="muted text-sm">Modules completed</p>
            <p className="mt-1 text-3xl font-bold text-slate-900 tabular-nums dark:text-white">
              {doneCount}
              <span className="text-lg text-slate-400">/{modules.length}</span>
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div className="h-full rounded-full bg-teal-500" style={{ width: `${(doneCount / modules.length) * 100}%` }} />
            </div>
          </div>
          <Link to="/flashcards" className="card p-5 transition-colors hover:border-teal-400">
            <p className="muted text-sm">{dueCards > 0 ? 'Flashcards due' : 'Flashcards not yet studied'}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900 tabular-nums dark:text-white">{dueCards > 0 ? dueCards : STATS.cards - Object.keys(cards).length}</p>
            <p className="mt-2 flex items-center gap-1 text-sm font-medium text-teal-700 dark:text-teal-300">
              {dueCards > 0 ? 'Review now' : 'Start a deck'} <ArrowRight className="size-3.5" />
            </p>
          </Link>
          <Link to="/cases" className="card p-5 transition-colors hover:border-teal-400">
            <p className="muted text-sm">Next step</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">Work a case unknown</p>
            <p className="mt-2 flex items-center gap-1 text-sm font-medium text-teal-700 dark:text-teal-300">
              Open the case bank <ArrowRight className="size-3.5" />
            </p>
          </Link>
        </section>
      )}

      <section aria-labelledby="path-h">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="path-h" className="h-section">
              Learning path
            </h2>
            <p className="muted mt-1">Work in order the first time; each module ends with a self-check and flashcards.</p>
          </div>
          <Link to="/framework" className="btn-ghost">
            <ListChecks className="size-4" /> Sign-out framework
          </Link>
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((m) => {
            const Icon = moduleIcons[m.id]
            const done = Boolean(completed[m.id])
            const best = quiz[m.id]
            return (
              <li key={m.id}>
                <Link
                  to={m.path}
                  className={cn(
                    'card group flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:hover:border-teal-400/50',
                    done && 'border-emerald-300 dark:border-emerald-400/30',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-teal-500/15 to-indigo-500/15 text-teal-700 dark:text-teal-300">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Module {m.number}</span>
                    {done && <CircleCheck className="ml-auto size-5 text-emerald-500" aria-label="completed" />}
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">{m.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-slate-600 dark:text-slate-400">{m.tagline}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden /> {m.minutes} min
                    </span>
                    {best && (
                      <span className="inline-flex items-center gap-1">
                        <BookOpenCheck className="size-3.5" aria-hidden /> best {Math.round((best.correct / best.total) * 100)}%
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="updates-h" className="card overflow-hidden">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4 dark:border-white/[0.07]">
          <Sparkles className="size-5 text-amber-500" aria-hidden />
          <h2 id="updates-h" className="font-semibold text-slate-900 dark:text-white">
            What changed in the evidence, 2024–2026
          </h2>
        </div>
        <ul className="divide-y divide-slate-200 dark:divide-white/[0.06]">
          {UPDATES.map((u) => (
            <li key={u.to}>
              <Link to={u.to} className="group flex items-start gap-3 px-5 py-3.5 text-[15px] text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/[0.03]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden />
                <span className="flex-1">{u.text}</span>
                <ArrowRight className="mt-1 size-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-600 dark:text-slate-600" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tools-h">
        <h2 id="tools-h" className="h-section">
          Interactive tools
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Object.values(tools).map((t) => {
            const Icon = t.icon
            return (
              <Link key={t.to} to={t.to} className="card group p-5 transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:hover:border-teal-400/50">
                <Icon className="size-6 text-teal-600 dark:text-teal-300" aria-hidden />
                <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">{t.label}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.blurb}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="how-h" className="grid gap-4 md:grid-cols-3">
        <h2 id="how-h" className="sr-only">
          How to use this course
        </h2>
        {[
          [BookOpenCheck, 'Learn', 'Read a module, open the citations that surprise you, then pass its self-check (≥80% marks it complete).', '/normal-development'],
          [Stethoscope, 'Apply', 'Work case unknowns step by step: CSF → imaging → slide → stains → molecular, committing at each decision point.', '/cases'],
          [Layers, 'Retain', 'Review flashcards on a spaced schedule; retry missed questions until they stick.', '/flashcards'],
        ].map(([Icon, t, s, to]) => {
          const I = Icon as typeof Layers
          return (
            <Link key={t as string} to={to as string} className="card-muted group p-5 transition-colors hover:border-teal-400">
              <I className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
              <p className="mt-3 font-semibold text-slate-900 dark:text-white">{t as string}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s as string}</p>
            </Link>
          )
        })}
      </section>
    </div>
  )
}
