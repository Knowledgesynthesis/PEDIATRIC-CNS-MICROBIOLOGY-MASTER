import { useId, type ReactNode } from 'react'
import type { DrawKind, Look, OrganismDef, StainDef } from '@/content/stains'
import { organismById, stains } from '@/content/stains'
import { Frame, SlideBg } from './primitives'
import { seeded } from './he'

type Rand = ReturnType<typeof seeded>
interface Ctx {
  look: Look
  stain: StainDef
  g: Rand
  glow: string
}

const W = 320
const H = 200

/* ------------------------------------------------------------ host cells */
function HostNuclei({ stain, g, n = 9, avoid }: { stain: StainDef; g: Rand; n?: number; avoid?: (x: number, y: number) => boolean }) {
  if (stain.dark && stain.id !== 'indiaink') return null
  const out: ReactNode[] = []
  let tries = 0
  while (out.length < n && tries < 200) {
    tries++
    const x = g.between(12, W - 12)
    const y = g.between(12, H - 12)
    if (avoid?.(x, y)) continue
    if (stain.id === 'indiaink') {
      out.push(<circle key={tries} cx={x} cy={y} r={g.between(4.5, 6)} fill="#cfcfcf" stroke="#9a9a9a" strokeWidth={0.6} />)
    } else {
      out.push(
        <g key={tries}>
          <ellipse cx={x} cy={y} rx={9} ry={7} fill={stain.hostCyto} opacity={0.8} />
          <ellipse cx={x} cy={y} rx={4.4} ry={3.8} fill={stain.hostNucleus} opacity={0.85} />
        </g>,
      )
    }
  }
  return <g>{out}</g>
}

function Neutrophils({ stain, g, n = 10 }: { stain: StainDef; g: Rand; n?: number }) {
  if (stain.dark) return null
  const out: ReactNode[] = []
  for (let i = 0; i < n; i++) {
    const x = g.between(14, W - 14)
    const y = g.between(14, H - 14)
    out.push(
      <g key={i} transform={`translate(${x} ${y})`}>
        <circle r={7} fill={stain.hostCyto} />
        {[
          [-2.6, -1.5],
          [0.7, -2.8],
          [2.8, 0.5],
          [-0.4, 2.4],
        ].map(([dx, dy], k) => (
          <circle key={k} cx={dx} cy={dy} r={1.9} fill={stain.hostNucleus} />
        ))}
      </g>,
    )
  }
  return <g>{out}</g>
}

/* ------------------------------------------------------------- bacteria */
function cocciChains({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let c = 0; c < 16; c++) {
    let x = g.between(10, W - 30)
    let y = g.between(10, H - 10)
    let a = g.between(0, Math.PI * 2)
    const len = Math.floor(g.between(2, 9))
    for (let k = 0; k < len; k++) {
      out.push(<circle key={`${c}-${k}`} cx={x} cy={y} r={2.1} fill={look.body} opacity={look.opacity ?? 1} />)
      a += g.between(-0.35, 0.35)
      x += Math.cos(a) * 4.5
      y += Math.sin(a) * 4.5
    }
  }
  return out
}

function lancet({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 22; i++) {
    const x = g.between(14, W - 14)
    const y = g.between(14, H - 14)
    const rot = g.between(0, 180)
    out.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={look.opacity ?? 1}>
        {look.capsule && <ellipse rx={8.5} ry={5.2} fill={look.capsule} opacity={0.9} />}
        <path d="M-6 0 C-4.6 -2.4 -1.4 -2.4 -0.6 0 C-1.4 2.4 -4.6 2.4 -6 0 Z" fill={look.body} />
        <path d="M6 0 C4.6 -2.4 1.4 -2.4 0.6 0 C1.4 2.4 4.6 2.4 6 0 Z" fill={look.body} />
      </g>,
    )
  }
  return out
}

