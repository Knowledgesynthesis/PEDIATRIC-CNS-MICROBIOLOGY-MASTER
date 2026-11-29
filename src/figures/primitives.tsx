import type { ReactNode, SVGProps } from 'react'
import { HE, seeded } from './he'

/** Light "glass slide" background with neuropil texture. */
export function SlideBg({
  w,
  h,
  fill = HE.bg,
  fibril = HE.fibril,
  seed = 7,
  density = 1,
  rx = 0,
}: {
  w: number
  h: number
  fill?: string
  fibril?: string
  seed?: number
  density?: number
  rx?: number
}) {
  const { between } = seeded(seed)
  const n = Math.round(((w * h) / 900) * density)
  const marks: ReactNode[] = []
  for (let i = 0; i < n; i++) {
    const x = between(0, w)
    const y = between(0, h)
    const len = between(4, 12)
    const a = between(0, Math.PI)
    marks.push(
      <path
        key={i}
        d={`M${x} ${y} q ${Math.cos(a) * len * 0.5} ${Math.sin(a) * len * 0.5 + 2} ${Math.cos(a) * len} ${Math.sin(a) * len}`}
        stroke={fibril}
        strokeWidth={0.8}
        fill="none"
        strokeLinecap="round"
        opacity={0.8}
      />,
    )
  }
  return (
    <g>
      <rect width={w} height={h} rx={rx} fill={fill} />
      {marks}
    </g>
  )
}

export function Label({
  x,
  y,
  children,
  anchor = 'start',
  size = 10,
  weight = 600,
  color = HE.label,
  to,
}: {
  x: number
  y: number
  children: ReactNode
  anchor?: 'start' | 'middle' | 'end'
  size?: number
  weight?: number
  color?: string
  to?: [number, number]
}) {
  return (
    <g>
      {to && <line x1={x} y1={y - size * 0.35} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={0.8} opacity={0.7} />}
      {to && <circle cx={to[0]} cy={to[1]} r={1.6} fill={color} />}
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        fontSize={size}
        fontWeight={weight}
        fill={color}
        stroke="#ffffff"
        strokeWidth={3}
        strokeOpacity={0.85}
        paintOrder="stroke"
        style={{ fontFamily: 'Inter Variable, system-ui, sans-serif' }}
      >
        {children}
      </text>
    </g>
  )
}

export function Nucleus({
  cx,
  cy,
  r,
  fill = HE.nucleus,
  nucleolus = false,
  ry,
}: {
  cx: number
  cy: number
  r: number
  fill?: string
  nucleolus?: boolean
  ry?: number
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={ry ?? r} fill={fill} />
      {nucleolus && <circle cx={cx + r * 0.15} cy={cy - r * 0.1} r={r * 0.28} fill={HE.nucleolus} />}
    </g>
  )
}

export function Neuron({
  x,
  y,
  s = 1,
  cyto = HE.neuron,
  nucleus,
  rot = 0,
  opacity = 1,
}: {
  x: number
  y: number
  s?: number
  cyto?: string
  nucleus?: ReactNode
  rot?: number
  opacity?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
      <path d="M0 -30 L0 -14" stroke={cyto} strokeWidth={4} strokeLinecap="round" />
      <path d="M-9 9 L-22 20 M9 9 L22 21" stroke={cyto} strokeWidth={3} strokeLinecap="round" />
      <path d="M0 -17 C7 -17 14 2 14 7 C14 12 8 14 0 14 C-8 14 -14 12 -14 7 C-14 2 -7 -17 0 -17 Z" fill={cyto} />
      {nucleus ?? (
        <g>
          <circle cx={0} cy={3} r={5.6} fill="#f7e8f0" stroke={HE.nucleusLight} strokeWidth={1.2} />
          <circle cx={0.6} cy={2.6} r={1.8} fill={HE.nucleolus} />
        </g>
      )}
    </g>
  )
}

