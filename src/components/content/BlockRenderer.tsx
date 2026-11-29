import { lazy, Suspense, useState, type ReactNode } from 'react'
import type { Block, InfoCard, Tone } from '@/content/types'
import { renderInline } from '@/lib/inline'
import { cn } from '@/lib/cn'
import { Figure } from '@/figures/Figure'
import { Callout } from './Callout'
import { CiteChips, RefPanel } from './Cite'

const CsfInterpreter = lazy(() => import('@/tools/CsfInterpreter'))
const AbscessTimeline = lazy(() => import('@/tools/AbscessTimeline'))
const AgePathogenExplorer = lazy(() => import('@/tools/AgePathogenExplorer'))
const StainBench = lazy(() => import('@/tools/StainBench'))
const FungalKey = lazy(() => import('@/tools/FungalKey'))
const CongenitalMapper = lazy(() => import('@/tools/CongenitalMapper'))
const PatternNavigator = lazy(() => import('@/tools/PatternNavigator'))

/** Wraps a block so its citation chips can open a reference panel underneath. */
function Cited({ cite, children }: { cite?: string[]; children: (chips: ReactNode) => ReactNode }) {
  const [open, setOpen] = useState(false)
  const chips = <CiteChips ids={cite} open={open} onToggle={() => setOpen((o) => !o)} />
  return (
    <div>
      {children(cite?.length ? chips : null)}
      {open && cite && <RefPanel ids={cite} />}
    </div>
  )
}

const TONE_HEAD: Record<Tone, string> = {
  teal: 'text-teal-700 dark:text-teal-300',
  sky: 'text-sky-700 dark:text-sky-300',
  violet: 'text-violet-700 dark:text-violet-300',
  amber: 'text-amber-700 dark:text-amber-300',
  rose: 'text-rose-700 dark:text-rose-300',
  emerald: 'text-emerald-700 dark:text-emerald-300',
  slate: 'text-slate-700 dark:text-slate-300',
  pink: 'text-pink-700 dark:text-pink-300',
  orange: 'text-orange-700 dark:text-orange-300',
}

