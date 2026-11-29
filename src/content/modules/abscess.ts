import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'abscess',
  objectives: [
    'Stage a brain abscess from cerebritis to mature capsule histologically and correlate each stage with imaging.',
    'Predict the organism from the source, age and host — neonatal Gram-negatives, sinogenic S. anginosus, cyanotic heart disease, CGD, post-neurosurgery.',
    'Recognize subdural empyema, epidural abscess and Pott’s puffy tumor and their venous complications.',
    'Diagnose CSF shunt and drain infections, including slow-growing Cutibacterium acnes.',
    'Avoid frozen-section traps: abscess wall vs glioma, necrotic tumor vs abscess, tumefactive demyelination.',
  ],
  sections: [
    {
      id: 'sources',
      title: 'Sources and organisms',
      blocks: [
        {
          kind: 'p',
          text: 'Across 9,699 patients in a systematic review, streptococci (34%) and staphylococci (18%) were the leading isolates and **86%** had a predisposing condition — a contiguous or metastatic focus. Case fatality fell from 40% to 10% over five decades as imaging, neurosurgery and antibiotics improved. In children, sinusitis is the commonest source and the *Streptococcus anginosus* (“milleri”) group the commonest organism.',
          cite: ['brouwer2014', 'felsenstein2013'],
        },
        {
          kind: 'table',
          caption: 'Source → location → organisms',
          head: ['Source', 'Typical location', 'Organisms'],
          rows: [
            ['Frontal/ethmoid sinusitis (adolescents)', 'Frontal lobe; subdural and epidural empyema', '*S. anginosus* group, anaerobes, *H. influenzae*, *S. aureus*'],
            ['Otitis media / mastoiditis', 'Temporal lobe, cerebellum', 'Streptococci, anaerobes, *Proteus*, *Pseudomonas*'],
            ['Dental', 'Frontal lobe', '*S. anginosus*, anaerobes, *Actinomyces*'],
            ['Cyanotic congenital heart disease (right-to-left shunt)', 'Gray–white junction, MCA territory; often after age 2', 'Viridans and *S. anginosus* streptococci, HACEK organisms, anaerobes'],
            ['Endocarditis, bacteremia', 'Multiple, gray–white junction', '*S. aureus*, streptococci'],
            ['Penetrating trauma, neurosurgery', 'At the wound or tract', '*S. aureus*, coagulase-negative staphylococci, Gram-negative rods, *C. acnes*'],
            ['Neonatal meningitis', 'Large, multiple, periventricular', '*Citrobacter koseri*, *Cronobacter*, *Proteus*, *Serratia*, *E. coli*'],
            ['{{Chronic granulomatous disease}}', 'Contiguous with lung or bone', '*Aspergillus*, *Nocardia*, *S. aureus*'],
            ['Transplant, leukemia, steroids', 'Multiple', '*Nocardia*, molds, *Toxoplasma*, *Listeria*, *M. tuberculosis*'],
          ],
          cite: ['felsenstein2013', 'brouwer2014', 'doran1999', 'winkelstein2000', 'wilson2012', 'osborn2007'],
        },
        {
          kind: 'stats',
          items: [
            { value: '38%', label: 'of pediatric brain abscesses grew the S. anginosus (milleri) group; S. aureus led after trauma or neurosurgery', cite: ['felsenstein2013'] },
            { value: '13–20%', label: 'had the “classic triad” of fever, headache and focal deficit (children 13%, all ages 20%)', cite: ['felsenstein2013', 'brouwer2014'] },
            { value: '40 → 10%', label: 'case fatality of brain abscess over five decades', cite: ['brouwer2014'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'ESCMID brain-abscess guideline (2024)',
          text: 'Aspiration or excision is recommended whenever feasible (except toxoplasmosis) to obtain the organism; molecular diagnostics are recommended when cultures are negative. The 2021–2022 rise in pediatric streptococcal intracranial infections in the US turned out to match historical seasonal fluctuations, without excess severity or resistance.',
          cite: ['bodilsen2024', 'accorsi2022'],
        },
      ],
    },
    {
      id: 'stages',
      title: 'From cerebritis to capsule',
      blocks: [
        {
          kind: 'p',
          text: 'Experimental abscesses evolve through four stages: **early cerebritis** (days 1–3), **late cerebritis** (4–9), **early capsule** (10–13) and **late capsule** (≥14). Fibroblasts appear by day 5, yet a true collagen capsule takes two weeks. On CT the lesion can already look ring-enhancing at day 3 — but during cerebritis, delayed images show contrast diffusing into the center; encapsulated abscesses do not fill in.',
          cite: ['britt1981'],
        },
        { kind: 'tool', tool: 'abscess-timeline' },
        { kind: 'figure', figure: 'abscess-zones', caption: 'Mature abscess: necrotic center, granulation tissue with macrophages and new vessels, collagen capsule (thinner medially), and gliosis with edema.', cite: ['britt1981'] },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Why the medial wall is the weak wall',
          text: 'The capsule is thinner on the ventricular side, where white matter is less vascular than the cortex-facing side. Abscesses therefore extend medially, form daughter abscesses and can rupture into the ventricle — causing ventriculitis with a markedly worse outcome.',
          cite: ['britt1981', 'brouwer2014'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Where to look for organisms',
          text: 'Gram stain the pus and the inner wall, where neutrophils meet granulation tissue. Send aspirate for aerobic and anaerobic culture, fungal and AFB culture, and — especially after antibiotics — broad-range 16S rRNA PCR/sequencing, which recovers organisms from culture-negative specimens.',
          cite: ['rampini2011', 'bodilsen2024'],
        },
      ],
    },
    {
      id: 'extra-axial',
      title: 'Subdural empyema, epidural abscess and venous complications',
      blocks: [
        { kind: 'figure', figure: 'extra-axial', caption: 'Compartments: epidural pus is lens-shaped and limited by sutures; subdural pus is crescentic and spreads over the convexity and along the falx; leptomeningeal pus follows the sulci.', cite: ['osborn2007'] },
        {
          kind: 'compare',
          columns: [
            {
              title: 'Subdural empyema',
              tone: 'rose',
              items: [
                'Adolescents: frontal sinusitis; infants: complicates meningitis.',
                'Spreads rapidly over the convexity and into the interhemispheric fissure.',
                'Cortical vein thrombophlebitis → venous infarcts, seizures, edema.',
                'A neurosurgical emergency.',
              ],
            },
            {
              title: 'Epidural abscess',
              tone: 'amber',
              items: [
                'Between bone and dura; limited by sutural dural attachments.',
                'Slower, more indolent.',
                'Usually with osteomyelitis of the overlying bone.',
                '**Pott’s puffy tumor**: frontal bone osteomyelitis with subperiosteal abscess from frontal sinusitis, often with epidural or subdural pus.',
              ],
            },
          ],
          cite: ['osborn2007'],
        },
      ],
    },
    {
      id: 'devices',
      title: 'CSF shunt and drain infections',
      blocks: [
        {
          kind: 'stats',
          items: [
            { value: '11.7%', label: 'of children had a shunt infection within 24 months of an uncomplicated first shunt (7.2% per procedure)', cite: ['simon2009'] },
            { value: '4.1–20.5%', label: 'range of 24-month infection rates across US children’s hospitals', cite: ['simon2009'] },
          ],
        },
        {
          kind: 'list',
          items: [
            '**Organisms**: coagulase-negative staphylococci, *S. aureus*, *Cutibacterium acnes*, Gram-negative rods (peritoneal end, bowel perforation) and, in preterm infants, *Candida*.',
            '**Skin flora is not a contaminant here**: the same organism from repeated CSF samples or hardware is a pathogen.',
            '***C. acnes*** grows slowly — anaerobic cultures should be held for about 10 days.',
            '**CSF** can show only modest pleocytosis; sample the shunt reservoir or drain, culture the hardware, and look for ventriculitis with ependymal granulation and biofilm on the catheter.',
          ],
          cite: ['tunkel2017', 'tamber2014', 'simon2009'],
        },
      ],
    },
    {
      id: 'frozen',
      title: 'Frozen-section traps',
      blocks: [
        {
          kind: 'table',
          caption: 'Lesions that impersonate each other',
          head: ['You might call', 'But it is', 'Tell-tale features'],
          rows: [
            ['Glioma', 'Abscess wall', 'Gemistocytic reactive astrocytes evenly spaced; neutrophils, granulation tissue with new vessels, collagen; organisms on stains'],
            ['Abscess', 'Necrotic high-grade tumor', 'Neoplastic cells at the necrotic edge, palisading; pus-like but no capsule; DWI usually not restricted centrally'],
            ['Glioma or abscess', 'Tumefactive demyelination', 'Sheets of foamy macrophages, Creutzfeldt cells, myelin loss with axonal preservation (LFB + neurofilament)'],
            ['Abscess', 'Subacute infarct', 'Macrophage-rich necrosis in a vascular territory; no neutrophil-rich center'],
          ],
          cite: ['lai2002'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'Imaging helps the frozen section',
          text: 'Central restricted diffusion on DWI favors pus over necrotic tumor; on MR spectroscopy, amino acids (valine, alanine, leucine), acetate and succinate point to a pyogenic abscess.',
          cite: ['lai2002'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'When infection is possible, save fresh tissue',
          text: 'At frozen section, divert fresh tissue to microbiology (bacterial, AFB, fungal culture; molecular studies) before the rest goes into formalin. It cannot be done afterwards.',
          cite: ['bodilsen2024'],
        },
      ],
    },
  ],
  takeaways: [
    'Children: sinusitis is the commonest source and the S. anginosus group the commonest organism; S. aureus after trauma or surgery.',
    'Stages: early cerebritis (1–3 d), late cerebritis (4–9), early capsule (10–13), late capsule (≥14).',
    'Cerebritis may already ring-enhance, but fills in on delayed images; encapsulated abscesses do not.',
    'The capsule is thinnest medially → daughter abscesses and intraventricular rupture.',
    'Aspirate for culture and 16S sequencing (ESCMID 2024); save fresh tissue at frozen section.',
    'Shunt infection affects ~12% of children within 2 years; treat skin flora from hardware as real and hold anaerobic cultures for C. acnes.',
    'Abscess wall vs glioma vs tumefactive demyelination: use neutrophils, collagen, macrophages and LFB/neurofilament.',
  ],
  cards: [
    { id: 'abs1', front: 'Four stages of brain abscess and their days?', back: 'Early cerebritis 1–3; late cerebritis 4–9; early capsule 10–13; late capsule ≥14.', cite: ['britt1981'] },
    { id: 'abs2', front: 'Imaging sign separating cerebritis from an encapsulated abscess?', back: 'Delayed images: contrast diffuses into the center during cerebritis but not after encapsulation.', cite: ['britt1981'] },
    { id: 'abs3', front: 'Why is the abscess capsule thinner medially?', back: 'Poorer white-matter vascularity on the ventricular side → daughter abscesses and intraventricular rupture.', cite: ['britt1981'] },
    { id: 'abs4', front: 'Commonest organism in pediatric brain abscess?', back: 'Streptococcus anginosus (milleri) group (38%); S. aureus after trauma/neurosurgery.', cite: ['felsenstein2013'] },
    { id: 'abs5', front: 'How often is the classic triad present in brain abscess?', back: 'Only 13% of children (20% overall).', cite: ['felsenstein2013', 'brouwer2014'] },
    { id: 'abs6', front: 'Cyanotic heart disease and brain abscess — mechanism and location?', back: 'Right-to-left shunting bypasses pulmonary filtering; gray–white junction in MCA territory, usually after age 2.' },
    { id: 'abs7', front: 'Pott’s puffy tumor?', back: 'Frontal bone osteomyelitis with subperiosteal abscess from frontal sinusitis — often with epidural/subdural extension.', cite: ['osborn2007'] },
    { id: 'abs8', front: 'Shunt infection rate within 24 months of a first pediatric shunt?', back: '11.7% per patient (7.2% per procedure).', cite: ['simon2009'] },
    { id: 'abs9', front: 'Which shunt pathogen needs prolonged anaerobic culture?', back: 'Cutibacterium acnes — hold anaerobic cultures about 10 days.', cite: ['tunkel2017'] },
    { id: 'abs10', front: 'MR spectroscopy peaks favoring pyogenic abscess over necrotic tumor?', back: 'Amino acids (valine, alanine, leucine), acetate, succinate.', cite: ['lai2002'] },
    { id: 'abs11', front: 'ESCMID 2024 on diagnosis of brain abscess?', back: 'Aspirate/excise whenever feasible (except toxoplasmosis); molecular diagnostics when cultures are negative.', cite: ['bodilsen2024'] },
    { id: 'abs12', front: 'Subdural empyema vs epidural abscess spread?', back: 'Subdural spreads widely over the convexity and falx; epidural is lens-shaped, limited by sutures.', cite: ['osborn2007'] },
  ],
}

export default content