export function Neutrophil({ x, y, s = 1, cyto = HE.neutroCyto, nuc = HE.nucleus }: { x: number; y: number; s?: number; cyto?: string; nuc?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={6.2} fill={cyto} />
      <circle cx={-2.4} cy={-1.4} r={1.9} fill={nuc} />
      <circle cx={0.6} cy={-2.6} r={1.8} fill={nuc} />
      <circle cx={2.6} cy={0.4} r={1.9} fill={nuc} />
      <circle cx={-0.4} cy={2.2} r={1.7} fill={nuc} />
    </g>
  )
}

export function Lymphocyte({ x, y, s = 1, nuc = HE.lymph }: { x: number; y: number; s?: number; nuc?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={4.3} fill="#e9c6db" />
      <circle r={3.5} fill={nuc} />
    </g>
  )
}

export function PlasmaCell({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse rx={6} ry={4.3} fill="#cf8fb8" />
      <circle cx={-2.3} cy={0} r={2.7} fill={HE.lymph} />
      <circle cx={0.4} cy={-0.4} r={1.1} fill="#f3d9e7" />
    </g>
  )
}

export function Macrophage({
  x,
  y,
  s = 1,
  cyto = HE.macroCyto,
  nuc = HE.nucleusLight,
  rot = 0,
  children,
}: {
  x: number
  y: number
  s?: number
  cyto?: string
  nuc?: string
  rot?: number
  children?: ReactNode
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-11 -2 C-11 -9 -3 -12 4 -10 C11 -8 13 -1 11 5 C9 11 1 12 -5 10 C-10 8 -11 4 -11 -2 Z" fill={cyto} stroke="#e2b9cf" strokeWidth={0.6} />
      <circle cx={-3} cy={-3} r={1.3} fill="#ffffff" opacity={0.7} />
      <circle cx={3} cy={4} r={1.6} fill="#ffffff" opacity={0.7} />
      <circle cx={5} cy={-4} r={1.1} fill="#ffffff" opacity={0.7} />
      <path d="M-7 1 C-7 -3 -3 -4 -1 -2 C0 0 2 0 2 2 C2 5 -6 6 -7 1 Z" fill={nuc} />
      {children}
    </g>
  )
}

export function RBC({ x, y, s = 1, fill = HE.rbc, rot = 0 }: { x: number; y: number; s?: number; fill?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse rx={3.6} ry={3.2} fill={fill} />
      <ellipse rx={1.5} ry={1.3} fill="#f07a8d" opacity={0.7} />
    </g>
  )
}

/** Longitudinal capillary/venule with endothelium and red cells. */
export function Vessel({
  x,
  y,
  w,
  h = 18,
  seed = 3,
  wall = '#e7a2bf',
  lumen = '#fbe9f0',
  rbc = true,
  children,
}: {
  x: number
  y: number
  w: number
  h?: number
  seed?: number
  wall?: string
  lumen?: string
  rbc?: boolean
  children?: ReactNode
}) {
  const { between } = seeded(seed)
  const cells: ReactNode[] = []
  if (rbc) {
    for (let i = 0; i < Math.floor(w / 11); i++) cells.push(<RBC key={i} x={x + 6 + i * 11 + between(-2, 2)} y={y + h / 2 + between(-2.5, 2.5)} s={0.85} />)
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={wall} />
      <rect x={x + 2.5} y={y + 2.5} width={w - 5} height={h - 5} rx={(h - 5) / 2} fill={lumen} />
      <ellipse cx={x + w * 0.25} cy={y + 2.2} rx={4.5} ry={1.5} fill={HE.nucleus} />
      <ellipse cx={x + w * 0.7} cy={y + h - 2.2} rx={4.5} ry={1.5} fill={HE.nucleus} />
      {cells}
      {children}
    </g>
  )
}

export function Frame({
  w,
  h,
  title,
  children,
  label,
  ...rest
}: { w: number; h: number; title: string; children: ReactNode; label?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label ?? title} className="block h-auto w-full" {...rest}>
      <title>{title}</title>
      {children}
    </svg>
  )
}

/** Scale bar (µm) for figures drawn at a known scale. */
export function ScaleBar({ x, y, px, label }: { x: number; y: number; px: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={px} height={3} fill={HE.label} rx={1} />
      <Label x={x + px / 2} y={y - 4} anchor="middle" size={9}>
        {label}
      </Label>
    </g>
  )
}
