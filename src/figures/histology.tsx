import { useId } from 'react'
import type { ReactNode } from 'react'
import { Frame, Label, Lymphocyte, Macrophage, Neuron, Neutrophil, Nucleus, RBC, ScaleBar, SlideBg, Vessel } from './primitives'
import { HE, seeded } from './he'

function Panel({ x, y, w, h, seed, children, title, sub }: { x: number; y: number; w: number; h: number; seed: number; children: ReactNode; title: string; sub?: string }) {
  const clip = `clip-${seed}-${x}-${y}`
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={clip}>
          <rect width={w} height={h} rx={14} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <SlideBg w={w} h={h} seed={seed} />
        {children}
        <rect y={h - 52} width={w} height={52} fill="#ffffff" opacity={0.72} />
      </g>
      <rect width={w} height={h} rx={14} fill="none" stroke="#0f172a" strokeOpacity={0.12} />
      <text x={12} y={h - 33} fontSize={12.5} fontWeight={700} fill="#0f172a">
        {title}
      </text>
      {sub && (
        <foreignObject x={10} y={h - 28} width={w - 20} height={26}>
          <p style={{ fontSize: 10, lineHeight: 1.25, color: '#334155', margin: 0 }}>{sub}</p>
        </foreignObject>
      )}
    </g>
  )
}

/* ---------------------------------------------------------------- viral triad */
export function ViralTriad() {
  const a = seeded(11)
  const cuff: ReactNode[] = []
  for (let i = 0; i < 46; i++) {
    const above = i % 2 === 0
    cuff.push(<Lymphocyte key={i} x={22 + a.between(0, 236)} y={above ? 92 - a.between(0, 16) : 136 + a.between(0, 16)} s={a.between(0.8, 1.05)} />)
  }
  const b = seeded(5)
  const nodule: ReactNode[] = []
  for (let i = 0; i < 24; i++) {
    const ang = a.between(0, Math.PI * 2)
    const rad = b.between(2, 32)
    nodule.push(
      <ellipse
        key={i}
        cx={140 + Math.cos(ang) * rad}
        cy={108 + Math.sin(ang) * rad * 0.8}
        rx={5.2}
        ry={1.7}
        fill={HE.nucleus}
        transform={`rotate(${b.between(0, 180)} ${140 + Math.cos(ang) * rad} ${108 + Math.sin(ang) * rad * 0.8})`}
      />,
    )
  }
  const phag: ReactNode[] = []
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI * 2
    const cx = 140 + Math.cos(ang) * 24
    const cy = 106 + Math.sin(ang) * 22
    phag.push(<ellipse key={i} cx={cx} cy={cy} rx={5.5} ry={1.9} fill={HE.nucleus} transform={`rotate(${(ang * 180) / Math.PI + 90} ${cx} ${cy})`} />)
  }
  return (
    <Frame w={900} h={290} title="The viral encephalitis triad: perivascular cuffing, microglial nodule, neuronophagia">
      <Panel x={10} y={10} w={280} h={270} seed={21} title="Perivascular cuffing" sub="Lymphocytes fill the Virchow–Robin space">
        <Neuron x={52} y={40} s={0.7} />
        <Neuron x={236} y={196} s={0.7} rot={-10} />
        <Vessel x={18} y={100} w={246} h={28} seed={4} />
        {cuff}
      </Panel>
      <Panel x={310} y={10} w={280} h={270} seed={22} title="Microglial nodule" sub="Rod-shaped microglial nuclei cluster in parenchyma">
        <Neuron x={58} y={52} s={0.72} />
        <Neuron x={226} y={172} s={0.72} rot={8} />
        {nodule}
        <Lymphocyte x={170} y={140} />
        <Lymphocyte x={112} y={80} />
      </Panel>
      <Panel x={610} y={10} w={280} h={270} seed={23} title="Neuronophagia" sub="Microglia surround and engulf a dying neuron">
        <Neuron x={60} y={180} s={0.72} />
        <Neuron
          x={140}
          y={104}
          s={1.15}
          cyto="#e76d9c"
          nucleus={<circle cx={0} cy={3} r={3.4} fill={HE.chromatin} />}
        />
        {phag}
        <Label x={140} y={34} anchor="middle" size={9.5}>
          dying (eosinophilic) neuron
        </Label>
      </Panel>
    </Frame>
  )
}

