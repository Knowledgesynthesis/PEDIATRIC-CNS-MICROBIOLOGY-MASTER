import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'viral',
  objectives: [
    'Recognize the encephalitis triad and know why it is not specific for viruses.',
    'Map viruses to their anatomical targets (temporal/limbic, brainstem and anterior horn, thalamus and basal ganglia, white matter, cerebellum, vessels).',
    'Identify Cowdry A, owl-eye, Negri, smudge, JC virus and measles inclusions, and confirm with IHC/PCR.',
    'Distinguish neonatal from childhood HSV disease, avoid false-negative PCR traps, and recognize post-HSV autoimmune encephalitis.',
    'Know the modern pediatric threats: parechovirus, EV-D68/AFM, EV-A71, influenza-associated ANE, measles/SSPE, arboviruses and rabies.',
    'Keep autoimmune, demyelinating, metabolic and hemophagocytic mimics in the differential.',
  ],
  sections: [
    {
      id: 'pattern',
      title: 'Read the pattern first',
      blocks: [
        {
          kind: 'p',
          text: 'Viral meningitis inflames the leptomeninges with lymphocytes; viral **encephalitis** adds parenchymal injury. Three findings define the pattern: **perivascular lymphocytic cuffing**, **microglial nodules** and **neuronophagia**. Then ask: where is it, which cells are infected, is there necrosis or hemorrhage, and is there an inclusion?',
          cite: ['kleinschmidt2001'],
        },
        { kind: 'figure', figure: 'viral-triad', caption: 'The encephalitis triad. None of the three is virus-specific — they record neuronal injury and T-cell inflammation.', cite: ['kleinschmidt2001'] },
        {
          kind: 'table',
          caption: 'Topography points to the agent',
          head: ['Where', 'Think of', 'Also consider (mimics)'],
          rows: [
            ['Temporal lobes, insula, cingulate (asymmetric, hemorrhagic)', 'HSV-1 in children and adolescents', 'Anti-NMDAR and other autoimmune encephalitis; infarct'],
            ['Multifocal or diffuse cortex, brainstem, cerebellum (neonate)', 'Neonatal HSV (HSV-2 or HSV-1)', 'Hypoxic-ischemic injury, metabolic disease'],
            ['Brainstem (medulla, pons), dentate nucleus, spinal cord gray matter', 'EV-A71 rhombencephalitis; poliovirus; *Listeria*', '{{ADEM}}'],
            ['Anterior horns of the spinal cord', 'EV-D68 (AFM), poliovirus, other enteroviruses, West Nile virus', 'Transverse myelitis, spinal cord infarct'],
            ['Thalami and basal ganglia, bilateral', 'Japanese encephalitis, EEE; **influenza ANE**', '{{Leigh syndrome}}, deep venous thrombosis, Wernicke'],
            ['Periventricular white matter (young infant)', 'Parechovirus A3, enterovirus', 'Preterm white-matter injury, hypoglycemia'],
            ['Purkinje cells, hippocampus, brainstem with little inflammation', 'Rabies', '—'],
            ['Oligodendroglia with demyelination', 'JC virus ({{PML}})', 'ADEM, MS, MOGAD'],
            ['Arteries (stroke months after chickenpox)', 'VZV vasculopathy', 'Focal cerebral arteriopathy, moyamoya'],
            ['Ependyma and periventricular zone', 'CMV (congenital or immunocompromised)', 'Toxoplasmosis, LCMV'],
          ],
          cite: ['ooi2010', 'wong2008ev71', 'messacar2018', 'verboon2008', 'solomon2000', 'mizuguchi1995', 'fooks2017', 'askalan2001'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Inflammation can be absent',
          text: 'Immunocompromised children (HSCT, chemotherapy, HIV) may show viral cytopathic effect and necrosis with almost no inflammation; {{acute necrotizing encephalopathy}} shows necrosis with no infiltrate at all. Absence of the triad does not exclude a viral cause.',
          cite: ['kleinschmidt2001', 'mizuguchi1995'],
        },
      ],
    },
    {
      id: 'inclusions',
      title: 'Inclusions and cytopathic effect',
      blocks: [
        { kind: 'figure', figure: 'inclusions', caption: 'Six inclusion patterns worth knowing cold. Inclusions are most frequent early; confirm with IHC, ISH or PCR.', cite: ['kleinschmidt2001', 'eyzaguirre2008'] },
        {
          kind: 'table',
          caption: 'Inclusion → agent → confirmation',
          head: ['Inclusion', 'Look', 'Agent', 'Confirm with'],
          rows: [
            ['Cowdry A', 'Eosinophilic intranuclear body, clear halo, marginated chromatin; ground-glass nuclei', 'HSV, VZV (also measles in SSPE)', 'HSV/VZV IHC; PCR (IHC cross-reacts between HSV-1 and HSV-2)'],
            ['Owl-eye + cytoplasmic granules', 'Cytomegaly, amphophilic nuclear inclusion with halo, basophilic cytoplasmic granules', 'CMV', 'CMV IHC (labels cells without inclusions); cytoplasmic inclusions are GMS/PAS-positive'],
            ['Negri bodies', 'Round eosinophilic cytoplasmic bodies with inner granules in Purkinje cells and hippocampal neurons', 'Rabies', 'Public-health laboratory (antigen, RT-PCR); handle as biohazard'],
            ['{{Smudge cell}}', 'Nucleus filled by dense, smudgy basophilic material, no halo', 'Adenovirus', 'Adenovirus IHC/PCR'],
            ['Glassy oligodendroglial nuclei', 'Enlarged amphophilic “ground-glass” nuclei, bizarre astrocytes, demyelination', 'JC virus (PML)', 'SV40 large-T IHC (cross-reacts with JCV), JCV PCR'],
            ['Neuronal and oligodendroglial intranuclear inclusions', 'Eosinophilic inclusions in neurons and oligodendroglia; tangles in long-standing SSPE', 'Measles (SSPE, MIBE)', 'Measles IHC/PCR; very high CSF measles antibody in SSPE'],
          ],
          cite: ['kleinschmidt2001', 'eyzaguirre2008', 'garg2008', 'fooks2017', 'goldsmith2009'],
        },
        {
          kind: 'callout',
          tone: 'myth',
          title: '“Warthin–Finkeldey cells in the brain mean measles.”',
          text: 'Warthin–Finkeldey cells are multinucleated giant cells of **lymphoid tissue** (tonsils, nodes, appendix) in the measles prodrome. They are not a CNS finding. In the brain, measles shows intranuclear (and cytoplasmic) inclusions in neurons and oligodendroglia.',
          cite: ['garg2008'],
        },
      ],
    },
    {
      id: 'hsv',
      title: 'Herpes simplex virus: neonate versus child',
      blocks: [
        {
          kind: 'compare',
          columns: [
            {
              title: 'Neonatal HSV',
              tone: 'pink',
              items: [
                'Usually acquired at delivery; postnatal and in-utero acquisition are uncommon.',
                'Three syndromes: skin–eye–mouth, CNS, disseminated.',
                'CNS disease typically presents in the second or third week — often **without vesicles**.',
                'Pathology: multifocal or diffuse necrotizing encephalitis (cortex, brainstem, cerebellum), not just temporal lobes; disseminated disease adds hepatic and adrenal necrosis.',
                'HSV-1 now causes a rising share of neonatal cases worldwide.',
              ],
            },
            {
              title: 'Childhood & adolescent HSE',
              tone: 'violet',
              items: [
                'Children and adolescents are about one-third of all HSE; almost all HSV-1.',
                'Asymmetric hemorrhagic necrosis of the inferomedial temporal lobe, insula, orbitofrontal and cingulate cortex.',
                'Cowdry A inclusions in neurons and glia in the first days; sparse later — rely on IHC/PCR.',
                'Late: {{cystic encephalomalacia}} of the limbic system.',
                'Consider TLR3–IFN pathway defects, especially in young or recurrent cases.',
              ],
            },
          ],
          cite: ['kimberlin2004', 'aldien2026', 'whitley2005', 'zhang2007', 'kleinschmidt2001'],
        },
        {
          kind: 'stats',
          items: [
            { value: '85 → 29%', label: 'mortality of disseminated neonatal HSV, before vs after antiviral therapy', cite: ['kimberlin2004'] },
            { value: '50 → 4%', label: 'mortality of neonatal CNS HSV — but neurologic morbidity persists', cite: ['kimberlin2004'] },
            { value: '27%', label: 'of HSE patients developed autoimmune encephalitis (mostly anti-NMDAR) within months', cite: ['armangue2018'] },
            { value: '~⅓', label: 'of all HSV encephalitis occurs in children and adolescents', cite: ['whitley2005'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Treatment you will see in the chart',
          text: 'Neonatal CNS and disseminated HSV are treated with high-dose IV acyclovir (60 mg/kg/day) for 21 days; about a fifth of recipients developed neutropenia, so counts are monitored.',
          cite: ['kimberlin2001'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Two traps in HSV encephalitis',
          text: [
            '**Early PCR can be negative.** HSV DNA may be undetectable early in the illness; repeat the CSF PCR if suspicion persists.',
            '**“Relapse” is often autoimmune.** New choreoathetosis, behavioral change or seizures weeks after treated HSE with a negative HSV PCR suggests anti-NMDAR (or other neuronal-surface antibody) encephalitis — test CSF antibodies. All 14 post-HSE autoimmune cases in the prospective cohort had neuronal antibodies.',
          ],
          cite: ['weil2002', 'armangue2018'],
        },
      ],
    },
    {
      id: 'enteroviruses',
      title: 'Enteroviruses and parechoviruses',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Non-polio enteroviruses',
              tag: 'Commonest viral meningitis',
              rows: [
                { label: 'Setting', text: 'Summer–autumn epidemics; fecal–oral and respiratory spread. Neonates can develop severe sepsis-like disease with hepatitis and myocarditis.' },
                { label: 'Pathology', text: 'Lymphocytic meningitis; encephalitis uncommon; no inclusions.' },
                { label: 'Host clue', text: 'Chronic meningoencephalitis in antibody deficiency (X-linked agammaglobulinemia, anti-CD20).' },
              ],
            },
            {
              title: 'Enterovirus A71',
              tag: 'Rhombencephalitis',
              rows: [
                { label: 'Setting', text: 'Hand-foot-and-mouth disease outbreaks, mostly in the Asia-Pacific region.' },
                { label: 'Pathology', text: 'Inflammation concentrated in spinal cord gray matter, brainstem (medulla, pons), hypothalamus, subthalamic and dentate nuclei; virus in neurons — consistent with neural spread.' },
                { label: 'Danger', text: 'Neurogenic pulmonary edema and cardiorespiratory collapse.' },
              ],
              cite: ['ooi2010', 'wong2008ev71'],
            },
            {
              title: 'Enterovirus D68 and acute flaccid myelitis',
              tag: 'Anterior horn',
              rows: [
                { label: 'Pathology', text: 'Gray-matter myelitis with anterior horn cell loss — a polio-like illness.' },
                { label: 'Diagnosis', text: 'Virus is rarely found in CSF; respiratory specimens are more often positive.' },
                { label: 'Surveillance', text: '799 confirmed US {{AFM}} cases since 2014, with peaks in 2014, 2016 and 2018 (120–238/year). EV-D68 respiratory waves in 2022, 2024 and 2025 were **not** followed by AFM surges (25 cases in 2024, 17 in 2025).' },
              ],
              cite: ['messacar2018', 'murphy2021', 'cdcAfm2026'],
            },
            {
              title: 'Parechovirus A3',
              tag: 'Infants <3 months',
              rows: [
                { label: 'Clinical', text: 'Sepsis-like illness with fever, irritability, rash and seizures.' },
                { label: 'CSF', text: 'Often **no pleocytosis** — HPeV RNA was in CSF of all 9 confirmed encephalitis cases, none with pleocytosis.' },
                { label: 'Imaging/pathology', text: 'Periventricular white-matter injury (diffusion restriction) evolving to gliosis; variable neurodevelopmental outcome.' },
              ],
              cite: ['verboon2008', 'britton2016'],
            },
          ],
        },
      ],
    },
    {
      id: 'encephalopathies',
      title: 'Influenza and acute necrotizing encephalopathy',
      blocks: [
        {
          kind: 'p',
          text: '**Acute necrotizing encephalopathy (ANE)** follows a febrile viral illness — most often influenza — in previously healthy children. Its hallmark is **multifocal, symmetric necrotic lesions**, above all in both thalami, often with brainstem tegmentum, periventricular white matter and cerebellum. Pathology shows edema, petechial hemorrhage and necrosis without inflammatory infiltrate and without virus in the brain — a cytokine-driven vasculopathy, not encephalitis.',
          cite: ['mizuguchi1995', 'silverman2025'],
        },
        {
          kind: 'stats',
          items: [
            { value: '41', label: 'US children with influenza-associated ANE (Oct 2023–May 2025), median age 5', cite: ['silverman2025'] },
            { value: '27%', label: 'mortality despite multimodal therapy; 63% of survivors with moderate–severe disability at 90 days', cite: ['silverman2025'] },
            { value: '76%', label: 'had no significant past medical history; only 16% had received seasonal influenza vaccine', cite: ['silverman2025'] },
            { value: '11 of 32', label: 'tested children carried RANBP2 variants (autosomal dominant, incompletely penetrant ANE1)', cite: ['silverman2025', 'neilson2009'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Bilateral thalamic necrosis in a febrile child',
          text: 'Think {{ANE}} (check influenza and RANBP2), Japanese encephalitis or EEE by exposure, deep cerebral venous thrombosis, and mitochondrial disease (Leigh). HSV favors asymmetric temporal lobes, not symmetric thalami.',
          cite: ['mizuguchi1995', 'solomon2000', 'lake2016'],
        },
      ],
    },
    {
      id: 'measles',
      title: 'Measles: acute, inclusion-body and SSPE',
      blocks: [
        {
          kind: 'callout',
          tone: 'update',
          title: 'Measles is back in North America',
          text: 'The US recorded 2,289 confirmed measles cases and 3 deaths in 2025, and more than 5,800 cases by mid-November 2026. PAHO declared endemic transmission re-established in Canada (November 2025) and in the United States, Mexico and Bolivia (November 2026). Expect {{SSPE}} to follow years later among children infected in infancy.',
          cite: ['cdcMeasles', 'pahoMeasles'],
        },
        {
          kind: 'table',
          caption: 'Three CNS syndromes of measles',
          head: ['Syndrome', 'Timing', 'Host', 'Pathology'],
          rows: [
            ['Post-infectious encephalomyelitis', 'Days to weeks after the rash', 'Immunocompetent', 'Perivenous demyelination with macrophages — no virus in the brain (ADEM-like)'],
            ['Measles inclusion-body encephalitis (MIBE)', 'Weeks to months after infection', 'Immunocompromised', 'Abundant intranuclear and cytoplasmic inclusions, little inflammation'],
            ['{{Subacute sclerosing panencephalitis}} (SSPE)', 'Years later (median latency 9.5 y)', 'Infected young, often in infancy', 'Panencephalitis of gray and white matter, intranuclear inclusions in neurons and oligodendroglia, gliosis, tangles; very high CSF measles antibody'],
          ],
          cite: ['wendorf2017', 'garg2008', 'pohl2016'],
        },
        {
          kind: 'stats',
          items: [
            { value: '1 in 609', label: 'risk of SSPE after measles in the first year of life', cite: ['wendorf2017'] },
            { value: '1 in 1,367', label: 'risk of SSPE after measles before age 5', cite: ['wendorf2017'] },
            { value: '9.5 years', label: 'median latency from measles to SSPE diagnosis (range 2.5–34)', cite: ['wendorf2017'] },
          ],
        },
      ],
    },
    {
      id: 'other-herpes',
      title: 'VZV, CMV, EBV and HHV-6',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Varicella-zoster virus',
              rows: [
                { label: 'Post-infectious', text: 'Acute cerebellar ataxia after chickenpox — usually benign.' },
                { label: 'Vasculopathy', text: '31% of young children with arterial ischemic stroke had varicella in the preceding year (vs 9% expected) — about a 3-fold excess, with basal ganglia infarcts and a higher recurrence risk.' },
                { label: 'Pathology', text: 'Granulomatous or necrotizing arteritis with VZV antigen in the vessel wall; Cowdry A inclusions in encephalitis.' },
              ],
              cite: ['askalan2001', 'nagel2014'],
            },
            {
              title: 'Cytomegalovirus (postnatal)',
              rows: [
                { label: 'Host', text: 'HSCT, solid-organ transplant, advanced HIV.' },
                { label: 'Pathology', text: 'Microglial nodular encephalitis, necrotizing ventriculoencephalitis with owl-eye cells along the ependyma; CMV IHC finds cells without inclusions.' },
              ],
              cite: ['kleinschmidt2001'],
            },
            {
              title: 'EBV and HHV-6',
              rows: [
                { label: 'EBV', text: 'Encephalitis and cerebellitis are uncommon; PTLD can involve the CNS (EBER ISH).' },
                { label: 'HHV-6', text: 'Febrile seizures in roseola; limbic encephalitis after HSCT. A positive CSF PCR may reflect latent or integrated viral DNA — correlate before calling disease.' },
              ],
              cite: ['kleinschmidt2001', 'tansarli2020'],
            },
          ],
        },
      ],
    },
    {
      id: 'arbo',
      title: 'Arboviruses, rabies and travel',
      blocks: [
        {
          kind: 'stats',
          items: [
            { value: '55%', label: 'La Crosse virus: most common cause of pediatric neuroinvasive arboviral disease in the US (665 of 1,217 cases, 2003–2012)', cite: ['gaensbauer2014'] },
            { value: '41%', label: 'West Nile virus — more common in older children and adolescents, nationwide', cite: ['gaensbauer2014'] },
            { value: '10 of 22', label: 'pediatric arboviral deaths were from Eastern equine encephalitis (only 30 cases)', cite: ['gaensbauer2014'] },
            { value: '>99%', label: 'of human rabies is transmitted by dog bites', cite: ['fooks2017'] },
          ],
        },
        {
          kind: 'list',
          items: [
            '**La Crosse virus** affects young children in the Midwest and Appalachia; it causes seizures and focal signs that mimic HSV, but mortality is low.',
            '**Eastern equine encephalitis**: neutrophilic CSF early; necrotizing encephalitis of basal ganglia and thalami with vasculitis.',
            '**Japanese encephalitis**: the leading vaccine-preventable encephalitis of children in Asia; thalami, basal ganglia and substantia nigra.',
            '**Rabies**: the virus enters peripheral nerves and ascends; Negri bodies with remarkably little inflammation. Any suspected case is a public-health emergency — handle tissue with biosafety precautions.',
          ],
          cite: ['gaensbauer2014', 'solomon2000', 'fooks2017'],
        },
      ],
    },
    {
      id: 'mimics',
      title: 'When it is not a virus',
      blocks: [
        {
          kind: 'p',
          text: 'Use the International Encephalitis Consortium definition: altered mental status for ≥24 hours plus supportive criteria (fever, seizures, focal signs, CSF WBC ≥5/µL, compatible imaging or EEG). In a prospective population study, infections explained 42% of encephalitis (HSV 19%), acute immune-mediated disease 21%, and 37% remained unexplained. In US children, even extensive testing identifies an infectious cause in fewer than half of cases.',
          cite: ['venkatesan2013', 'granerod2010', 'messacar2018enc'],
        },
        {
          kind: 'table',
          caption: 'Important non-infectious mimics in children',
          head: ['Mimic', 'Clues', 'Pathology'],
          rows: [
            ['Anti-NMDAR encephalitis', '211 of 577 patients in the largest cohort were children; psychiatric onset, dyskinesias, autonomic instability; may follow HSE', 'Mild lymphocytic inflammation, few neuronal losses — biopsy rarely diagnostic'],
            ['ADEM', 'Polyfocal deficits with encephalopathy after infection or vaccination', 'Perivenous demyelination with macrophages; axons spared'],
            ['{{Rasmussen encephalitis}}', 'Focal epilepsy, progressive hemiparesis, unilateral atrophy', 'Unihemispheric T-cell encephalitis with microglial nodules and neuronophagia'],
            ['Hemophagocytic lymphohistiocytosis', 'Fever, cytopenias, high ferritin; CNS disease can come first', 'Perivascular and leptomeningeal lymphohistiocytic infiltrates'],
            ['Toxic–metabolic encephalopathy', 'Outbreaks of hypoglycemic encephalopathy (e.g., litchi toxins in Muzaffarpur)', 'No inflammation'],
          ],
          cite: ['titulaer2013', 'dalmau2008', 'pohl2016', 'bien2005', 'horne2008', 'shrivastava2017', 'cellucci2020'],
        },
      ],
    },
  ],
  takeaways: [
    'The triad (cuffs, nodules, neuronophagia) means neuronal injury with T-cell inflammation — not necessarily a virus.',
    'Topography is the best clue: temporal → HSV; symmetric thalami → ANE/JE/EEE; anterior horn → EV-D68/polio; infant white matter → parechovirus.',
    'Neonatal HSV is multifocal, often vesicle-free, and increasingly HSV-1; repeat an early negative PCR.',
    'A “relapse” after HSE is often anti-NMDAR encephalitis (27% develop autoimmune encephalitis).',
    'Parechovirus encephalitis typically has no CSF pleocytosis.',
    'Influenza ANE: symmetric thalamic necrosis without inflammation; 27% mortality; RANBP2 in a third of those tested.',
    'Measles has returned; SSPE risk after infancy infection is ~1 in 600, with a median 9.5-year latency.',
    'La Crosse is the leading pediatric arboviral encephalitis in the US; EEE is the deadliest.',
  ],
  cards: [
    { id: 'vir1', front: 'Cowdry A inclusion — description and agents?', back: 'Eosinophilic intranuclear inclusion with a clear halo and marginated chromatin — HSV, VZV (also measles in SSPE).', cite: ['kleinschmidt2001'] },
    { id: 'vir2', front: 'Negri bodies — where and what?', back: 'Eosinophilic cytoplasmic inclusions with inner granules in Purkinje cells and hippocampal neurons — rabies.', cite: ['fooks2017'] },
    { id: 'vir3', front: 'Are Warthin–Finkeldey cells a CNS finding in measles?', back: 'No — they are lymphoid-tissue giant cells. CNS measles shows intranuclear inclusions in neurons and oligodendroglia.', cite: ['garg2008'] },
    { id: 'vir4', front: 'Can HSV IHC type HSV-1 vs HSV-2?', back: 'Generally no — commercial antibodies cross-react; type by PCR.', cite: ['eyzaguirre2008'] },
    { id: 'vir5', front: 'Neonatal HSV CNS disease — timing and a key trap?', back: 'Second–third week of life, often without skin vesicles; early CSF PCR can be negative.', cite: ['kimberlin2004', 'weil2002'] },
    { id: 'vir6', front: 'What fraction of HSE patients develop autoimmune encephalitis afterwards?', back: '27% in a prospective cohort — mostly anti-NMDAR; all had neuronal antibodies.', cite: ['armangue2018'] },
    { id: 'vir7', front: 'EV-A71 neuropathology distribution?', back: 'Spinal cord gray matter, brainstem, hypothalamus, subthalamic and dentate nuclei (rhombencephalitis).', cite: ['wong2008ev71'] },
    { id: 'vir8', front: 'AFM — lesion and associated virus?', back: 'Anterior horn gray-matter myelitis; EV-D68 (rarely detectable in CSF).', cite: ['messacar2018'] },
    { id: 'vir9', front: 'Parechovirus encephalitis in young infants — CSF and imaging?', back: 'Usually no pleocytosis; periventricular white-matter diffusion restriction.', cite: ['britton2016', 'verboon2008'] },
    { id: 'vir10', front: 'Hallmark of acute necrotizing encephalopathy?', back: 'Multifocal symmetric necrosis, especially bilateral thalami, without inflammation; influenza trigger; RANBP2 variants.', cite: ['mizuguchi1995', 'neilson2009'] },
    { id: 'vir11', front: 'Mortality of influenza-associated ANE in US children (2023–2025)?', back: '27%; 63% of survivors had moderate–severe disability at 90 days.', cite: ['silverman2025'] },
    { id: 'vir12', front: 'SSPE risk after measles before 12 months of age?', back: 'About 1 in 609 (1 in 1,367 before age 5); median latency 9.5 years.', cite: ['wendorf2017'] },
    { id: 'vir13', front: 'Varicella and childhood stroke?', back: '31% of young children with arterial ischemic stroke had varicella in the prior year (vs 9% expected).', cite: ['askalan2001'] },
    { id: 'vir14', front: 'Leading cause of pediatric neuroinvasive arboviral disease in the US?', back: 'La Crosse virus (55%); West Nile 41%; EEE caused 10 of 22 deaths.', cite: ['gaensbauer2014'] },
    { id: 'vir15', front: 'Smudge cells indicate…', back: 'Adenovirus.', cite: ['kleinschmidt2001'] },
    { id: 'vir16', front: 'JC virus (PML) cytopathic effect?', back: 'Enlarged oligodendroglial nuclei with glassy amphophilic inclusions, bizarre astrocytes, demyelination; SV40 large-T IHC.', cite: ['eyzaguirre2008'] },
  ],
}

export default content
