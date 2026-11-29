import { useState } from 'react'
import { ChevronRight, ClipboardCopy, GitBranch, RotateCcw, Check } from 'lucide-react'
import { KEY, type KeyQuestion, type KeyResult } from './fungal-key-data'
import { organismById, stains, type StainId } from '@/content/stains'
import { StainSlide } from '@/figures/organisms'
import { renderInline, stripInline } from '@/lib/inline'
import { cn } from '@/lib/cn'
import type { SlideRef } from '@/content/types'

function Slide({ slide, small = false }: { slide?: SlideRef; small?: boolean }) {
  if (!slide || !organismById[slide.organism]) return null
  return (
    <div className={cn('slide-frame overflow-hidden rounded-lg', small ? 'w-28 shrink-0 sm:w-36' : '')}>
      <StainSlide organism={organismById[slide.organism]} stainId={slide.stain as StainId} seed={4} title={`${organismById[slide.organism].name}, ${stains[slide.stain as StainId].short}`} />
    </div>
  )
}

export default function FungalKey() {
  const [path, setPath] = useState<string[]>(['start'])
  const [copied, setCopied] = useState(false)
  const node = KEY[path[path.length - 1]]

  const go = (next: string) => {
    setCopied(false)
    setPath((p) => [...p, next])
  }

  return (
    <section className="card overflow-hidden" aria-label="Fungal identification key">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <GitBranch className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Fungal ID key</h3>
        <button type="button" className="btn-ghost ml-auto px-3 py-1.5" onClick={() => setPath(['start'])} disabled={path.length === 1}>
          <RotateCcw className="size-4" /> Start over
        </button>
      </div>

      <nav aria-label="Steps taken" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200 px-4 py-2 text-xs sm:px-5 dark:border-white/[0.07]">
        {path.map((id, i) => {
          const n = KEY[id]
          const label = n.kind === 'q' ? (i === 0 ? 'Start' : n.question.replace(/\?$/, '')) : n.title
          return (
            <span key={`${id}-${i}`} className="flex shrink-0 items-center gap-1">
              {i > 0 && <ChevronRight className="size-3 text-slate-400" aria-hidden />}
              <button type="button" onClick={() => setPath((p) => p.slice(0, i + 1))} className={cn('rounded px-1.5 py-0.5', i === path.length - 1 ? 'bg-teal-50 font-semibold text-teal-800 dark:bg-teal-400/10 dark:text-teal-200' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white')}>
                {stripInline(label)}
              </button>
            </span>
          )
        })}
      </nav>

      <div className="p-4 sm:p-5" aria-live="polite">
        {node.kind === 'q' ? <Question node={node} onPick={go} /> : <Result node={node} copied={copied} onCopy={() => setCopied(true)} />}
      </div>
    </section>
  )
}

function Question({ node, onPick }: { node: KeyQuestion; onPick: (next: string) => void }) {
  return (
    <div className="animate-fade-in">
      <p className="text-lg font-semibold text-slate-900 dark:text-white">{node.question}</p>
      {node.hint && <p className="muted mt-1 text-sm">{node.hint}</p>}
      <ul className="mt-4 space-y-2.5">
        {node.options.map((o) => (
          <li key={o.label}>
            <button type="button" onClick={() => onPick(o.next)} className="group flex w-full items-center gap-3 rounded-xl border-2 border-slate-200 p-2.5 text-left transition-colors hover:border-teal-400 hover:bg-teal-50/40 dark:border-white/10 dark:hover:border-teal-400/60 dark:hover:bg-teal-400/[0.05]">
              <Slide slide={o.slide} small />
              <span className="flex-1 text-[15px] font-medium text-slate-800 dark:text-slate-200">{o.label}</span>
              <ChevronRight className="size-5 text-slate-400 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Result({ node, copied, onCopy }: { node: KeyResult; copied: boolean; onCopy: () => void }) {
  return (
    <div className="grid animate-fade-in gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div>
        <span className={cn('inline-block rounded-md px-2 py-0.5 text-xs font-semibold', node.isFungus ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200' : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200')}>
          {node.isFungus ? 'Fungal pattern' : 'Not a fungus'}
        </span>
        <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{renderInline(node.title)}</p>
        <p className="rich mt-1 text-[15px]">{renderInline(node.summary)}</p>
        <div className="mt-4">
          <Slide slide={node.slide} />
        </div>
      </div>
      <div className="space-y-4">
        <Block title="Also consider" items={node.alsoConsider} />
        <Block title="Confirm with" items={node.confirm} />
        <Block title="Pitfalls" items={node.pitfalls} />
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-400/20 dark:bg-indigo-400/[0.06]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">Suggested report wording</p>
            <button
              type="button"
              className="btn-ghost px-2 py-1 text-xs"
              onClick={() => {
                navigator.clipboard?.writeText(stripInline(node.report)).then(onCopy, () => undefined)
              }}
            >
              {copied ? <Check className="size-3.5" /> : <ClipboardCopy className="size-3.5" />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="mt-1.5 text-[15px] text-slate-800 dark:text-slate-200">{renderInline(node.report)}</p>
        </div>
      </div>
    </div>
  )
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{title}</p>
      <ul className="rich mt-1 space-y-1 text-[15px]">
        {items.map((i) => (
          <li key={i}>• {renderInline(i)}</li>
        ))}
      </ul>
    </div>
  )
}
