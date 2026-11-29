import { useId } from 'react'
import type { ReactNode } from 'react'
import { Frame } from './primitives'
import { seeded } from './he'

const T = 'fill-slate-800 dark:fill-slate-100'
const TM = 'fill-slate-600 dark:fill-slate-400'

function Text({ x, y, children, size = 12, weight = 500, anchor = 'start', muted = false }: { x: number; y: number; children: ReactNode; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; muted?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} className={muted ? TM : T}>
      {children}
    </text>
  )
}

function Arrow({ d, id }: { d: string; id: string }) {
  return <path d={d} fill="none" strokeWidth={2.4} markerEnd={`url(#${id})`} className="stroke-teal-600 dark:stroke-teal-300" />
}

/* ------------------------------------------------------------ entry routes */
export function NvuEntry() {
  const arr = `arr-${useId().replace(/:/g, '')}`
  const cx = 220
  const cy = 200
  const rbc = [
    [-30, -20],
    [10, -35],
    [30, 5],
    [-10, 25],
    [-38, 18],
    [22, 32],
  ]
  return (
    <Frame w={900} h={400} title="How pathogens reach the CNS">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" className="fill-teal-600 dark:fill-teal-300" />
        </marker>
      </defs>
      <circle cx={cx} cy={cy} r={150} className="fill-violet-50 dark:fill-violet-400/[0.06]" />
      <circle cx={cx} cy={cy} r={112} fill="#c4b5fd" opacity={0.55} />
      <circle cx={cx} cy={cy} r={94} fill="none" stroke="#64748b" strokeWidth={1.5} strokeDasharray="3 3" />
      <path d={`M${cx + 60} ${cy - 72} A 94 94 0 0 1 ${cx + 92} ${cy - 18}`} stroke="#f59e0b" strokeWidth={9} strokeLinecap="round" fill="none" />
      <circle cx={cx} cy={cy} r={88} fill="#fbcfe8" />
      <circle cx={cx} cy={cy} r={68} fill="#fff1f2" className="dark:fill-[#2a1720]" />
      {rbc.map(([x, y], i) => (
        <ellipse key={i} cx={cx + x} cy={cy + y} rx={9} ry={7} fill="#ef4444" opacity={0.75} />
      ))}
      {[0, 120, 240].map((a) => {
        const r = (a * Math.PI) / 180
        return <rect key={a} x={cx + Math.cos(r) * 78 - 2} y={cy + Math.sin(r) * 78 - 8} width={4} height={16} fill="#0f172a" transform={`rotate(${a} ${cx + Math.cos(r) * 78} ${cy + Math.sin(r) * 78})`} />
      })}
      {[60, 180, 300].map((a) => {
        const r = (a * Math.PI) / 180
        return <ellipse key={a} cx={cx + Math.cos(r) * 78} cy={cy + Math.sin(r) * 78} rx={9} ry={4} fill="#7c3aed" transform={`rotate(${a + 90} ${cx + Math.cos(r) * 78} ${cy + Math.sin(r) * 78})`} />
      })}
      <circle cx={cx - 36} cy={cy - 6} r={11} fill="#e2e8f0" stroke="#475569" />
      <circle cx={cx - 38} cy={cy - 8} r={2} fill="#1d4ed8" />
      <circle cx={cx - 32} cy={cy - 3} r={2} fill="#1d4ed8" />
      <Arrow id={arr} d={`M${cx + 30} ${cy - 30} L${cx + 130} ${cy - 130}`} />
      <Arrow id={arr} d={`M${cx + 66} ${cy + 30} L${cx + 160} ${cy + 76}`} />
      <Arrow id={arr} d={`M${cx - 44} ${cy + 4} Q ${cx - 120} ${cy + 60} ${cx - 160} ${cy + 140}`} />
      <Text x={cx + 92} y={cy - 150} weight={700}>
        1 · Transcellular
      </Text>
      <Text x={cx + 92} y={cy - 134} size={11} muted>
        E. coli K1, GBS (HvgA), Cryptococcus
      </Text>
      <Text x={cx + 120} y={cy + 100} weight={700}>
        2 · Paracellular
      </Text>
      <Text x={cx + 120} y={cy + 116} size={11} muted>
        N. meningitidis pili open junctions
      </Text>
      <Text x={20} y={cy + 160} weight={700}>
        3 · “Trojan horse”
      </Text>
      <Text x={20} y={cy + 176} size={11} muted>
        inside leukocytes: Listeria, HIV
      </Text>
      <Text x={cx} y={cy + 4} anchor="middle" size={11} weight={600}>
        lumen
      </Text>
      <Text x={20} y={28} size={11} muted>
        endothelium (pink) · tight junctions (black) · basement membrane (dashed)
      </Text>
      <Text x={20} y={44} size={11} muted>
        pericyte (amber) · astrocyte endfeet (violet)
      </Text>
      {[
        ['4 · Blood–CSF barrier', 'Choroid plexus: neonatal GBS and E. coli, enteroviruses'],
        ['5 · Neural (axonal)', 'HSV, rabies, EV-A71/polio; Naegleria via olfactory nerve'],
        ['6 · Contiguous', 'Sinus, middle ear/mastoid, teeth → abscess, empyema'],
        ['7 · Direct', 'Trauma, neurosurgery, shunts, dermal sinus tract, myelomeningocele'],
      ].map(([t, s], i) => (
        <g key={t} transform={`translate(470 ${62 + i * 80})`}>
          <rect width={410} height={64} rx={12} className="fill-white stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10" />
          <Text x={16} y={26} weight={700}>
            {t}
          </Text>
          <Text x={16} y={46} size={11.5} muted>
            {s}
          </Text>
        </g>
      ))}
    </Frame>
  )
}

