import type { ReactNode } from 'react'
import { Label, Macrophage, Neutrophil, SlideBg } from './primitives'
import { HE, seeded } from './he'

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export function AbscessSvg({ day, labels = true, title }: { day: number; labels?: boolean; title?: string }) {
  const cx = 292
  const cy = 165
  const K = 1.4
  const necro = K * (day < 1 ? 0 : day <= 9 ? clamp(((day - 1) / 8) * 54, 8, 54) : 54 - clamp((day - 14) / 14, 0, 1) * 6)
  const capsule = K * (day < 10 ? 0 : day < 14 ? 3 + (day - 10) * 1.4 : clamp(8.5 + (day - 14) * 0.25, 8.5, 12))
  const gran = K * (day < 4 ? 0 : day < 10 ? 18 : clamp(16 - (day - 10) * 0.6, 7, 16))
  const inner = necro + gran
  const edema = K * (day <= 3 ? 118 : day <= 9 ? 112 - (day - 3) * 2 : clamp(100 - (day - 9) * 1.6, 72, 100))
  const gliosis = day < 7 ? 0 : clamp((day - 7) / 10, 0, 1)
  const g = seeded(Math.round(day) + 3)

  const pmn: ReactNode[] = []
  const nP = day <= 3 ? 60 : 70
  for (let i = 0; i < nP; i++) {
    const a = g.between(0, Math.PI * 2)
    const r = day <= 3 ? Math.sqrt(g.r()) * 70 : Math.sqrt(g.r()) * Math.max(necro - 5, 6)
    pmn.push(<Neutrophil key={`n${i}`} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r * 0.86} s={0.62} />)
  }
  const macro: ReactNode[] = []
  if (gran > 0) {
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + g.between(-0.1, 0.1)
      const r = necro + gran * g.between(0.3, 0.8)
      macro.push(<Macrophage key={`m${i}`} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r * 0.86} s={0.5} rot={g.between(0, 180)} />)
    }
  }
  const astro: ReactNode[] = []
  if (gliosis > 0) {
    const n = Math.round(22 * gliosis)
    for (let i = 0; i < n; i++) {
      const a = g.between(0, Math.PI * 2)
      const r = inner + capsule + g.between(10, 34)
      const x = cx + Math.cos(a) * r
      const y = cy + Math.sin(a) * r * 0.86
      astro.push(
        <g key={`a${i}`} transform={`translate(${x} ${y})`}>
          <path d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#e38fb5" />
          <ellipse cx={1.5} cy={0} rx={2.4} ry={2} fill={HE.nucleusLight} />
        </g>,
      )
    }
  }
  const bugs: ReactNode[] = []
  for (let i = 0; i < 40; i++) {
    const a = g.between(0, Math.PI * 2)
    const r = Math.sqrt(g.r()) * Math.max(necro, 30)
    bugs.push(<circle key={`b${i}`} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.86} r={0.9} fill={HE.chromatin} />)
  }
  const offset = capsule * 0.55

  return (
    <svg viewBox="0 0 520 330" role="img" aria-label={title ?? `Brain abscess, day ${day}`} className="block h-auto w-full">
      <defs>
        <radialGradient id={`edema-${Math.round(day)}`}>
          <stop offset="0.55" stopColor="#fdf1f6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fdf1f6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <SlideBg w={520} h={330} seed={77} rx={14} />
      <path d="M0 0 L58 0 C 40 80 40 250 58 330 L0 330 Z" fill="#eef3fb" />
      <path d="M58 0 C 40 80 40 250 58 330" stroke="#d58ab0" strokeWidth={3} fill="none" />
      <ellipse cx={cx} cy={cy} rx={edema} ry={edema * 0.86} fill={`url(#edema-${Math.round(day)})`} />
      {astro}
      {capsule > 0 && (
        <g>
          <ellipse cx={cx + offset} cy={cy} rx={inner + capsule} ry={(inner + capsule) * 0.86} fill={HE.collagen} />
          {[0.3, 0.6, 0.85].map((f, i) => (
            <ellipse key={i} cx={cx + offset * f} cy={cy} rx={inner + capsule * f} ry={(inner + capsule * f) * 0.86} fill="none" stroke={HE.collagenLine} strokeWidth={0.9} opacity={0.8} />
          ))}
        </g>
      )}
      {gran > 0 && <ellipse cx={cx} cy={cy} rx={inner} ry={inner * 0.86} fill="#f3c5d8" />}
      {gran > 0 &&
        Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          const r = necro + gran * 0.55
          return <circle key={`cap${i}`} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.86} r={3.2} fill="none" stroke="#d9406a" strokeWidth={1.1} />
        })}
      {macro}
      {necro > 0 && <ellipse cx={cx} cy={cy} rx={necro} ry={necro * 0.86} fill={HE.necrosis} />}
      {pmn}
      {bugs}
      {day <= 3 &&
        [0, 1, 2].map((i) => (
          <g key={`pv${i}`}>
            <circle cx={cx - 40 + i * 40} cy={cy - 50 + (i % 2) * 90} r={6} fill="#e7a2bf" />
            <circle cx={cx - 40 + i * 40} cy={cy - 50 + (i % 2) * 90} r={3.5} fill="#fbe9f0" />
          </g>
        ))}
      {labels && (
        <g>
          <Label x={10} y={20} size={10.5}>
            Ventricle
          </Label>
          {necro > 12 && (
            <Label x={cx} y={cy + 4} anchor="middle" size={11.5} weight={700}>
              {day <= 9 ? 'Necrotic center' : 'Pus'}
            </Label>
          )}
          {capsule > 0 && (
            <Label x={68} y={58} size={10.5} to={[cx - inner - capsule * 0.45 + 2, cy - 10]}>
              Thin medial capsule
            </Label>
          )}
          {capsule > 0 && (
            <Label x={508} y={40} anchor="end" size={10.5} to={[cx + inner + capsule * 1.3, cy - 30]}>
              Collagen capsule
            </Label>
          )}
          {gran > 0 && (
            <Label x={508} y={316} anchor="end" size={10.5} to={[cx + necro + gran * 0.5, cy + 34]}>
              Granulation tissue
            </Label>
          )}
          {gliosis > 0.2 && (
            <Label x={120} y={312} size={10.5} to={[cx - inner - capsule - 22, cy + 52]}>
              Gliosis + edema
            </Label>
          )}
          {day <= 3 && (
            <Label x={330} y={40} size={10.5}>
              Edema, perivascular neutrophils, no capsule
            </Label>
          )}
        </g>
      )}
    </svg>
  )
}
