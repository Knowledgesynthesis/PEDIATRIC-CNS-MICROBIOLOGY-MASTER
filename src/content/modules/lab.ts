import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'lab',
  objectives: [
    'Choose special stains by the pattern of inflammation and interpret their colours, morphology and mimics.',
    'Use immunohistochemistry and in-situ hybridization appropriately, knowing cross-reactivity limits.',
    'Apply targeted PCR, broad-range 16S/ITS sequencing and metagenomics — and recognize contamination and latent-virus false positives.',
    'Recognize the ultrastructure of the main CNS viruses and when electron microscopy still helps.',
    'Handle specimens so that every diagnostic option stays open, safely.',
  ],
  sections: [
    {
      id: 'stains',
      title: 'Special stains: the matrix',
      blocks: [
        {
          kind: 'p',
          text: 'H&E shows the **host reaction**, and the pattern of inflammation decides which special stains to order: neutrophilic → Gram and fungal stains; granulomatous → acid-fast and fungal stains; necrotizing in an immunocompromised host → fungal, acid-fast, Toxoplasma and viral immunostains.',
          cite: ['woods1996'],
        },
        {
          kind: 'table',
          caption: 'Stain → target → result → mimics',
          head: ['Stain', 'Principle / target', 'Positive organisms', 'Mimics and limits'],
          rows: [
            ['Tissue Gram (Brown–Hopps, Brown–Brenn)', 'Crystal violet retained by thick peptidoglycan', 'Gram-positive blue-black, Gram-negative red; *Candida* positive', 'Treated or dead bacteria stain variably; mycobacteria and spirochetes are missed'],
            ['GMS', 'Oxidized polysaccharides reduce silver', 'Fungi (black); *Nocardia*/*Actinomyces*; Acanthamoeba cyst walls', 'CMV cytoplasmic inclusions, corpora amylacea, melanin, debris; weak with Mucorales'],
            ['PAS ± diastase', 'Periodic acid → aldehydes → Schiff', 'Fungi; *Toxoplasma* bradyzoites; amebic cysts', 'Glycogen (diastase removes it), mucins, corpora amylacea'],
            ['Mucicarmine / Alcian blue', 'Acidic mucopolysaccharide', '*Cryptococcus* capsule', 'Capsule-deficient strains weak; *Blastomyces* wall may stain'],
            ['{{Fontana–Masson}}', 'Argentaffin reaction for melanin', 'Dematiaceous molds; *Cryptococcus* wall', 'Other melanin and argentaffin material'],
            ['Ziehl–Neelsen', 'Carbol fuchsin resists strong acid-alcohol', 'Mycobacteria', 'Scarce bacilli — sensitivity is low; *Nocardia* often negative'],
            ['Fite (modified acid-fast)', 'Gentle decolorization', '*Nocardia*, *M. leprae*, weakly acid-fast organisms', 'Not specific for mycobacteria'],
            ['Auramine–rhodamine', 'Fluorochrome binds mycolic acid', 'Mycobacteria (fluorescent)', 'Needs a fluorescence microscope; confirm morphology'],
            ['Giemsa / Wright', 'Romanowsky dyes', '*Toxoplasma*, *Leishmania*, *Plasmodium*, *Histoplasma*, amebae in CSF', '{{Kinetoplast}} separates *Leishmania* from *Histoplasma*'],
            ['Warthin–Starry / Steiner', 'Silver impregnation', 'Spirochetes, *Bartonella*', 'Reticulin and melanin also blacken — prefer IHC for *T. pallidum*'],
            ['Calcofluor white', 'Binds chitin and cellulose (fluorescent)', 'Fungi, Acanthamoeba cysts', 'Smears and frozen sections; not for routine FFPE screening'],
          ],
          cite: ['woods1996', 'guarner2011', 'lazcano1993', 'eyzaguirre2008'],
        },
        { kind: 'tool', tool: 'stain-bench' },
      ],
    },
    {
      id: 'ihc',
      title: 'Immunohistochemistry and in-situ hybridization',
      blocks: [
        {
          kind: 'p',
          text: 'IHC earns its place when organisms are sparse, morphology is altered by treatment, cytopathic effect is equivocal, or fresh tissue was not saved for culture. Its specificity is only as good as the antibody — know the cross-reactions.',
          cite: ['eyzaguirre2008'],
        },
        {
          kind: 'table',
          caption: 'Pathogen-directed stains in CNS work',
          head: ['Target', 'Pattern', 'Caveat'],
          rows: [
            ['CMV', 'Nuclear ± cytoplasmic', 'Detects infected cells without inclusions; highly specific'],
            ['HSV-1/HSV-2', 'Nuclear and cytoplasmic in neurons and glia', 'Antibodies cross-react between types — type by PCR; strongest early'],
            ['VZV', 'Neurons, glia, arterial wall in vasculopathy', 'Reference-lab availability varies'],
            ['Adenovirus', 'Nuclear (smudge cells)', '—'],
            ['SV40 large T antigen', 'Oligodendroglial nuclei in {{PML}}', 'Cross-reacts with JC and BK virus T antigen (useful here)'],
            ['*Toxoplasma gondii*', 'Tachyzoites and cysts', 'Possible cross-reaction with related coccidia'],
            ['*Treponema pallidum*', 'Spirochetes', 'More sensitive and specific than silver stains'],
            ['EBER in-situ hybridization', 'Nuclear EBV RNA', 'Lymphoproliferative disease (PTLD, lymphoma)'],
            ['Free-living amebae', 'Trophozoites and cysts', 'Immunofluorescence/IHC and PCR at reference laboratories'],
            ['Prion protein', 'Synaptic, perivacuolar, plaque', 'Requires pretreatment; reference laboratory only'],
          ],
          cite: ['eyzaguirre2008', 'visvesvara2007', 'hermann2021'],
        },
      ],
    },
    {
      id: 'molecular',
      title: 'Molecular methods',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Targeted PCR',
              rows: [
                { label: 'Best for', text: 'A specific question: HSV, VZV, enterovirus, parechovirus, *M. tuberculosis*, *Toxoplasma*, JC virus.' },
                { label: 'Watch', text: 'Early HSV PCR can be negative; positivity for latent viruses (HHV-6, EBV) does not prove disease.' },
              ],
              cite: ['weil2002'],
            },
            {
              title: 'Broad-range 16S rRNA (bacteria) and ITS (fungi) sequencing',
              rows: [
                { label: 'Performance', text: '16S PCR agreed with culture in >90% and identified pathogens in culture-negative specimens, especially after antibiotics.' },
                { label: 'Watch', text: 'Polymicrobial abscesses give mixed sequences; contamination from reagents or the microtome; FFPE lowers sensitivity — fresh tissue is best.' },
              ],
              cite: ['rampini2011', 'bodilsen2024'],
            },
            {
              title: 'Metagenomic sequencing (mNGS)',
              rows: [
                { label: 'Performance', text: 'In a multicenter prospective study, {{mNGS}} found 13 of 58 infections (22%) missed by all clinical testing; over seven years of clinical use, sensitivity was 63% and specificity 99.6%.' },
                { label: 'Misses', text: 'Serology-only diagnoses, infections diagnosed only in tissue, and low pathogen loads in CSF.' },
                { label: 'Use', text: 'Unexplained meningoencephalitis after first-line testing; immunocompromised hosts; suspected rare agents (*Balamuthia*, *Leptospira*, novel viruses).' },
              ],
              cite: ['wilson2019', 'benoit2024', 'chiu2019'],
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'A sequence is not a diagnosis',
          text: 'Interpret every molecular result against the histology: is there inflammation, necrosis or cytopathic effect where the organism should be? Skin flora in a single sample, latent herpesvirus DNA and reagent contaminants are common false leads.',
          cite: ['chiu2019', 'wilson2019'],
        },
      ],
    },
    {
      id: 'em',
      title: 'Electron microscopy',
      blocks: [
        {
          kind: 'table',
          caption: 'Ultrastructure of CNS viruses',
          head: ['Virus family', 'Size and shape', 'Location / clue'],
          rows: [
            ['Herpesviruses (HSV, VZV, CMV)', 'Capsid ~100 nm; enveloped virion 150–200 nm', 'Nuclear capsids, envelope acquired at the nuclear membrane'],
            ['Adenovirus', '70–90 nm icosahedral, non-enveloped', 'Nuclear paracrystalline arrays'],
            ['Polyomavirus (JC)', '~40 nm round particles; filamentous forms', 'Oligodendroglial nuclei'],
            ['Paramyxovirus (measles)', 'Tubular nucleocapsids ~15–20 nm', 'Intranuclear and cytoplasmic in {{SSPE}}'],
            ['Rhabdovirus (rabies)', 'Bullet-shaped, ~75 × 180 nm', 'Budding from membranes near Negri bodies'],
            ['Enterovirus', '~30 nm icosahedral', 'Cytoplasmic crystalline arrays'],
          ],
          cite: ['goldsmith2009'],
        },
        {
          kind: 'p',
          text: 'EM is rarely first-line now, but it remains a catch-all for unexpected or emerging agents because it needs no prior hypothesis about the pathogen. Glutaraldehyde-fixed tissue is ideal; formalin-fixed and even paraffin tissue can be reprocessed.',
          cite: ['goldsmith2009'],
        },
      ],
    },
    {
      id: 'handling',
      title: 'Specimen handling and biosafety',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Split fresh tissue first', text: 'Before formalin: bacterial, mycobacterial and fungal culture; a frozen portion for molecular tests. These cannot be added later.' },
            { title: 'Touch preparations', text: 'Smears from fresh tissue give same-day Gram, calcofluor or Giemsa results.' },
            { title: 'Frozen section with care', text: 'Avoid freezing suspected tuberculosis or prion tissue (aerosols, contamination); suspected rabies needs public-health coordination.' },
            { title: 'CSF and pus', text: 'Room temperature, rapid transport, adequate volume; keep a frozen aliquot.' },
            { title: 'Ask for the reference tests early', text: 'Amebae, rabies, prions, arboviruses and measles involve public-health and reference laboratories — call before the specimen is exhausted.' },
          ],
          cite: ['woods1996', 'bodilsen2024', 'brown1990'],
        },
      ],
    },
  ],
  takeaways: [
    'Let the inflammatory pattern choose the stains; H&E shows the host, special stains show the organism.',
    'GMS is a superb but non-specific screen — CMV inclusions, amebic cysts, Nocardia and corpora amylacea are GMS-positive.',
    'Modified acid-fast (Fite) separates Nocardia from Actinomyces; ZN can miss Nocardia.',
    'HSV IHC does not type HSV-1 vs 2; T. pallidum IHC beats silver stains; SV40 IHC marks JC virus.',
    '16S sequencing rescues culture-negative abscesses; mNGS finds ~1 in 5 infections missed by standard testing but is not a screen.',
    'Split fresh tissue for culture and molecular studies before fixation — always.',
  ],
  cards: [
    { id: 'lab1', front: 'Which stain distinguishes Nocardia from Actinomyces?', back: 'Modified acid-fast (Fite/Kinyoun with weak acid): Nocardia positive, Actinomyces negative.', cite: ['woods1996'] },
    { id: 'lab2', front: 'Name four GMS-positive non-fungal things.', back: 'CMV cytoplasmic inclusions, Acanthamoeba cysts, Nocardia/Actinomyces, corpora amylacea (also melanin).', cite: ['woods1996'] },
    { id: 'lab3', front: 'Which IHC marks JC virus?', back: 'SV40 large T antigen (cross-reacts with JCV/BKV T antigen).', cite: ['eyzaguirre2008'] },
    { id: 'lab4', front: 'Preferred tissue test for Treponema pallidum?', back: 'T. pallidum IHC — more sensitive and specific than silver stains.', cite: ['eyzaguirre2008'] },
    { id: 'lab5', front: 'Concordance of 16S rRNA PCR with culture?', back: '>90%, and it identifies pathogens in culture-negative samples.', cite: ['rampini2011'] },
    { id: 'lab6', front: 'Proportion of CNS infections found only by mNGS in the prospective PDAID study?', back: '13 of 58 (22%).', cite: ['wilson2019'] },
    { id: 'lab7', front: 'Why can mNGS miss an infection?', back: 'Serology-only diagnoses, infection confined to tissue, low CSF pathogen load.', cite: ['wilson2019'] },
    { id: 'lab8', front: 'Ultrastructure of rabies virus?', back: 'Bullet-shaped particles ~75 × 180 nm.', cite: ['goldsmith2009'] },
    { id: 'lab9', front: 'Ultrastructure in SSPE?', back: 'Tubular paramyxovirus nucleocapsids (~15–20 nm) in nuclei and cytoplasm.', cite: ['goldsmith2009'] },
    { id: 'lab10', front: 'Giemsa separates Leishmania from Histoplasma by…', back: 'The kinetoplast (Leishmania); Histoplasma is GMS-positive without a kinetoplast.', cite: ['woods1996'] },
    { id: 'lab11', front: 'First step with possibly infected fresh tissue?', back: 'Split it for culture and molecular testing before formalin.', cite: ['bodilsen2024'] },
  ],
}

export default content
