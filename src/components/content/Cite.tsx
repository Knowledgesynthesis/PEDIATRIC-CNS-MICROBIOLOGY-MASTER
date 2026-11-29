import { ExternalLink } from 'lucide-react'
import { references, refUrl } from '@/content/references'
import { useCiteNumbers } from './CiteContext'
import { cn } from '@/lib/cn'

/** Superscript citation chip; toggles the reference panel rendered by the parent block. */
export function CiteChips({ ids, open, onToggle }: { ids?: string[]; open: boolean; onToggle: () => void }) {
  const numbers = useCiteNumbers()
  if (!ids?.length) return null
  const label = ids.map((id) => numbers.get(id) ?? '•').join(',')
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label={`Show ${ids.length === 1 ? 'reference' : 'references'} ${label}`}
      className={cn(
        'ml-1 inline-flex -translate-y-1 items-center rounded-md px-1 text-[11px] leading-4 font-semibold tabular-nums transition-colors',
        open
          ? 'bg-teal-600 text-white dark:bg-teal-400 dark:text-ink-950'
          : 'bg-teal-50 text-teal-700 hover:bg-teal-100 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20',
      )}
    >
      [{label}]
    </button>
  )
}

export function RefPanel({ ids }: { ids: string[] }) {
  const numbers = useCiteNumbers()
  return (
    <ol className="mt-2 animate-fade-in space-y-1.5 rounded-xl border border-teal-200/70 bg-teal-50/60 p-3 text-xs dark:border-teal-400/20 dark:bg-teal-400/[0.06]">
      {ids.map((id) => {
        const r = references[id]
        if (!r) return null
        return (
          <li key={id} className="flex gap-2">
            <span className="font-semibold text-teal-700 tabular-nums dark:text-teal-300">{numbers.get(id) ?? '•'}</span>
            <span className="text-slate-700 dark:text-slate-300">
              {r.authors} <span className="font-medium text-slate-900 dark:text-white">{r.title}.</span> {r.source}.{' '}
              <a
                href={refUrl(r)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-teal-700 hover:underline dark:text-teal-300"
              >
                {r.pmid && !r.url ? 'PubMed' : 'Source'}
                <ExternalLink className="size-3" aria-hidden />
              </a>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