/* ---------------------------------------------------------- inclusion atlas */
function CowdryNucleus({ cx, cy, r, inclusion = HE.inclusionEo, halo = '#fbf1f6' }: { cx: number; cy: number; r: number; inclusion?: string; halo?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={halo} stroke={HE.chromatin} strokeWidth={r * 0.16} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={inclusion} />
    </g>
  )
}

export function Inclusions() {
  const smudge = `smudge-${useId().replace(/:/g, '')}`
  const W = 280
  const H = 230
  const g = seeded(9)
  const cmvGranules: ReactNode[] = []
  for (let i = 0; i < 22; i++) {
    const ang = g.between(0, Math.PI * 2)
    const rr = g.between(30, 44)
    cmvGranules.push(<circle key={i} cx={140 + Math.cos(ang) * rr} cy={100 + Math.sin(ang) * rr * 0.78} r={g.between(1.6, 2.8)} fill={HE.inclusionBaso} opacity={0.85} />)
  }
  return (
    <Frame w={900} h={500} title="Viral inclusions and cytopathic effects">
      <Panel x={10} y={10} w={W} h={H} seed={31} title="Cowdry A (HSV, VZV)" sub="Eosinophilic intranuclear inclusion, clear halo, marginated chromatin">
        <Neuron x={140} y={92} s={3} nucleus={<CowdryNucleus cx={0} cy={3} r={6.2} />} />
        <Neuron x={44} y={168} s={0.9} />
      </Panel>
      <Panel x={310} y={10} w={W} h={H} seed={32} title="Owl-eye cell (CMV)" sub="Cytomegaly + nuclear inclusion with halo + granular cytoplasmic inclusions">
        <ellipse cx={140} cy={100} rx={56} ry={44} fill="#e3a1c6" />
        {cmvGranules}
        <circle cx={140} cy={100} r={24} fill="#fbf1f6" stroke={HE.chromatin} strokeWidth={3} />
        <circle cx={140} cy={100} r={13} fill="#7b4fa3" />
        <ellipse cx={42} cy={58} rx={13} ry={10} fill={HE.cytoplasm} />
        <Nucleus cx={42} cy={58} r={5} />
        <Label x={18} y={86} size={9}>
          normal cell for scale
        </Label>
      </Panel>
      <Panel x={610} y={10} w={W} h={H} seed={33} title="Negri bodies (rabies)" sub="Round eosinophilic cytoplasmic inclusions with inner granules">
        <path d="M140 40 C164 40 182 82 186 112 C190 140 166 156 140 156 C114 156 90 140 94 112 C98 82 116 40 140 40 Z" fill={HE.neuron} />
        <path d="M140 40 L140 16 M128 22 L140 30 L152 20" stroke={HE.neuron} strokeWidth={6} strokeLinecap="round" fill="none" />
        <circle cx={142} cy={120} r={12} fill="#f7e8f0" stroke={HE.nucleusLight} strokeWidth={2} />
        <circle cx={143} cy={119} r={4} fill={HE.nucleolus} />
        <circle cx={120} cy={86} r={11} fill={HE.inclusionEo} />
        <circle cx={117} cy={84} r={1.6} fill={HE.inclusionBaso} />
        <circle cx={123} cy={89} r={1.3} fill={HE.inclusionBaso} />
        <circle cx={166} cy={98} r={6.5} fill={HE.inclusionEo} />
        <circle cx={166} cy={97} r={1.2} fill={HE.inclusionBaso} />
        <Label x={268} y={150} anchor="end" size={9.5} to={[128, 90]}>
          Purkinje, hippocampal neurons
        </Label>
      </Panel>
      <Panel x={10} y={260} w={W} h={H} seed={34} title="Smudge cell (adenovirus)" sub="Nucleus replaced by dense, smudgy basophilic material">
        <ellipse cx={136} cy={98} rx={46} ry={38} fill={HE.cytoplasm} />
        <circle cx={136} cy={98} r={25} fill={`url(#${smudge})`} />
        <defs>
          <radialGradient id={smudge}>
            <stop offset="0" stopColor="#3a2268" />
            <stop offset="0.75" stopColor="#4d2f86" />
            <stop offset="1" stopColor="#6c4d9e" />
          </radialGradient>
        </defs>
        <ellipse cx={226} cy={62} rx={18} ry={14} fill={HE.cytoplasm} />
        <Nucleus cx={226} cy={62} r={6.5} nucleolus />
      </Panel>
      <Panel x={310} y={260} w={W} h={H} seed={35} title="JC virus (PML)" sub="Swollen oligodendroglial nuclei with glassy inclusions; bizarre astrocytes">
        {[
          [80, 70],
          [130, 110],
          [190, 74],
          [210, 140],
          [104, 150],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={14} fill="#f1d7e6" />
            <circle cx={x} cy={y} r={11} fill="#8a6bbd" stroke="#5b3a8f" strokeWidth={1.4} />
            <ellipse cx={x - 3} cy={y - 3} rx={4} ry={2.4} fill="#ffffff" opacity={0.25} />
          </g>
        ))}
        <path d="M244 46 l10 -6 8 9 12 -3 -2 13 9 8 -11 6 -1 12 -12 -4 -9 9 -5 -12 -12 -3 7 -10 -6 -11 12 0 Z" fill="#41256f" />
        <Label x={176} y={30} size={9.5} to={[244, 50]}>
          bizarre astrocyte
        </Label>
      </Panel>
      <Panel x={610} y={260} w={W} h={H} seed={36} title="Measles (SSPE / MIBE)" sub="Intranuclear eosinophilic inclusions in neurons and oligodendroglia">
        <Neuron x={110} y={94} s={2.6} nucleus={<CowdryNucleus cx={0} cy={3} r={6} />} />
        <circle cx={214} cy={70} r={12} fill="#fbf1f6" stroke={HE.chromatin} strokeWidth={2.2} />
        <circle cx={214} cy={70} r={6} fill={HE.inclusionEo} />
        <Vessel x={176} y={128} w={92} h={16} seed={8} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Lymphocyte key={i} x={184 + i * 15} y={i % 2 ? 122 : 150} s={0.85} />
        ))}
      </Panel>
    </Frame>
  )
}