/* --------------------------------------------------- calcification patterns */
function CtBrain({ x, y, children, small = false, title, sub }: { x: number; y: number; children: ReactNode; small?: boolean; title: string; sub: string }) {
  const rx = small ? 66 : 82
  const ry = small ? 80 : 100
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={270} height={290} rx={16} fill="#0b0d12" />
      <g transform="translate(135 146)">
        <ellipse rx={rx + 7} ry={ry + 7} fill="none" stroke="#e5e7eb" strokeWidth={small ? 9 : 6} />
        <ellipse rx={rx} ry={ry} fill="#6b7280" />
        {children}
      </g>
      <foreignObject x={12} y={256} width={246} height={32}>
        <p style={{ fontSize: 10.5, lineHeight: 1.3, color: '#cbd5e1', margin: 0, textAlign: 'center' }}>{sub}</p>
      </foreignObject>
      <text x={14} y={24} fontSize={14} fontWeight={700} fill="#f8fafc">
        {title}
      </text>
    </g>
  )
}

function Ventricles({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`} fill="#1f2229">
      <path d="M-10 -60 C -40 -62 -46 -20 -30 10 C -20 30 -24 50 -12 56 C -6 40 -8 0 -6 -20 Z" />
      <path d="M10 -60 C 40 -62 46 -20 30 10 C 20 30 24 50 12 56 C 6 40 8 0 6 -20 Z" />
    </g>
  )
}

export function CalcificationPatterns() {
  const g = seeded(5)
  const dots = (n: number, fn: () => [number, number], r: [number, number]) =>
    Array.from({ length: n }, (_, i) => {
      const [x, y] = fn()
      return <circle key={i} cx={x} cy={y} r={g.between(r[0], r[1])} fill="#ffffff" />
    })
  return (
    <Frame w={900} h={340} title="Intracranial calcification patterns in congenital infection (CT schematic)">
      <CtBrain x={15} y={15} title="Cytomegalovirus" sub="periventricular · ventriculomegaly · ± polymicrogyria">
        <Ventricles scale={1.05} />
        {Array.from({ length: 16 }, (_, i) => {
          const side = i % 2 ? 1 : -1
          const t = (i >> 1) / 8
          return <circle key={i} cx={side * (28 + Math.sin(t * Math.PI) * 15)} cy={-60 + t * 118} r={2.4} fill="#fff" />
        })}
        <path d="M-58 -48 q -8 10 -4 20 q -8 10 -4 20" stroke="#9ca3af" strokeWidth={3} fill="none" />
      </CtBrain>
      <CtBrain x={315} y={15} title="Toxoplasma" sub="scattered: basal ganglia, cortex, periventricular · hydrocephalus">
        <Ventricles scale={1.35} />
        {dots(16, () => [g.between(-66, 66), g.between(-82, 82)], [2.2, 4.2])}
        <circle cx={-24} cy={18} r={4.5} fill="#fff" />
        <circle cx={26} cy={22} r={4.5} fill="#fff" />
      </CtBrain>
      <CtBrain x={615} y={15} small title="Zika" sub="cortical–subcortical junction · microcephaly · thin cortex">
        <Ventricles scale={1.15} />
        {Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * Math.PI * 2
          return <circle key={i} cx={Math.cos(a) * 54} cy={Math.sin(a) * 67} r={2.2} fill="#fff" />
        })}
        <path d="M-48 -68 L -36 -84 M 48 -68 L 36 -84" stroke="#e5e7eb" strokeWidth={4} />
      </CtBrain>
    </Frame>
  )
}

/* ------------------------------------------------------------ timing chart */
export function TimingLesions() {
  const x0 = 70
  const x1 = 870
  const wk = (w: number) => x0 + ((x1 - x0) * w) / 40
  const rows: [string, number, number][] = [
    ['Neuronal proliferation', 6, 20],
    ['Neuronal migration', 10, 24],
    ['Cortical organization, gyration', 20, 40],
    ['Myelination (continues after birth)', 28, 40],
  ]
  return (
    <Frame w={900} h={330} title="Gestational timing of infection and the type of brain lesion">
      {[
        [0, 18, 'Malformation', 'microcephaly · lissencephaly/pachygyria · cerebellar hypoplasia', 'fill-rose-100 dark:fill-rose-400/15'],
        [18, 24, 'Mixed', 'polymicrogyria · schizencephaly', 'fill-amber-100 dark:fill-amber-400/15'],
        [24, 40, 'Destruction', 'encephalomalacia · porencephaly · white-matter injury · calcification', 'fill-sky-100 dark:fill-sky-400/15'],
      ].map(([a, b, t, s, cls]) => (
        <g key={t as string}>
          <rect x={wk(a as number)} y={20} width={wk(b as number) - wk(a as number)} height={92} rx={10} className={cls as string} />
          <Text x={wk(a as number) + 10} y={44} weight={700}>
            {t}
          </Text>
          <foreignObject x={wk(a as number) + 8} y={52} width={wk(b as number) - wk(a as number) - 14} height={58}>
            <p style={{ fontSize: 11, lineHeight: 1.3 }} className="text-slate-700 dark:text-slate-300">
              {s as string}
            </p>
          </foreignObject>
        </g>
      ))}
      {rows.map(([t, a, b], i) => (
        <g key={t}>
          <rect x={wk(a)} y={130 + i * 34} width={wk(b) - wk(a)} height={22} rx={11} className="fill-teal-500/70 dark:fill-teal-400/60" />
          <Text x={wk(a) + 10} y={145 + i * 34} size={11} weight={600}>
            {t}
          </Text>
        </g>
      ))}
      <line x1={x0} y1={280} x2={x1} y2={280} className="stroke-slate-400" strokeWidth={1.5} />
      {[0, 8, 12, 16, 20, 24, 28, 32, 36, 40].map((w) => (
        <g key={w}>
          <line x1={wk(w)} y1={276} x2={wk(w)} y2={284} className="stroke-slate-400" />
          <Text x={wk(w)} y={300} anchor="middle" size={11} muted>
            {w}
          </Text>
        </g>
      ))}
      <Text x={x1} y={322} anchor="end" size={11} muted>
        gestational weeks — boundaries are approximate and overlap
      </Text>
    </Frame>
  )
}

/* -------------------------------------------------------- extra-axial spaces */
function Layers({ x, title, sub, children }: { x: number; title: string; sub: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} 16)`}>
      <rect width={280} height={250} rx={14} className="fill-slate-50 dark:fill-white/[0.03]" />
      <path d="M0 14 Q0 0 14 0 L266 0 Q280 0 280 14 L280 40 L0 40 Z" fill="#e8dcc4" />
      <rect y={40} width={280} height={12} fill="#d97ba3" />
      <rect y={60} width={280} height={3} fill="#e9a6c4" />
      <path d="M0 63 L280 63 L280 250 L0 250 Z" fill="#f8dbe6" />
      <path d="M0 64 C 30 64 40 110 60 110 C 80 110 90 66 120 66 C 150 66 160 116 180 116 C 200 116 210 66 240 66 C 260 66 270 90 280 96 L280 250 L0 250 Z" fill="#f2c4d6" />
      {children}
      <text x={10} y={276} fontSize={13} fontWeight={700} className={T}>
        {title}
      </text>
      <foreignObject x={8} y={282} width={268} height={34}>
        <p style={{ fontSize: 11, lineHeight: 1.3, margin: 0 }} className="text-slate-600 dark:text-slate-400">
          {sub}
        </p>
      </foreignObject>
    </g>
  )
}