function gnDiplococci({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  const pair = (x: number, y: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={look.opacity ?? 1}>
      <path d="M-0.5 -2.4 A 2.4 2.4 0 0 0 -0.5 2.4 Z" fill={look.body} transform="translate(-0.6 0)" />
      <path d="M0.5 -2.4 A 2.4 2.4 0 0 1 0.5 2.4 Z" fill={look.body} transform="translate(0.6 0)" />
    </g>
  )
  for (let i = 0; i < 9; i++) {
    const x = g.between(20, W - 20)
    const y = g.between(20, H - 20)
    if (!stain.dark) {
      out.push(<circle key={`n${i}`} cx={x} cy={y} r={11} fill={stain.hostCyto} />)
      ;[
        [-3.6, -2],
        [1, -4],
        [4, 0.8],
        [-0.6, 3.6],
      ].forEach(([dx, dy], k) => out.push(<circle key={`l${i}-${k}`} cx={x + dx} cy={y + dy} r={2.6} fill={stain.hostNucleus} />))
    }
    const m = Math.floor(g.between(1, 4))
    for (let k = 0; k < m; k++) out.push(pair(x + g.between(-6, 6), y + g.between(-6, 6), g.between(0, 180), `p${i}-${k}`))
  }
  for (let i = 0; i < 10; i++) out.push(pair(g.between(10, W - 10), g.between(10, H - 10), g.between(0, 180), `x${i}`))
  return out
}

function rods({ look, g }: Ctx, short = false) {
  const out: ReactNode[] = []
  const n = short ? 26 : 44
  for (let i = 0; i < n; i++) {
    const x = g.between(10, W - 10)
    const y = g.between(10, H - 10)
    const w = short ? 3.8 : g.between(5.5, 7.5)
    out.push(<rect key={i} x={x - w / 2} y={y - 1.15} width={w} height={2.3} rx={1.15} fill={look.body} opacity={look.opacity ?? 1} transform={`rotate(${g.between(0, 180)} ${x} ${y})`} />)
    if (short && i % 4 === 0) {
      out.push(<rect key={`v${i}`} x={x - 0.2} y={y - 1.15} width={3.8} height={2.3} rx={1.15} fill={look.body} opacity={look.opacity ?? 1} transform={`rotate(${g.between(30, 70)} ${x} ${y})`} />)
    }
  }
  return out
}

function listeria(ctx: Ctx) {
  const { stain, g, look } = ctx
  const out: ReactNode[] = []
  if (!stain.dark) {
    for (let i = 0; i < 3; i++) {
      const x = 60 + i * 95 + g.between(-10, 10)
      const y = g.between(60, 140)
      out.push(<ellipse key={`m${i}`} cx={x} cy={y} rx={24} ry={18} fill={stain.hostCyto} />)
      out.push(<ellipse key={`mn${i}`} cx={x - 8} cy={y} rx={7} ry={5} fill={stain.hostNucleus} opacity={0.85} />)
      for (let k = 0; k < 7; k++) {
        const rx = x + g.between(-2, 16)
        const ry = y + g.between(-10, 10)
        out.push(<rect key={`r${i}-${k}`} x={rx - 1.9} y={ry - 1} width={3.8} height={2} rx={1} fill={look.body} opacity={look.opacity ?? 1} transform={`rotate(${g.between(0, 180)} ${rx} ${ry})`} />)
      }
    }
  }
  return [...out, ...rods(ctx, true)]
}

function coccobacilli({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 80; i++) {
    const x = g.between(8, W - 8)
    const y = g.between(8, H - 8)
    const long = g.r() < 0.12
    out.push(<ellipse key={i} cx={x} cy={y} rx={long ? 3.4 : 1.4} ry={1} fill={look.body} opacity={look.opacity ?? 1} transform={`rotate(${g.between(0, 180)} ${x} ${y})`} />)
  }
  return out
}

function branching({ look, g, glow }: Ctx) {
  const out: ReactNode[] = []
  let k = 0
  const branch = (x: number, y: number, a: number, len: number, depth: number) => {
    const x2 = x + Math.cos(a) * len
    const y2 = y + Math.sin(a) * len
    out.push(<line key={k++} x1={x} y1={y} x2={x2} y2={y2} stroke={look.body} strokeWidth={1.1} strokeDasharray="2.2 0.9" strokeLinecap="round" opacity={look.opacity ?? 1} filter={look.glow ? glow : undefined} />)
    if (depth <= 0) return
    branch(x2, y2, a + g.between(0.5, 1.1), len * g.between(0.55, 0.8), depth - 1)
    branch(x2, y2, a - g.between(-0.2, 0.3), len * g.between(0.6, 0.85), depth - 1)
  }
  for (let c = 0; c < 6; c++) branch(g.between(30, W - 30), g.between(30, H - 30), g.between(0, Math.PI * 2), g.between(14, 22), 3)
  return out
}

function afb({ look, g, glow }: Ctx) {
  const out: ReactNode[] = []
  const bac = (x: number, y: number, key: string) => {
    const a = g.between(0, Math.PI)
    const len = g.between(7, 10)
    const x2 = x + Math.cos(a) * len
    const y2 = y + Math.sin(a) * len
    return (
      <path
        key={key}
        d={`M${x} ${y} Q ${(x + x2) / 2 + g.between(-2, 2)} ${(y + y2) / 2 + g.between(-2, 2)} ${x2} ${y2}`}
        stroke={look.body}
        strokeWidth={1.5}
        strokeDasharray="1.6 0.7"
        strokeLinecap="round"
        fill="none"
        opacity={look.opacity ?? 1}
        filter={look.glow ? glow : undefined}
      />
    )
  }
  for (let i = 0; i < 5; i++) out.push(bac(g.between(20, W - 20), g.between(20, H - 20), `s${i}`))
  const cx = g.between(100, 220)
  const cy = g.between(70, 130)
  for (let i = 0; i < 4; i++) out.push(bac(cx + g.between(-10, 10), cy + g.between(-8, 8), `c${i}`))
  return out
}

function spirochetes({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 16; i++) {
    const x = g.between(14, W - 40)
    const y = g.between(14, H - 14)
    const turns = Math.floor(g.between(7, 11))
    let d = `M${x} ${y}`
    for (let t = 0; t < turns; t++) d += ` q 1.2 ${t % 2 ? 2.6 : -2.6} 2.4 0`
    out.push(<path key={i} d={d} stroke={look.body} strokeWidth={1} fill="none" opacity={look.opacity ?? 1} transform={`rotate(${g.between(-60, 60)} ${x} ${y})`} />)
  }
  return out
}

/* ---------------------------------------------------------------- fungi */
function yeastShape(x: number, y: number, r: number, look: Look, key: string, bud = 0, broad = false, glow?: string) {
  const fill = look.body
  const stroke = look.edge ?? look.body
  return (
    <g key={key} opacity={look.opacity ?? 1} filter={look.glow ? glow : undefined}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={look.edge ? 1 : 0} />
      {bud > 0 &&
        (broad ? (
          <g>
            <circle cx={x + r + bud * 0.55} cy={y - r * 0.2} r={bud} fill={fill} stroke={stroke} strokeWidth={look.edge ? 1 : 0} />
            <rect x={x + r * 0.55} y={y - r * 0.2 - bud * 0.75} width={r * 0.8} height={bud * 1.5} fill={fill} />
          </g>
        ) : (
          <circle cx={x + r + bud * 0.7} cy={y - r * 0.35} r={bud} fill={fill} stroke={stroke} strokeWidth={look.edge ? 1 : 0} />
        ))}
    </g>
  )
}

function candida({ look, g, glow }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 18; i++) out.push(yeastShape(g.between(12, W - 12), g.between(12, H - 12), 2.7, look, `y${i}`, g.r() < 0.4 ? 1.7 : 0, false, glow))
  for (let c = 0; c < 5; c++) {
    let x = g.between(20, W - 70)
    let y = g.between(20, H - 20)
    let a = g.between(-0.6, 0.6) + (c % 2 ? Math.PI / 6 : -Math.PI / 6)
    for (let k = 0; k < 6; k++) {
      const len = 9
      const cx = x + (Math.cos(a) * len) / 2
      const cy = y + (Math.sin(a) * len) / 2
      out.push(
        <ellipse key={`p${c}-${k}`} cx={cx} cy={cy} rx={len / 2 + 0.6} ry={1.9} fill={look.body} stroke={look.edge} strokeWidth={look.edge ? 0.8 : 0} opacity={look.opacity ?? 1} transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`} filter={look.glow ? glow : undefined} />,
      )
      if (k === 2) out.push(yeastShape(cx, cy - 4, 2.2, look, `b${c}`, 0, false, glow))
      x += Math.cos(a) * len
      y += Math.sin(a) * len
      a += g.between(-0.25, 0.25)
    }
  }
  return out
}

function cryptococcus({ look, g, glow }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 16; i++) {
    const r = g.between(2.6, 6.5)
    const x = g.between(20, W - 20)
    const y = g.between(20, H - 20)
    if (look.capsule) out.push(<circle key={`c${i}`} cx={x} cy={y} r={r * 2.1} fill={look.capsule} opacity={0.95} />)
    out.push(yeastShape(x, y, r, look, `y${i}`, g.r() < 0.3 ? r * 0.45 : 0, false, glow))
  }
  return out
}

function histoplasma({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  for (let m = 0; m < 4; m++) {
    const x = 50 + m * 72 + g.between(-8, 8)
    const y = g.between(60, 140)
    if (!stain.dark) {
      out.push(<ellipse key={`m${m}`} cx={x} cy={y} rx={27} ry={22} fill={stain.hostCyto} />)
      out.push(<ellipse key={`n${m}`} cx={x - 12} cy={y + 8} rx={6.5} ry={5} fill={stain.hostNucleus} opacity={0.85} />)
    }
    for (let k = 0; k < 14; k++) {
      const yx = x + g.between(-14, 18)
      const yy = y + g.between(-14, 10)
      if (look.capsule) out.push(<circle key={`h${m}-${k}`} cx={yx} cy={yy} r={2.9} fill={look.capsule} />)
      out.push(<ellipse key={`y${m}-${k}`} cx={yx} cy={yy} rx={1.8} ry={1.4} fill={look.body} stroke={look.edge} strokeWidth={look.edge ? 0.5 : 0} opacity={look.opacity ?? 1} />)
    }
  }
  return out
}

function blastomyces({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 6; i++) {
    const x = g.between(30, W - 40)
    const y = g.between(30, H - 30)
    const r = g.between(8, 10)
    out.push(
      <g key={i} opacity={look.opacity ?? 1}>
        {i % 2 === 0 && <circle cx={x + r * 1.55} cy={y} r={r * 0.75} fill={look.body} stroke={look.edge ?? look.body} strokeWidth={2.2} />}
        <circle cx={x} cy={y} r={r} fill={look.body} stroke={look.edge ?? look.body} strokeWidth={2.4} />
        {look.edge && <circle cx={x} cy={y} r={r - 2.4} fill="none" stroke={look.edge} strokeWidth={0.6} opacity={0.6} />}
        {look.inner && [0, 1, 2].map((k) => <circle key={k} cx={x - 3 + k * 3} cy={y + (k % 2 ? 2 : -1)} r={1.2} fill={look.inner} />)}
      </g>,
    )
  }
  return out
}

function coccidioides({ look, g }: Ctx) {
  const out: ReactNode[] = []
  const sph = (x: number, y: number, r: number, key: string, ruptured = false) => {
    const endo: ReactNode[] = []
    for (let k = 0; k < Math.floor(r * 1.6); k++) {
      const a = g.between(0, Math.PI * 2)
      const rr = Math.sqrt(g.r()) * (r - 5)
      endo.push(<circle key={k} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={2} fill={look.inner ?? look.edge} />)
    }
    return (
      <g key={key}>
        <circle cx={x} cy={y} r={r} fill={look.body} stroke={look.edge ?? '#333'} strokeWidth={2.6} strokeDasharray={ruptured ? '30 14' : undefined} />
        {endo}
      </g>
    )
  }
  out.push(sph(110, 98, 44, 'a'))
  out.push(sph(240, 70, 24, 'b'))
  out.push(sph(250, 150, 20, 'c', true))
  for (let k = 0; k < 14; k++) out.push(<circle key={`f${k}`} cx={268 + g.between(0, 34)} cy={160 + g.between(-12, 28)} r={2} fill={look.inner ?? look.edge} />)
  return out
}

function hyphaTree({ look, g, glow }: Ctx, opts: { width: number; angle: [number, number]; septaEvery: number; seg: number; color?: string; depth: number; moniliform?: boolean }) {
  const out: ReactNode[] = []
  let k = 0
  const col = opts.color ?? look.body
  const seg = (x: number, y: number, a: number, len: number, depth: number) => {
    const x2 = x + Math.cos(a) * len
    const y2 = y + Math.sin(a) * len
    if (look.edge) out.push(<line key={k++} x1={x} y1={y} x2={x2} y2={y2} stroke={look.edge} strokeWidth={opts.width + 1.4} strokeLinecap="round" opacity={look.opacity ?? 1} />)
    out.push(<line key={k++} x1={x} y1={y} x2={x2} y2={y2} stroke={col} strokeWidth={opts.width} strokeLinecap="round" opacity={look.opacity ?? 1} filter={look.glow ? glow : undefined} />)
    if (opts.moniliform) out.push(<circle key={k++} cx={(x + x2) / 2} cy={(y + y2) / 2} r={opts.width * 0.85} fill={col} opacity={look.opacity ?? 1} />)
    const n = Math.floor(len / opts.septaEvery)
    for (let s = 1; s <= n; s++) {
      const t = s / (n + 1)
      const sx = x + (x2 - x) * t
      const sy = y + (y2 - y) * t
      const px = -Math.sin(a) * (opts.width / 2 + 0.6)
      const py = Math.cos(a) * (opts.width / 2 + 0.6)
      out.push(<line key={k++} x1={sx - px} y1={sy - py} x2={sx + px} y2={sy + py} stroke={look.edge ?? '#00000055'} strokeWidth={0.9} opacity={0.8} />)
    }
    if (depth <= 0) return
    const [lo, hi] = opts.angle
    seg(x2, y2, a + g.between(lo, hi), len * g.between(0.7, 0.95), depth - 1)
    seg(x2, y2, a - g.between(lo, hi) * 0.15, len * g.between(0.75, 1), depth - 1)
  }
  for (let c = 0; c < 3; c++) seg(g.between(20, 110), 60 + c * 42 + g.between(-8, 8), g.between(-0.35, 0.35), opts.seg, opts.depth)
  return out
}

function mucorales({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let c = 0; c < 4; c++) {
    let x = g.between(10, 120)
    let y = g.between(30, H - 30)
    let d = `M${x} ${y}`
    for (let s = 0; s < 4; s++) {
      const nx = x + g.between(36, 56)
      const ny = y + g.between(-22, 22)
      d += ` Q ${(x + nx) / 2 + g.between(-12, 12)} ${(y + ny) / 2 + g.between(-14, 14)} ${nx} ${ny}`
      x = nx
      y = ny
      if (s === 1) out.push(<path key={`b${c}`} d={`M${x} ${y} q 4 18 ${g.between(-6, 6)} ${g.between(30, 40)}`} stroke={look.edge ?? look.body} strokeWidth={11} strokeLinecap="round" fill="none" opacity={look.opacity ?? 1} />)
    }
    out.push(<path key={`o${c}`} d={d} stroke={look.edge ?? look.body} strokeWidth={13} strokeLinecap="round" fill="none" opacity={look.opacity ?? 1} />)
    out.push(<path key={`i${c}`} d={d} stroke={look.body} strokeWidth={10} strokeLinecap="round" fill="none" opacity={look.opacity ?? 1} />)
  }
  return out
}

function toxoplasma({ look, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 16; i++) {
    const x = g.between(14, 170)
    const y = g.between(14, H - 14)
    out.push(
      <path key={i} d="M-7 0 C-5 -4.5 5 -4.5 7 0 C4 -1.5 -4 -1.5 -7 0 Z" fill={look.body} opacity={look.opacity ?? 1} transform={`translate(${x} ${y}) rotate(${g.between(0, 180)}) scale(1.2)`} />,
    )
  }
  out.push(<circle key="cyst" cx={240} cy={100} r={44} fill={look.inner ?? '#f6d9e6'} stroke={look.body} strokeWidth={1.6} opacity={look.opacity ?? 1} />)
  for (let i = 0; i < 80; i++) {
    const a = g.between(0, Math.PI * 2)
    const rr = Math.sqrt(g.r()) * 40
    out.push(<ellipse key={`b${i}`} cx={240 + Math.cos(a) * rr} cy={100 + Math.sin(a) * rr} rx={2.3} ry={1.4} fill={look.body} opacity={look.opacity ?? 1} />)
  }
  return out
}

function naegleria({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  if (!stain.dark) {
    out.push(<rect key="v" x={20} y={88} width={280} height={24} rx={12} fill={stain.hostCyto} opacity={0.9} />)
  }
  for (let i = 0; i < 11; i++) {
    const x = 34 + i * 25 + g.between(-5, 5)
    const y = i % 2 ? 70 + g.between(-6, 6) : 130 + g.between(-6, 6)
    out.push(
      <g key={i} transform={`translate(${x} ${y})`}>
        <path d="M-10 -2 C-11 -9 -2 -12 5 -10 C12 -8 13 0 10 6 C7 11 -3 12 -8 8 C-12 5 -10 2 -10 -2 Z" fill={look.body} stroke={look.edge} strokeWidth={0.8} />
        <circle cx={-3} cy={4} r={1.5} fill="#ffffff" opacity={0.5} />
        <circle cx={4} cy={-4} r={1.3} fill="#ffffff" opacity={0.5} />
        <circle cx={1} cy={0} r={3.6} fill="#fbf1f6" stroke={look.edge} strokeWidth={0.6} />
        <circle cx={1} cy={0} r={2} fill={look.inner} />
      </g>,
    )
  }
  return out
}

function acanthamoeba({ look, g, glow }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 3; i++) {
    const x = 50 + i * 100 + g.between(-10, 10)
    const y = g.between(50, 70)
    out.push(
      <g key={`t${i}`} transform={`translate(${x} ${y})`} opacity={look.edge === '#bfe3ff' ? 0.15 : 1}>
        <path d="M-14 -2 L-19 -6 L-13 -6 C-12 -12 -2 -15 6 -13 L9 -19 L11 -12 C17 -8 18 0 15 6 L20 9 L13 10 C9 15 -3 16 -9 11 L-14 14 L-12 7 C-15 4 -15 1 -14 -2 Z" fill={look.body} stroke={look.edge} strokeWidth={0.7} />
        <circle cx={0} cy={0} r={4} fill="#fbf1f6" />
        <circle cx={0} cy={0} r={2.1} fill={look.inner ?? '#4a2c7d'} />
      </g>,
    )
  }
  for (let i = 0; i < 7; i++) {
    const x = g.between(24, W - 24)
    const y = g.between(105, H - 20)
    const r = g.between(7, 9)
    const pts = Array.from({ length: 6 }, (_, k) => {
      const a = (k / 6) * Math.PI * 2 + g.between(-0.2, 0.2)
      const rr = r * 0.62
      return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`
    }).join(' ')
    const wr = Array.from({ length: 16 }, (_, k) => {
      const a = (k / 16) * Math.PI * 2
      const rr = r + (k % 2 ? 0.9 : -0.6)
      return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`
    }).join(' ')
    out.push(
      <g key={`c${i}`} filter={look.glow ? glow : undefined}>
        <polygon points={wr} fill={look.body} stroke={look.edge} strokeWidth={1.4} />
        <polygon points={pts} fill="none" stroke={look.edge} strokeWidth={1.4} />
      </g>,
    )
  }
  return out
}

function cmv({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  const cell = (x: number, y: number, key: string) => {
    const gran: ReactNode[] = []
    for (let k = 0; k < 18; k++) {
      const a = g.between(0, Math.PI * 2)
      const rr = g.between(20, 28)
      gran.push(<circle key={k} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr * 0.8} r={1.7} fill={stain.id === 'he' ? '#5a3a8f' : look.inner} opacity={stain.id === 'ihc' ? 0.5 : 0.9} />)
    }
    return (
      <g key={key}>
        <ellipse cx={x} cy={y} rx={36} ry={29} fill={look.body} />
        {gran}
        <circle cx={x} cy={y} r={15} fill={stain.id === 'he' ? '#fbf1f6' : stain.hostCyto} stroke={stain.id === 'he' ? '#2f1a57' : stain.hostNucleus} strokeWidth={2} />
        <circle cx={x} cy={y} r={8.5} fill={look.inner} />
      </g>
    )
  }
  out.push(cell(110, 96, 'a'))
  out.push(cell(232, 120, 'b'))
  return out
}

function hsv({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  for (let i = 0; i < 26; i++) out.push(<circle key={`r${i}`} cx={g.between(10, W - 10)} cy={g.between(140, H - 6)} r={3.2} fill={stain.rbc} opacity={0.9} />)
  for (let i = 0; i < 4; i++) {
    const x = 50 + i * 72
    const y = 76 + (i % 2) * 22
    out.push(
      <g key={i} transform={`translate(${x} ${y}) scale(1.8)`}>
        <path d="M0 -17 C7 -17 14 2 14 7 C14 12 8 14 0 14 C-8 14 -14 12 -14 7 C-14 2 -7 -17 0 -17 Z" fill={look.body} />
        <circle cx={0} cy={3} r={6} fill={stain.id === 'he' ? '#fbf1f6' : stain.hostCyto} stroke={stain.id === 'he' ? '#2f1a57' : stain.hostNucleus} strokeWidth={1.2} />
        <circle cx={0} cy={3} r={3} fill={look.inner} />
      </g>,
    )
  }
  return out
}

function malaria({ look, stain, g }: Ctx) {
  const out: ReactNode[] = []
  if (stain.id === 'giemsa') {
    for (let i = 0; i < 34; i++) {
      const x = g.between(14, W - 14)
      const y = g.between(14, H - 14)
      out.push(<circle key={i} cx={x} cy={y} r={7} fill={look.body} />)
      if (i % 3 === 0) {
        out.push(<circle key={`ring${i}`} cx={x} cy={y} r={3.2} fill="none" stroke={look.inner} strokeWidth={1.3} />)
        out.push(<circle key={`dot${i}`} cx={x + 2} cy={y - 2.2} r={1.1} fill="#c2185b" />)
      }
    }
    return out
  }
  out.push(<rect key="v" x={10} y={70} width={300} height={44} rx={22} fill="#e7a2bf" />)
  out.push(<rect key="l" x={14} y={74} width={292} height={36} rx={18} fill="#fbe9f0" />)
  for (let i = 0; i < 36; i++) {
    const x = 22 + (i % 18) * 16 + g.between(-2, 2)
    const y = i < 18 ? 84 : 100
    out.push(<circle key={i} cx={x} cy={y} r={5.4} fill={look.body} />)
    out.push(<circle key={`p${i}`} cx={x + g.between(-1.5, 1.5)} cy={y + g.between(-1.5, 1.5)} r={1.4} fill={look.inner} />)
  }
  return out
}

const RENDER: Record<DrawKind, (ctx: Ctx) => ReactNode[] | ReactNode> = {
  'cocci-chains': cocciChains,
  'lancet-diplococci': lancet,
  'gn-diplococci': gnDiplococci,
  rods: (c) => rods(c),
  'short-rods': listeria,
  coccobacilli,
  'branching-filaments': branching,
  afb,
  spirochetes,
  candida,
  cryptococcus,
  histoplasma,
  blastomyces,
  coccidioides,
  aspergillus: (c) => hyphaTree(c, { width: 3.4, angle: [0.62, 0.9], septaEvery: 9, seg: 30, depth: 3 }),
  mucorales,
  dematiaceous: (c) => hyphaTree(c, { width: 3.2, angle: [0.5, 1.2], septaEvery: 7, seg: 26, depth: 3, moniliform: true }),
  toxoplasma,
  naegleria,
  acanthamoeba,
  cmv,
  hsv,
  malaria,
}

const NEUTROPHIL_KINDS: DrawKind[] = ['cocci-chains', 'lancet-diplococci', 'rods', 'coccobacilli']

/** One organism under one stain. */
export function StainSlide({ organism, stainId, seed = 3, title }: { organism: OrganismDef; stainId: keyof typeof stains; seed?: number; title?: string }) {
  const stain = stains[stainId]
  const reaction = organism.reactions[stainId]
  const look: Look = reaction?.look ?? { body: stain.hostNucleus, opacity: 0.25 }
  const glowId = useId().replace(/:/g, '')
  const g = seeded(seed * 97 + organism.id.length * 13)
  const ctx: Ctx = { look, stain, g, glow: `url(#glow-${glowId})` }
  const hostRand = seeded(seed * 31 + 5)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title ?? `${organism.name} — ${stain.name}`} className="block h-auto w-full">
      <defs>
        <filter id={`glow-${glowId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <SlideBg w={W} h={H} fill={stain.bg} fibril={stain.texture} seed={seed} density={stain.dark ? 0.35 : 0.9} />
      {NEUTROPHIL_KINDS.includes(organism.draw) ? <Neutrophils stain={stain} g={hostRand} /> : <HostNuclei stain={stain} g={hostRand} n={organism.draw === 'naegleria' || organism.draw === 'histoplasma' ? 4 : 8} />}
      {RENDER[organism.draw](ctx)}
    </svg>
  )
}

/* -------------------------------------------- composed comparison figures */
function Grid({ items, cols, title, w = 900 }: { items: { org: string; stain: keyof typeof stains; label: string; sub: string; seed?: number }[]; cols: number; title: string; w?: number }) {
  const gap = 14
  const pw = (w - gap * (cols + 1)) / cols
  const ph = (pw * H) / W
  const rows = Math.ceil(items.length / cols)
  const totalH = rows * (ph + 44) + gap
  return (
    <Frame w={w} h={totalH} title={title}>
      {items.map((it, i) => {
        const x = gap + (i % cols) * (pw + gap)
        const y = gap + Math.floor(i / cols) * (ph + 44)
        return (
          <g key={i}>
            <svg x={x} y={y} width={pw} height={ph} viewBox={`0 0 ${W} ${H}`}>
              <StainSlideInner org={it.org} stain={it.stain} seed={it.seed ?? i + 2} />
            </svg>
            <rect x={x} y={y} width={pw} height={ph} rx={10} fill="none" stroke="#0f172a" strokeOpacity={0.12} />
            <text x={x + 2} y={y + ph + 17} fontSize={13} fontWeight={700} className="fill-slate-900 dark:fill-white">
              {it.label}
            </text>
            <text x={x + 2} y={y + ph + 33} fontSize={11} className="fill-slate-600 dark:fill-slate-400">
              {it.sub}
            </text>
          </g>
        )
      })}
    </Frame>
  )
}

function StainSlideInner({ org, stain, seed }: { org: string; stain: keyof typeof stains; seed: number }) {
  return <StainSlide organism={organismById[org]} stainId={stain} seed={seed} />
}

export function GramMorphologies() {
  return (
    <Grid
      title="Gram-stain morphologies of the main meningitis bacteria"
      cols={3}
      items={[
        { org: 'gbs', stain: 'gram', label: 'GBS', sub: 'GP cocci in pairs/chains' },
        { org: 'pneumococcus', stain: 'gram', label: 'S. pneumoniae', sub: 'GP lancet diplococci, capsule' },
        { org: 'meningococcus', stain: 'gram', label: 'N. meningitidis', sub: 'GN diplococci, intracellular' },
        { org: 'ecoli', stain: 'gram', label: 'E. coli', sub: 'GN bacilli' },
        { org: 'listeria', stain: 'gram', label: 'Listeria', sub: 'GP short rods, intracellular' },
        { org: 'hflu', stain: 'gram', label: 'H. influenzae', sub: 'faint GN coccobacilli' },
      ]}
    />
  )
}

export function HyphaeCompare() {
  return (
    <Grid
      title="Filamentous organisms compared"
      cols={2}
      w={760}
      items={[
        { org: 'aspergillus', stain: 'gms', label: 'Aspergillus-like (hyalohyphomycete)', sub: '3–6 µm, regular septa, acute-angle dichotomous branching' },
        { org: 'mucorales', stain: 'he', label: 'Mucorales', sub: '6–25 µm ribbons, few septa, wide-angle branching, folds' },
        { org: 'candida', stain: 'gms', label: 'Candida', sub: 'yeasts + pseudohyphae with constrictions' },
        { org: 'nocardia', stain: 'gms', label: 'Nocardia (a bacterium)', sub: '~1 µm beaded branching filaments; modified AFB+' },
      ]}
    />
  )
}

export function YeastCompare() {
  return (
    <Grid
      title="Yeast-like forms in tissue, by size"
      cols={3}
      items={[
        { org: 'histoplasma', stain: 'gms', label: 'Histoplasma 2–4 µm', sub: 'intracellular, narrow-based buds' },
        { org: 'candida', stain: 'gms', label: 'Candida 3–5 µm', sub: 'budding + pseudohyphae' },
        { org: 'cryptococcus', stain: 'mucicarmine', label: 'Cryptococcus 4–10 µm', sub: 'variable size, capsule (mucicarmine)' },
        { org: 'blastomyces', stain: 'he', label: 'Blastomyces 8–15 µm', sub: 'thick wall, broad-based bud' },
        { org: 'coccidioides', stain: 'he', label: 'Coccidioides 20–100+ µm', sub: 'spherules with endospores' },
        { org: 'acanthamoeba', stain: 'gms', label: 'Acanthamoeba cysts 10–25 µm', sub: 'GMS+ double wall — a yeast mimic' },
      ]}
    />
  )
}

export function AmebaeCompare() {
  return (
    <Frame w={900} h={300} title="Free-living amebae versus a macrophage">
      <svg x={14} y={14} width={280} height={175} viewBox={`0 0 ${W} ${H}`}>
        <StainSlideInner org="naegleria" stain="he" seed={4} />
      </svg>
      <svg x={310} y={14} width={280} height={175} viewBox={`0 0 ${W} ${H}`}>
        <StainSlideInner org="acanthamoeba" stain="he" seed={6} />
      </svg>
      <g transform="translate(606 14)">
        <rect width={280} height={175} rx={10} fill="#f8dbe6" />
        {[
          [70, 70],
          [170, 100],
          [220, 50],
          [100, 135],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(2)`}>
            <path d="M-11 -2 C-11 -9 -3 -12 4 -10 C11 -8 13 -1 11 5 C9 11 1 12 -5 10 C-10 8 -11 4 -11 -2 Z" fill="#f3dbe8" stroke="#e2b9cf" strokeWidth={0.6} />
            <circle cx={-3} cy={-3} r={1.3} fill="#fff" opacity={0.7} />
            <circle cx={4} cy={3} r={1.6} fill="#fff" opacity={0.7} />
            <path d="M-7 1 C-7 -3 -3 -4 -1 -2 C0 0 2 0 2 2 C2 5 -6 6 -7 1 Z" fill="#7552a8" />
          </g>
        ))}
      </g>
      {[
        ['Naegleria fowleri (PAM)', 'Large central karyosome; no cysts in tissue', 14],
        ['Acanthamoeba / Balamuthia (GAE)', 'Trophozoites + double-walled cysts', 310],
        ['Macrophage', 'Bean-shaped nucleus, no karyosome; CD68+', 606],
      ].map(([t, s, x]) => (
        <g key={t as string}>
          <text x={(x as number) + 2} y={210} fontSize={13} fontWeight={700} className="fill-slate-900 dark:fill-white">
            {t}
          </text>
          <text x={(x as number) + 2} y={227} fontSize={11} className="fill-slate-600 dark:fill-slate-400">
            {s}
          </text>
        </g>
      ))}
      <text x={14} y={262} fontSize={11.5} className="fill-slate-700 dark:fill-slate-300">
        Amebae are CD68/CD163-negative. Confirm genus with CDC immunofluorescence/IHC or PCR; mNGS increasingly makes the first diagnosis.
      </text>
    </Frame>
  )
}

