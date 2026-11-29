import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { glossary } from '@/content/glossary'
import { slugify } from '@/lib/slug'

const bySlug = new Map(glossary.flatMap((g) => [g.term, ...(g.aka ?? [])].map((t) => [slugify(t), g] as const)))
const WIDTH = 288

/** Inline glossary term: hover, focus or tap shows the definition without leaving the page. */
export function GlossaryTip({ term }: { term: string }) {
  const entry = bySlug.get(slugify(term))
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const ref = useRef<HTMLButtonElement>(null)
  const openedAt = useRef(0)
  const id = useId()
  const open = pos !== null

  useEffect(() => {
    if (!open) return
    const close = () => setPos(null)
    window.addEventListener('scroll', close, { passive: true, capture: true })
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, { capture: true })
      window.removeEventListener('resize', close)
    }
  }, [open])

  if (!entry) return <>{term}</>

  const show = () => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const width = Math.min(WIDTH, window.innerWidth - 24)
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12))
    if (!open) openedAt.current = Date.now()
    setPos({ top: r.bottom + 6, left })
  }
  const hide = () => setPos(null)

  return (
    <>
      <button
        ref={ref}
        type="button"
        className="cursor-help underline decoration-teal-500/60 decoration-dotted decoration-2 underline-offset-[3px] hover:text-teal-800 focus-visible:text-teal-800 dark:hover:text-teal-200 dark:focus-visible:text-teal-200"
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={() => {
          // On touch, mouseenter/focus already opened it in the same gesture — keep it open.
          if (open && Date.now() - openedAt.current > 400) hide()
          else show()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') hide()
        }}
      >
        {term}
      </button>
      {pos &&
        createPortal(
          <span
            role="tooltip"
            id={id}
            style={{ top: pos.top, left: pos.left, width: Math.min(WIDTH, window.innerWidth - 24) }}
            className="pointer-events-none fixed z-50 block rounded-xl border border-slate-200 bg-white p-3 text-left text-sm leading-snug font-normal text-slate-700 shadow-xl shadow-slate-900/10 dark:border-white/10 dark:bg-ink-800 dark:text-slate-300"
          >
            <span className="block font-semibold text-slate-900 dark:text-white">{entry.term}</span>
            <span className="mt-1 block">{entry.def}</span>
          </span>,
          document.body,
        )}
    </>
  )
}
