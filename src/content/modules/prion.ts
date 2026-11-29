import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'prion',
  objectives: [
    'Describe prion biology and the triad of spongiform change, neuronal loss and gliosis without inflammation.',
    'Know which prion diseases have affected young people — variant and iatrogenic CJD — and where surveillance stands.',
    'Use modern diagnostics: RT-QuIC, MRI patterns, PrP immunohistochemistry and lymphoreticular tissue in vCJD.',
    'Build the pediatric differential of spongiform and vacuolar change: mitochondrial, metabolic, hypoxic-ischemic and artifact.',
    'Apply laboratory biosafety for suspected prion tissue, including formic acid treatment.',
  ],
  sections: [
    {
      id: 'biology',
      title: 'Prion biology in one page',
      blocks: [
        {
          kind: 'p',
          text: 'Prion diseases are fatal, transmissible neurodegenerations caused by **misfolded prion protein (PrPSc)** that templates the conversion of normal PrPC. There is no nucleic acid and no immune response, and prions resist formalin, alcohol and standard autoclaving. The polymorphism at **PRNP codon 129** (M/V) shapes susceptibility and phenotype.',
          cite: ['watson2021', 'brown1990'],
        },
        {
          kind: 'table',
          caption: 'Human prion diseases and age',
          head: ['Type', 'Mechanism', 'Who', 'Distinctive features'],
          rows: [
            ['Sporadic CJD', 'Spontaneous misfolding', 'Mostly older adults; very rare in the young', 'Rapid dementia, myoclonus; cortical ribboning on DWI; RT-QuIC positive'],
            ['Genetic prion disease', 'PRNP mutations', 'Variable; some early-onset kindreds', 'Family history; fatal familial insomnia, GSS'],
            ['Variant CJD', 'Bovine spongiform encephalopathy (dietary)', 'Adolescents and young adults — youngest onset age 12', 'Psychiatric onset, painful sensory symptoms; pulvinar sign; florid plaques; PrPSc in tonsil and lymphoid tissue'],
            ['Iatrogenic CJD', 'Cadaveric pituitary growth hormone, dura mater grafts, instruments', 'Often exposed in childhood, disease decades later', '226 growth-hormone and 228 dura-graft cases worldwide'],
          ],
          cite: ['will1996', 'verity2000', 'brown2012', 'hermann2021'],
        },
        {
          kind: 'stats',
          items: [
            { value: '178', label: 'UK variant CJD cases (definite or probable), all deceased; none recent', cite: ['ncjdrsu'] },
            { value: '1 in ~2,000', label: 'UK appendix samples carried abnormal PrP (16 of 32,441) — a possible subclinical carrier pool', cite: ['gill2013'] },
            { value: '12 years', label: 'age at onset of the youngest reported vCJD patient', cite: ['verity2000'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'Why surveillance continues',
          text: 'All clinical vCJD had been methionine-homozygous at codon 129 until a heterozygous (MV) patient was reported; appendix carriers include valine homozygotes. A second wave in other genotypes or through secondary (e.g., blood-borne) transmission remains possible. Separately, cadaveric growth-hormone recipients have developed iatrogenic Alzheimer’s disease from co-transmitted amyloid-β seeds.',
          cite: ['mok2017', 'gill2013', 'watson2021', 'banerjee2024'],
        },
      ],
    },
    {
      id: 'histology',
      title: 'Histology and PrP immunohistochemistry',
      blocks: [
        { kind: 'figure', figure: 'spongiform', caption: 'Spongiform change (small round neuropil vacuoles, neuronal loss, gliosis, no inflammation) and the florid plaque of variant CJD.', cite: ['will1996'] },
        {
          kind: 'table',
          caption: 'Patterns that point to the prion disease type',
          head: ['Finding', 'Meaning'],
          rows: [
            ['Fine spongiform change, synaptic PrP pattern', 'Sporadic CJD (most common subtype)'],
            ['Kuru-type plaques', 'Some sporadic subtypes; GSS (multicentric plaques)'],
            ['**Florid plaques** — amyloid core ringed by vacuoles; abundant small plaques; pulvinar gliosis', 'Variant CJD'],
            ['PrPSc in tonsil, appendix, spleen and lymph nodes', 'Variant CJD (lymphoreticular involvement)'],
            ['Spongiform change with negative PrP immunostaining', 'Not prion disease — look for a mimic (below)'],
          ],
          cite: ['will1996', 'gill2013', 'hermann2021'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Diagnostics that changed practice',
          text: '{{RT-QuIC}} amplifies {{PrPSc}} seeding activity from CSF; the first CSF study detected >80% of cases with 100% specificity, and RT-QuIC is now built into updated sporadic CJD criteria alongside MRI, EEG and CSF 14-3-3/tau. Tissue diagnosis needs PrP immunohistochemistry after pretreatment, done in a reference laboratory.',
          cite: ['atarashi2011', 'hermann2021'],
        },
      ],
    },
    {
      id: 'mimics',
      title: 'Spongiform change in a child is rarely a prion',
      blocks: [
        {
          kind: 'table',
          caption: 'Pediatric spongiform and vacuolar mimics',
          head: ['Cause', 'Where', 'Clues'],
          rows: [
            ['{{Leigh syndrome}} (mitochondrial)', 'Bilateral symmetric basal ganglia, brainstem, periaqueductal gray', 'Spongiform necrosis with capillary proliferation and relatively preserved neurons; lactate; >75 genes'],
            ['Canavan disease', 'Subcortical white matter (U-fibers)', 'Spongy myelin degeneration, macrocephaly, very high NAA; ASPA mutations'],
            ['Other leukodystrophies and aminoacidopathies', 'White matter', 'Maple syrup urine disease, untreated PKU, nonketotic hyperglycinemia, urea-cycle defects'],
            ['Hypoxic-ischemic injury', 'Cortex (laminar), hippocampus, basal ganglia', '“Status spongiosus” with neuronal loss and gliosis in a vascular/watershed pattern'],
            ['Edema', 'Diffuse', 'Pale, rarefied neuropil without neuronal loss'],
            ['Artifact', 'Anywhere', 'Delayed fixation, freezing, postmortem gas-forming bacteria (“Swiss cheese”), retraction around cells'],
          ],
          cite: ['lake2016', 'hoshino2014'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Report vacuoles without over-calling',
          text: 'Describe “spongiform change” only for small round vacuoles in gray-matter neuropil with neuronal loss and gliosis. If a child’s biopsy shows vacuolation, think mitochondrial and metabolic disease first — and if prion disease is genuinely possible, stop and notify the laboratory before further processing.',
          cite: ['lake2016'],
        },
      ],
    },
    {
      id: 'biosafety',
      title: 'Biosafety in the laboratory',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Flag the case before the specimen arrives', text: 'Suspected CJD changes handling: dedicated or disposable instruments, minimal processing, no frozen sections, and labelled waste.' },
            { title: 'Formalin is not enough', text: 'Formalin-fixed prion tissue remains infectious, and standard autoclaving does not inactivate prions.' },
            { title: 'Formic acid step', text: 'One hour of formic acid treatment after formalin fixation almost completely eliminated infectivity while preserving histology.' },
            { title: 'Follow TSE decontamination guidance', text: 'Use institutional and WHO prion infection-control protocols for instruments, surfaces and waste.' },
            { title: 'Refer', text: 'Send material to the national prion reference service for PrP immunohistochemistry, Western blot typing and PRNP sequencing.' },
          ],
          cite: ['brown1990', 'watson2021'],
        },
      ],
    },
  ],
  takeaways: [
    'Prion diseases: spongiform change, neuronal loss and gliosis — no inflammation.',
    'Young people: variant CJD (youngest onset 12) and iatrogenic CJD after childhood growth-hormone treatment.',
    'Florid plaques and lymphoreticular PrPSc define variant CJD; RT-QuIC transformed sporadic CJD diagnosis.',
    '178 UK vCJD cases, but ~1 in 2,000 appendices carry abnormal PrP — surveillance continues.',
    'In a child, vacuolation is usually mitochondrial (Leigh), metabolic (Canavan), hypoxic-ischemic or artifact.',
    'Formalin does not inactivate prions; a formic acid step does — flag suspected cases before processing.',
  ],
  cards: [
    { id: 'pri1', front: 'Triad of prion histopathology?', back: 'Spongiform change, neuronal loss and gliosis — without inflammation.', cite: ['will1996'] },
    { id: 'pri2', front: 'Hallmark plaque of variant CJD?', back: 'Florid plaque: amyloid core ringed by spongiform vacuoles.', cite: ['will1996'] },
    { id: 'pri3', front: 'Youngest reported age at onset of vCJD?', back: '12 years.', cite: ['verity2000'] },
    { id: 'pri4', front: 'Main sources of iatrogenic CJD?', back: 'Cadaveric pituitary growth hormone (226 cases) and dura mater grafts (228), plus instruments and corneal grafts.', cite: ['brown2012'] },
    { id: 'pri5', front: 'Prevalence of abnormal PrP in UK appendices?', back: '16 of 32,441 (≈493 per million, ~1 in 2,000), many valine-homozygous at codon 129.', cite: ['gill2013'] },
    { id: 'pri6', front: 'What is RT-QuIC?', back: 'Real-time quaking-induced conversion: amplifies PrPSc seeding activity (e.g., in CSF) — highly specific; part of updated sCJD criteria.', cite: ['atarashi2011', 'hermann2021'] },
    { id: 'pri7', front: 'Does formalin inactivate prions?', back: 'No. A 1-hour formic acid step after fixation almost eliminates infectivity while preserving histology.', cite: ['brown1990'] },
    { id: 'pri8', front: 'Commonest pediatric cause of bilateral symmetric spongiform necrosis of basal ganglia/brainstem?', back: 'Leigh syndrome (mitochondrial; >75 genes).', cite: ['lake2016'] },
    { id: 'pri9', front: 'Spongy degeneration of subcortical white matter with macrocephaly and high NAA?', back: 'Canavan disease (ASPA mutations).', cite: ['hoshino2014'] },
    { id: 'pri10', front: 'What did cadaveric growth hormone transmit besides prions?', back: 'Amyloid-β seeds — iatrogenic Alzheimer’s disease in some recipients.', cite: ['banerjee2024'] },
  ],
}

export default content
