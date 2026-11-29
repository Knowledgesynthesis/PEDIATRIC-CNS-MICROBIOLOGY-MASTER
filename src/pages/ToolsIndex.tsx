import { Link } from 'react-router'
import { ArrowRight, Wrench } from 'lucide-react'
import { tools } from '@/app/nav'
import { modules } from '@/content/modules/meta'
import type { ToolId } from '@/content/types'
import { usePageTitle } from '@/lib/usePageTitle'

export default function ToolsIndex() {
  usePageTitle('Tools')
  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Wrench className="size-4" aria-hidden /> Tools
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Learn by doing</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">Seven bench-side tools. Each one turns a module’s key decision into something you operate — and each works offline once loaded.</p>
      </header>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {(Object.entries(tools) as [ToolId, (typeof tools)[ToolId]][]).map(([id, t]) => {
          const Icon = t.icon
          const used = modules.filter((m) => m.tools.includes(id))
          return (
            <li key={id}>
              <Link to={t.to} className="card group flex h-full flex-col p-5 transition-colors hover:border-teal-400 dark:hover:border-teal-400/50">
                <span className="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{t.label}</span>
                <span className="mt-1 flex-1 text-[15px] text-slate-600 dark:text-slate-400">{t.blurb}</span>
                {used.length > 0 && <span className="mt-3 text-xs text-slate-500">Used in modules {used.map((m) => m.number).join(', ')}</span>}
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 dark:text-teal-300">
                  Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
