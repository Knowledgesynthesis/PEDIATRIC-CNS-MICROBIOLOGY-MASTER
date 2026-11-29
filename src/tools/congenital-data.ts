export type AgentId = 'cmv' | 'toxo' | 'zika' | 'rubella' | 'lcmv' | 'vzv' | 'hsv' | 'syphilis' | 'pseudo'

export interface Agent {
  id: AgentId
  name: string
  tissue: string
  tests: string[]
}

export type FindingGroup = 'Brain imaging' | 'Eye' | 'Hearing & heart' | 'Skin & skeleton' | 'Blood, liver & CSF' | 'Exposure & family history'

export interface Finding {
  id: string
  label: string
  group: FindingGroup
  /** 1 = compatible, 2 = typical, 3 = characteristic. */
  w: Partial<Record<AgentId, 1 | 2 | 3>>
  note?: string
}

export const AGENTS: Agent[] = [
  {
    id: 'cmv',
    name: 'Cytomegalovirus',
    tissue: 'Owl-eye cytomegalic cells in ependyma, germinal matrix, neurons and endothelium; necrotizing ventriculoencephalitis; CMV IHC confirms.',
    tests: ['Saliva or urine CMV PCR before 21 days of age; confirm a positive saliva result with urine', 'After 21 days: PCR on the newborn dried blood spot (a negative does not exclude)', 'MRI, auditory brainstem response, eye exam, CBC and liver tests'],
  },
  {
    id: 'toxo',
    name: 'Toxoplasma gondii',
    tissue: 'Necrotizing periaqueductal and periventricular inflammation; tachyzoites at necrotic edges and bradyzoite cysts; Toxoplasma IHC.',
    tests: ['Infant IgG, IgM and IgA at a reference laboratory with paired maternal serology', 'PCR on CSF, blood and urine', 'Dilated eye exam and CT or MRI'],
  },
  {
    id: 'zika',
    name: 'Zika virus',
    tissue: 'Neural progenitor loss, cortical thinning and malformation, calcified neurons, sparse inflammation; Zika IHC/RT-PCR.',
    tests: ['Infant serum and urine Zika RNA NAAT plus serum IgM in the first days of life; CSF if obtained', 'Placenta and cord RT-PCR and IHC', 'Exposure in the Americas since 2024: ask public health about Oropouche testing'],
  },
  {
    id: 'rubella',
    name: 'Rubella virus',
    tissue: 'Mineralizing vasculopathy with perivascular inflammation and white-matter necrosis.',
    tests: ['Infant rubella IgM; RT-PCR on throat or nasal swab and urine (infants shed virus for months — isolate)', 'Echocardiogram, eye and hearing exams'],
  },
  {
    id: 'lcmv',
    name: 'Lymphocytic choriomeningitis virus',
    tissue: 'Periventricular necrosis and calcification, meningoencephalitis; often diagnosed after other TORCH studies are negative.',
    tests: ['LCMV IgM and IgG in infant and maternal serum through a public-health or reference laboratory (PCR is usually negative by birth)'],
  },
  {
    id: 'vzv',
    name: 'Varicella-zoster virus',
    tissue: 'Necrotizing encephalitis, dorsal root ganglionitis and cord involvement that explain the limb and dermatomal lesions.',
    tests: ['Diagnosis rests on maternal varicella before ~20 weeks plus the phenotype', 'Supportive: VZV PCR of tissue or lesions, infant VZV IgG persisting beyond 7 months, zoster in infancy'],
  },
  {
    id: 'hsv',
    name: 'Herpes simplex virus (in utero)',
    tissue: 'Destructive necrosis with Cowdry A inclusions; hydranencephaly in severe cases.',
    tests: ['HSV PCR of vesicle swabs, blood and CSF; surface swabs (conjunctiva, mouth, nasopharynx, rectum)', 'Start acyclovir while results are pending'],
  },
  {
    id: 'syphilis',
    name: 'Treponema pallidum',
    tissue: 'Placenta: necrotizing funisitis, enlarged hypercellular villi, villitis; spirochetes on T. pallidum IHC or Warthin–Starry.',
    tests: ['Infant serum (not cord blood) nontreponemal titer paired with the maternal titer — fourfold or higher than maternal is highly suggestive', 'Darkfield or PCR of lesions; CSF VDRL, cells and protein; long-bone radiographs; CBC and liver tests'],
  },
  {
    id: 'pseudo',
    name: 'Pseudo-TORCH (genetic)',
    tissue: 'Calcifying microangiopathy and leukodystrophy without organisms; infection studies are negative.',
    tests: ['CSF interferon-α and neopterin; blood interferon-stimulated gene signature', 'Gene panel or exome: AGS genes, OCLN, USP18; RNASET2 when the MRI mimics CMV'],
  },
]

export const agentById = Object.fromEntries(AGENTS.map((a) => [a.id, a])) as Record<AgentId, Agent>