/* ------------------------------------------------------------ cysticercus */
export function Cysticercus() {
  const stages = [
    { t: 'Vesicular', s: 'viable cyst, scolex, little inflammation', fill: '#eef6ff', ring: '#9cc3e6', inflam: 0 },
    { t: 'Colloidal', s: 'dying larva, ring enhancement, edema', fill: '#f4ecd4', ring: '#d9a441', inflam: 2 },
    { t: 'Granular-nodular', s: 'granuloma, shrinking lesion', fill: '#f1d9c9', ring: '#c06b3e', inflam: 3 },
    { t: 'Calcified', s: 'calcified nodule (may still seize)', fill: '#cfd6e6', ring: '#6b7aa8', inflam: 0 },
  ]
  return (
    <Frame w={900} h={430} title="Neurocysticercosis: the cysticercus and its stages">
      <g transform="translate(20 20)">
        <rect width={420} height={250} rx={14} fill="#f8dbe6" />
        <ellipse cx={210} cy={125} rx={150} ry={98} fill="#fdf3f8" stroke="#d9729c" strokeWidth={6} />
        <path d="M60 125 q 15 -10 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0" stroke="#e6a3c1" strokeWidth={1.5} fill="none" opacity={0.6} transform="translate(0 -88) scale(1 0.2)" />
        <ellipse cx={262} cy={128} rx={46} ry={34} fill="#f3c4d8" />
        <circle cx={248} cy={112} r={9} fill="#e790b5" stroke="#c45d8e" />
        <circle cx={276} cy={112} r={9} fill="#e790b5" stroke="#c45d8e" />
        <circle cx={248} cy={144} r={9} fill="#e790b5" stroke="#c45d8e" />
        <circle cx={276} cy={144} r={9} fill="#e790b5" stroke="#c45d8e" />
        <circle cx={262} cy={128} r={7} fill="#f7dbe8" />
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2
          return <line key={i} x1={262 + Math.cos(a) * 4} y1={128 + Math.sin(a) * 4} x2={262 + Math.cos(a) * 8.5} y2={128 + Math.sin(a) * 8.5} stroke="#5b3a2a" strokeWidth={1.4} />
        })}
        <path d="M216 128 C 196 118 186 140 166 128 C 146 116 136 140 116 128" stroke="#e5a6c3" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[
          [130, 200],
          [300, 60],
          [340, 190],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={5} fill="#7b6bb0" />
            <circle cx={x} cy={y} r={3} fill="none" stroke="#c7c0ea" />
          </g>
        ))}
      </g>
      {[
        [262, 96, '1'],
        [358, 48, '2'],
        [130, 214, '3'],
        [190, 150, '4'],
      ].map(([x, y, n]) => (
        <g key={n as string} transform="translate(20 20)">
          <circle cx={x as number} cy={y as number} r={9} fill="#0f172a" />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">
            {n}
          </text>
        </g>
      ))}
      {[
        ['1', 'Scolex: 4 suckers + rostellum with a double crown of hooklets'],
        ['2', 'Bladder wall: eosinophilic tegument with microtriches'],
        ['3', 'Calcareous corpuscles — identify cestode tissue even without a scolex'],
        ['4', 'Spiral canal (invaginated neck)'],
      ].map(([n, t], i) => (
        <g key={n} transform={`translate(470 ${40 + i * 44})`}>
          <circle cx={10} cy={6} r={9} className="fill-slate-900 dark:fill-white" />
          <text x={10} y={10} textAnchor="middle" fontSize={11} fontWeight={700} className="fill-white dark:fill-slate-900">
            {n}
          </text>
          <foreignObject x={26} y={-6} width={392} height={40}>
            <p style={{ fontSize: 12, lineHeight: 1.3, margin: 0 }} className="text-slate-800 dark:text-slate-200">
              {t}
            </p>
          </foreignObject>
        </g>
      ))}
      <foreignObject x={470} y={218} width={410} height={40}>
        <p style={{ fontSize: 11.5, lineHeight: 1.35, margin: 0 }} className="text-slate-600 dark:text-slate-400">
          Racemose (subarachnoid) cysts: grape-like proliferating membranes, usually without a scolex.
        </p>
      </foreignObject>
      {stages.map((st, i) => {
        const x = 20 + i * 220
        return (
          <g key={st.t} transform={`translate(${x} 292)`}>
            <rect width={200} height={124} rx={12} className="fill-slate-100 dark:fill-white/[0.04]" />
            <circle cx={46} cy={50} r={i === 3 ? 12 : i === 2 ? 18 : 26} fill={st.fill} stroke={st.ring} strokeWidth={i === 1 ? 6 : 3} />
            {i === 0 && <circle cx={56} cy={44} r={4} fill="#6b7aa8" />}
            {st.inflam > 0 && <circle cx={46} cy={50} r={36} fill="none" stroke="#f59e0b" strokeOpacity={0.35} strokeWidth={st.inflam * 3} />}
            <text x={92} y={44} fontSize={13} fontWeight={700} className="fill-slate-900 dark:fill-white">
              {i + 1}. {st.t}
            </text>
            <foreignObject x={92} y={52} width={104} height={64}>
              <p style={{ fontSize: 10.5, lineHeight: 1.3 }} className="text-slate-600 dark:text-slate-400">
                {st.s}
              </p>
            </foreignObject>
          </g>
        )
      })}
    </Frame>
  )
}