/* ------------------------------------------------------------------ granuloma */
export function Granuloma() {
  const g = seeded(41)
  const cx = 300
  const cy = 182
  const debris: ReactNode[] = []
  for (let i = 0; i < 90; i++) {
    const ang = g.between(0, Math.PI * 2)
    const rr = Math.sqrt(g.r()) * 82
    debris.push(<circle key={i} cx={cx + Math.cos(ang) * rr} cy={cy + Math.sin(ang) * rr * 0.75} r={g.between(0.6, 1.6)} fill={HE.debris} opacity={0.55} />)
  }
  const epi: ReactNode[] = []
  for (let i = 0; i < 30; i++) {
    const ang = (i / 30) * Math.PI * 2 + g.between(-0.05, 0.05)
    const rr = g.between(104, 122)
    const x = cx + Math.cos(ang) * rr
    const y = cy + Math.sin(ang) * rr * 0.77
    const deg = (ang * 180) / Math.PI + 90
    epi.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
        <ellipse rx={11} ry={8} fill="#f2c9db" />
        <ellipse rx={6} ry={2.3} fill={HE.nucleusLight} />
      </g>,
    )
  }
  const cuff: ReactNode[] = []
  for (let i = 0; i < 70; i++) {
    const ang = g.between(0, Math.PI * 2)
    const rr = g.between(142, 178)
    cuff.push(<Lymphocyte key={i} x={cx + Math.cos(ang) * rr} y={cy + Math.sin(ang) * rr * 0.77} s={g.between(0.75, 0.95)} />)
  }
  const giant = (x: number, y: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse rx={27} ry={19} fill="#f0b8cf" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * 0.15 + (i / 10) * Math.PI * 1.1
        return <ellipse key={i} cx={Math.cos(a) * 21} cy={Math.sin(a) * 13.5} rx={3.2} ry={2} fill={HE.nucleus} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 21} ${Math.sin(a) * 13.5})`} />
      })}
    </g>
  )
  return (
    <Frame w={600} h={370} title="Caseating granuloma">
      <SlideBg w={600} h={370} seed={42} rx={14} />
      {cuff}
      {epi}
      <ellipse cx={cx} cy={cy} rx={92} ry={70} fill={HE.necrosis} />
      {debris}
      {giant(176, 108, -25)}
      {giant(430, 250, 20)}
      <Label x={cx} y={cy + 4} anchor="middle" size={12} weight={700}>
        Caseous necrosis
      </Label>
      <Label x={20} y={40} size={10.5} to={[160, 105]}>
        Langhans giant cell (peripheral horseshoe nuclei)
      </Label>
      <Label x={420} y={64} size={10.5} to={[396, 120]}>
        Epithelioid histiocytes
      </Label>
      <Label x={404} y={345} size={10.5} to={[440, 315]}>
        Lymphocyte cuff
      </Label>
      <g transform="translate(16 284)">
        <rect width={116} height={70} rx={10} fill="#dbe6f3" stroke="#0f172a" strokeOpacity={0.15} />
        {[
          [24, 30, 20],
          [52, 44, -15],
          [80, 26, 40],
        ].map(([x, y, r], i) => (
          <rect key={i} x={x} y={y} width={14} height={2.6} rx={1.3} fill="#c2185b" transform={`rotate(${r} ${x + 7} ${y})`} />
        ))}
        <Label x={10} y={62} size={9}>
          ZN: scarce red AFB
        </Label>
      </g>
    </Frame>
  )
}

/* ------------------------------------------------------------------ spongiform */
export function Spongiform() {
  const g = seeded(51)
  const vac: ReactNode[] = []
  for (let i = 0; i < 70; i++) {
    const r = g.between(2.2, 8)
    vac.push(<circle key={i} cx={g.between(16, 324)} cy={g.between(16, 214)} r={r} fill="#fff8fb" stroke="#e4b4c8" strokeWidth={0.7} />)
  }
  const petals = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2
    return <circle key={i} cx={170 + Math.cos(a) * 36} cy={112 + Math.sin(a) * 36} r={g.between(7, 10)} fill="#fff8fb" stroke="#e4b4c8" strokeWidth={0.8} />
  })
  const fibrils = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2
    return <line key={i} x1={170 + Math.cos(a) * 8} y1={112 + Math.sin(a) * 8} x2={170 + Math.cos(a) * 22} y2={112 + Math.sin(a) * 22} stroke="#c2477d" strokeWidth={1.2} />
  })
  return (
    <Frame w={720} h={300} title="Spongiform change and the florid plaque">
      <Panel x={10} y={10} w={340} h={280} seed={52} title="Spongiform change" sub="Small round neuropil vacuoles, neuron loss, gliosis — no inflammation">
        {vac}
        <Neuron x={70} y={70} s={0.75} cyto="#d98bb0" />
        <Neuron x={250} y={150} s={0.6} cyto="#e57aa5" nucleus={<circle cx={0} cy={3} r={3} fill={HE.chromatin} />} />
        {[
          [160, 60],
          [200, 110],
          [110, 160],
          [290, 60],
        ].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={9} ry={7} fill="#f3c6da" />
            <circle cx={x} cy={y} r={4.4} fill={HE.nucleusLight} />
          </g>
        ))}
      </Panel>
      <Panel x={370} y={10} w={340} h={280} seed={53} title="Florid plaque (variant CJD)" sub="Amyloid core with radiating fibrils, ringed by vacuoles ('daisy')">
        {petals}
        <circle cx={170} cy={112} r={23} fill="#e98ab3" />
        {fibrils}
        <circle cx={170} cy={112} r={8} fill="#c2477d" />
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={g.between(20, 320)} cy={g.between(20, 210)} r={g.between(2, 5)} fill="#fff8fb" stroke="#e4b4c8" strokeWidth={0.6} opacity={0.9} />
        ))}
      </Panel>
    </Frame>
  )
}

/* -------------------------------------------------------- purulent meningitis */
export function MeningesPurulent() {
  const g = seeded(61)
  const pmn: ReactNode[] = []
  for (let i = 0; i < 120; i++) pmn.push(<Neutrophil key={i} x={g.between(12, 508)} y={g.between(64, 196)} s={g.between(0.7, 0.95)} />)
  const fibrin: ReactNode[] = []
  for (let i = 0; i < 18; i++) {
    const x = g.between(10, 500)
    const y = g.between(70, 190)
    fibrin.push(<path key={i} d={`M${x} ${y} q 18 ${g.between(-8, 8)} 36 ${g.between(-6, 6)}`} stroke="#f3a6c6" strokeWidth={2} fill="none" opacity={0.9} />)
  }
  const bugs: ReactNode[] = []
  for (let i = 0; i < 40; i++) bugs.push(<circle key={i} cx={g.between(60, 470)} cy={g.between(70, 190)} r={0.9} fill={HE.chromatin} />)
  const cortexNeurons: ReactNode[] = []
  for (let i = 0; i < 9; i++) cortexNeurons.push(<Neuron key={i} x={40 + i * 55 + g.between(-8, 8)} y={g.between(268, 340)} s={0.6} />)
  return (
    <Frame w={520} h={400} title="Acute purulent leptomeningitis — layers from dura to cortex">
      <SlideBg w={520} h={400} seed={62} rx={14} />
      <rect x={0} y={0} width={520} height={36} fill={HE.collagen} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M0 ${6 + i * 5} q 130 ${i % 2 ? 4 : -4} 260 0 t 260 0`} stroke={HE.collagenLine} strokeWidth={1} fill="none" />
      ))}
      <rect x={0} y={36} width={520} height={4} fill="#fff" opacity={0.6} />
      <rect x={0} y={40} width={520} height={5} fill="#e9a6c4" />
      <rect x={0} y={45} width={520} height={160} fill="#fbe2ec" />
      {fibrin}
      {pmn}
      {bugs}
      <circle cx={396} cy={128} r={30} fill="#e38cb2" />
      <circle cx={396} cy={128} r={19} fill="#f7d3e2" />
      <path d="M380 122 a 18 18 0 0 1 30 -5 l -6 10 Z" fill="#c7517f" opacity={0.9} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Neutrophil key={i} x={396 + Math.cos(i) * 26} y={128 + Math.sin(i) * 26} s={0.7} />
      ))}
      <rect x={0} y={205} width={520} height={4} fill="#e290b4" />
      <rect x={0} y={209} width={520} height={191} fill={HE.bg} />
      {cortexNeurons}
      <path d="M150 209 L150 330" stroke="#e7a2bf" strokeWidth={10} strokeLinecap="round" />
      <path d="M150 209 L150 330" stroke="#fbe9f0" strokeWidth={5} strokeLinecap="round" />
      {[220, 240, 262, 284].map((y, i) => (
        <Neutrophil key={i} x={i % 2 ? 141 : 159} y={y} s={0.6} />
      ))}
      <Label x={10} y={24} size={11}>
        Dura
      </Label>
      <Label x={10} y={60} size={10.5}>
        Arachnoid
      </Label>
      <Label x={176} y={102} size={12} weight={700}>
        Subarachnoid space: neutrophils, fibrin, bacteria
      </Label>
      <Label x={300} y={182} size={10.5} to={[384, 150]}>
        Arteritis / thrombus → infarct
      </Label>
      <Label x={10} y={225} size={10.5}>
        Pia–glia limitans
      </Label>
      <Label x={168} y={300} size={10.5} to={[156, 276]}>
        Spread along Virchow–Robin spaces
      </Label>
      <Label x={330} y={384} size={10.5}>
        Cortex: subpial cerebritis, edema
      </Label>
    </Frame>
  )
}

