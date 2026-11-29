import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Droplets, ExternalLink, RotateCcw, TriangleAlert } from 'lucide-react'
import { EMPTY_INPUT, GRAM_LABEL, interpretCsf, LIMITS, PRESETS, type AgeBand, type CsfInput, type GramResult, type Pattern } from './csf-logic'
import { renderInline } from '@/lib/inline'
import { cn } from '@/lib/cn'

type NumKey = 'wbc' | 'neutPct' | 'lymphPct' | 'eosPct' | 'rbc' | 'protein' | 'glucose' | 'serumGlucose' | 'lactate' | 'bloodAnc'
type FormState = Record<NumKey, string> & Omit<CsfInput, NumKey>

const toForm = (i: CsfInput): FormState => ({
  ...i,
  wbc: i.wbc?.toString() ?? '',
  neutPct: i.neutPct?.toString() ?? '',
  lymphPct: i.lymphPct?.toString() ?? '',
  eosPct: i.eosPct?.toString() ?? '',
  rbc: i.rbc?.toString() ?? '',
  protein: i.protein?.toString() ?? '',
  glucose: i.glucose?.toString() ?? '',
  serumGlucose: i.serumGlucose?.toString() ?? '',
  lactate: i.lactate?.toString() ?? '',
  bloodAnc: i.bloodAnc?.toString() ?? '',
})

const num = (s: string) => {
  if (s.trim() === '') return null
  const n = Number(s)
  return Number.isFinite(n) && n >= 0 ? n : null
}

const CONF: Record<Pattern['confidence'], string> = {
  strong: 'bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200',
  moderate: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200',
  possible: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300',
}

