import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'pitfalls',
  objectives: [
    'Recognize the morphologic look-alikes that produce false-positive and false-negative organism calls.',
    'Keep the non-infectious mimics of encephalitis, abscess and meningitis in the differential — and know their tell-tale features.',
    'Anticipate laboratory traps: false-negative and false-positive tests, contaminants, specimen handling errors.',
    'Apply a pre-sign-out checklist that catches the common errors.',
  ],
  sections: [
    {
      id: 'morphology-traps',
      title: 'Morphologic look-alikes',
      blocks: [
        {
          kind: 'table',
          caption: 'Looks like… actually…',
          head: ['Looks like', 'May actually be', 'Tell-tale', 'Resolve with'],
          rows: [
            ['CMV-infected cell', 'Gemistocyte, reactive endothelial cell, ganglion cell', 'CMV has cytomegaly + nuclear inclusion with halo + granular cytoplasmic inclusions', 'CMV IHC'],
            ['Yeast on GMS', 'CMV cytoplasmic inclusions, corpora amylacea, Acanthamoeba cysts', 'Location (inside cells / perivascular), uniformity, budding', 'H&E correlation, PAS, IHC'],
            ['Macrophage', 'Free-living ameba', 'Ameba: large central {{karyosome}}; CD68-negative', 'CD68, reference IIF/IHC, PCR'],
            ['Histoplasma', '*Toxoplasma* tachyzoites, *Leishmania*, apoptotic debris', 'GMS+ budding yeast vs GMS− crescents vs {{kinetoplast}}', 'GMS, Giemsa, *Toxoplasma* IHC'],
            ['Aspergillus', '*Fusarium*, *Scedosporium*, folded Mucorales', 'Width, septa and branching overlap; crush artifact', 'Culture, fungal sequencing'],
            ['Fungal hyphae', '*Nocardia*', 'Nocardia ≈1 µm, beaded; modified AFB+', 'Fite, Gram, culture'],
            ['Malaria pigment', 'Formalin (acid hematin) pigment', '{{Formalin pigment}} lies extracellularly over tissue', 'Check location; picric acid removes formalin pigment'],
            ['Viral inclusion', 'Marinesco body, nuclear pseudoinclusion, apoptotic body', 'Marinesco bodies sit in pigmented brainstem neurons and increase with age', 'IHC/PCR before calling a virus'],
            ['Neuronophagia (viral)', 'Neuronophagia after hypoxia-ischemia', 'Microglia clear any dead neuron', 'Distribution, inclusions, IHC'],
            ['Granulomas = TB', 'Fungi, amebae, *Treponema*, *Brucella*, sarcoid, foreign body', 'Exposure, eosinophils, trophozoites, polarizable material', 'AFB + GMS + cultures + PCR'],
            ['Abscess cavity', 'Postmortem gas-forming bacterial artifact (“Swiss cheese”)', 'No inflammatory reaction around the holes', 'Look for a cellular host response'],
          ],
          cite: ['eyzaguirre2008', 'woods1996', 'visvesvara2007', 'shah2013', 'wilson2012', 'kleinschmidt2001'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'The two-question rule',
          text: 'Before calling an organism: (1) is it the right size and shape on **two** stains? (2) is there a host reaction where it sits? A “fungus” with no inflammation, no necrosis and no tissue invasion needs a second look.',
          cite: ['guarner2011'],
        },
      ],
    },
    {
      id: 'pattern-traps',
      title: 'Non-infectious mimics',
      blocks: [
        {
          kind: 'table',
          caption: 'Patterns that look infectious but are not',
          head: ['Mimic', 'Masquerades as', 'Clues', 'Confirm'],
          rows: [
            ['Anti-NMDAR (and other autoimmune) encephalitis', 'Viral encephalitis; “relapse” after HSE', 'Psychiatric onset, dyskinesias, autonomic instability; follows HSE in ~a quarter of cases', 'CSF and serum neuronal antibodies'],
            ['{{ADEM}}', 'Viral encephalitis', 'First polyfocal demyelinating event with encephalopathy (IPMSSG criteria); perivenous demyelination with macrophages', 'MRI pattern; MOG-IgG; LFB + neurofilament on biopsy'],
            ['{{Rasmussen encephalitis}}', 'Chronic viral encephalitis', 'Unilateral, progressive, intractable focal epilepsy; T-cell encephalitis with nodules', 'Clinical-radiologic criteria'],
            ['Hemophagocytic lymphohistiocytosis', 'Encephalitis, ADEM', 'Fever, cytopenias, high ferritin; perivascular lymphohistiocytic infiltrates', 'HLH criteria, genetics'],
            ['{{Acute necrotizing encephalopathy}}', 'HSV or arboviral encephalitis', 'Symmetric thalamic necrosis, no inflammation, influenza', 'Imaging pattern; RANBP2'],
            ['Leukemia / lymphoma', 'Lymphocytic meningitis', 'Monotonous atypical cells, blasts on cytospin', 'Flow cytometry, IHC'],
            ['Tumefactive demyelination', 'Abscess, glioma', 'Foamy macrophages, Creutzfeldt cells, axons preserved', 'LFB/neurofilament, CD68'],
            ['{{Leigh syndrome}}', 'Encephalitis, prion disease', 'Bilateral symmetric spongiform necrosis, capillary proliferation', 'Lactate, genetics'],
            ['{{Aicardi–Goutières syndrome}}', 'Congenital infection ({{pseudo-TORCH}})', 'Calcification, CSF lymphocytosis, negative infection tests', 'Interferon signature, genetics'],
            ['Toxic–metabolic encephalopathy', 'Encephalitis outbreak', 'Hypoglycemia, toxin exposure (e.g., litchi), no inflammation', 'Glucose, toxicology, epidemiology'],
          ],
          cite: ['armangue2018', 'titulaer2013', 'pohl2016', 'krupp2013', 'bien2005', 'horne2008', 'mizuguchi1995', 'lake2016', 'crow2015', 'shrivastava2017'],
        },
        { kind: 'tool', tool: 'pattern-navigator' },
      ],
    },
    {
      id: 'lab-traps',
      title: 'Laboratory traps',
      blocks: [
        {
          kind: 'compare',
          columns: [
            {
              title: 'False negatives',
              tone: 'rose',
              items: [
                'HSV PCR early in encephalitis — repeat.',
                'Multiplex panel for HSV and *Cryptococcus* — send HSV PCR and CrAg.',
                '{{Xpert Ultra}} for TBM (≈47% sensitive).',
                'Cultures after antibiotics (meningococcus sterile ≤2 h).',
                'Formalin-only specimens: no culture possible.',
                'Dried blood spot CMV PCR.',
              ],
            },
            {
              title: 'False positives',
              tone: 'amber',
              items: [
                'Latent or integrated HHV-6/EBV DNA.',
                'Saliva CMV from breast milk — confirm with urine.',
                'Single skin-flora isolate from a non-device CSF.',
                'Reagent and environmental contamination in 16S/{{mNGS}}.',
                'Maternal IgG in infant serology.',
              ],
            },
            {
              title: 'Handling errors',
              tone: 'sky',
              items: [
                'Refrigerated or delayed CSF for amebae and cell counts.',
                'Too little CSF for TB/fungal culture.',
                'Cell count from the first (bloody) tube.',
                'Frozen section of suspected TB or prion tissue.',
                'No fresh tissue diverted at frozen section.',
              ],
            },
          ],
          cite: ['weil2002', 'tansarli2020', 'donovan2020', 'kanegaye2001', 'boppana2010', 'rawlinson2017', 'boulware2014', 'capewell2015'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Skin flora is sometimes the pathogen',
          text: 'Coagulase-negative staphylococci and *Cutibacterium acnes* from a CSF shunt, drain or hardware — especially if repeated — are real pathogens. Hold anaerobic cultures long enough to grow *C. acnes*.',
          cite: ['tunkel2017', 'simon2009'],
        },
      ],
    },
    {
      id: 'pediatric-traps',
      title: 'Pediatric-specific traps',
      blocks: [
        {
          kind: 'list',
          items: [
            'Applying older-child CSF limits to a neonate — or neonatal limits to a toddler.',
            'Excluding neonatal HSV because there are no vesicles.',
            'Excluding parechovirus because the CSF is acellular.',
            'Assuming GBS in a preterm infant with early-onset sepsis (*E. coli* is now more common).',
            'Missing the abscess in neonatal *Citrobacter* or *Cronobacter* meningitis.',
            'Calling germinal matrix, external granular layer or fetal microglial clusters “inflammation”.',
            'Forgetting inborn errors of immunity when the organism does not fit the child.',
            'Forgetting measles ({{SSPE}}) in an unvaccinated child with progressive decline — now relevant again.',
          ],
          cite: ['thomson2018', 'kimberlin2004', 'britton2016', 'stoll2020', 'doran1999', 'verney2010', 'wendorf2017'],
        },
      ],
    },
    {
      id: 'checklist',
      title: 'A pre-sign-out checklist',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Does the host fit the organism?', text: 'Age, immune status, vaccines, exposures, devices. A mismatch is a finding — report it.' },
            { title: 'Is the pattern explained?', text: 'Compartment, inflammatory type and tempo all consistent with the proposed agent.' },
            { title: 'Have I looked where organisms hide?', text: 'Necrotic edges, vessel walls, macrophages, abscess inner wall, ependyma.' },
            { title: 'Is the call made on two lines of evidence?', text: 'Morphology plus stain, IHC, culture or molecular result.' },
            { title: 'Have I named what morphology cannot exclude?', text: '“Aspergillus-like… Fusarium/Scedosporium not excluded”; “consistent with…”.' },
            { title: 'Are the right tests pending or recommended?', text: 'Culture, sequencing, reference-lab tests, immunology work-up, public-health notification.' },
          ],
          cite: ['guarner2011', 'shah2013'],
        },
        {
          kind: 'p',
          text: 'Work through the full approach in the [[Sign-out framework|/framework]] and drill the traps in the [[Morphology atlas|/tools/atlas]].',
        },
      ],
    },
  ],
  takeaways: [
    'Confirm every organism on two lines of evidence and check for a host reaction where it sits.',
    'GMS-positive is not “fungus”: CMV inclusions, amebic cysts, corpora amylacea and Nocardia all stain.',
    'Amebae impersonate macrophages; formalin pigment impersonates malaria pigment.',
    'Encephalitis mimics: anti-NMDAR (including after HSE), ADEM, Rasmussen, HLH, ANE, Leigh.',
    'Know your false negatives (early HSV PCR, Xpert Ultra, panels for crypto/HSV) and false positives (latent herpesviruses, breast-milk CMV).',
    'In shunts, skin flora can be the pathogen — and C. acnes needs prolonged culture.',
  ],
  cards: [
    { id: 'pit1', front: 'Distinguish a CMV cell from a reactive astrocyte.', back: 'CMV: cytomegaly + nuclear inclusion with halo + granular cytoplasmic inclusions, CMV IHC+. Reactive cells lack inclusions.', cite: ['eyzaguirre2008'] },
    { id: 'pit2', front: 'How do you separate amebae from macrophages?', back: 'Amebae have a large central karyosome and are CD68-negative; confirm with reference IIF/IHC/PCR.', cite: ['visvesvara2007'] },
    { id: 'pit3', front: 'Formalin pigment vs hemozoin?', back: 'Formalin pigment lies extracellularly over tissue; hemozoin is inside parasitized RBCs/phagocytes.' },
    { id: 'pit4', front: 'Post-HSE neurological worsening with negative HSV PCR?', back: 'Suspect anti-NMDAR (autoimmune) encephalitis — 27% develop AE after HSE.', cite: ['armangue2018'] },
    { id: 'pit5', front: 'Hypoxic neuronal death and neuronophagia — viral?', back: 'Not necessarily: microglia clear any dead neuron. Look for inclusions, distribution, IHC.' },
    { id: 'pit6', front: 'A pseudo-TORCH mimic of congenital infection?', back: 'Aicardi–Goutières syndrome (type I interferonopathy).', cite: ['crow2015'] },
    { id: 'pit7', front: 'Skin flora in CSF — when is it real?', back: 'From shunts/drains/hardware, especially repeated isolates; hold anaerobic cultures for C. acnes.', cite: ['tunkel2017'] },
    { id: 'pit8', front: 'Two sources of false-positive CMV in a newborn?', back: 'Saliva contaminated by breast milk; testing after 21 days (postnatal infection).', cite: ['rawlinson2017'] },
    { id: 'pit9', front: 'Unilateral progressive T-cell encephalitis with intractable focal seizures?', back: 'Rasmussen encephalitis — not a chronic viral infection.', cite: ['bien2005'] },
    { id: 'pit10', front: 'Holes in postmortem brain without any host reaction?', back: 'Gas-forming bacterial artifact (“Swiss cheese brain”) — not abscesses or spongiform change.' },
  ],
}

export default content