export function ExtraAxial() {
  return (
    <Frame w={900} h={336} title="Where the pus is: epidural, subdural, subarachnoid">
      <Layers x={14} title="Epidural abscess" sub="lens-shaped, bone–dura; limited by sutures">
        <path d="M60 40 C 80 74 200 74 220 40 Z" fill="#c6d36b" stroke="#8a9a2e" />
        <line x1={50} y1={0} x2={50} y2={40} stroke="#7c6f57" strokeWidth={2} />
        <text x={36} y={30} fontSize={10} fill="#3f3a2e">
          suture
        </text>
      </Layers>
      <Layers x={310} title="Subdural empyema" sub="crescent; spreads over convexity and falx; venous thrombosis">
        <path d="M0 52 L280 52 L280 60 C 200 74 80 74 0 60 Z" fill="#c6d36b" stroke="#8a9a2e" />
        <circle cx={150} cy={80} r={6} fill="#7f1d1d" />
      </Layers>
      <Layers x={606} title="Leptomeningitis" sub="pus in subarachnoid space, follows sulci">
        <path d="M0 63 C 30 63 40 108 60 108 C 80 108 90 65 120 65 C 150 65 160 114 180 114 C 200 114 210 65 240 65 C 260 65 270 88 280 94 L280 98 C 270 92 260 72 240 72 C 210 72 200 122 180 122 C 160 122 150 72 120 72 C 90 72 80 116 60 116 C 40 116 30 70 0 70 Z" fill="#c6d36b" opacity={0.9} />
      </Layers>
    </Frame>
  )
}

