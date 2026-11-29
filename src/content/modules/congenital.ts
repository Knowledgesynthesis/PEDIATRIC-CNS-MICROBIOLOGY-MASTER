import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'congenital',
  objectives: [
    'Relate the gestational timing of infection to the type of lesion and to transmission risk.',
    'Distinguish congenital CMV, toxoplasmosis, Zika, rubella, LCMV, varicella, HSV and syphilis by brain, eye and systemic findings — and recognize where they overlap.',
    'Use diagnostic windows correctly (CMV within 21 days; saliva vs urine vs dried blood spot).',
    'Recognize pseudo-TORCH (genetic interferonopathies) when infection studies are negative.',
    'Know current epidemiology: the congenital syphilis surge, cCMV screening, Zika and Oropouche.',
  ],
  sections: [
    {
      id: 'timing',
      title: 'Timing decides the lesion',
      blocks: [
        {
          kind: 'p',
          text: 'A fetal brain infected while neurons are still being generated and migrating develops **malformations**; one infected after the cortex has formed suffers **destruction** — encephalomalacia, calcification, white-matter injury. The same organism can therefore produce lissencephaly at 14 weeks and porencephaly at 30 weeks.',
          cite: ['barkovich1994', 'teissier2014'],
        },
        { kind: 'figure', figure: 'timing-lesions', caption: 'Gestational timing and lesion type. Boundaries are approximate; CMV infection before ~16–18 weeks is associated with lissencephaly, 18–24 weeks with polymicrogyria, later with white-matter lesions and normal gyration.', cite: ['barkovich1994'] },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Transmission rises, severity falls',
          text: 'For both toxoplasmosis and CMV, the chance that the fetus becomes infected **increases** with gestational age, while the chance that an infected fetus is **damaged** decreases. Neurological and hearing damage from CMV is essentially confined to first-trimester (and periconceptional) infection.',
          cite: ['dunn1999', 'chatzakis2020', 'leruezville2020'],
        },
        {
          kind: 'table',
          caption: 'Risk by gestational age at maternal infection',
          head: ['Infection', 'Transmission to fetus', 'Damage once transmitted'],
          rows: [
            ['Toxoplasma (treated mothers)', '6% at 13 weeks → 72% at 36 weeks (overall 29%)', 'Highest early; the peak risk of an infected child with early clinical signs (10%) is at 24–30 weeks'],
            ['CMV, primary maternal infection', '37% first trimester, 40% second, 66% third', 'Fetal insult 19% after first-trimester infection vs <1% later; hearing loss 23% vs ~0%'],
            ['Rubella (with rash)', '>80% in the first 12 weeks, 54% at 13–14 weeks, 25% by the end of the second trimester', 'Defects concentrated in the first 16 weeks'],
            ['Varicella', '—', 'Congenital varicella syndrome 0.4% before 13 weeks, 2.0% at 13–20 weeks, none after 20 weeks'],
          ],
          cite: ['dunn1999', 'chatzakis2020', 'miller1982', 'enders1994'],
        },
      ],
    },
    {
      id: 'compare',
      title: 'The congenital infections side by side',
      blocks: [
        {
          kind: 'table',
          caption: 'Comparative pattern table',
          head: ['Agent', 'Brain', 'Histology', 'Beyond the brain', 'Diagnose by'],
          rows: [
            ['**CMV**', 'Microcephaly; periventricular calcification; ventriculomegaly; polymicrogyria; anterior temporal white-matter cysts; cerebellar hypoplasia', 'Cytomegalic owl-eye cells (ependyma, germinal zone, neurons, endothelium); necrotizing ventriculoencephalitis; microglial nodules', 'Sensorineural hearing loss (most common sequela), chorioretinitis, petechiae, hepatosplenomegaly, growth restriction', 'Saliva or urine PCR within 21 days of birth (confirm saliva with urine)'],
            ['**Toxoplasma**', 'Hydrocephalus (aqueductal obstruction); scattered calcifications incl. basal ganglia; necrotic foci', 'Necrotizing ependymitis and periaqueductal necrosis; tachyzoites at necrotic edges; tissue cysts', 'Chorioretinitis (may appear later); hepatosplenomegaly', 'Serology (IgM/IgA, persistent IgG), PCR, IHC'],
            ['**Zika**', 'Severe microcephaly with collapsed skull; thin cortex with malformations; calcification at the cortical–subcortical junction; ventriculomegaly', 'Infection of neural progenitors; neuronal loss, calcified neurons, scant inflammation', 'Macular scarring and pigmentary mottling; arthrogryposis; early hypertonia', 'RT-PCR and IgM (exposure history)'],
            ['**Rubella**', 'Microcephaly; meningoencephalitis; white-matter vasculopathy and necrosis', 'Mineralizing vasculopathy, perivascular inflammation', 'Cataract, “salt-and-pepper” retinopathy, deafness, PDA/peripheral pulmonary stenosis, blueberry-muffin rash', 'IgM, PCR; maternal immunity status'],
            ['**LCMV**', 'Hydrocephalus or microcephaly; periventricular calcification', 'Meningoencephalitis, periventricular necrosis', 'Chorioretinopathy', 'Serology, PCR; rodent exposure'],
            ['**Varicella**', 'Microcephaly, cortical atrophy, calcification', 'Necrotizing encephalitis, ganglionitis', 'Dermatomal cicatricial scars, limb hypoplasia, chorioretinitis', 'Maternal history; PCR/serology'],
            ['**HSV (in utero, rare)**', 'Hydranencephaly, microcephaly, calcification', 'Necrosis with Cowdry A cells', 'Skin scars/vesicles, microphthalmia, chorioretinitis', 'PCR (surface, blood, CSF)'],
            ['**Syphilis**', 'Leptomeningitis; endarteritis; hydrocephalus', 'Plasma-cell–rich inflammation, obliterative endarteritis; spirochetes on IHC', 'Hepatosplenomegaly, rash, snuffles, osteochondritis; placental villitis, necrotizing funisitis', 'Maternal and infant serology, PCR, *T. pallidum* IHC'],
          ],
          cite: ['rawlinson2017', 'fink2010', 'montoya2004', 'moore2017', 'mlakar2016', 'bonthius2012', 'enders1994', 'kimberlin2004', 'harter1976'],
        },
        { kind: 'tool', tool: 'congenital-mapper' },
      ],
    },
    {
      id: 'calcifications',
      title: 'Calcification patterns — useful, but they overlap',
      blocks: [
        { kind: 'figure', figure: 'calcification-patterns', caption: 'Classic distributions: CMV periventricular, Toxoplasma scattered with basal ganglia, Zika at the cortical–subcortical junction. Treat these as tendencies, not rules.', cite: ['fink2010', 'moore2017'] },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Do not diagnose the organism from the calcification map alone',
          text: [
            'Periventricular calcification also occurs with toxoplasmosis and LCMV; CMV can calcify the parenchyma.',
            'Treated congenital toxoplasmosis calcifications diminished or resolved by 1 year in 75% of infants — absence later does not exclude the diagnosis.',
            'Calcification with negative infectious studies should raise **pseudo-TORCH** (below).',
          ],
          cite: ['patel1996', 'bonthius2012', 'fink2010'],
        },
      ],
    },
    {
      id: 'cmv',
      title: 'Congenital cytomegalovirus',
      blocks: [
        {
          kind: 'stats',
          items: [
            { value: '0.64%', label: 'birth prevalence of congenital CMV in pooled screening studies — the commonest congenital infection', cite: ['kenneson2007'] },
            { value: '~11%', label: 'of infected newborns are symptomatic at birth', cite: ['kenneson2007'] },
            { value: '40–50%', label: 'of neonates infected after first-trimester primary infection develop sequelae', cite: ['leruezville2020'] },
            { value: '28%', label: 'sensitivity of a single-primer dried-blood-spot PCR — far below saliva PCR', cite: ['boppana2010'] },
          ],
        },
        {
          kind: 'p',
          text: 'CMV infects all brain cell types but shows **tropism for stem cells and radial glia**, which explains microcephaly and cortical malformation. In fetal brains at 23–28.5 weeks, microcephaly, extensive cortical lesions, hippocampal abnormalities and olfactory-bulb infection were common, and the density of CMV-positive cells tracked the severity.',
          cite: ['teissier2014'],
        },
        {
          kind: 'list',
          items: [
            '**Test within the first 21 days of life**; after that, postnatal infection (e.g., from breast milk) cannot be excluded.',
            '**Saliva PCR** had 100% sensitivity and 99.9% specificity in newborn screening; confirm a positive saliva result with **urine PCR** because breast milk can contaminate saliva.',
            '**Dried blood spots** allow retrospective diagnosis but miss many infections.',
            'Six months of oral valganciclovir in symptomatic infants did not change hearing at 6 months but modestly improved longer-term hearing and developmental outcomes compared with six weeks — a reason early diagnosis matters.',
          ],
          cite: ['boppana2011', 'boppana2010', 'rawlinson2017', 'kimberlin2015'],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'Newborn CMV screening',
          text: 'Minnesota began universal newborn cCMV screening in 2023 and Connecticut has followed; many other jurisdictions test only infants who fail the hearing screen. Universal screening finds asymptomatic infants who need hearing surveillance.',
          cite: ['mmwrCmvMn'],
        },
      ],
    },
    {
      id: 'toxo',
      title: 'Congenital toxoplasmosis',
      blocks: [
        {
          kind: 'p',
          text: 'The classic picture is chorioretinitis, hydrocephalus and intracranial calcification. Hydrocephalus results from necrotizing ependymitis and **periaqueductal necrosis** that obstructs the aqueduct. Tachyzoites lie at the edges of necrosis; tissue cysts sit in nearby viable brain with little inflammation.',
          cite: ['montoya2004'],
        },
        { kind: 'figure', figure: 'toxo-forms', caption: '*Toxoplasma gondii*: crescent tachyzoites (4–8 × 2–3 µm) at necrotic edges and a tissue cyst packed with bradyzoites.', cite: ['montoya2004'] },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Calcifications can disappear',
          text: 'Of 40 treated newborns with intracranial calcification, 30 (75%) had diminished or resolved calcification by 1 year — and resolution was associated with better neurological outcome.',
          cite: ['patel1996'],
        },
      ],
    },
    {
      id: 'zika',
      title: 'Zika and emerging arboviruses',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Severe microcephaly with a **partially collapsed skull** (overlapping sutures, occipital prominence, redundant scalp).',
            'Thin cerebral cortex with **subcortical calcifications**.',
            '**Macular scarring** and focal pigmentary retinal mottling.',
            '**Congenital contractures** (arthrogryposis).',
            '**Marked early hypertonia** and extrapyramidal signs.',
          ],
          cite: ['moore2017'],
        },
        {
          kind: 'p',
          text: 'These five features are rare with other congenital infections and define congenital Zika syndrome. Neuropathology shows destructive lesions, calcification, hypoplasia and migration disorders; in one autopsy series all infants infected before 28 weeks had arthrogryposis, consistent with anterior horn and peripheral nerve involvement.',
          cite: ['moore2017', 'mlakar2016', 'chimelli2017'],
        },
        {
          kind: 'p',
          text: '**Testing the infant**: Zika RNA (NAAT) on serum and urine plus serum IgM, ideally in the first days of life; test CSF if it is obtained. A negative infant test does not exclude congenital infection — placenta and cord RT-PCR and immunohistochemistry add yield.',
          cite: ['adebanjo2017'],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'Oropouche virus (2024–2025)',
          text: 'During the Americas outbreak, fetal deaths and congenital anomalies (including microcephaly) were reported after maternal Oropouche infection, and vertical transmission is considered possible. How often it happens, and whether timing changes the risk, is not yet known — ask about travel to affected regions.',
          cite: ['cdcOropouche', 'brickley2024'],
        },
      ],
    },
    {
      id: 'others',
      title: 'Rubella, LCMV, varicella and HSV',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Rubella',
              rows: [
                { label: 'Risk', text: 'Congenital infection after maternal rubella with rash: >80% in the first 12 weeks; damage concentrated early.' },
                { label: 'Findings', text: 'Cataract, deafness, cardiac defects (PDA, peripheral pulmonary stenosis), salt-and-pepper retinopathy, microcephaly, blueberry-muffin rash.' },
                { label: 'Now', text: 'Rare where vaccination is high, but it returns with the same gaps that let measles back.' },
              ],
              cite: ['miller1982'],
            },
            {
              title: 'Lymphocytic choriomeningitis virus',
              rows: [
                { label: 'Exposure', text: 'House mice and pet rodents (hamsters).' },
                { label: 'Findings', text: 'Chorioretinopathy with hydrocephalus or microcephaly and periventricular calcification — easily mistaken for CMV or toxoplasmosis.' },
                { label: 'Tip', text: 'Test for LCMV when CMV and Toxoplasma studies are negative.' },
              ],
              cite: ['bonthius2012'],
            },
            {
              title: 'Congenital varicella syndrome',
              rows: [
                { label: 'Risk', text: '0.4% before 13 weeks; 2.0% at 13–20 weeks; no cases after 20 weeks.' },
                { label: 'Findings', text: 'Dermatomal cicatricial scars, limb hypoplasia, microcephaly, cortical atrophy, calcification, chorioretinitis.' },
              ],
              cite: ['enders1994'],
            },
            {
              title: 'HSV acquired in utero',
              rows: [
                { label: 'Frequency', text: 'Uncommon — most neonatal HSV is acquired at delivery.' },
                { label: 'Findings', text: 'Skin scars or vesicles at birth, microcephaly, {{hydranencephaly}}, chorioretinitis, microphthalmia.' },
              ],
              cite: ['kimberlin2004'],
            },
          ],
        },
      ],
    },
    {
      id: 'syphilis',
      title: 'Congenital syphilis',
      blocks: [
        {
          kind: 'stats',
          items: [
            { value: '3,941', label: 'US congenital syphilis cases in 2024 (provisional) — the 12th consecutive annual increase', cite: ['cdcSti2024'] },
            { value: '+82%', label: 'increase from 2,168 cases in 2020', cite: ['cdcSti2024'] },
            { value: '88%', label: 'of 2022 cases involved missed timely testing or adequate treatment in pregnancy', cite: ['mcdonald2023'] },
            { value: '231 + 51', label: 'stillbirths and infant deaths among 3,761 cases in 2022', cite: ['mcdonald2023'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'myth',
          title: '“Treponema pallidum cannot cross the placenta before 16–18 weeks.”',
          text: 'Spirochetes were demonstrated in conceptuses of 9 and 10 weeks’ gestation. Transplacental infection can occur at any stage of pregnancy — the old “Langhans layer barrier” idea is wrong.',
          cite: ['harter1976'],
        },
        {
          kind: 'list',
          items: [
            '**CNS**: leptomeningitis rich in lymphocytes and plasma cells, obliterative endarteritis, hydrocephalus; CSF may show pleocytosis, high protein and a reactive VDRL.',
            '**Placenta and cord**: large pale placenta, villitis, villous immaturity; {{necrotizing funisitis}} (“barber-pole” cord).',
            '**Stains**: spirochetes are invisible on H&E; *T. pallidum* IHC is preferred to silver stains, which also blacken reticulin.',
          ],
          cite: ['woods1996', 'eyzaguirre2008'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Proven or highly probable congenital syphilis (CDC)',
          text: [
            'Any one of: an examination consistent with congenital syphilis; an infant serum nontreponemal titer **fourfold or more** above the maternal titer (use infant serum, not cord blood); or a positive darkfield, PCR or silver stain of placenta, cord, lesions or body fluids.',
            'Evaluate with CSF VDRL, cell count and protein, a CBC with platelets and long-bone radiographs.',
          ],
          cite: ['workowski2021'],
        },
      ],
    },
    {
      id: 'pseudo-torch',
      title: 'Negative infection studies: pseudo-TORCH',
      blocks: [
        {
          kind: 'p',
          text: 'Infants with calcification, microcephaly, white-matter disease and CSF lymphocytosis but negative infection studies may have a genetic **type I interferonopathy** — {{Aicardi–Goutières syndrome}} (TREX1, RNASEH2A/B/C, SAMHD1, ADAR, IFIH1) — which mimics congenital infection clinically and radiologically. Clues: raised CSF interferon-α or interferon-stimulated gene signature, basal ganglia calcification, progressive course and a family history.',
          cite: ['crow2015'],
        },
        {
          kind: 'table',
          caption: 'Genetic mimics worth naming in the report',
          head: ['Mimic', 'Gene', 'Pattern that suggests it'],
          rows: [
            ['Aicardi–Goutières syndrome', 'TREX1, RNASEH2A/B/C, SAMHD1, ADAR, IFIH1', 'Basal ganglia and white-matter calcification, leukodystrophy, CSF lymphocytosis and interferon-α, chilblains, hepatosplenomegaly and thrombocytopenia in the neonatal form'],
            ['Band-like calcification with simplified gyration and polymicrogyria', 'OCLN (tight-junction protein occludin)', 'Continuous band of cortical calcification, polymicrogyria, microcephaly (pseudo-TORCH syndrome 1)'],
            ['USP18 deficiency', 'USP18', 'Severe neonatal pseudo-TORCH (syndrome 2): calcification, hemorrhage, hepatic dysfunction, thrombocytopenia from uncontrolled interferon signaling'],
            ['RNASET2-deficient cystic leukoencephalopathy', 'RNASET2', 'Anterior temporal cysts and multifocal white-matter lesions with a static course — closely resembles congenital CMV on MRI'],
          ],
          cite: ['crow2015', 'odriscoll2010', 'meuwissen2016', 'henneke2009'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Report language',
          text: '“Findings are compatible with a congenital infection; infectious studies are negative — consider a genetic interferonopathy ({{pseudo-TORCH}}), e.g., Aicardi–Goutières syndrome.”',
        },
      ],
    },
  ],
  takeaways: [
    'Early infection malforms (lissencephaly, polymicrogyria); late infection destroys (encephalomalacia, calcification).',
    'Transmission rises with gestational age while severity falls — for both CMV and toxoplasmosis.',
    'CMV: commonest congenital infection (0.64%); test saliva or urine within 21 days; confirm saliva with urine.',
    'Calcification maps are tendencies: CMV periventricular, Toxoplasma scattered, Zika cortical–subcortical; overlap is common.',
    'Zika has five distinctive features, including arthrogryposis and a collapsed skull.',
    'Congenital syphilis keeps rising (3,941 US cases in 2024); *T. pallidum* crosses the placenta at any gestational age.',
    'Negative infection studies with a TORCH-like picture → consider Aicardi–Goutières (pseudo-TORCH).',
  ],
  cards: [
    { id: 'con1', front: 'How does gestational timing change the brain lesion of congenital infection?', back: 'Early (neurogenesis/migration) → malformation; late → destruction (encephalomalacia, calcification, white-matter injury).', cite: ['barkovich1994'] },
    { id: 'con2', front: 'Toxoplasma transmission by gestational age (treated mothers)?', back: '6% at 13 weeks rising to 72% at 36 weeks; overall 29%. Severity is highest early.', cite: ['dunn1999'] },
    { id: 'con3', front: 'CMV fetal insult and hearing loss after first-trimester primary infection?', back: 'Fetal insult ~19% and hearing loss ~23% after transmission; near zero after the first trimester.', cite: ['chatzakis2020'] },
    { id: 'con4', front: 'Window for diagnosing congenital CMV?', back: 'Within 21 days of birth (saliva or urine PCR); later, postnatal infection cannot be excluded.', cite: ['rawlinson2017'] },
    { id: 'con5', front: 'Why confirm a positive saliva CMV PCR with urine?', back: 'Breast milk can contaminate saliva and cause a false positive.', cite: ['rawlinson2017'] },
    { id: 'con6', front: 'Five distinctive features of congenital Zika syndrome?', back: 'Collapsed-skull microcephaly; thin cortex with subcortical calcification; macular scarring/pigment mottling; arthrogryposis; early hypertonia/extrapyramidal signs.', cite: ['moore2017'] },
    { id: 'con7', front: 'Do toxoplasmosis calcifications persist?', back: 'Not always — they diminished or resolved by 1 year in 75% of treated infants.', cite: ['patel1996'] },
    { id: 'con8', front: 'Which rodent-borne virus mimics congenital CMV/toxoplasmosis?', back: 'LCMV: chorioretinopathy, hydrocephalus or microcephaly, periventricular calcification.', cite: ['bonthius2012'] },
    { id: 'con9', front: 'Can T. pallidum cross the placenta in the first trimester?', back: 'Yes — demonstrated at 9–10 weeks; transmission can occur at any gestational age.', cite: ['harter1976'] },
    { id: 'con10', front: 'US congenital syphilis cases in 2024?', back: '3,941 (provisional) — 12th consecutive annual rise.', cite: ['cdcSti2024'] },
    { id: 'con11', front: 'Congenital varicella syndrome risk by gestational age?', back: '0.4% before 13 weeks; 2.0% at 13–20 weeks; none after 20 weeks.', cite: ['enders1994'] },
    { id: 'con12', front: 'TORCH-like infant with negative infection studies and CSF lymphocytosis?', back: 'Consider Aicardi–Goutières syndrome (pseudo-TORCH type I interferonopathy).', cite: ['crow2015'] },
    { id: 'con13', front: 'Which cells does CMV preferentially infect in the fetal brain?', back: 'Neural stem/radial glial cells — explaining microcephaly and malformation.', cite: ['teissier2014'] },
  ],
}

export default content
