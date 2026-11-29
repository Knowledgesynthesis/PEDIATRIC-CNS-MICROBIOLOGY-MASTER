/** Pure CSF interpretation logic (kept separate from UI so it is unit-tested). */

export type AgeBand = 'neo' | 'infant' | 'older'
export type GramResult = 'not-done' | 'negative' | 'gpc' | 'gnd' | 'gnr' | 'gpr' | 'yeast'

export interface CsfInput {
  age: AgeBand
  wbc: number | null
  neutPct: number | null
  lymphPct: number | null
  eosPct: number | null
  rbc: number | null
  protein: number | null // mg/dL
  glucose: number | null // mg/dL
  serumGlucose: number | null // mg/dL
  lactate: number | null // mmol/L
  gram: GramResult
  bloodAnc: number | null
  seizure: boolean
  antibiotics: boolean
  critical: boolean
  shuntOrSurgery: boolean
  immunocompromised: boolean
}

export interface Limits {
  wbc: number
  protein: number
  glucoseMin: number
  label: string
}

/** Thomson 2018 (≤60 days); adult-type values after 2 months. */
export const LIMITS: Record<AgeBand, Limits> = {
  neo: { wbc: 15, protein: 127, glucoseMin: 25, label: '≤28 days' },
  infant: { wbc: 9, protein: 99, glucoseMin: 27, label: '29–60 days' },
  older: { wbc: 5, protein: 45, glucoseMin: 40, label: '>2 months' },
}

export const LACTATE_CUTOFF = 3.9 // mmol/L ≈ 35 mg/dL (Sakushima 2011)

export type Status = 'normal' | 'high' | 'low' | 'na'
export interface Flag {
  param: string
  value: string
  limit: string
  status: Status
}

export type PatternId = 'bacterial' | 'viral' | 'tbfungal' | 'eosinophilic' | 'albuminocytologic' | 'normal' | 'indeterminate'
export interface Pattern {
  id: PatternId
  label: string
  confidence: 'strong' | 'moderate' | 'possible'
  reasons: string[]
  ddx: string[]
  next: string[]
}

export interface BmsItem {
  label: string
  points: number
  met: boolean | null
}
export interface BmsResult {
  applicable: boolean
  reason?: string
  items: BmsItem[]
  score: number | null
  complete: boolean
}

export interface CsfResult {
  flags: Flag[]
  anc: number | null
  eosAbs: number | null
  ratio: number | null
  pleocytosis: boolean | null
  patterns: Pattern[]
  bms: BmsResult
  cautions: string[]
}

const fmt = (n: number, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d })
const has = (v: number | null): v is number => v !== null && Number.isFinite(v)

export const GRAM_LABEL: Record<GramResult, string> = {
  'not-done': 'Not done',
  negative: 'No organisms seen',
  gpc: 'Gram-positive cocci',
  gnd: 'Gram-negative diplococci',
  gnr: 'Gram-negative rods',
  gpr: 'Gram-positive rods',
  yeast: 'Yeast',
}

const GRAM_DDX: Partial<Record<GramResult, string>> = {
  gpc: 'Gram-positive cocci: S. pneumoniae (lancet pairs), GBS (chains) — report morphology, not species',
  gnd: 'Gram-negative diplococci: N. meningitidis',
  gnr: 'Gram-negative rods: E. coli (neonate), Citrobacter, Cronobacter, Klebsiella; H. influenzae if coccobacillary',
  gpr: 'Gram-positive rods: Listeria (do not dismiss as diphtheroids)',
  yeast: 'Yeast: Candida (neonate, line), Cryptococcus (immunocompromised) — send CrAg',
}

