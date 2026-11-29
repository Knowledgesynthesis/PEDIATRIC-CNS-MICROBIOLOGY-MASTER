import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { tools, moduleIcons } from '@/app/nav'
import { modules } from '@/content/modules/meta'
import type { ToolId } from '@/content/types'
import { usePageTitle } from '@/lib/usePageTitle'

export function ToolLayout({ id, how, children }: { id: ToolId; how: string[]; children: ReactNode }) {
  const tool = tools[id]
  const Icon = tool.icon
  usePageTitle(tool.label)
  const related = modules.filter((m) => m.tools.includes(id))
  return (
    <div className="animate-fade-in">
      <header className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Icon className="size-4" aria-hidden /> Tool
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-4xl dark:text-white">{tool.label}</h1>
        <p className="mt-3 text-lg text-pretty text-slate-600 dark:text-slate-400">{tool.blurb}</p>
      </header>
      <div className="mt-6">{children}</div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="card p-5" aria-labelledby="how-h">
          <h2 id="how-h" className="font-semibold text-slate-900 dark:text-white">
            How to get the most from it
          </h2>
          <ol className="rich mt-2 list-decimal space-y-1.5 pl-5 text-[15px]">
            {how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
        </section>
        {related.length > 0 && (
          <section className="card p-5" aria-labelledby="rel-h">
            <h2 id="rel-h" className="font-semibold text-slate-900 dark:text-white">
              Learn the background
            </h2>
            <ul className="mt-2 space-y-1.5">
              {related.map((m) => {
                const MIcon = moduleIcons[m.id]
                return (
                  <li key={m.id}>
                    <Link to={m.path} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[15px] font-medium text-slate-700 hover:bg-slate-50 hover:text-teal-700 dark:text-slate-300 dark:hover:bg-white/[0.04] dark:hover:text-teal-300">
                      <MIcon className="size-4 text-teal-600 dark:text-teal-300" aria-hidden />
                      <span className="text-slate-400 tabular-nums">{m.number}</span> {m.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