/* -------------------------------------------------------------- ventriculitis */
export function Ventriculitis() {
  const g = seeded(71)
  const pus: ReactNode[] = []
  for (let i = 0; i < 70; i++) pus.push(<Neutrophil key={i} x={g.between(14, 500)} y={g.between(16, 92)} s={g.between(0.65, 0.9)} />)
  const sub: ReactNode[] = []
  for (let i = 0; i < 40; i++) {
    const x = g.between(250, 510)
    const y = g.between(128, 190)
    sub.push(i % 3 ? <Neutrophil key={i} x={x} y={y} s={0.7} /> : <Macrophage key={i} x={x} y={y} s={0.6} />)
  }
  const epend: ReactNode[] = []
  for (let i = 0; i < 20; i++) {
    const x = 10 + i * 12
    epend.push(
      <g key={i}>
        <rect x={x} y={106} width={11} height={14} rx={2} fill="#e7a3c2" />
        <ellipse cx={x + 5.5} cy={115} rx={3.4} ry={2.6} fill={HE.nucleus} />
      </g>,
    )
  }
  return (
    <Frame w={520} h={300} title="Ventriculitis (ependymitis) in neonatal meningitis">
      <SlideBg w={520} h={300} seed={72} rx={14} />
      <rect x={0} y={0} width={520} height={104} fill="#fdf3f7" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${g.between(0, 480)} ${g.between(10, 95)} q 20 6 40 -2`} stroke="#f3a6c6" strokeWidth={1.8} fill="none" />
      ))}
      {pus}
      {epend}
      <path d="M250 104 q 30 18 60 4 t 60 6 t 60 -4 t 60 8 L 520 132 L 250 132 Z" fill="#f2b8cf" />
      {sub}
      <rect x={0} y={200} width={520} height={100} fill="#f9e3ec" />
      {[30, 90, 170, 260, 340, 430].map((x, i) => (
        <Macrophage key={i} x={x} y={238 + (i % 2) * 22} s={0.65} />
      ))}
      <Label x={14} y={30} size={12} weight={700}>
        Ventricle: pus and fibrin
      </Label>
      <Label x={14} y={142} size={10.5} to={[60, 120]}>
        Intact ependyma
      </Label>
      <Label x={300} y={98} size={10.5} to={[300, 116]}>
        Denuded ependyma, adherent exudate
      </Label>
      <Label x={330} y={212} size={10.5}>
        Subependymal inflammation
      </Label>
      <Label x={14} y={288} size={10.5}>
        Periventricular white matter: edema, macrophages, necrosis
      </Label>
    </Frame>
  )
}

/* ---------------------------------------------------------- cerebral malaria */
export function MalariaCapillary() {
  const g = seeded(81)
  const prbc: ReactNode[] = []
  for (let i = 0; i < 26; i++) {
    const x = 24 + i * 10.6
    const y = 92 + g.between(-5, 5)
    prbc.push(
      <g key={i}>
        <RBC x={x} y={y} s={1} />
        <circle cx={x + g.between(-1.2, 1.2)} cy={y + g.between(-1.2, 1.2)} r={1.15} fill={HE.pigment} />
      </g>,
    )
  }
  const ring: ReactNode[] = []
  for (let i = 0; i < 46; i++) {
    const a = g.between(0, Math.PI * 2)
    const rr = g.between(30, 44)
    ring.push(<RBC key={i} x={452 + Math.cos(a) * rr} y={104 + Math.sin(a) * rr} s={0.8} rot={g.between(0, 90)} />)
  }
  return (
    <Frame w={600} h={270} title="Cerebral malaria: sequestration, hemozoin and ring hemorrhage">
      <SlideBg w={600} h={270} seed={82} rx={14} />
      <rect x={14} y={76} width={290} height={32} rx={16} fill="#e7a2bf" />
      <rect x={17} y={79} width={284} height={26} rx={13} fill="#fbe9f0" />
      {prbc}
      <circle cx={452} cy={104} r={26} fill="#f2c7d7" />
      <circle cx={452} cy={104} r={8} fill="#e07aa3" />
      {ring}
      <g>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return <ellipse key={i} cx={250 + Math.cos(a) * 14} cy={200 + Math.sin(a) * 11} rx={4} ry={1.6} fill={HE.nucleus} transform={`rotate(${(a * 180) / Math.PI} ${250 + Math.cos(a) * 14} ${200 + Math.sin(a) * 11})`} />
        })}
        <circle cx={250} cy={200} r={6} fill="#f2c7d7" />
      </g>
      <g transform="translate(470 196)">
        <circle r={30} fill="#e9ecf8" stroke="#0f172a" strokeOpacity={0.15} />
        <circle cx={-8} cy={-6} r={9} fill="#f3b3c4" />
        <circle cx={-8} cy={-6} r={4.5} fill="none" stroke="#4f63c9" strokeWidth={1.5} />
        <circle cx={-4.6} cy={-8.4} r={1.4} fill="#c2185b" />
        <circle cx={10} cy={8} r={9} fill="#f3b3c4" />
        <circle cx={10} cy={8} r={4.2} fill="none" stroke="#4f63c9" strokeWidth={1.5} />
        <circle cx={13} cy={6} r={1.3} fill="#c2185b" />
      </g>
      <Label x={18} y={60} size={11} weight={700}>
        Capillary packed with parasitized RBCs (brown-black hemozoin)
      </Label>
      <Label x={392} y={40} size={10.5}>
        Ring hemorrhage
      </Label>
      <Label x={140} y={246} size={10.5} to={[238, 204]}>
        Dürck granuloma (glial reaction)
      </Label>
      <Label x={426} y={256} size={9.5}>
        Ring forms (Giemsa)
      </Label>
    </Frame>
  )
}

/* ------------------------------------------------------------- toxoplasma */
function Tachy({ x, y, rot, s = 1, fill = '#5a3a8f' }: { x: number; y: number; rot: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-7 0 C-5 -4.5 5 -4.5 7 0 C4 -1.5 -4 -1.5 -7 0 Z" fill={fill} />
      <circle cx={0} cy={-1.4} r={1.1} fill="#2a174c" />
    </g>
  )
}

export function ToxoForms() {
  const g = seeded(91)
  const free: ReactNode[] = []
  for (let i = 0; i < 16; i++) free.push(<Tachy key={i} x={g.between(40, 260)} y={g.between(120, 215)} rot={g.between(0, 180)} s={1.3} />)
  const brady: ReactNode[] = []
  for (let i = 0; i < 70; i++) {
    const a = g.between(0, Math.PI * 2)
    const rr = Math.sqrt(g.r()) * 40
    brady.push(<ellipse key={i} cx={450 + Math.cos(a) * rr} cy={128 + Math.sin(a) * rr} rx={2.6} ry={1.5} fill="#4b2c7d" transform={`rotate(${g.between(0, 180)} ${450 + Math.cos(a) * rr} ${128 + Math.sin(a) * rr})`} />)
  }
  return (
    <Frame w={600} h={270} title="Toxoplasma gondii: tachyzoites and a tissue cyst">
      <SlideBg w={600} h={270} seed={92} rx={14} />
      <rect x={0} y={150} width={300} height={120} fill={HE.necrosis} opacity={0.75} />
      {free}
      <ellipse cx={150} cy={70} rx={36} ry={28} fill={HE.cytoplasm} />
      {Array.from({ length: 9 }, (_, i) => (
        <Tachy key={i} x={136 + (i % 3) * 12} y={60 + Math.floor(i / 3) * 10} rot={i * 25} s={1.1} />
      ))}
      <Neuron x={310} y={214} s={0.75} />
      <circle cx={450} cy={128} r={44} fill="#f6d9e6" stroke="#5a3a8f" strokeWidth={1.6} />
      {brady}
      <ScaleBar x={500} y={240} px={18} label="10 µm" />
      <Label x={16} y={30} size={11} weight={700}>
        Tachyzoites (4–8 × 2–3 µm crescents)
      </Label>
      <Label x={196} y={66} size={10} to={[180, 70]}>
        intracellular cluster
      </Label>
      <Label x={16} y={250} size={10.5}>
        at the edge of necrosis
      </Label>
      <Label x={360} y={40} size={11} weight={700}>
        Tissue cyst with bradyzoites
      </Label>
      <Label x={348} y={198} size={10}>
        thin wall; little inflammation
      </Label>
    </Frame>
  )
}