export function interpretCsf(i: CsfInput): CsfResult {
  const L = LIMITS[i.age]
  const flags: Flag[] = []
  const cautions: string[] = []

  const anc = has(i.wbc) && has(i.neutPct) ? (i.wbc * i.neutPct) / 100 : null
  const eosAbs = has(i.wbc) && has(i.eosPct) ? (i.wbc * i.eosPct) / 100 : null
  const ratio = has(i.glucose) && has(i.serumGlucose) && i.serumGlucose > 0 ? i.glucose / i.serumGlucose : null

  const pleocytosis = has(i.wbc) ? i.wbc > L.wbc : null
  flags.push({ param: 'WBC', value: has(i.wbc) ? `${fmt(i.wbc)} /µL` : '—', limit: `≤${L.wbc} /µL`, status: has(i.wbc) ? (pleocytosis ? 'high' : 'normal') : 'na' })

  const proteinHigh = has(i.protein) ? i.protein > L.protein : null
  flags.push({ param: 'Protein', value: has(i.protein) ? `${fmt(i.protein)} mg/dL` : '—', limit: `≤${L.protein} mg/dL`, status: has(i.protein) ? (proteinHigh ? 'high' : 'normal') : 'na' })

  const glucoseLow = has(i.glucose) ? i.glucose < L.glucoseMin : null
  flags.push({ param: 'Glucose', value: has(i.glucose) ? `${fmt(i.glucose)} mg/dL` : '—', limit: `≥${L.glucoseMin} mg/dL`, status: has(i.glucose) ? (glucoseLow ? 'low' : 'normal') : 'na' })

  // Neonatal blood glucose fluctuates, so a slightly lower ratio is tolerated before 2 months.
  const ratioMin = i.age === 'older' ? 0.6 : 0.5
  const ratioLow = ratio !== null ? ratio < ratioMin : null
  flags.push({ param: 'CSF:serum glucose', value: ratio !== null ? fmt(ratio, 2) : '—', limit: `≥${ratioMin} (<0.4 strongly abnormal)`, status: ratio === null ? 'na' : ratioLow ? 'low' : 'normal' })

  if (has(i.lactate)) flags.push({ param: 'Lactate', value: `${fmt(i.lactate, 1)} mmol/L`, limit: `<${LACTATE_CUTOFF} mmol/L`, status: i.lactate >= LACTATE_CUTOFF ? 'high' : 'normal' })
  if (anc !== null) flags.push({ param: 'CSF neutrophils', value: `${fmt(anc)} /µL`, limit: i.age === 'older' ? '≈0 /µL' : 'few', status: anc >= 10 ? 'high' : 'normal' })
  if (eosAbs !== null && i.eosPct !== null)
    flags.push({ param: 'CSF eosinophils', value: `${fmt(eosAbs)} /µL (${fmt(i.eosPct)}%)`, limit: '<10 /µL and <10%', status: eosAbs >= 10 || i.eosPct >= 10 ? 'high' : 'normal' })

  const veryLowGlucose = (ratio !== null && ratio < 0.4) || (has(i.glucose) && i.glucose < (i.age === 'older' ? 30 : 20))
  const lowGlucose = veryLowGlucose || Boolean(glucoseLow) || (ratio !== null && ratio < 0.5)
  const neutrophilic = has(i.neutPct) && i.neutPct >= 50
  const lymphocytic = has(i.lymphPct) && i.lymphPct >= 50
  const eosinophilic = (eosAbs !== null && eosAbs >= 10) || (has(i.eosPct) && i.eosPct >= 10)
  const lactateHigh = has(i.lactate) && i.lactate >= LACTATE_CUTOFF
  const organisms = !['not-done', 'negative'].includes(i.gram)
  const veryHighProtein = has(i.protein) && i.protein > 100

  const patterns: Pattern[] = []

  if (organisms || (pleocytosis && neutrophilic)) {
    const reasons: string[] = []
    let points = 0
    if (organisms) {
      reasons.push(`Gram stain: ${GRAM_LABEL[i.gram]}`)
      points += 3
    }
    if (pleocytosis && neutrophilic) reasons.push(`Neutrophilic pleocytosis${anc !== null ? ` (ANC ${fmt(anc)}/µL)` : ''}`)
    if (has(i.wbc) && i.wbc >= 1000) {
      reasons.push('WBC ≥1,000/µL')
      points += 1
    }
    if (veryLowGlucose) {
      reasons.push('Glucose ratio <0.4 or very low glucose')
      points += 2
    }
    if (lactateHigh) {
      reasons.push(`Lactate ≥${LACTATE_CUTOFF} mmol/L`)
      points += 2
    }
    if (veryHighProtein) {
      reasons.push('Protein >100 mg/dL')
      points += 1
    }
    const ddx = [
      'Bacterial meningitis',
      ...(GRAM_DDX[i.gram] ? [GRAM_DDX[i.gram] as string] : []),
      ...(!organisms ? ['Gram-negative stain: partially treated meningitis, primary amebic meningoencephalitis (freshwater exposure — wet mount fresh CSF), parameningeal abscess/empyema, early viral or TB meningitis, chemical meningitis'] : []),
    ]
    patterns.push({
      id: 'bacterial',
      label: 'Bacterial-type pattern',
      confidence: points >= 4 ? 'strong' : points >= 2 ? 'moderate' : 'possible',
      reasons,
      ddx,
      next: ['Culture (before antibiotics if safe) and blood cultures', 'Multiplex PCR panel; CSF lactate', i.gram === 'negative' && neutrophilic ? 'Wet mount of fresh warm CSF for amebae if freshwater exposure' : 'Keep a frozen aliquot for PCR/16S'],
    })
  }

  if (pleocytosis && lymphocytic && !eosinophilic) {
    if (lowGlucose && (veryHighProtein || proteinHigh)) {
      patterns.push({
        id: 'tbfungal',
        label: 'Chronic lymphocytic pattern with low glucose',
        confidence: veryLowGlucose && veryHighProtein ? 'strong' : 'moderate',
        reasons: ['Lymphocytic pleocytosis', 'Low glucose', 'High protein'],
        ddx: ['Tuberculous meningitis (children <5, contacts)', 'Cryptococcal or coccidioidal meningitis', '*Listeria* or partially treated bacterial meningitis', 'Neoplastic (leukemic) meningitis', 'Mumps/LCMV can lower glucose'],
        next: ['AFB smear, culture and Xpert MTB/RIF Ultra on large volumes (a negative does not exclude TBM)', 'Cryptococcal antigen (lateral flow)', 'Fungal culture; coccidioidal serology if exposure', 'Cytology/flow cytometry; brain MRI for basal enhancement'],
      })
    } else {
      patterns.push({
        id: 'viral',
        label: 'Aseptic (viral-type) pattern',
        confidence: !lowGlucose && !lactateHigh ? (proteinHigh && has(i.protein) && i.protein > 100 ? 'moderate' : 'strong') : 'possible',
        reasons: ['Lymphocytic pleocytosis', lowGlucose ? 'Glucose not normal — keep TB/fungal in mind' : 'Normal glucose', lactateHigh ? 'Lactate raised — atypical for viral' : 'Lactate not raised'],
        ddx: ['Enterovirus (summer–autumn)', 'HSV (repeat an early negative PCR)', 'Arboviruses (La Crosse, West Nile) by season and place', 'Partially treated bacterial meningitis, *Listeria*, Lyme, syphilis', 'Autoimmune encephalitis if encephalopathic'],
        next: ['Enterovirus and HSV PCR; parechovirus PCR under 3 months', 'Arboviral IgM by exposure', 'Consider neuronal antibody testing if encephalitis'],
      })
    }
  }

  if (eosinophilic) {
    patterns.push({
      id: 'eosinophilic',
      label: 'Eosinophilic meningitis',
      confidence: 'strong',
      reasons: ['≥10 eosinophils/µL or ≥10% of leukocytes'],
      ddx: ['*Angiostrongylus cantonensis* (snails/slugs, produce)', '*Baylisascaris* (toddler, raccoon exposure)', '*Gnathostoma*, neurocysticercosis, schistosomiasis', 'Coccidioidomycosis', 'Shunt/foreign material, drugs, lymphoma'],
      next: ['Exposure and travel history', 'Helminth serology; imaging', 'Blood eosinophil count'],
    })
  }

  if (pleocytosis && !neutrophilic && !lymphocytic && !eosinophilic && !organisms) {
    patterns.push({
      id: 'indeterminate',
      label: 'Pleocytosis without a clear predominant cell',
      confidence: 'possible',
      reasons: ['Differential missing or mixed'],
      ddx: ['Early bacterial or viral meningitis', 'Parameningeal focus', 'Traumatic tap with blood leukocytes'],
      next: ['Enter the differential count', 'Repeat LP if clinically indicated'],
    })
  }

  if (pleocytosis === false && proteinHigh) {
    patterns.push({
      id: 'albuminocytologic',
      label: 'High protein without pleocytosis',
      confidence: 'possible',
      reasons: ['Protein above the age limit with a normal cell count'],
      ddx: ['Traumatic tap', 'Guillain–Barré syndrome', 'Spinal block, parameningeal process', 'Early or treated infection'],
      next: ['Check the RBC count and repeat if traumatic', 'Correlate with imaging and neurological examination'],
    })
  }

  if (pleocytosis === false && !proteinHigh && !lowGlucose && !organisms && !eosinophilic) {
    patterns.push({
      id: 'normal',
      label: 'Within age-specific limits',
      confidence: 'moderate',
      reasons: [`WBC ≤${L.wbc}/µL, protein ≤${L.protein} mg/dL for ${L.label}`],
      ddx: ['No meningitis — but a normal CSF does not exclude early bacterial meningitis, neonatal HSV, parechovirus encephalitis or cryptococcosis in advanced HIV'],
      next: i.age === 'older' ? ['Repeat LP if the clinical picture evolves'] : ['HSV PCR (and surface/blood PCR) in neonates with any suspicion', 'Parechovirus and enterovirus PCR in febrile young infants'],
    })
  }

  if (has(i.rbc) && i.rbc >= 500) cautions.push(`Traumatic tap likely (RBC ${fmt(i.rbc)}/µL): “correcting” the WBC for RBCs did not improve accuracy in neonates — interpret the raw count cautiously and repeat if needed.`)
  if (i.antibiotics) cautions.push('Antibiotics before LP: cultures may already be sterile (meningococcus ≤2 h) and lactate loses sensitivity; rely on Gram stain, antigen and PCR.')
  if (i.age !== 'older') cautions.push('Young infant: normal limits are higher, and parechovirus or early HSV can give a near-normal CSF.')
  if (i.immunocompromised) cautions.push('Immunocompromised host: inflammation may be blunted — send cryptococcal antigen and consider Toxoplasma, CMV, JC virus and molds.')
  if (i.shuntOrSurgery) cautions.push('Shunt, drain or recent neurosurgery: pleocytosis may be modest; skin flora (CoNS, C. acnes) can be pathogens — hold anaerobic cultures ~10 days.')

  // Bacterial Meningitis Score (Nigrovic 2002, 2007)
  const items: BmsItem[] = [
    { label: 'Positive CSF Gram stain', points: 2, met: i.gram === 'not-done' ? null : organisms },
    { label: 'CSF ANC ≥1,000/µL', points: 1, met: anc === null ? null : anc >= 1000 },
    { label: 'CSF protein ≥80 mg/dL', points: 1, met: has(i.protein) ? i.protein >= 80 : null },
    { label: 'Blood ANC ≥10,000/µL', points: 1, met: has(i.bloodAnc) ? i.bloodAnc >= 10000 : null },
    { label: 'Seizure at or before presentation', points: 1, met: i.seizure },
  ]
  let reason: string | undefined
  if (i.age !== 'older') reason = 'Not for infants under 2 months (both validation misses were <2 months).'
  else if (i.antibiotics) reason = 'Not validated after antibiotic pretreatment.'
  else if (i.critical) reason = 'Not for critically ill or purpuric children.'
  else if (i.shuntOrSurgery) reason = 'Not for children with a shunt or recent neurosurgery.'
  else if (i.immunocompromised) reason = 'Not for immunocompromised children.'
  else if (!has(i.wbc) || i.wbc < 10) reason = 'Applies only with CSF pleocytosis (WBC ≥10/µL).'
  const applicable = !reason
  const complete = items.every((x) => x.met !== null)
  const score = applicable ? items.reduce((s, x) => s + (x.met ? x.points : 0), 0) : null

  return { flags, anc, eosAbs, ratio, pleocytosis, patterns, bms: { applicable, reason, items, score, complete }, cautions }
}