/* --------------------------------------------------- tuberculous meningitis */
export function TbmBase() {
  return (
    <Frame w={900} h={390} title="Tuberculous meningitis: basal exudate, arteritis, infarcts and hydrocephalus (coronal schematic)">
      <g transform="translate(30 14) scale(1)">
        <path d="M270 20 C 120 20 40 110 40 200 C 40 270 90 320 170 330 L 230 330 C 250 300 290 300 310 330 L 370 330 C 450 320 500 270 500 200 C 500 110 420 20 270 20 Z" fill="#f2d0dd" stroke="#c87b9f" strokeWidth={2} />
        <path d="M270 30 L270 150" stroke="#c87b9f" strokeWidth={2} />
        <path d="M228 120 C 190 110 178 170 200 200 C 215 220 235 214 240 190 C 245 168 252 132 228 120 Z" fill="#1f2937" opacity={0.85} />
        <path d="M312 120 C 350 110 362 170 340 200 C 325 220 305 214 300 190 C 295 168 288 132 312 120 Z" fill="#1f2937" opacity={0.85} />
        <rect x={262} y={196} width={16} height={56} rx={6} fill="#1f2937" opacity={0.85} />
        <path d="M180 270 C 220 250 320 250 360 270 C 370 300 340 322 300 326 C 290 312 250 312 240 326 C 200 322 170 300 180 270 Z" fill="#d6c15a" opacity={0.95} />
        <path d="M200 280 C 160 250 140 230 110 230" stroke="#b91c1c" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M340 280 C 380 250 400 230 430 230" stroke="#b91c1c" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M200 270 C 205 240 210 225 214 212 M 205 268 C 215 245 226 232 232 222" stroke="#b91c1c" strokeWidth={2} fill="none" />
        <path d="M340 270 C 335 240 330 225 326 212 M 335 268 C 325 245 314 232 308 222" stroke="#b91c1c" strokeWidth={2} fill="none" />
        <ellipse cx={210} cy={226} rx={18} ry={12} fill="#7c2d12" opacity={0.55} />
        <ellipse cx={333} cy={230} rx={15} ry={11} fill="#7c2d12" opacity={0.55} />
        <circle cx={120} cy={110} r={14} fill="#fde68a" stroke="#b45309" strokeWidth={3} />
      </g>
      {[
        ['Thick gelatinous basal exudate', 'interpeduncular & suprasellar cisterns, around the optic chiasm and cranial nerves III/VI', 24],
        ['Arteritis of perforating arteries', 'medial lenticulostriate & thalamoperforating branches narrow and thrombose', 112],
        ['“TB zone” infarcts', '75% in caudate, anterior thalamus, internal capsule (Hsieh 1992)', 200],
        ['Hydrocephalus', 'mostly communicating (basal cistern block); seen on CT in 82% of children', 288],
      ].map(([t, s, y], i) => (
        <g key={i} transform={`translate(590 ${y as number})`}>
          <rect width={296} height={70} rx={12} className="fill-white stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10" />
          <Text x={14} y={26} weight={700}>
            {t}
          </Text>
          <foreignObject x={12} y={32} width={276} height={36}>
            <p style={{ fontSize: 11, lineHeight: 1.3 }} className="text-slate-600 dark:text-slate-400">
              {s as string}
            </p>
          </foreignObject>
        </g>
      ))}
      <text x={168} y={128} fontSize={11} fontWeight={600} fill="#1e293b">
        tuberculoma
      </text>
    </Frame>
  )
}