export function BlockRenderer({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <p className="rich text-[16px] sm:text-[17px]">
              {renderInline(block.text)}
              {chips}
            </p>
          )}
        </Cited>
      )

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <>
              <Tag className={cn('rich space-y-2 text-[16px]', block.ordered ? 'list-decimal pl-6' : '')}>
                {block.items.map((item, i) => (
                  <li key={i} className={cn(!block.ordered && 'relative pl-5')}>
                    {!block.ordered && <span className="absolute top-[0.62em] left-1 size-1.5 rounded-full bg-teal-500" aria-hidden />}
                    {renderInline(item)}
                    {i === block.items.length - 1 && chips}
                  </li>
                ))}
              </Tag>
            </>
          )}
        </Cited>
      )
    }

    case 'table':
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <figure className="card overflow-hidden">
              {block.caption && (
                <figcaption className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 dark:border-white/[0.07] dark:text-white">
                  {block.caption}
                  {chips}
                </figcaption>
              )}
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      {block.head.map((h, i) => (
                        <th key={i} scope="col" className={cn(i === 0 && 'sticky left-0 z-[1]')}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            className={cn(
                              'min-w-[9rem]',
                              c === 0 && 'sticky left-0 z-[1] min-w-[7.5rem] bg-white shadow-[1px_0_0_rgb(15_23_42/0.06)] dark:bg-ink-900',
                            )}
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!block.caption && chips && <div className="px-4 py-2 text-right">{chips}</div>}
            </figure>
          )}
        </Cited>
      )

    case 'callout': {
      const texts = Array.isArray(block.text) ? block.text : [block.text]
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <Callout tone={block.tone} title={block.title}>
              {texts.length === 1 ? (
                <p>
                  {renderInline(texts[0])}
                  {chips}
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {texts.map((t, i) => (
                    <li key={i} className="relative pl-4">
                      <span className="absolute top-[0.6em] left-0.5 size-1.5 rounded-full bg-current opacity-40" aria-hidden />
                      {renderInline(t)}
                      {i === texts.length - 1 && chips}
                    </li>
                  ))}
                </ul>
              )}
            </Callout>
          )}
        </Cited>
      )
    }

    case 'figure':
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <figure className="card overflow-hidden">
              <Figure id={block.figure} />
              <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-white/[0.07] dark:text-slate-400">
                {renderInline(block.caption)}
                {chips}
              </figcaption>
            </figure>
          )}
        </Cited>
      )

    case 'cards':
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {block.items.map((card) => (
            <InfoCardView key={card.title} card={card} />
          ))}
        </div>
      )

    case 'compare':
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <div>
              <div className={cn('grid gap-3', block.columns.length >= 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2')}>
                {block.columns.map((col) => (
                  <div key={col.title} className="card p-4">
                    <p className={cn('text-sm font-semibold', TONE_HEAD[col.tone ?? 'teal'])}>{col.title}</p>
                    <ul className="rich mt-2 space-y-1.5 text-[15px]">
                      {col.items.map((it, i) => (
                        <li key={i} className="relative pl-4">
                          <span className="absolute top-[0.62em] left-0.5 size-1.5 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden />
                          {renderInline(it)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {chips && <div className="mt-1 text-right">{chips}</div>}
            </div>
          )}
        </Cited>
      )

    case 'steps':
      return (
        <Cited cite={block.cite}>
          {(chips) => (
            <ol className="relative space-y-4 border-l-2 border-teal-200 pl-6 dark:border-teal-400/25">
              {block.items.map((s, i) => (
                <li key={i} className="relative">
                  <span className="absolute top-0 -left-[2.15rem] grid size-7 place-items-center rounded-full bg-teal-600 text-xs font-bold text-white ring-4 ring-slate-50 dark:bg-teal-400 dark:text-ink-950 dark:ring-ink-950">
                    {i + 1}
                  </span>
                  <p className="font-semibold text-slate-900 dark:text-white">{s.title}</p>
                  <p className="rich mt-0.5 text-[15px]">
                    {renderInline(s.text)}
                    {i === block.items.length - 1 && chips}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Cited>
      )

    case 'stats':
      return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {block.items.map((s, i) => (
            <Cited key={i} cite={s.cite}>
              {(chips) => (
                <div className="card h-full p-4">
                  <p className="text-2xl font-bold tracking-tight text-teal-700 tabular-nums sm:text-3xl dark:text-teal-300">{s.value}</p>
                  <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-400">
                    {renderInline(s.label)}
                    {chips}
                  </p>
                </div>
              )}
            </Cited>
          ))}
        </div>
      )

    case 'tool':
      return (
        <Suspense fallback={<div className="card h-64 animate-pulse" />}>
          {block.tool === 'csf' && <CsfInterpreter embedded />}
          {block.tool === 'abscess-timeline' && <AbscessTimeline embedded />}
          {block.tool === 'age-pathogen' && <AgePathogenExplorer />}
          {block.tool === 'stain-bench' && <StainBench embedded />}
          {block.tool === 'fungal-key' && <FungalKey />}
          {block.tool === 'congenital-mapper' && <CongenitalMapper />}
          {block.tool === 'pattern-navigator' && <PatternNavigator />}
        </Suspense>
      )
  }
}

export function InfoCardView({ card }: { card: InfoCard }) {
  return (
    <Cited cite={card.cite}>
      {(chips) => (
        <article className="card flex h-full flex-col overflow-hidden">
          {card.figure && (
            <div className="border-b border-slate-200 dark:border-white/[0.07]">
              <Figure id={card.figure} compact />
            </div>
          )}
          <div className="flex-1 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-semibold text-slate-900 dark:text-white">{renderInline(card.title)}</h4>
                {card.subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{renderInline(card.subtitle)}</p>}
              </div>
              {card.tag && <span className="chip">{card.tag}</span>}
            </div>
            <dl className="mt-3 space-y-2.5">
              {card.rows.map((row, i) => (
                <div key={i}>
                  <dt className="text-[11px] font-semibold tracking-[0.1em] text-slate-400 uppercase dark:text-slate-500">{row.label}</dt>
                  <dd className="rich text-[15px]">
                    {renderInline(row.text)}
                    {i === card.rows.length - 1 && chips}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      )}
    </Cited>
  )
}