export const EMPTY_INPUT: CsfInput = {
  age: 'older',
  wbc: null,
  neutPct: null,
  lymphPct: null,
  eosPct: null,
  rbc: null,
  protein: null,
  glucose: null,
  serumGlucose: null,
  lactate: null,
  gram: 'not-done',
  bloodAnc: null,
  seizure: false,
  antibiotics: false,
  critical: false,
  shuntOrSurgery: false,
  immunocompromised: false,
}

export const PRESETS: { id: string; label: string; input: Partial<CsfInput> }[] = [
  { id: 'pneumo', label: 'Pneumococcal meningitis, 2 y', input: { age: 'older', wbc: 2400, neutPct: 90, lymphPct: 8, eosPct: 0, rbc: 20, protein: 240, glucose: 18, serumGlucose: 100, lactate: 8.5, gram: 'gpc', bloodAnc: 18000 } },
  { id: 'entero', label: 'Enteroviral meningitis, 7 y', input: { age: 'older', wbc: 180, neutPct: 22, lymphPct: 75, eosPct: 0, rbc: 5, protein: 52, glucose: 60, serumGlucose: 95, lactate: 2.1, gram: 'negative', bloodAnc: 6000 } },
  { id: 'tbm', label: 'Tuberculous meningitis, 3 y', input: { age: 'older', wbc: 220, neutPct: 20, lymphPct: 80, eosPct: 0, rbc: 10, protein: 260, glucose: 26, serumGlucose: 98, lactate: 4.4, gram: 'negative', bloodAnc: 7000 } },
  { id: 'pam', label: 'After lake swimming, 11 y', input: { age: 'older', wbc: 2400, neutPct: 85, lymphPct: 12, eosPct: 0, rbc: 400, protein: 365, glucose: 23, serumGlucose: 110, gram: 'negative', bloodAnc: 14000 } },
  { id: 'eos', label: 'Ate a garden slug, 4 y', input: { age: 'older', wbc: 350, neutPct: 10, lymphPct: 55, eosPct: 35, rbc: 5, protein: 85, glucose: 52, serumGlucose: 90, gram: 'negative' } },
  { id: 'neo-normal', label: 'Febrile 3-week-old, normal', input: { age: 'neo', wbc: 8, neutPct: 5, lymphPct: 60, eosPct: 0, rbc: 30, protein: 95, glucose: 45, serumGlucose: 80, gram: 'negative' } },
  { id: 'hpev', label: 'Seizing 5-week-old', input: { age: 'infant', wbc: 3, neutPct: 0, lymphPct: 70, eosPct: 0, rbc: 2, protein: 60, glucose: 48, serumGlucose: 85, gram: 'negative' } },
  { id: 'trauma', label: 'Bloody tap, 10-day-old', input: { age: 'neo', wbc: 40, neutPct: 55, lymphPct: 40, eosPct: 0, rbc: 25000, protein: 160, glucose: 40, serumGlucose: 75, gram: 'negative' } },
]
