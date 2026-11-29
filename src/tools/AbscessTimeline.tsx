import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink, Pause, Play, Timer } from 'lucide-react'
import { AbscessSvg } from '@/figures/abscess'
import { ABSCESS_STAGES, stageForDay } from '@/figures/abscess-stages'
import { cn } from '@/lib/cn'

export default function AbscessTimeline({ embedded = false }: { embedded?: boolean }) {
  const [day, setDay] = useState(2)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)
  const stage = stageForDay(day)
  const running = playing && day < 28

  useEffect(() => {
    if (!running) return
    timer.current = window.setInterval(() => setDay((d) => Math.min(28, d + 1)), 450)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [running])

  return (
    <section className="card overflow-hidden" aria-label="Abscess evolution timeline">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Timer className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">Abscess evolution</h3>
        {embedded && (
          <Link to="/tools/abscess-timeline" className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
            Full screen <ExternalLink className="size-3.5" />
          </Link>
        )}
      </div>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="border-b border-slate-200 p-4 sm:p-5 lg:border-r lg:border-b-0 dark:border-white/[0.07]">
          <div className="slide-frame overflow-hidden rounded-xl">
            <AbscessSvg day={day} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              className="btn-secondary size-10 shrink-0 p-0"
              onClick={() => {
                if (running) setPlaying(false)
                else {
                  if (day >= 28) setDay(0)
                  setPlaying(true)
                }
              }}
              aria-label={running ? 'Pause' : 'Play'}
            >
              {running ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <label className="flex-1">
              <span className="sr-only">Day after infection</span>
              <input
                type="range"
                min={0}
                max={28}
                step={1}
                value={day}
                onChange={(e) => {
                  setPlaying(false)
                  setDay(Number(e.target.value))
                }}
                className="w-full accent-teal-600"
                aria-valuetext={`Day ${day}, ${stage.name}`}
              />
            </label>
            <span className="w-16 text-right font-semibold text-slate-900 tabular-nums dark:text-white">Day {day}</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1 text-center text-[11px]">
            {ABSCESS_STAGES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setDay(s.key === 'early-cerebritis' ? 2 : s.key === 'late-cerebritis' ? 6 : s.key === 'early-capsule' ? 11 : 21)
                }}
                className={cn('rounded-lg px-1 py-1.5 font-medium', stage.key === s.key ? 'bg-teal-600 text-white dark:bg-teal-400 dark:text-ink-950' : 'bg-slate-100 text-slate-600 dark:bg-white/[0.06] dark:text-slate-400')}
              >
                {s.name}
                <span className="block font-normal opacity-80">{s.days}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4 p-4 sm:p-5" aria-live="polite">
          <div>
            <p className="eyebrow">{stage.days}</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{stage.name}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Histology</p>
            <ul className="rich mt-1.5 space-y-1.5 text-[15px]">
              {stage.histology.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Imaging correlate</p>
            <ul className="rich mt-1.5 space-y-1.5 text-[15px]">
              {stage.imaging.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Staging from the experimental model of Britt et al. (J Neurosurg 1981); human abscesses vary with organism, host and treatment.</p>
        </div>
      </div>
    </section>
  )
}
