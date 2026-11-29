import { Link } from 'react-router'
import { Search } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { NavList } from './NavList'
import { ThemeToggle } from './AppShell'

export function Sidebar({ onSearch }: { onSearch: () => void }) {
  return (
    <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-slate-200 bg-white/70 backdrop-blur-sm lg:flex dark:border-white/[0.06] dark:bg-ink-900/60">
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Pediatric CNS Microbiology Master — home">
          <BrandMark className="size-10 shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">Pediatric CNS</span>
            <span className="block truncate text-xs font-medium text-slate-500 dark:text-slate-400">Microbiology Master</span>
          </span>
        </Link>
        <ThemeToggle className="ml-auto" />
      </div>
      <div className="px-4 pb-3">
        <button
          type="button"
          onClick={onSearch}
          className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm transition-colors hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-white/20"
        >
          <Search className="size-4" />
          <span>Search everything</span>
          <kbd className="ml-auto rounded-md border border-slate-200 px-1.5 text-[11px] font-medium dark:border-white/10">Ctrl K</kbd>
        </button>
      </div>
      <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto px-2 pb-6">
        <NavList />
      </nav>
    </aside>
  )
}
