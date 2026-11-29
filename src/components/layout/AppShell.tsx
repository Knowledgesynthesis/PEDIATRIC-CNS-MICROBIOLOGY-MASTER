import { useCallback, useEffect, useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router'
import { Menu, Moon, Search, Sun } from 'lucide-react'
import { usePrefs } from '@/store/prefs'
import { cn } from '@/lib/cn'
import { Sidebar } from './Sidebar'
import { MobileDrawer } from './MobileDrawer'
import { CommandPalette } from './CommandPalette'
import { BrandMark } from './BrandMark'

export function AppShell() {
  const navigation = useNavigation()
  const { pathname } = useLocation()
  // Overlays remember the path they were opened on, so they close automatically after navigation.
  const [drawerAt, setDrawerAt] = useState<string | null>(null)
  const [paletteAt, setPaletteAt] = useState<string | null>(null)
  const drawer = drawerAt === pathname
  const palette = paletteAt === pathname
  const openDrawer = useCallback(() => setDrawerAt(pathname), [pathname])
  const closeDrawer = useCallback(() => setDrawerAt(null), [])
  const openPalette = useCallback(() => setPaletteAt(pathname), [pathname])
  const closePalette = useCallback(() => setPaletteAt(null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setPaletteAt((p) => (p === window.location.pathname ? null : window.location.pathname))
      } else if (e.key === '/' && !typing) {
        e.preventDefault()
        setPaletteAt(window.location.pathname)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only z-[100] rounded-lg bg-teal-600 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <div
        aria-hidden
        className={cn(
          'fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-teal-400 to-indigo-500 transition-transform duration-500',
          navigation.state === 'loading' ? 'scale-x-75' : 'scale-x-0',
        )}
      />

      <Sidebar onSearch={openPalette} />

      <MobileTopBar onMenu={openDrawer} onSearch={openPalette} />
      <MobileDrawer open={drawer} onClose={closeDrawer} onSearch={openPalette} />
      {palette && <CommandPalette onClose={closePalette} />}

      <div className="lg:pl-72">
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 outline-none sm:px-6 lg:px-10 lg:pt-10">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </div>
  )
}

function MobileTopBar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md lg:hidden dark:border-white/[0.06] dark:bg-ink-950/85">
      <div className="flex h-14 items-center gap-2 px-3">
        <button type="button" onClick={onMenu} className="btn-ghost size-10 p-0" aria-label="Open navigation">
          <Menu className="size-5" />
        </button>
        <Link to="/" className="flex min-w-0 items-center gap-2" aria-label="Home">
          <BrandMark className="size-8" />
          <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">Pediatric CNS Micro</span>
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" onClick={onSearch} className="btn-ghost size-10 p-0" aria-label="Search">
            <Search className="size-5" />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = usePrefs((s) => s.theme)
  const toggle = usePrefs((s) => s.toggleTheme)
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn('btn-ghost size-10 p-0', className)}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  )
}

function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 px-4 py-8 text-sm sm:px-6 lg:px-10 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
        <p>Content current to November 2026 · every claim linked to a verified source.</p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link className="hover:text-slate-800 dark:hover:text-white" to="/references">
            References
          </Link>
          <Link className="hover:text-slate-800 dark:hover:text-white" to="/glossary">
            Glossary
          </Link>
          <Link className="hover:text-slate-800 dark:hover:text-white" to="/settings">
            About
          </Link>
        </nav>
      </div>
    </footer>
  )
}
