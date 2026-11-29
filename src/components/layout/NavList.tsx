import { NavLink } from 'react-router'
import { CircleCheck } from 'lucide-react'
import { navGroups } from '@/app/nav'
import { useProgress } from '@/store/progress'
import { cn } from '@/lib/cn'

export function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const completed = useProgress((s) => s.completed)
  return (
    <div className="space-y-6">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase dark:text-slate-500">
            {group.label}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = item.icon
              const done = item.moduleId ? Boolean(completed[item.moduleId]) : false
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white',
                      )
                    }
                  >
                    {item.number ? (
                      <span className="grid size-5 shrink-0 place-items-center rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500 tabular-nums group-aria-[current=page]:bg-teal-100 group-aria-[current=page]:text-teal-700 dark:bg-white/[0.06] dark:text-slate-400 dark:group-aria-[current=page]:bg-teal-400/20 dark:group-aria-[current=page]:text-teal-200">
                        {item.number}
                      </span>
                    ) : (
                      <Icon className="size-[18px] shrink-0 opacity-80" aria-hidden />
                    )}
                    <span className="truncate">{item.label}</span>
                    {done && <CircleCheck className="ml-auto size-4 text-emerald-500" aria-label="completed" />}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
