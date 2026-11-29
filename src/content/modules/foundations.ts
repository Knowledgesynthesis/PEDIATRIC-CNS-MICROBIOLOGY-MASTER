import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'foundations',
  objectives: [
    'Predict the dominant CNS pathogens in each pediatric age band and explain why in terms of complement, neutrophil, antibody and interferon maturity.',
    'Describe the seven routes by which pathogens reach the CNS and give a pathogen for each.',
    'Replace the “leaky fetal blood–brain barrier” myth with what actually differs in developing barriers.',
    'Use microglial markers (Iba1, CD68, P2RY12, TMEM119) correctly and stop using M1/M2 labels.',
    'Recognize when an unusual infection should prompt evaluation for an inborn error of immunity — and say so in the report.',
    'Avoid reading normal developmental features as inflammation.',
  ],
  sections: [
    {
      id: 'age',
      title: 'Three ages, three immune systems',
      blocks: [
        {
          kind: 'p',
          text: 'In children, **age predicts the CNS pathogen** better than any other single variable, because it tracks immune maturity. The newborn is not a small adult: complement activity is low (lowest in preterm infants), the neutrophil storage pool is small and chemotaxis is impaired, type I interferon and Th1 responses are muted, and antibody protection is borrowed from the mother.',
          cite: ['kollmann2017'],
        },
        {
          kind: 'table',
          caption: 'How age shapes susceptibility and pathology',
          head: ['Age', 'Immune features that matter', 'Typical CNS pathogens', 'Characteristic pathology'],
          rows: [
            ['Fetus', 'Maternal IgG crosses the placenta mainly in the third trimester; limited fetal innate responses', 'CMV, *Toxoplasma*, rubella, Zika, LCMV, VZV, *T. pallidum*', 'Malformation early; destruction, calcification and ventriculomegaly later'],
            ['Preterm neonate', 'Lowest complement and IgG; central lines and long NICU stays', '*E. coli* and other Gram-negatives, GBS, coagulase-negative staphylococci, *Candida*', 'Ventriculitis, white-matter injury; abscesses with *Citrobacter*, *Cronobacter*'],
            ['Term neonate (0–28 d)', 'Small neutrophil reserve, low complement, maternal IgG only, weak type I IFN', 'GBS, *E. coli* K1, HSV, enteroviruses, parechovirus; *Listeria* (now rare)', 'Diffuse purulent meningitis with ventriculitis; multifocal necrotizing HSV encephalitis'],
            ['Infant 1–3 mo', 'Maternal IgG waning', 'Late-onset GBS, *E. coli*, parechovirus, enteroviruses, pneumococcus', 'Meningitis ± subdural effusion; parechovirus white-matter injury'],
            ['3 mo – 5 y', 'IgG nadir at 3–6 months; poor responses to plain polysaccharides until ~2 y', '*S. pneumoniae*, *N. meningitidis*, Hib/Hia if unvaccinated, *M. tuberculosis*, enteroviruses', 'Purulent meningitis; tuberculous meningitis peaks here'],
            ['Child – adolescent', 'Near-adult immunity; exposure-driven (sinusitis, travel, freshwater, soil)', '*N. meningitidis*, *S. pneumoniae*, HSV-1, *S. anginosus* group, *Naegleria*, *Balamuthia*', 'Sinogenic abscess/empyema; temporal-lobe HSV encephalitis'],
          ],
          cite: ['kollmann2017', 'palmeira2012', 'stoll2020', 'nanduri2019', 'thigpen2011'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Why encapsulated bacteria dominate before age 2',
          text: 'Infants respond poorly to plain polysaccharide (T-independent) antigens, so the capsules of pneumococcus, meningococcus, *H. influenzae* and GBS are opposed only by maternal IgG and complement. Conjugating polysaccharide to a protein carrier recruits T-cell help — the reason conjugate vaccines work in infancy and transformed pediatric meningitis.',
          cite: ['kollmann2017', 'peltola2000'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Preterm infants miss the IgG boost',
          text: 'FcRn-mediated transfer of maternal IgG accelerates in the third trimester, so very preterm infants start life with low IgG. Early-onset sepsis incidence is 18.5 per 1,000 live births at 22–28 weeks versus 1.08 per 1,000 overall.',
          cite: ['palmeira2012', 'stoll2020'],
        },
      ],
    },
    {
      id: 'barriers',
      title: 'Barriers: myth versus evidence',
      blocks: [
        {
          kind: 'callout',
          tone: 'myth',
          title: '“The fetal blood–brain barrier is leaky.”',
          text: 'Tight junctions are present and functional from the earliest stages of brain vascularization. The high protein of fetal and neonatal CSF reflects specific transcellular transfer across the choroid plexus and slower CSF turnover, not open junctions. What genuinely differs early in life is transporter expression, CSF dynamics and the immune response.',
          cite: ['saunders2012', 'saunders2018'],
        },
        {
          kind: 'p',
          text: 'There are three barrier systems, and pathogens exploit each differently: the **blood–brain barrier** (endothelial tight junctions, basement membrane, pericytes, astrocyte endfeet), the **blood–CSF barrier** (choroid plexus epithelium) and the **arachnoid barrier**. For most neonatal bacterial meningitis, a high-grade bacteremia is the prerequisite step before the organism crosses into the CNS.',
          cite: ['saunders2018', 'kim2008', 'kim2010'],
        },
        { kind: 'figure', figure: 'nvu-entry', caption: 'Seven routes into the CNS. The route often predicts the lesion: choroid plexus → ventriculitis; olfactory nerve → frontal/olfactory destruction; sinus → frontal abscess and subdural empyema.', cite: ['kim2008', 'coureuil2017'] },
        {
          kind: 'table',
          caption: 'Routes of entry with examples',
          head: ['Route', 'Mechanism', 'Examples'],
          rows: [
            ['Transcellular', 'Pathogen-induced uptake and transit through brain endothelium', '*E. coli* K1; GBS of the hypervirulent CC17 clone ({{HvgA}} adhesin); *Cryptococcus*'],
            ['Paracellular', 'Signalling that disassembles junctions', '*N. meningitidis* type IV pili; inflammatory disruption in any meningitis'],
            ['“Trojan horse”', 'Carried inside infected leukocytes', '*Listeria*; *Cryptococcus* within macrophages; HIV'],
            ['Choroid plexus', 'Crossing the blood–CSF barrier into the ventricles', 'Neonatal GBS and *E. coli* (ventriculitis); enteroviruses'],
            ['Neural (axonal)', 'Retrograde transport along nerves', 'HSV (trigeminal/olfactory), rabies, EV-A71 and poliovirus; *Naegleria* along the olfactory nerve'],
            ['Contiguous', 'Direct extension or septic thrombophlebitis', 'Sinusitis, otitis/mastoiditis, dental infection → abscess, empyema'],
            ['Direct inoculation', 'Breach of skull or dura', 'Trauma, neurosurgery, CSF shunts, dermal sinus tract, myelomeningocele'],
          ],
          cite: ['kim2008', 'coureuil2017', 'tazi2010', 'ooi2010', 'capewell2015'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Recurrent meningitis is an anatomy question first',
          text: 'Recurrent bacterial meningitis should send you looking for a conduit: a midline dermal sinus tract (often *S. aureus* or enteric Gram-negatives), a skull-base CSF leak or cochlear implant (pneumococcus), or a parameningeal focus — before assuming an immune defect.',
        },
      ],
    },
    {
      id: 'microglia',
      title: 'Microglia and the developing brain',
      blocks: [
        {
          kind: 'p',
          text: 'Microglia arise from yolk-sac erythromyeloid progenitors and enter the human telencephalon by about **4.5 gestational weeks**, before the cortex is vascularized. They acquire a homeostatic, immune-sensing transcriptional profile early in fetal life.',
          cite: ['verney2010', 'menassa2018', 'kracht2020'],
        },
        {
          kind: 'p',
          text: 'In the late second and early third trimesters, dense clusters of amoeboid microglia populate the periventricular white matter — the same territory injured in preterm white-matter disease. In fetal and preterm brains these clusters are normal; do not call them encephalitis.',
          cite: ['verney2010'],
        },
        {
          kind: 'table',
          caption: 'Marker toolkit for macrophage-lineage cells',
          head: ['Marker', 'Labels', 'Practical use'],
          rows: [
            ['Iba1', 'Microglia and macrophages (soma and processes)', 'Shows morphology — ramified vs amoeboid — and microglial nodules'],
            ['CD68', 'Phagocyte lysosomes', 'Highlights nodules, neuronophagia and foamy macrophages; not microglia-specific'],
            ['HLA-DR', 'Activated microglia and macrophages', 'Activation state'],
            ['{{P2RY12}}, {{TMEM119}}', 'Homeostatic resident microglia', 'Separate resident microglia from monocyte-derived macrophages; both fall with activation, so loss of staining ≠ loss of microglia'],
          ],
          cite: ['bennett2016', 'paolicelli2022'],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'Retire “M1/M2”',
          text: 'The 2022 consensus on microglial nomenclature recommends abandoning the M1/M2 dichotomy: microglial states are a context-dependent continuum. Report what you see — morphology, markers, location — rather than an M1/M2 label.',
          cite: ['paolicelli2022'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'A microglial nodule is not a virus',
          text: 'Nodules signal neuronal injury of many causes: viruses, but also rickettsiae, *Toxoplasma*, cerebral malaria (Dürck granulomas), autoimmune and {{Rasmussen encephalitis}}. Treat the nodule as a pattern, then prove the cause. See [[Pitfalls|/pitfalls#pattern-traps]].',
          cite: ['bien2005', 'milner2014'],
        },
      ],
    },
    {
      id: 'host-genetics',
      title: 'When a common pathogen causes uncommon disease',
      blocks: [
        {
          kind: 'p',
          text: 'Severe or unusual CNS infection in a previously well child can be the first sign of an **inborn error of immunity** — and the pathologist is often the first to see it: a mold abscess in a “healthy” toddler, recurrent meningococcal disease, HSV encephalitis in a two-year-old.',
        },
        {
          kind: 'table',
          caption: 'Infection patterns that should prompt an immunology work-up',
          head: ['Pattern', 'Consider', 'Mechanism'],
          rows: [
            ['Childhood HSV-1 encephalitis', 'TLR3–UNC93B1–TRIF–TRAF3–TBK1–IRF3 pathway defects', 'Impaired type I interferon in neurons'],
            ['Aspergillus or Nocardia brain abscess', 'Chronic granulomatous disease', 'Defective phagocyte NADPH oxidase'],
            ['CNS candidiasis without the usual risk factors', '{{CARD9 deficiency}}', 'Failed neutrophil recruitment to the CNS'],
            ['Chronic enteroviral meningoencephalitis', 'X-linked agammaglobulinemia and other antibody deficiencies; anti-CD20 therapy', 'No neutralizing antibody'],
            ['Recurrent or familial meningococcal disease', 'Terminal complement or properdin deficiency; complement-inhibitor therapy', 'No membrane-attack complex'],
            ['Recurrent pneumococcal meningitis', 'Asplenia/sickle cell disease, antibody deficiency, IRAK4/MyD88 deficiency — or a CSF leak', 'Opsonization or innate-signalling defect'],
            ['Disseminated BCG or nontuberculous mycobacteria', 'SCID; IL-12/IFN-γ pathway defects', 'Failed macrophage activation'],
            ['Influenza-triggered necrotizing encephalopathy', 'RANBP2 variants (ANE1)', 'Cytokine-driven vasculopathy'],
            ['“Encephalitis” with fever and cytopenias', 'Familial HLH (PRF1, UNC13D, STX11, STXBP2)', 'Uncontrolled T-cell/macrophage activation'],
          ],
          cite: ['zhang2007', 'winkelstein2000', 'lanternier2015', 'neilson2009', 'silverman2025', 'horne2008'],
        },
        {
          kind: 'stats',
          items: [
            { value: '63%', label: 'of children with HLH had CNS involvement (symptoms and/or abnormal CSF) at diagnosis', cite: ['horne2008'] },
            { value: '34%', label: 'of children with influenza-associated ANE who were tested carried RANBP2 variants', cite: ['silverman2025'] },
            { value: '1 in 200–250k', label: 'births: minimum incidence of chronic granulomatous disease (US registry)', cite: ['winkelstein2000'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Put it in the report',
          text: 'When the organism or the pattern does not fit the host, say so: “Invasive aspergillosis in a previously healthy child — consider evaluation for {{chronic granulomatous disease}}.” That sentence can be the most useful line in the report.',
        },
      ],
    },
    {
      id: 'mimics',
      title: 'Normal findings that mimic disease',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Germinal matrix** (until ~34 weeks, remnants at term): sheets of small dark cells around the ventricles — not lymphocytes and not tumor.',
            '**External granular layer** of the cerebellum (present through the first year): hypercellular and mitotically active — normal.',
            '**Amoeboid microglial clusters** in fetal and preterm white matter — development, not encephalitis.',
            '**Neonatal CSF**: normal WBC up to 15/µL and protein up to 127 mg/dL in the first 28 days — see [[Reading the CSF|/csf]].',
            '**Unmyelinated white matter** is pale and watery in infants: compare with age-matched brain before calling edema or demyelination.',
            '**Artifacts**: “dark neurons” from handling, postmortem gas cavities (“Swiss cheese brain”), perivascular and perineuronal retraction spaces — none indicates infection.',
          ],
          cite: ['verney2010', 'thomson2018'],
        },
      ],
    },
  ],
  takeaways: [
    'Age is the strongest single predictor of the CNS pathogen because it tracks complement, neutrophil, antibody and interferon maturity.',
    'The developing BBB is not “leaky”; high early CSF protein reflects choroid plexus transfer and CSF dynamics.',
    'Know the seven entry routes — the route predicts the lesion.',
    'Use Iba1/CD68 for phagocytes and P2RY12/TMEM119 for resident microglia; describe states instead of M1/M2.',
    'An unusual organism in a well child → recommend an inborn-error-of-immunity evaluation in the report.',
    'Germinal matrix, the external granular layer, fetal microglial clusters and neonatal CSF norms are normal.',
  ],
  cards: [
    { id: 'fd1', front: 'By what gestational age do microglial precursors colonize the human forebrain?', back: 'About 4.5 gestational weeks — yolk-sac–derived erythromyeloid progenitors, before cortical vascularization.', cite: ['verney2010'] },
    { id: 'fd2', front: 'Is the fetal blood–brain barrier “leaky”?', back: 'No. Tight junctions are functional early; high fetal/neonatal CSF protein reflects choroid plexus transcellular transfer and CSF dynamics.', cite: ['saunders2018'] },
    { id: 'fd3', front: 'Why are very preterm infants IgG-deficient?', back: 'Placental FcRn transfer of maternal IgG is concentrated in the third trimester.', cite: ['palmeira2012'] },
    { id: 'fd4', front: 'Why do conjugate vaccines protect infants when plain polysaccharide vaccines do not?', back: 'Infants respond poorly to T-independent polysaccharide antigens; conjugation to a protein carrier recruits T-cell help.', cite: ['kollmann2017'] },
    { id: 'fd5', front: 'Childhood HSV-1 encephalitis — which host pathway may be defective?', back: 'TLR3–UNC93B1–TRIF–TRAF3–TBK1–IRF3 (neuronal type I interferon).', cite: ['zhang2007'] },
    { id: 'fd6', front: 'Aspergillus or Nocardia brain abscess in a previously well child suggests…', back: 'Chronic granulomatous disease (NADPH oxidase defect).', cite: ['winkelstein2000'] },
    { id: 'fd7', front: 'CNS candidiasis without catheters, prematurity or neutropenia suggests…', back: 'CARD9 deficiency.', cite: ['lanternier2015'] },
    { id: 'fd8', front: 'Which markers separate resident microglia from infiltrating macrophages?', back: 'P2RY12 and TMEM119 — both are downregulated when microglia activate.', cite: ['bennett2016'] },
    { id: 'fd9', front: 'Chronic enteroviral meningoencephalitis points to…', back: 'Antibody deficiency — X-linked agammaglobulinemia (BTK) or anti-CD20 therapy.' },
    { id: 'fd10', front: 'Recurrent meningococcal disease points to…', back: 'Terminal complement (C5–C9) or properdin deficiency, or complement-inhibitor therapy.' },
    { id: 'fd11', front: 'Route of entry of Naegleria fowleri?', back: 'Olfactory neuroepithelium → olfactory nerve → cribriform plate → olfactory bulbs and frontal lobes.', cite: ['capewell2015'] },
    { id: 'fd12', front: 'Which GBS clone and adhesin drive late-onset neonatal meningitis?', back: 'The hypervirulent CC17 (ST-17) clone and its surface protein HvgA.', cite: ['tazi2010'] },
  ],
}

export default content
