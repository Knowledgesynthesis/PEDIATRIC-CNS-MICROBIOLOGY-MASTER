import { useState } from 'react'
import { Download, Moon, Settings as SettingsIcon, Sun, Trash2, Type } from 'lucide-react'
import { usePrefs } from '@/store/prefs'
import { useProgress } from '@/store/progress'
import { STATS } from '@/content/stats'
import { usePageTitle } from '@/lib/usePageTitle'
import { cn } from '@/lib/cn'

export default function Settings() {
  usePageTitle('Settings & about')
  const { theme, setTheme, textSize, setTextSize } = usePrefs()
  const progress = useProgress()
  const [confirming, setConfirming] = useState(false)
  const [cleared, setCleared] = useState(false)

  const counts = {
    modules: Object.keys(progress.completed).length,
    cases: Object.keys(progress.cases).length,
    cards: Object.keys(progress.cards).length,
    sets: progress.assessments.length,
  }

  const exportData = () => {
    const { visited, completed, quiz, cases, cards, assessments, missed } = progress
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), visited, completed, quiz, cases, cards, assessments, missed }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'pcm-progress.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const seg = (active: boolean) => cn('inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium', active ? 'bg-white shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')

  return (
    <div className="mx-auto max-w-3xl animate-fade-in">
      <header>
        <p className="eyebrow flex items-center gap-2">
          <SettingsIcon className="size-4" aria-hidden /> Settings
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Settings &amp; about</h1>
      </header>

      <section className="card mt-6 divide-y divide-slate-200 dark:divide-white/[0.07]" aria-label="Display">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Theme</p>
            <p className="muted text-sm">Slides keep true stain colors in both themes.</p>
          </div>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-white/[0.06]" role="group" aria-label="Theme">
            <button type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')} className={seg(theme === 'light')}>
              <Sun className="size-4" aria-hidden /> Light
            </button>
            <button type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')} className={seg(theme === 'dark')}>
              <Moon className="size-4" aria-hidden /> Dark
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Text size</p>
            <p className="muted text-sm">Larger text for reading on a microscope-side screen or phone.</p>
          </div>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-white/[0.06]" role="group" aria-label="Text size">
            <button type="button" aria-pressed={textSize === 'base'} onClick={() => setTextSize('base')} className={seg(textSize === 'base')}>
              <Type className="size-3.5" aria-hidden /> Standard
            </button>
            <button type="button" aria-pressed={textSize === 'lg'} onClick={() => setTextSize('lg')} className={seg(textSize === 'lg')}>
              <Type className="size-4.5" aria-hidden /> Large
            </button>
          </div>
        </div>
      </section>

      <section className="card mt-6 p-5" aria-labelledby="progress-h">
        <h2 id="progress-h" className="font-semibold text-slate-900 dark:text-white">
          Your progress
        </h2>
        <p className="muted mt-1 text-sm">Stored only in this browser — nothing is sent anywhere.</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            [counts.modules, 'modules completed'],
            [counts.cases, 'cases done'],
            [counts.cards, 'cards studied'],
            [counts.sets, 'question sets'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.04]">
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl font-bold text-slate-900 tabular-nums dark:text-white">{v}</dd>
              <dd className="text-xs text-slate-500">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-secondary" onClick={exportData}>
            <Download className="size-4" aria-hidden /> Export progress
          </button>
          {!confirming ? (
            <button type="button" className="btn-ghost text-rose-700 dark:text-rose-300" onClick={() => (setConfirming(true), setCleared(false))}>
              <Trash2 className="size-4" aria-hidden /> Reset progress
            </button>
          ) : (
            <span className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-700 dark:text-slate-300">Erase all progress on this device?</span>
              <button
                type="button"
                className="btn rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-700"
                onClick={() => {
                  progress.reset()
                  setConfirming(false)
                  setCleared(true)
                }}
              >
                Erase
              </button>
              <button type="button" className="btn-ghost px-3 py-1.5" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </span>
          )}
          {cleared && (
            <span className="text-sm text-emerald-700 dark:text-emerald-300" role="status">
              Progress cleared.
            </span>
          )}
        </div>
      </section>

      <section className="card mt-6 p-5" aria-labelledby="about-h">
        <h2 id="about-h" className="font-semibold text-slate-900 dark:text-white">
          About
        </h2>
        <div className="rich mt-2 space-y-2 text-[15px]">
          <p>
            A pathology-first course on infections of the developing nervous system: {STATS.modules} modules, {STATS.questions} questions, {STATS.cases} cases, {STATS.cards} flashcards, {STATS.glossary} glossary terms and {STATS.tools} tools, built on {STATS.references} verified sources.
          </p>
          <p>Content reviewed November 2026, including the 2025 WHO meningitis guideline, 2024–2025 surveillance data and the measles resurgence of 2025–2026. Histology figures are labeled schematics drawn in true stain colors, not photomicrographs.</p>
          <p>Works offline after the first visit and installs as an app from the browser menu.</p>
          <p className="text-sm text-slate-500">For education; it does not replace clinical judgment or local guidelines.</p>
        </div>
      </section>
    </div>
  )
}
