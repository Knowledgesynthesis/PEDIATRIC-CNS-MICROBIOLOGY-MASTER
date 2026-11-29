import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'mycobacterial',
  objectives: [
    'Explain how tuberculous meningitis (TBM) arises from a Rich focus and why children under 5 are most at risk.',
    'Recognize the basal exudate, arteritis with “TB zone” infarcts, hydrocephalus and tuberculomas — grossly, on imaging and histologically.',
    'Use the uniform research case definition and realistic test sensitivities; never let a negative test exclude TBM.',
    'Build a differential for granulomatous CNS inflammation in children, infectious and non-infectious.',
    'Know when mycobacterial disease signals an inborn error of immunity (BCG disease, NTM).',
  ],
  sections: [
    {
      id: 'pathogenesis',
      title: 'Pathogenesis: the Rich focus',
      blocks: [
        {
          kind: 'p',
          text: 'After primary infection, hematogenous seeding deposits small tuberculous foci in the meninges and subcortical brain. TBM develops most often when such a caseating **Rich focus** ruptures into the subarachnoid space; it is frequently accompanied by miliary tuberculosis. Young age and HIV infection are the strongest risk factors; BCG vaccination protects young children.',
          cite: ['donald2005', 'seddon2019'],
        },
        {
          kind: 'stats',
          items: [
            { value: '>100,000', label: 'new TBM cases per year worldwide; mortality approaches 50% with HIV co-infection', cite: ['wilkinson2017'] },
            { value: '82%', label: 'of 554 children with TBM were younger than 5 years', cite: ['vanwell2009'] },
            { value: '1 in 3,435', label: 'BCG vaccinations prevents one case of childhood TBM (≈29,700 cases averted per birth cohort)', cite: ['trunz2006'] },
            { value: '13% / 19%', label: 'death / severe sequelae at 6 months in children with TBM; stage I disease had normal outcomes', cite: ['vanwell2009'] },
          ],
        },
      ],
    },
    {
      id: 'pathology',
      title: 'Gross and microscopic pathology',
      blocks: [
        { kind: 'figure', figure: 'tbm-base', caption: 'TBM: thick gelatinous basal exudate encasing cranial nerves and vessels; arteritis of perforating arteries with infarcts in the “TB zone”; hydrocephalus.', cite: ['hsieh1992', 'vanwell2009'] },
        {
          kind: 'table',
          caption: 'Lesions and their consequences',
          head: ['Lesion', 'Histology', 'Consequence'],
          rows: [
            ['Basal exudate', 'Gelatinous to caseous exudate of lymphocytes, macrophages, epithelioid histiocytes and fibrin; granulomas often poorly formed in young children', 'Cranial neuropathies (VI, III, VII), communicating hydrocephalus'],
            ['Arteritis', 'Adventitial inflammation, intimal proliferation, fibrinoid necrosis and thrombosis of vessels crossing the exudate', 'Infarcts — 75% in the caudate, anterior thalamus and internal capsule (medial lenticulostriate/thalamoperforating territory)'],
            ['Border-zone encephalitis', 'Inflammation and edema of brain beneath the exudate', 'Altered consciousness, seizures'],
            ['Hydrocephalus', 'Basal cistern block (communicating) or outflow obstruction', 'Seen on CT in 82% of children; periventricular lucency in 57%'],
            ['Tuberculoma', 'Caseous center, epithelioid histiocytes, Langhans giant cells, lymphocytes, fibrous capsule; few bacilli', 'Mass lesion, ring enhancement — mimics abscess or tumor'],
            ['Spinal disease', 'Arachnoiditis, vertebral osteomyelitis (Pott disease)', 'Radiculomyelopathy, cord compression'],
          ],
          cite: ['hsieh1992', 'vanwell2009', 'wilkinson2017'],
        },
        { kind: 'figure', figure: 'granuloma', caption: 'Caseating granuloma: central caseous necrosis, palisading epithelioid histiocytes, Langhans giant cells and a lymphocyte cuff. Acid-fast bacilli are usually scarce.', cite: ['wilkinson2017'] },
      ],
    },
    {
      id: 'diagnosis',
      title: 'Diagnosis — and the limits of every test',
      blocks: [
        {
          kind: 'p',
          text: 'Untreated TBM is uniformly fatal, and outcome depends on stage at treatment, so diagnosis is clinical-plus-laboratory. The **uniform research case definition** scores clinical features, CSF, imaging and evidence of TB elsewhere into definite, probable and possible TBM; “definite” requires acid-fast bacilli, culture, a positive nucleic acid test or compatible histology with organisms.',
          cite: ['marais2010', 'seddon2019'],
        },
        {
          kind: 'table',
          caption: 'Supporting findings',
          head: ['Domain', 'Findings'],
          rows: [
            ['Clinical', 'Symptoms >5 days, weight loss, household TB contact, altered consciousness, cranial nerve palsy, focal deficit'],
            ['CSF', 'Clear, lymphocytic (neutrophils early), protein high, glucose low (CSF:serum <0.5)'],
            ['Imaging', 'Basal meningeal enhancement (75%), hydrocephalus (82%), infarcts (32%), tuberculomas'],
            ['Elsewhere', 'Chest radiograph changes, miliary pattern, positive tuberculin skin test or IGRA'],
          ],
          cite: ['marais2010', 'vanwell2009'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Negative tests do not exclude TBM',
          text: '{{Xpert MTB/RIF Ultra}} detected only 47% of definite/probable/possible TBM (Xpert 40%) despite 100% specificity; smear and culture are less sensitive still and slow. Send large CSF volumes, repeat sampling, look for TB elsewhere — and treat on clinical grounds when the picture fits.',
          cite: ['donovan2020', 'wilkinson2017'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Finding bacilli in tissue',
          text: 'Search caseous edges with Ziehl–Neelsen or auramine–rhodamine on several blocks; bacilli are often absent in children with intact immunity. PCR on fresh or formalin-fixed tissue (IS6110) helps when stains are negative. Avoid frozen sections of suspected TB — cryostat aerosols are a biohazard.',
          cite: ['woods1996', 'eyzaguirre2008'],
        },
      ],
    },
    {
      id: 'ddx',
      title: 'Granulomatous CNS disease: the differential',
      blocks: [
        {
          kind: 'table',
          caption: 'When you see granulomas in a child’s CNS',
          head: ['Cause', 'Clues', 'Confirm with'],
          rows: [
            ['*M. tuberculosis*', 'Basal meningitis, caseation, {{TB zone}} infarcts, young child, exposure', 'AFB stains, {{Xpert Ultra}}, culture, PCR on tissue'],
            ['BCG / nontuberculous mycobacteria', 'Infant with SCID or IL-12/IFN-γ defect; poorly formed granulomas with abundant bacilli', 'AFB stain, culture, species PCR; immunology work-up'],
            ['*Coccidioides*, *Cryptococcus*, *Histoplasma*', 'Endemic exposure, basilar meningitis, eosinophils (Coccidioides)', 'GMS/PAS, mucicarmine, antigen, culture'],
            ['*Balamuthia* / *Acanthamoeba*', 'Necrotizing granulomatous angiitis, skin lesion, trophozoites mistaken for macrophages', 'Reference-lab IIF/IHC, PCR, {{mNGS}}'],
            ['*Treponema*, *Brucella*, *Bartonella*, *Nocardia*', 'Exposure history; suppurative-granulomatous pattern (Nocardia)', 'IHC/silver stains, serology, modified AFB'],
            ['Neurosarcoidosis', 'Rare in children; seizures were the commonest presentation in 29 reported pediatric cases', 'Diagnosis of exclusion — stains and cultures negative'],
            ['Langerhans cell histiocytosis', 'Hypothalamic–pituitary lesion, diabetes insipidus, skull lesions', 'CD1a, langerin, BRAF V600E'],
            ['Familial HLH', 'Fever, cytopenias; lymphohistiocytic, not true granulomas', 'Perforin/genetics, ferritin, sCD25'],
            ['Foreign body / ruptured dermoid', 'Shunt material, keratin', 'Polarized light, keratin flakes'],
          ],
          cite: ['vanwell2009', 'johnson2006', 'cope2019', 'baumann2003', 'horne2008', 'winkelstein2000'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Never call sarcoid first',
          text: 'Non-caseating granulomas in a child’s CNS are infection until proven otherwise: AFB and fungal stains on multiple levels, cultures, and molecular testing before a diagnosis of neurosarcoidosis.',
          cite: ['baumann2003'],
        },
      ],
    },
  ],
  takeaways: [
    'TBM begins when a caseating Rich focus ruptures into the subarachnoid space; 82% of pediatric cases occur before age 5.',
    'The triad on imaging — basal enhancement, hydrocephalus, infarcts — is highly suggestive.',
    'Arteritis of perforating arteries puts infarcts in the “TB zone”: caudate, anterior thalamus, internal capsule.',
    'Xpert Ultra is only ~47% sensitive; negative tests never exclude TBM.',
    'Stage at treatment predicts outcome: stage I children did well; overall 13% died and 19% had severe sequelae.',
    'Granulomas in a child: exclude TB, fungi, amebae and treponemes before sarcoid; BCG/NTM disease suggests an immune defect.',
  ],
  cards: [
    { id: 'tb1', front: 'What is the Rich focus?', back: 'A caseating meningeal or subcortical tuberculous focus whose rupture into the subarachnoid space causes TBM.', cite: ['donald2005'] },
    { id: 'tb2', front: 'Age distribution of pediatric TBM?', back: '82% of children with TBM were younger than 5 years.', cite: ['vanwell2009'] },
    { id: 'tb3', front: 'Where do TBM infarcts occur?', back: '“TB zone”: caudate, anterior thalamus, internal capsule — medial lenticulostriate and thalamoperforating territories (75%).', cite: ['hsieh1992'] },
    { id: 'tb4', front: 'Commonest CT findings in pediatric TBM?', back: 'Hydrocephalus 82%, basal enhancement 75%, periventricular lucency 57%, infarcts 32%.', cite: ['vanwell2009'] },
    { id: 'tb5', front: 'Sensitivity of Xpert Ultra for TBM?', back: '47% (specificity 100%) — negative results do not exclude TBM.', cite: ['donovan2020'] },
    { id: 'tb6', front: 'BCG and childhood TBM?', back: 'BCG prevents childhood TBM: about one case per 3,435 infant vaccinations.', cite: ['trunz2006'] },
    { id: 'tb7', front: 'Tuberculoma histology?', back: 'Caseous center, epithelioid histiocytes, Langhans giant cells, lymphocytes, fibrous capsule; bacilli scarce.', cite: ['wilkinson2017'] },
    { id: 'tb8', front: 'Disseminated BCG in an infant suggests…', back: 'SCID or a Mendelian susceptibility to mycobacterial disease (IL-12/IFN-γ axis).' },
    { id: 'tb9', front: 'Commonest presentation of neurosarcoidosis in children?', back: 'Seizures (unlike adults, where cranial neuropathy dominates).', cite: ['baumann2003'] },
    { id: 'tb10', front: 'Uniform TBM case definition categories?', back: 'Definite, probable and possible TBM, scored from clinical, CSF, imaging and extraneural evidence.', cite: ['marais2010'] },
    { id: 'tb11', front: 'Six-month outcome of pediatric TBM (Western Cape)?', back: 'Normal 16%, mild sequelae 52%, severe sequelae 19%, death 13%.', cite: ['vanwell2009'] },
  ],
}

export default content
