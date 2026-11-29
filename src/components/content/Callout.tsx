import type { ReactNode } from 'react'
import { BadgeCheck, Lightbulb, Sparkles, TriangleAlert, Scale } from 'lucide-react'
import type { CalloutTone } from '@/content/types'
import { cn } from '@/lib/cn'

const TONES: Record<CalloutTone, { icon: typeof Lightbulb; label: string; cls: string; iconCls: string }> = {
  pearl: {
    icon: Lightbulb,
    label: 'Pearl',
    cls: 'border-teal-200 bg-teal-50/70 dark:border-teal-400/20 dark:bg-teal-400/[0.06]',
    iconCls: 'text-teal-600 dark:text-teal-300',
  },
  pitfall: {
    icon: TriangleAlert,
    label: 'Pitfall',
    cls: 'border-rose-200 bg-rose-50/70 dark:border-rose-400/20 dark:bg-rose-400/[0.06]',
    iconCls: 'text-rose-600 dark:text-rose-300',
  },
  key: {
    icon: BadgeCheck,
    label: 'Key concept',
    cls: 'border-indigo-200 bg-indigo-50/70 dark:border-indigo-400/20 dark:bg-indigo-400/[0.07]',
    iconCls: 'text-indigo-600 dark:text-indigo-300',
  },
  update: {
    icon: Sparkles,
    label: 'Update 2024–2026',
    cls: 'border-amber-200 bg-amber-50/70 dark:border-amber-400/20 dark:bg-amber-400/[0.06]',
    iconCls: 'text-amber-600 dark:text-amber-300',
  },
  myth: {
    icon: Scale,
    label: 'Myth vs evidence',
    cls: 'border-violet-200 bg-violet-50/70 dark:border-violet-400/20 dark:bg-violet-400/[0.07]',
    iconCls: 'text-violet-600 dark:text-violet-300',
  },
}

export function Callout({ tone, title, children, footer }: { tone: CalloutTone; title: string; children: ReactNode; footer?: ReactNode }) {
  const t = TONES[tone]
  const Icon = t.icon
  return (
    <aside className={cn('rounded-2xl border p-4 sm:p-5', t.cls)}>
      <div className="flex gap-3">
        <Icon className={cn('mt-0.5 size-5 shrink-0', t.iconCls)} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className={cn('text-[11px] font-semibold tracking-[0.12em] uppercase', t.iconCls)}>{t.label}</p>
          <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">{title}</p>
          <div className="rich mt-1.5 text-[15px]">{children}</div>
          {footer}
        </div>
      </div>
    </aside>
  )
}