export const FINDINGS: Finding[] = [
  // Brain imaging
  { id: 'microcephaly', label: 'Microcephaly', group: 'Brain imaging', w: { cmv: 2, toxo: 1, zika: 3, rubella: 1, lcmv: 2, vzv: 2, hsv: 2, pseudo: 2 } },
  { id: 'skull', label: 'Collapsed skull, overlapping sutures, redundant scalp', group: 'Brain imaging', w: { zika: 3 }, note: 'One of five features distinctive of congenital Zika syndrome.' },
  { id: 'calc-pv', label: 'Periventricular calcification', group: 'Brain imaging', w: { cmv: 3, lcmv: 3, toxo: 1, zika: 1, rubella: 1, vzv: 1, hsv: 1, pseudo: 1 } },
  { id: 'calc-diffuse', label: 'Scattered parenchymal calcification', group: 'Brain imaging', w: { toxo: 3, cmv: 1, zika: 1, rubella: 1, hsv: 1, vzv: 1, pseudo: 1 } },
  { id: 'calc-subcortical', label: 'Calcification at the cortical–subcortical junction', group: 'Brain imaging', w: { zika: 3, cmv: 1 } },
  { id: 'calc-bg', label: 'Basal ganglia and thalamic calcification', group: 'Brain imaging', w: { pseudo: 3, toxo: 2, cmv: 1, zika: 1 } },
  { id: 'calc-band', label: 'Continuous band of cortical calcification', group: 'Brain imaging', w: { pseudo: 3 }, note: 'Band-like calcification with polymicrogyria — OCLN.' },
  { id: 'hydro', label: 'Obstructive hydrocephalus', group: 'Brain imaging', w: { toxo: 3, lcmv: 3, cmv: 1, syphilis: 1 } },
  { id: 'vmegaly', label: 'Ventriculomegaly from tissue loss', group: 'Brain imaging', w: { zika: 3, cmv: 2, lcmv: 1, vzv: 1, rubella: 1, hsv: 1, pseudo: 1 } },
  { id: 'malformation', label: 'Polymicrogyria, lissencephaly or pachygyria', group: 'Brain imaging', w: { cmv: 3, zika: 3, lcmv: 2, vzv: 1, hsv: 1, pseudo: 2 } },
  { id: 'temporal', label: 'Anterior temporal cysts with white-matter change', group: 'Brain imaging', w: { cmv: 3, pseudo: 2 }, note: 'RNASET2 deficiency produces the same MRI picture.' },
  { id: 'cerebellum', label: 'Cerebellar hypoplasia', group: 'Brain imaging', w: { cmv: 2, zika: 2, lcmv: 1, vzv: 1, pseudo: 1 } },
  { id: 'destruction', label: 'Encephalomalacia, porencephaly or hydranencephaly', group: 'Brain imaging', w: { hsv: 3, vzv: 2, toxo: 2, cmv: 1, zika: 1, lcmv: 1 } },
  { id: 'lsv', label: 'Lenticulostriate vasculopathy', group: 'Brain imaging', w: { cmv: 1, rubella: 1, toxo: 1, syphilis: 1, hsv: 1 }, note: 'Nonspecific: also trisomies, hypoxia–ischemia, drug exposure.' },
  // Eye
  { id: 'chorio', label: 'Chorioretinitis or chorioretinal scars', group: 'Eye', w: { toxo: 3, lcmv: 3, cmv: 2, zika: 2, vzv: 2, hsv: 2, syphilis: 1 } },
  { id: 'macula', label: 'Macular pigment mottling or chorioretinal atrophy', group: 'Eye', w: { zika: 3, toxo: 1, cmv: 1, lcmv: 1 } },
  { id: 'cataract', label: 'Cataract', group: 'Eye', w: { rubella: 3, vzv: 2, hsv: 1 } },
  { id: 'saltpepper', label: '“Salt-and-pepper” retinopathy', group: 'Eye', w: { rubella: 3, syphilis: 2 } },
  { id: 'microphthalmia', label: 'Microphthalmia', group: 'Eye', w: { rubella: 2, vzv: 2, toxo: 1, hsv: 1, lcmv: 1, zika: 1, cmv: 1 } },
  // Hearing & heart
  { id: 'snhl', label: 'Sensorineural hearing loss', group: 'Hearing & heart', w: { cmv: 3, rubella: 3, toxo: 1, zika: 1, syphilis: 1 } },
  { id: 'chd', label: 'Patent ductus or peripheral pulmonary stenosis', group: 'Hearing & heart', w: { rubella: 3 } },
  // Skin & skeleton
  { id: 'scars', label: 'Dermatomal cicatricial skin scars', group: 'Skin & skeleton', w: { vzv: 3, hsv: 1 } },
  { id: 'limb', label: 'Limb hypoplasia', group: 'Skin & skeleton', w: { vzv: 3 } },
  { id: 'vesicles', label: 'Vesicles or erosions present at birth', group: 'Skin & skeleton', w: { hsv: 3, vzv: 1 } },
  { id: 'arthrogryposis', label: 'Arthrogryposis or clubfoot', group: 'Skin & skeleton', w: { zika: 3, vzv: 1 } },
  { id: 'petechiae', label: 'Petechiae or blueberry-muffin rash', group: 'Skin & skeleton', w: { cmv: 3, rubella: 3, toxo: 1, syphilis: 1, pseudo: 1 } },
  { id: 'syphrash', label: 'Snuffles or desquamating palmar–plantar rash', group: 'Skin & skeleton', w: { syphilis: 3 } },
  { id: 'bones', label: 'Osteochondritis, periostitis or metaphyseal lucencies', group: 'Skin & skeleton', w: { syphilis: 3, rubella: 2 } },
  { id: 'chilblains', label: 'Chilblains on fingers, toes or ears', group: 'Skin & skeleton', w: { pseudo: 3 } },
  // Blood, liver & CSF
  { id: 'hsm', label: 'Hepatosplenomegaly or cholestatic jaundice', group: 'Blood, liver & CSF', w: { syphilis: 3, cmv: 2, toxo: 2, rubella: 2, pseudo: 2, hsv: 1 } },
  { id: 'plt', label: 'Thrombocytopenia', group: 'Blood, liver & CSF', w: { cmv: 3, rubella: 2, syphilis: 2, pseudo: 2, toxo: 1, hsv: 1 } },
  { id: 'hydrops', label: 'Nonimmune hydrops', group: 'Blood, liver & CSF', w: { syphilis: 2, cmv: 1, toxo: 1 }, note: 'Parvovirus B19 is the classic infectious cause; brain injury is uncommon.' },
  { id: 'iugr', label: 'Fetal growth restriction', group: 'Blood, liver & CSF', w: { cmv: 2, rubella: 2, zika: 1, toxo: 1, syphilis: 1, vzv: 1, pseudo: 1 } },
  { id: 'ifn', label: 'CSF lymphocytosis with raised interferon-α, infection studies negative', group: 'Blood, liver & CSF', w: { pseudo: 3 } },
  // Exposure & family history
  { id: 'rodents', label: 'Maternal contact with house mice or pet rodents', group: 'Exposure & family history', w: { lcmv: 3 } },
  { id: 'travel', label: 'Maternal residence or travel in a Zika area', group: 'Exposure & family history', w: { zika: 3 } },
  { id: 'matvzv', label: 'Maternal varicella before 20 weeks', group: 'Exposure & family history', w: { vzv: 3 } },
  { id: 'matrash', label: 'Maternal fever and maculopapular rash, unvaccinated', group: 'Exposure & family history', w: { rubella: 3, zika: 2, syphilis: 1 } },
  { id: 'meat', label: 'Undercooked meat, soil or cat-litter exposure', group: 'Exposure & family history', w: { toxo: 2 } },
  { id: 'toddler', label: 'Mother caring for a toddler in group childcare', group: 'Exposure & family history', w: { cmv: 2 } },
  { id: 'hsvmat', label: 'Maternal primary genital herpes in pregnancy', group: 'Exposure & family history', w: { hsv: 2 } },
  { id: 'noanc', label: 'Late or no prenatal care, or maternal reactive syphilis serology', group: 'Exposure & family history', w: { syphilis: 3 } },
  { id: 'family', label: 'Affected sibling, recurrence or consanguinity', group: 'Exposure & family history', w: { pseudo: 3 } },
]

