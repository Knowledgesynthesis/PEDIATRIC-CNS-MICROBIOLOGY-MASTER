import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { BookA, CornerDownLeft, FileText, LayoutGrid, Search, Stethoscope, Wrench, type LucideIcon } from 'lucide-react'
import { loadIndex, searchDocs, type DocKind, type SearchDoc } from '@/lib/search'
import { modules } from '@/content/modules/meta'
import { cn } from '@/lib/cn'

const KIND_ICON: Record<DocKind, LucideIcon> = {
  Module: LayoutGrid,
  Section: FileText,
  Tool: Wrench,
  Case: Stethoscope,
  Glossary: BookA,
  Page: FileText,
}

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [docs, setDocs] = useState<SearchDoc[] | null>(null)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const navigate = useNavigate()

  useEffect(() => {
    let alive = true
    loadIndex().then((d) => alive && setDocs(d))
    const t = setTimeout(() => inputRef.current?.focus(), 10)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      alive = false
      clearTimeout(t)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) {
      return modules.map<SearchDoc>((m) => ({ id: m.id, kind: 'Module', title: m.title, subtitle: `Module ${m.number}`, to: m.path, text: '' }))
    }
    return docs ? searchDocs(docs, query) : []
  }, [docs, query])


  const go = (d: SearchDoc | undefined) => {
    if (!d) return
    onClose()
    navigate(d.to)
  }

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative mx-auto mt-[8vh] w-[min(42rem,calc(100vw-1.5rem))] animate-pop overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-ink-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-white/[0.08]">
          <Search className="size-5 text-slate-400" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              } else if (e.key === 'Enter') {
                e.preventDefault()
                go(results[active])
              } else if (e.key === 'Escape') onClose()
            }}
            placeholder="Search organisms, patterns, stains, terms…"
            className="h-14 w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="hidden rounded-md border border-slate-200 px-1.5 text-[11px] text-slate-500 sm:block dark:border-white/10">Esc</kbd>
        </div>
        <ul id={listId} role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim() && docs === null && <li className="px-3 py-6 text-center text-sm text-slate-500">Building index…</li>}
          {query.trim() && docs !== null && results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-slate-500">No matches for “{query}”.</li>
          )}
          {!query.trim() && <li className="px-3 pt-1 pb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">Modules</li>}
          {results.map((d, i) => {
            const Icon = KIND_ICON[d.kind]
            return (
              <li
                key={d.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(d)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5',
                  i === active ? 'bg-teal-50 dark:bg-teal-400/10' : '',
                )}
              >
                <Icon className="size-4 shrink-0 text-slate-400" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-900 dark:text-white">{d.title}</span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                    {d.kind} · {d.subtitle}
                  </span>
                </span>
                {i === active && <CornerDownLeft className="size-4 text-slate-400" aria-hidden />}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