export default function CsfInterpreter({ embedded = false }: { embedded?: boolean }) {
  const [form, setForm] = useState<FormState>(() => toForm({ ...EMPTY_INPUT, ...PRESETS[0].input }))
  const [proteinUnit, setProteinUnit] = useState<'mgdl' | 'gl'>('mgdl')
  const [glucoseUnit, setGlucoseUnit] = useState<'mgdl' | 'mmol'>('mgdl')
  const [preset, setPreset] = useState<string | null>(PRESETS[0].id)
  const uid = useId()

  const input: CsfInput = useMemo(() => {
    const p = num(form.protein)
    const g = num(form.glucose)
    const sg = num(form.serumGlucose)
    const k = glucoseUnit === 'mmol' ? 18.016 : 1
    return {
      ...form,
      wbc: num(form.wbc),
      neutPct: num(form.neutPct),
      lymphPct: num(form.lymphPct),
      eosPct: num(form.eosPct),
      rbc: num(form.rbc),
      protein: p === null ? null : proteinUnit === 'gl' ? p * 100 : p,
      glucose: g === null ? null : g * k,
      serumGlucose: sg === null ? null : sg * k,
      lactate: num(form.lactate),
      bloodAnc: num(form.bloodAnc),
    }
  }, [form, glucoseUnit, proteinUnit])

  const result = useMemo(() => interpretCsf(input), [input])
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setPreset(null)
    setForm((f) => ({ ...f, [k]: v }))
  }
  const diffSum = (num(form.neutPct) ?? 0) + (num(form.lymphPct) ?? 0) + (num(form.eosPct) ?? 0)

  const field = (k: NumKey, label: string, unit?: string) => (
    <NumField key={k} id={`${uid}-${k}`} label={label} unit={unit} value={form[k]} onChange={(v) => set(k, v)} />
  )

  return (
    <section className={cn('card overflow-hidden', embedded && 'border-teal-200 dark:border-teal-400/20')} aria-label="CSF interpreter">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <Droplets className="size-5 text-teal-600 dark:text-teal-300" aria-hidden />
        <h3 className="font-semibold text-slate-900 dark:text-white">CSF interpreter</h3>
        {embedded && (
          <Link to="/tools/csf" className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
            Full screen <ExternalLink className="size-3.5" />
          </Link>
        )}
      </div>

      <div className="border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-white/[0.07]">
        <p className="mb-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">Try a preset</p>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPreset(p.id)
                setProteinUnit('mgdl')
                setGlucoseUnit('mgdl')
                setForm(toForm({ ...EMPTY_INPUT, ...p.input }))
              }}
              className={cn('chip shrink-0 py-1', preset === p.id && 'border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200')}
              aria-pressed={preset === p.id}
            >
              {p.label}
            </button>
          ))}
          <button type="button" className="chip shrink-0 py-1" onClick={() => (setPreset(null), setForm(toForm(EMPTY_INPUT)))}>
            <RotateCcw className="size-3" /> Clear
          </button>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <form className="space-y-5 border-b border-slate-200 p-4 sm:p-5 lg:border-r lg:border-b-0 dark:border-white/[0.07]" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend className="text-xs font-medium text-slate-600 dark:text-slate-400">Age</legend>
            <div className="mt-1 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/[0.05]">
              {(Object.keys(LIMITS) as AgeBand[]).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => set('age', a)}
                  aria-pressed={form.age === a}
                  className={cn('rounded-lg px-2 py-1.5 text-sm font-medium', form.age === a ? 'bg-white text-slate-900 shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-600 dark:text-slate-400')}
                >
                  {LIMITS[a].label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            {field('wbc', 'WBC', '/µL')}
            {field('rbc', 'RBC', '/µL')}
            {field('neutPct', 'Neutrophils', '%')}
            {field('lymphPct', 'Lymphocytes + monocytes', '%')}
            {field('eosPct', 'Eosinophils', '%')}
            {field('lactate', 'Lactate', 'mmol/L')}
          </div>
          {diffSum > 100 && (
            <p className="text-xs text-amber-700 dark:text-amber-300" role="status">
              Differential adds up to {diffSum}% — check the entries.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              {field('protein', 'Protein', proteinUnit === 'mgdl' ? 'mg/dL' : 'g/L')}
              <UnitToggle value={proteinUnit} onChange={setProteinUnit} options={[['mgdl', 'mg/dL'], ['gl', 'g/L']]} label="Protein unit" />
            </div>
            <div>
              {field('glucose', 'CSF glucose', glucoseUnit === 'mgdl' ? 'mg/dL' : 'mmol/L')}
              <UnitToggle value={glucoseUnit} onChange={setGlucoseUnit} options={[['mgdl', 'mg/dL'], ['mmol', 'mmol/L']]} label="Glucose unit" />
            </div>
            {field('serumGlucose', 'Serum glucose', glucoseUnit === 'mgdl' ? 'mg/dL' : 'mmol/L')}
            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Gram stain</span>
              <select value={form.gram} onChange={(e) => set('gram', e.target.value as GramResult)} className="input mt-1">
                {(Object.keys(GRAM_LABEL) as GramResult[]).map((g) => (
                  <option key={g} value={g}>
                    {GRAM_LABEL[g]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <fieldset className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
            <legend className="px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">For the Bacterial Meningitis Score</legend>
            <div className="grid grid-cols-2 gap-3">
              {field('bloodAnc', 'Blood neutrophils', '/µL')}
              <Check label="Seizure at/before presentation" checked={form.seizure} onChange={(v) => set('seizure', v)} />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Check label="Antibiotics before LP" checked={form.antibiotics} onChange={(v) => set('antibiotics', v)} />
              <Check label="Critically ill / purpura" checked={form.critical} onChange={(v) => set('critical', v)} />
              <Check label="Shunt or recent neurosurgery" checked={form.shuntOrSurgery} onChange={(v) => set('shuntOrSurgery', v)} />
              <Check label="Immunocompromised" checked={form.immunocompromised} onChange={(v) => set('immunocompromised', v)} />
            </div>
          </fieldset>
        </form>

        <div className="space-y-5 p-4 sm:p-5" aria-live="polite">
          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Against limits for {LIMITS[input.age].label}</p>
            <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-white/[0.06] dark:border-white/10">
              {result.flags.map((f) => (
                <li key={f.param} className="flex items-center gap-3 px-3 py-2 text-sm">
                  <span className="w-36 shrink-0 text-slate-600 dark:text-slate-400">{f.param}</span>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-white">{f.value}</span>
                  <span
                    className={cn(
                      'ml-auto rounded-md px-1.5 py-0.5 text-[11px] font-semibold uppercase',
                      f.status === 'high' && 'bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-200',
                      f.status === 'low' && 'bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200',
                      f.status === 'normal' && 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200',
                      f.status === 'na' && 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400',
                    )}
                    title={`Limit: ${f.limit}`}
                  >
                    {f.status === 'na' ? '—' : f.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {result.patterns.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">{p.label}</p>
                <span className={cn('rounded-md px-1.5 py-0.5 text-[11px] font-semibold uppercase', CONF[p.confidence])}>{p.confidence}</span>
              </div>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {p.reasons.map((r) => (
                  <li key={r} className="chip">
                    {renderInline(r)}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">Consider</p>
              <ul className="rich mt-1 space-y-1 text-sm">
                {p.ddx.map((d) => (
                  <li key={d}>• {renderInline(d)}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">Next</p>
              <ul className="rich mt-1 space-y-1 text-sm">
                {p.next.map((d) => (
                  <li key={d}>→ {renderInline(d)}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-400/20 dark:bg-indigo-400/[0.06]">
            <p className="font-semibold text-slate-900 dark:text-white">Bacterial Meningitis Score</p>
            {result.bms.applicable ? (
              <>
                <ul className="mt-2 space-y-1 text-sm">
                  {result.bms.items.map((it) => (
                    <li key={it.label} className="flex items-center gap-2">
                      <span className={cn('grid size-5 place-items-center rounded text-[11px] font-bold', it.met ? 'bg-rose-500 text-white' : it.met === null ? 'bg-slate-200 text-slate-500 dark:bg-white/10' : 'bg-emerald-500 text-white')}>
                        {it.met === null ? '?' : it.met ? it.points : 0}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">{it.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-slate-800 dark:text-slate-200">
                  Score <strong className="tabular-nums">{result.bms.score}</strong>
                  {!result.bms.complete && ' (incomplete — missing items treated as absent)'} —{' '}
                  {result.bms.score === 0 ? (
                    <strong>very low risk</strong>
                  ) : (
                    <strong>not very low risk</strong>
                  )}
                  . In validation, 2 of 1,714 very-low-risk children had bacterial meningitis (NPV 99.9%).
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Not applicable: {result.bms.reason}</p>
            )}
          </div>

          {result.cautions.length > 0 && (
            <ul className="space-y-2">
              {result.cautions.map((c) => (
                <li key={c} className="flex gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-400/[0.07] dark:text-amber-100">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Limits: Thomson 2018 (≤60 days); Bacterial Meningitis Score: Nigrovic 2002/2007; lactate cut-off: Sakushima 2011. Patterns are teaching heuristics — integrate with the whole picture.
          </p>
        </div>
      </div>
    </section>
  )
}

function NumField({ id, label, unit, value, onChange }: { id: string; label: string; unit?: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input id={id} type="number" inputMode="decimal" min={0} step="any" value={value} onChange={(e) => onChange(e.target.value)} className="input tabular-nums" />
        {unit && <span className="w-14 shrink-0 text-xs text-slate-500">{unit}</span>}
      </span>
    </label>
  )
}

function UnitToggle<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div className="mt-1.5 inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] dark:bg-white/[0.06]" role="group" aria-label={label}>
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={value === v}
          className={cn('rounded-md px-2 py-0.5 font-medium', value === v ? 'bg-white text-slate-900 shadow-sm dark:bg-ink-800 dark:text-white' : 'text-slate-500')}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-4 accent-teal-600" />
      {label}
    </label>
  )
}
