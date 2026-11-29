import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { NavList } from './NavList'

export function MobileDrawer({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
      <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="absolute inset-y-0 left-0 flex w-[19rem] max-w-[86vw] animate-slide-in flex-col bg-white shadow-2xl dark:bg-ink-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-white/[0.06]">
          <BrandMark className="size-9" />
          <span className="text-sm leading-tight font-bold text-slate-900 dark:text-white">
            Pediatric CNS
            <br />
            <span className="font-medium text-slate-500 dark:text-slate-400">Microbiology Master</span>
          </span>
          <button ref={closeRef} type="button" onClick={onClose} className="btn-ghost ml-auto size-10 p-0" aria-label="Close navigation">
            <X className="size-5" />
          </button>
        </div>
        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={() => {
              onClose()
              onSearch()
            }}
            className="flex w-full items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400"
          >
            <Search className="size-4" /> Search everything
          </button>
        </div>
        <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto px-2 py-4">
          <NavList onNavigate={onClose} />
        </nav>
      </div>
    </div>
  )
}