export const findingById = Object.fromEntries(FINDINGS.map((f) => [f.id, f])) as Record<string, Finding>

export const PRESETS: { label: string; ids: string[] }[] = [
  { label: 'Classic cCMV', ids: ['microcephaly', 'calc-pv', 'snhl', 'petechiae', 'plt', 'hsm'] },
  { label: 'Classic toxoplasmosis', ids: ['hydro', 'calc-diffuse', 'chorio', 'meat'] },
  { label: 'Congenital Zika', ids: ['skull', 'calc-subcortical', 'macula', 'arthrogryposis', 'malformation', 'travel'] },
  { label: 'Congenital syphilis', ids: ['hsm', 'syphrash', 'bones', 'plt', 'noanc'] },
  { label: 'Negative TORCH screen', ids: ['microcephaly', 'calc-bg', 'ifn', 'plt', 'hsm', 'family'] },
]

export interface Ranked {
  agent: Agent
  score: number
  matched: Finding[]
  /** Characteristic (weight 3) findings for this agent that were not selected. */
  lookFor: Finding[]
}

export function rankAgents(selected: ReadonlySet<string>): Ranked[] {
  return AGENTS.map((agent) => {
    const matched = FINDINGS.filter((f) => selected.has(f.id) && f.w[agent.id])
    const score = matched.reduce((s, f) => s + (f.w[agent.id] ?? 0), 0)
    const lookFor = FINDINGS.filter((f) => !selected.has(f.id) && f.w[agent.id] === 3)
    return { agent, score, matched, lookFor }
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.matched.length - a.matched.length)
}
