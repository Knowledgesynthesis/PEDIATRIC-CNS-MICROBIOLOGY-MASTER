import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BookA, Search } from 'lucide-react'
import { glossary } from '@/content/glossary'
import { moduleById } from '@/content/modules/meta'
import { slugify } from '@/lib/slug'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base', numeric: true }))
const letterOf = (t: string) => (/^[a-z]/i.test(t) ? t[0].toUpperCase() : '#')

export default function Glossary() {
  usePageTitle('Glossary')
  const [q, setQ] = useState('')
  const { hash } = useLocation()

  const shown = useMemo(() => {
    const n = q.trim().toLowerCase()
    if (!n) return sorted
    return sorted.filter((g) => [g.term, g.def, ...(g.aka ?? [])].some((s) => s.toLowerCase().includes(n)))
  }, [q])
  const letters = [...new Set(sorted.map((g) => letterOf(g.term)))]

  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(decodeURIComponent(hash.slice(1)))
    el?.scrollIntoView({ block: 'center' })
    el?.classList.add('ring-2', 'ring-teal-400')
    const t = window.setTimeout(() => el?.classList.remove('ring-2', 'ring-teal-400'), 2000)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <BookA className="size-4" aria-hidden /> Reference
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Glossary</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">{glossary.length} terms. Dotted-underlined words in the lessons open these definitions in place.</p>
      </header>

      <div className="sticky top-14 z-10 -mx-4 mt-6 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 dark:border-white/[0.07] dark:bg-ink-950/90">
        <label className="relative block max-w-xl">
          <span className="sr-only">Filter terms</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter terms and definitions…" className="input pl-9" />
        </label>
        {!q && (
          <nav aria-label="Jump to letter" className="mt-2 flex flex-wrap gap-1 text-sm">
            {letters.map((l) => (
              <a key={l} href={`#letter-${l}`} className="rounded px-1.5 py-0.5 font-medium text-slate-500 hover:bg-slate-100 hover:text-teal-700 dark:hover:bg-white/[0.06] dark:hover:text-teal-300">
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>

      {shown.length === 0 ? (
        <p className="muted mt-8">No terms match “{q}”.</p>
      ) : (
        <dl className="mt-6 grid gap-3 md:grid-cols-2">
          {shown.map((g, i) => {
            const letter = letterOf(g.term)
            const first = !q && (i === 0 || letterOf(shown[i - 1].term) !== letter)
            const mod = g.module ? moduleById[g.module] : undefined
            return (
              <div key={g.term} id={slugify(g.term)} className={cn('card scroll-mt-40 p-4 transition-shadow', first && 'relative')}>
                {first && <span id={`letter-${letter}`} className="absolute -top-36" aria-hidden />}
                <dt className="font-semibold text-slate-900 dark:text-white">
                  {g.term}
                  {g.aka && g.aka.length > 0 && <span className="ml-2 text-sm font-normal text-slate-500">({g.aka.join(', ')})</span>}
                </dt>
                <dd className="mt-1 text-[15px] text-slate-700 dark:text-slate-300">{g.def}</dd>
                {mod && (
                  <dd className="mt-2 text-sm">
                    <Link to={mod.path} className="font-medium text-teal-700 hover:underline dark:text-teal-300">
                      Module {mod.number}: {mod.short} →
                    </Link>
                  </dd>
                )}
              </div>
            )
          })}
        </dl>
      )}
    </div>
  )
}
