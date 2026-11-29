import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'csf',
  objectives: [
    'Interpret CSF cell count, differential, protein, glucose ratio and lactate against age-specific reference limits.',
    'Recognize the classic CSF patterns and the exceptions that cause real errors.',
    'State the performance of Gram stain, culture, lactate, multiplex PCR, HSV PCR, CrAg, Xpert Ultra and metagenomics — and what each negative means.',
    'Apply the Bacterial Meningitis Score only inside its validated population.',
    'Handle CSF to maximize yield: timing, volume, tube order, temperature and storage.',
  ],
  sections: [
    {
      id: 'reference',
      title: 'Reference values change with age',
      blocks: [
        {
          kind: 'p',
          text: 'Young infants have higher normal CSF white cell counts and protein, and lower glucose, than older children. Applying adult cut-offs to a neonate over-calls meningitis; applying neonatal cut-offs to a toddler under-calls it.',
          cite: ['thomson2018', 'kestenbaum2010'],
        },
        {
          kind: 'table',
          caption: 'Upper/lower limits of normal CSF',
          head: ['Age', 'WBC (cells/µL)', 'Protein (mg/dL)', 'Glucose', 'Source'],
          rows: [
            ['≤28 days', '≤15', '≤127', '≥25 mg/dL', 'Multicenter, n = 7,766 infants'],
            ['29–60 days', '≤9', '≤99', '≥27 mg/dL', 'Same cohort'],
            ['>2 months to adolescence', '≤5 (neutrophils not expected)', '≈15–45', 'CSF:serum ratio ≥0.6', 'Adult-type values'],
            ['Preterm infants', 'Wider range', 'Often >150', 'Variable', 'Use gestational-age–specific data'],
          ],
          cite: ['thomson2018', 'saez2003'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'A normal count does not exclude infection in a young infant',
          text: [
            'Parechovirus encephalitis in young infants typically shows **no pleocytosis** despite white-matter injury on MRI (all 9 confirmed cases in one series).',
            'Neonatal HSV and very early bacterial meningitis can present with normal or near-normal counts — send the specific test when the clinical picture fits.',
            'Reference studies differ slightly (e.g., 95th-percentile WBC 19/µL at 0–28 days in an earlier cohort): treat limits as guides, not switches.',
          ],
          cite: ['britton2016', 'kimberlin2004', 'kestenbaum2010'],
        },
      ],
    },
    {
      id: 'patterns',
      title: 'Classic patterns and the exceptions that matter',
      blocks: [
        {
          kind: 'table',
          caption: 'Typical CSF profiles',
          head: ['Pattern', 'Cells (/µL)', 'Predominant', 'Protein', 'Glucose', 'Clues and exceptions'],
          rows: [
            ['Bacterial', 'Often >1,000', 'Neutrophils', '↑↑', '↓ (ratio <0.4)', 'Gram stain often positive before antibiotics; *Listeria* can be mononuclear'],
            ['Viral', '10–500', 'Lymphocytes (neutrophils in the first 24–48 h)', 'Normal–↑', 'Normal', 'HSV may add RBCs; parechovirus often acellular'],
            ['Tuberculous', '50–500', 'Lymphocytes (early neutrophils)', '↑↑↑', '↓', 'Basal enhancement, hydrocephalus, infarcts; hyponatremia'],
            ['Fungal', '0–500', 'Lymphocytes; eosinophils with *Coccidioides*', '↑↑', '↓', 'Cryptococcal CSF can be nearly acellular in advanced HIV; high opening pressure'],
            ['Amebic (PAM)', 'Median 2,400', 'Neutrophils', '↑↑ (median 365)', '↓↓ (median 23)', 'Looks bacterial but Gram stain is negative — wet mount shows motile amebae'],
            ['Eosinophilic', '≥10 eosinophils/µL or ≥10%', 'Eosinophils', '↑', 'Normal–↓', '*Angiostrongylus*, *Baylisascaris*, *Gnathostoma*, cysticercosis, *Coccidioides*, shunts, drugs, lymphoma'],
            ['Parameningeal focus', 'Modest', 'Mixed', '↑', 'Normal', 'Sterile culture; imaging finds the abscess or empyema'],
          ],
          cite: ['saez2003', 'capewell2015', 'graeff2009', 'williamson2017', 'britton2016', 'marais2010'],
        },
        { kind: 'tool', tool: 'csf' },
        {
          kind: 'compare',
          columns: [
            {
              title: 'Neutrophils without bacteria',
              tone: 'rose',
              items: ['Early viral meningitis (first 24–48 h)', '*Naegleria* ({{PAM}})', 'Parameningeal abscess or empyema', 'Early tuberculous meningitis', 'Chemical meningitis: ruptured dermoid/epidermoid', 'Drug-induced aseptic meningitis (NSAIDs, IVIG, TMP-SMX)'],
            },
            {
              title: 'Lymphocytes despite bacteria',
              tone: 'amber',
              items: ['*Listeria*', 'Partially treated bacterial meningitis', 'Tuberculosis', '*Borrelia* (Lyme), *Treponema*, *Leptospira*, *Brucella*'],
            },
            {
              title: 'Little or no pleocytosis',
              tone: 'sky',
              items: ['Parechovirus in young infants', 'Very early bacterial meningitis', 'Neonatal HSV early', 'Cryptococcosis in advanced HIV', 'Profound immunosuppression or neutropenia'],
            },
          ],
          cite: ['charlier2017', 'britton2016', 'williamson2017'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Partially treated meningitis: cells stay, cultures go',
          text: 'After a parenteral third-generation cephalosporin, meningococcal CSF cultures were sterile within 2 hours (as early as 15 minutes); pneumococcal cultures turned negative from 4.3 hours; GBS remained culture-positive through 8 hours. Pleocytosis and high protein persist far longer — rely on Gram stain, antigen or PCR.',
          cite: ['kanegaye2001'],
        },
      ],
    },
    {
      id: 'traumatic',
      title: 'Traumatic taps and “corrections”',
      blocks: [
        {
          kind: 'p',
          text: 'Traumatic lumbar punctures are common in infants — **39.5%** of 6,374 neonatal LPs in one multicenter cohort. Adjusting the CSF WBC for red cells did **not** improve diagnostic accuracy and cost sensitivity. Interpret the raw count cautiously and repeat the LP if the answer matters.',
          cite: ['greenberg2008'],
        },
        {
          kind: 'list',
          items: [
            'Blood that clears from the first to the last tube suggests a traumatic tap; do the cell count on the last tube.',
            'Xanthochromia suggests hemorrhage hours old — but neonatal CSF is often xanthochromic from bilirubin.',
            'Spin and count promptly: cells lyse and neutrophils degrade within hours.',
          ],
        },
      ],
    },
    {
      id: 'lab-toolbox',
      title: 'What each test can — and cannot — tell you',
      blocks: [
        {
          kind: 'callout',
          tone: 'update',
          title: 'WHO meningitis guideline, April 2025',
          text: 'WHO’s first global guideline on meningitis (children over 1 month, adolescents, adults) recommends lumbar puncture as soon as possible — preferably before antimicrobials — unless contraindicated, and stresses that no single test confirms or excludes meningitis. CSF lactate may help separate bacterial from viral disease. The ESCMID guideline likewise pairs Gram stain and culture with PCR, which stays positive after antibiotics.',
          cite: ['who2025', 'vandebeek2016'],
        },
        {
          kind: 'table',
          caption: 'Test performance and the meaning of a negative',
          head: ['Test', 'Performance', 'Pitfalls'],
          rows: [
            ['Gram stain', 'Highly specific; sensitivity depends on organism load and falls after antibiotics', '*Listeria* and *H. influenzae* are easily missed; a negative stain never excludes meningitis'],
            ['Culture', 'Reference standard; also gives susceptibilities', 'Sterilizes quickly after antibiotics (meningococcus ≤2 h); keep a frozen aliquot for molecular tests'],
            ['CSF lactate', 'Sensitivity 93%, specificity 96% (bacterial vs aseptic); cut-off ≈35 mg/dL (≈3.9 mmol/L)', 'Sensitivity falls to 49% after antibiotics'],
            ['Multiplex meningitis/encephalitis PCR panel', 'Pooled sensitivity 90%, specificity 97%', 'False negatives for HSV and *Cryptococcus* (send HSV PCR and CrAg); reported false-positive pneumococcus; HHV-6 hits are often latent DNA'],
            ['HSV PCR', 'The diagnostic test for HSV encephalitis', 'Can be negative in the first days — repeat if suspicion persists'],
            ['Cryptococcal antigen (lateral flow)', 'Sensitivity 99.3%, specificity 99.1% in CSF', 'India ink is only 86% sensitive; culture yield rises with volume (82% at 10 µL vs 94% at 100 µL)'],
            ['{{Xpert MTB/RIF Ultra}}', 'Sensitivity 47% (Xpert 40%) against definite/probable/possible TBM; specificity 100%', 'A negative does not exclude TB meningitis — send large volumes and treat on clinical grounds'],
            ['Metagenomic sequencing (mNGS)', 'Sensitivity 63%, specificity 99.6% (4,828 samples); 86% for pathogens detectable directly in CSF', 'Finds the unexpected (*Balamuthia*, *Leptospira*, novel viruses); needs expert interpretation; turnaround in days'],
            ['Free-living amebae', 'Wet mount of fresh CSF; Giemsa/Wright cytospin; reference-lab PCR and immunofluorescence', 'Examine promptly; amebae are mistaken for leukocytes on cytospin'],
          ],
          cite: ['kanegaye2001', 'sakushima2011', 'tansarli2020', 'weil2002', 'boulware2014', 'donovan2020', 'benoit2024', 'wilson2019', 'capewell2015'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Order the test that matches the question',
          text: 'Multiplex panels are fast and broad but not exhaustive: they do not detect *M. tuberculosis*, free-living amebae, arboviruses or most fungi. Match the test to the pattern: lymphocytic with low glucose → TB and fungal studies; eosinophilic → helminth serology; neutrophilic with negative Gram stain → wet mount for amebae.',
          cite: ['tansarli2020'],
        },
      ],
    },
    {
      id: 'bms',
      title: 'The Bacterial Meningitis Score — inside its limits',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Positive CSF Gram stain', text: '2 points.' },
            { title: 'CSF absolute neutrophil count ≥1,000/µL', text: '1 point.' },
            { title: 'CSF protein ≥80 mg/dL', text: '1 point.' },
            { title: 'Peripheral blood neutrophil count ≥10,000/µL', text: '1 point.' },
            { title: 'Seizure at or before presentation', text: '1 point. A total of 0 = very low risk of bacterial meningitis.' },
          ],
          cite: ['nigrovic2002', 'nigrovic2007'],
        },
        {
          kind: 'stats',
          items: [
            { value: '3,295', label: 'children 29 days–19 years with CSF pleocytosis (≥10/µL), no prior antibiotics', cite: ['nigrovic2007'] },
            { value: '2 of 1,714', label: 'very-low-risk children had bacterial meningitis (sensitivity 98.3%, NPV 99.9%)', cite: ['nigrovic2007'] },
            { value: '<2 months', label: 'age of both misclassified children — the reason most apply the score only from 2 months', cite: ['nigrovic2007'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Outside the validated population the score does not apply',
          text: 'Do not use it in infants under 2 months, after antibiotics, or in children who are critically ill or purpuric, immunosuppressed, or have a CSF shunt or recent neurosurgery. The CSF interpreter computes the score only when these conditions are met.',
          cite: ['nigrovic2002', 'nigrovic2007'],
        },
      ],
    },
    {
      id: 'handling',
      title: 'Getting the most from every tube',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Before antibiotics when safe', text: 'If the LP must be delayed, still perform it later: PCR, antigen tests and cell changes persist after cultures sterilize.' },
            { title: 'Volume', text: 'Yield rises with volume (cryptococcal culture 82% at 10 µL vs 94% at 100 µL). TB and fungal studies need the largest volumes you can safely obtain.' },
            { title: 'Pair with serum glucose', text: 'Draw serum glucose just before the LP and report the ratio, not just the CSF value.' },
            { title: 'Cell count from the last tube', text: 'Least contaminated by blood; count promptly before cells lyse.' },
            { title: 'Room temperature, fast transport', text: 'Fresh, unrefrigerated CSF for culture and for amebae on wet mount.' },
            { title: 'Freeze a spare aliquot', text: 'It allows later HSV/enterovirus/parechovirus PCR, 16S sequencing or {{mNGS}} without another LP.' },
            { title: 'Read the cytospin yourself', text: 'Look for blasts (leukemic infiltration), yeasts, amebae and intracellular bacteria.' },
          ],
          cite: ['who2025', 'boulware2014', 'capewell2015', 'benoit2024'],
        },
      ],
    },
  ],
  takeaways: [
    'Use age-specific limits: ≤28 days WBC ≤15/µL and protein ≤127 mg/dL; 29–60 days WBC ≤9/µL and protein ≤99 mg/dL.',
    'Neutrophils + glucose ratio <0.4 = bacterial until proven otherwise — but PAM looks identical with a negative Gram stain.',
    'Normal cell counts do not exclude neonatal HSV, early bacterial meningitis or parechovirus.',
    'Cultures sterilize within hours of antibiotics (meningococcus ≤2 h); molecular tests rescue the diagnosis.',
    'Know your negatives: early HSV PCR, Xpert Ultra (47% sensitive), and multiplex panels for HSV and *Cryptococcus*.',
    'The Bacterial Meningitis Score applies only to untreated, non-critical children ≥2 months old.',
    'mNGS is a high-specificity rescue test for the unexplained case, not a first-line screen.',
  ],
  cards: [
    { id: 'csf1', front: 'Upper limits of normal CSF WBC and protein at ≤28 days?', back: 'WBC ≤15/µL; protein ≤127 mg/dL (glucose ≥25 mg/dL).', cite: ['thomson2018'] },
    { id: 'csf2', front: 'Upper limits of normal CSF WBC and protein at 29–60 days?', back: 'WBC ≤9/µL; protein ≤99 mg/dL (glucose ≥27 mg/dL).', cite: ['thomson2018'] },
    { id: 'csf3', front: 'Which infant CNS infection classically has no CSF pleocytosis?', back: 'Parechovirus (HPeV-3) encephalitis — with periventricular white-matter injury on MRI.', cite: ['britton2016'] },
    { id: 'csf4', front: 'How fast do CSF cultures sterilize after a third-generation cephalosporin?', back: 'Meningococcus ≤2 h; pneumococcus from ~4 h; GBS still positive at 8 h.', cite: ['kanegaye2001'] },
    { id: 'csf5', front: 'Does correcting CSF WBC for RBCs after a traumatic tap help in neonates?', back: 'No — it did not improve accuracy and lost sensitivity.', cite: ['greenberg2008'] },
    { id: 'csf6', front: 'CSF lactate for bacterial vs aseptic meningitis — performance and caveat?', back: 'Sensitivity 93%, specificity 96% (cut-off ≈35 mg/dL); sensitivity falls to 49% after antibiotics.', cite: ['sakushima2011'] },
    { id: 'csf7', front: 'Pooled accuracy of the multiplex meningitis/encephalitis PCR panel?', back: 'Sensitivity 90%, specificity 97%; watch for false-negative HSV and Cryptococcus.', cite: ['tansarli2020'] },
    { id: 'csf8', front: 'CSF CrAg lateral-flow vs India ink sensitivity?', back: 'CrAg LFA 99.3%; India ink 86%.', cite: ['boulware2014'] },
    { id: 'csf9', front: 'Sensitivity of Xpert MTB/RIF Ultra for TB meningitis?', back: '47% (vs 40% for Xpert); specificity 100%. A negative does not exclude TBM.', cite: ['donovan2020'] },
    { id: 'csf10', front: 'Bacterial Meningitis Score components?', back: 'Positive Gram stain (2); CSF ANC ≥1,000; CSF protein ≥80 mg/dL; blood ANC ≥10,000; seizure (1 each). 0 = very low risk.', cite: ['nigrovic2007'] },
    { id: 'csf11', front: 'Why is the BMS usually restricted to ≥2 months?', back: 'Both very-low-risk misclassifications in the validation cohort were younger than 2 months.', cite: ['nigrovic2007'] },
    { id: 'csf12', front: 'Typical CSF in primary amebic meningoencephalitis?', back: 'Neutrophilic (median 2,400/µL), glucose very low (median 23 mg/dL), protein high — Gram stain negative; wet mount shows amebae.', cite: ['capewell2015'] },
    { id: 'csf13', front: 'Clinical mNGS of CSF — sensitivity and specificity?', back: '63.1% and 99.6% across 4,828 samples (86% sensitivity for organisms detectable directly in CSF).', cite: ['benoit2024'] },
    { id: 'csf14', front: 'Define eosinophilic meningitis.', back: '≥10 eosinophils/µL or ≥10% of CSF leukocytes.', cite: ['graeff2009'] },
  ],
}

export default content
