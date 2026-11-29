import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink, Library, Search } from 'lucide-react'
import { references, refUrl } from '@/content/references'
import { journalRefs } from '@/content/references.generated'
import { modules, moduleLoaders } from '@/content/modules/meta'
import type { ModuleId } from '@/content/types'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

type Filter = 'all' | 'journal' | 'guideline'

const all = Object.values(references).sort((a, b) => a.authors.localeCompare(b.authors, 'en', { sensitivity: 'base' }) || a.year - b.year)
const isWeb = (id: string) => !(id in journalRefs)

/** Map each reference id to the modules that cite it (loaded lazily). */
function useCitedIn() {
  const [map, setMap] = useState<Record<string, ModuleId[]>>({})
  useEffect(() => {
    let alive = true
    Promise.all(modules.map((m) => moduleLoaders[m.id]().then((x) => [m.id, x.default] as const))).then((entries) => {
      const out: Record<string, ModuleId[]> = {}
      for (const [id, content] of entries) {
        const seen = new Set<string>()
        const walk = (n: unknown): void => {
          if (Array.isArray(n)) n.forEach(walk)
          else if (n && typeof n === 'object')
            for (const [k, v] of Object.entries(n)) {
              if (k === 'cite' && Array.isArray(v)) v.forEach((c) => seen.add(c as string))
              else walk(v)
            }
        }
        walk(content)
        seen.forEach((r) => (out[r] ??= []).push(id))
      }
      if (alive) setMap(out)
    })
    return () => {
      alive = false
    }
  }, [])
  return map
}

export default function References() {
  usePageTitle('References')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const citedIn = useCitedIn()
  const years = all.map((r) => r.year)
  const recent = all.filter((r) => r.year >= 2020).length

  const n = q.trim().toLowerCase()
  const shown = all.filter((r) => {
    if (filter === 'guideline' && !isWeb(r.id)) return false
    if (filter === 'journal' && isWeb(r.id)) return false
    return !n || `${r.authors} ${r.title} ${r.source} ${r.year}`.toLowerCase().includes(n)
  })

  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Library className="size-4" aria-hidden /> Reference
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">References</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
          {all.length} sources ({Math.min(...years)}–{Math.max(...years)}; {recent} from 2020 onward). Every journal article was checked against Europe PMC for authors, year, PMID and DOI; guidelines and surveillance data link to the issuing agency.
        </p>
      </header>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block flex-1 sm:max-w-md">
          <span className="sr-only">Search references</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Author, title, journal or year…" className="input pl-9" />
        </label>
        <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-sm dark:bg-white/[0.06]" role="group" aria-label="Source type">
          {(
            [
              ['all', 'All'],
              ['journal', 'Journal articles'],
              ['guideline', 'Guidelines & data'],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={cn('rounded-md px-3 py-1.5 font-medium', filter === id ? 'bg-white shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="muted mt-4 text-sm" aria-live="polite">
        {shown.length} shown
      </p>
      <ol className="mt-2 divide-y divide-slate-200 dark:divide-white/[0.07]">
        {shown.map((r) => (
          <li key={r.id} id={`ref-${r.id}`} className="py-3">
            <p className="text-[15px] text-slate-700 dark:text-slate-300">
              {r.authors} <span className="font-medium text-slate-900 dark:text-white">{r.title}.</span> <span className="italic">{r.source}</span>.
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <a href={refUrl(r)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-teal-700 hover:underline dark:text-teal-300">
                {r.url || !r.pmid ? 'Source' : 'PubMed'} <ExternalLink className="size-3.5" aria-hidden />
              </a>
              {r.doi && (
                <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noreferrer" className="text-slate-500 hover:underline">
                  doi:{r.doi}
                </a>
              )}
              {citedIn[r.id]?.map((m) => {
                const mod = modules.find((x) => x.id === m)!
                return (
                  <Link key={m} to={mod.path} className="chip py-0 text-xs">
                    {mod.number} · {mod.short}
                  </Link>
                )
              })}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
