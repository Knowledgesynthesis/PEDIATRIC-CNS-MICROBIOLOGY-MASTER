import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'fungal',
  objectives: [
    'Identify fungal forms in tissue — yeasts, pseudohyphae, septate and pauciseptate hyphae, pigmented forms and spherules — using size as a ruler.',
    'Choose and interpret GMS, PAS, mucicarmine, Alcian blue, Fontana–Masson and calcofluor, and know their mimics.',
    'Match fungi to host settings: prematurity, neutropenia/HSCT, chronic granulomatous disease, diabetic ketoacidosis, T-cell defects, CARD9 deficiency and endemic exposure.',
    'Recognize the main tissue patterns: angioinvasion with infarction, microabscesses, granulomatous basal meningitis and gelatinous pseudocysts.',
    'Report molds descriptively and send tissue for culture and sequencing, because histology alone misidentifies about one in five.',
  ],
  sections: [
    {
      id: 'morphology',
      title: 'Morphology: size is your ruler',
      blocks: [
        {
          kind: 'p',
          text: 'Very few fungi have truly specific tissue morphology. Describe what you see — form, width, septation, branching, budding, capsule, pigment, host reaction and tissue or vessel invasion — then list the organisms that look like that and recommend culture or molecular identification.',
          cite: ['guarner2011'],
        },
        { kind: 'figure', figure: 'yeast-compare', caption: 'Yeast-like forms by size: Histoplasma 2–4 µm (intracellular), Candida 3–5 µm, Cryptococcus 4–10 µm (variable, capsule), Blastomyces 8–15 µm (broad-based bud), Coccidioides spherules 20–100+ µm — and the Acanthamoeba cyst, a GMS-positive mimic.', cite: ['guarner2011', 'lazcano1993'] },
        { kind: 'figure', figure: 'hyphae-compare', caption: 'Filaments: Aspergillus-like septate hyphae (3–6 µm, acute dichotomous branching), Mucorales ribbons (6–25 µm, pauciseptate, wide-angle), Candida pseudohyphae, and Nocardia (≈1 µm, a bacterium).', cite: ['guarner2011', 'wilson2012'] },
        {
          kind: 'table',
          caption: 'Fungal forms in tissue',
          head: ['Organism', 'Form and size', 'Key feature', 'CNS pattern'],
          rows: [
            ['*Candida*', 'Yeasts 3–5 µm + pseudohyphae (± true hyphae)', 'Constrictions at septa (“sausage links”); Gram-positive', 'Meningitis, ventriculitis, microabscesses (preterm infants)'],
            ['*Cryptococcus*', 'Round yeasts 4–10 µm (2–20), narrow-based buds', 'Capsule: clear halo on H&E, mucicarmine/Alcian blue+; Fontana–Masson+ wall', 'Basal meningitis, gelatinous pseudocysts in basal ganglia'],
            ['*Histoplasma*', 'Oval yeasts 2–4 µm inside macrophages', 'Uniform, narrow-based buds; no {{kinetoplast}}', 'Chronic meningitis, granulomas (disseminated disease)'],
            ['*Blastomyces*', 'Yeasts 8–15 µm, thick double-contoured wall', 'Broad-based budding; multinucleate', 'Abscess, granulomas'],
            ['*Coccidioides*', 'Spherules 20–100+ µm with 2–5 µm endospores', 'Released endospores mimic small yeasts', 'Basilar granulomatous meningitis with eosinophils, vasculitis, hydrocephalus'],
            ['*Aspergillus* (and look-alikes)', 'Hyaline septate hyphae 3–6 µm, parallel walls', 'Regular acute-angle (~45°) dichotomous branching', 'Angioinvasion, hemorrhagic infarcts, abscess'],
            ['Mucorales', 'Broad hyphae 6–25 µm, few septa', 'Ribbon-like, folded, irregular wide-angle branching', 'Rhino-orbito-cerebral disease, angioinvasion, infarction'],
            ['Dematiaceous molds', 'Pigmented hyphae and yeast-like cells', 'Brown on H&E; Fontana–Masson+', 'Brain abscess, often in immunocompetent hosts'],
          ],
          cite: ['guarner2011', 'kauffman2007', 'johnson2006', 'williamson2017', 'revankar2004', 'cornely2019'],
        },
        { kind: 'tool', tool: 'fungal-key' },
      ],
    },
    {
      id: 'hosts',
      title: 'Host and route predict the fungus',
      blocks: [
        {
          kind: 'table',
          caption: 'Settings and their fungi',
          head: ['Host', 'Fungus', 'Notes'],
          rows: [
            ['Extremely low-birth-weight infant', '*Candida* (*C. albicans*, *C. parapsilosis*)', '7% of ELBW infants developed candidiasis; 48% of those with Candida meningitis had **negative blood cultures**'],
            ['Neutropenia, leukemia, HSCT', '*Aspergillus*, Mucorales, *Fusarium*, *Candida*', 'Angioinvasive molds; hemorrhagic infarcts'],
            ['{{Chronic granulomatous disease}}', '*Aspergillus* (including *A. nidulans*); also *Nocardia*, *Burkholderia*, *Serratia*', 'Brain abscess by direct extension from lung or bone'],
            ['Diabetic ketoacidosis, iron overload', 'Mucorales', 'Rhino-orbito-cerebral spread with infarction'],
            ['T-cell defects, advanced HIV, transplant', '*Cryptococcus*, *Histoplasma*', 'Meningitis may be nearly acellular'],
            ['Otherwise healthy child with CNS candidiasis', '*Candida*', 'Test for **CARD9 deficiency**'],
            ['Endemic exposure', '*Coccidioides* (Southwest US, Mexico), *Histoplasma*, *Blastomyces*, *C. gattii*', 'Ask about travel and residence'],
            ['No immunodeficiency, brain abscess', 'Dematiaceous molds (*Cladophialophora bantiana*)', 'More than half of reported CNS phaeohyphomycoses had no known immunodeficiency'],
          ],
          cite: ['benjamin2006', 'pana2016', 'winkelstein2000', 'lanternier2015', 'revankar2004', 'williamson2017', 'johnson2006'],
        },
        {
          kind: 'stats',
          items: [
            { value: '48%', label: 'of ELBW infants with Candida meningitis had negative blood cultures — do the lumbar puncture', cite: ['benjamin2006'] },
            { value: '73%', label: 'of ELBW infants with candidiasis died or had neurodevelopmental impairment', cite: ['benjamin2006'] },
            { value: '46%', label: 'of children with mucormycosis had a hematological malignancy; 16% were HSCT recipients', cite: ['pana2016'] },
            { value: '>50%', label: 'of CNS phaeohyphomycosis cases occurred without known immunodeficiency', cite: ['revankar2004'] },
          ],
        },
      ],
    },
    {
      id: 'patterns',
      title: 'Tissue patterns',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Angioinvasion and infarction',
              rows: [
                { label: 'Organisms', text: 'Mucorales and *Aspergillus* (also *Fusarium*, *Scedosporium*).' },
                { label: 'Look for', text: 'Hyphae within vessel walls and lumens, thrombosis, hemorrhagic necrosis; Mucorales also spread along nerves.' },
                { label: 'Pitfall', text: 'Neutrophils may be scant in neutropenic hosts — necrosis with hyphae and little inflammation is typical.' },
              ],
              cite: ['cornely2019', 'patterson2016'],
            },
            {
              title: 'Microabscesses and ventriculitis',
              rows: [
                { label: 'Organisms', text: '*Candida* in preterm infants and neutropenic patients.' },
                { label: 'Look for', text: 'Small suppurative foci with yeasts and pseudohyphae; ependymal and choroid plexus involvement; fungus balls in the ventricles.' },
              ],
              cite: ['benjamin2006'],
            },
            {
              title: 'Granulomatous basal meningitis',
              rows: [
                { label: 'Organisms', text: '*Coccidioides*, *Cryptococcus*, *Histoplasma* — the fungal mimics of tuberculosis.' },
                { label: 'Look for', text: 'Thick basal exudate, granulomas, vasculitis and hydrocephalus; eosinophils suggest *Coccidioides*.' },
              ],
              cite: ['johnson2006', 'kauffman2007'],
            },
            {
              title: 'Gelatinous pseudocysts',
              rows: [
                { label: 'Organisms', text: '*Cryptococcus*.' },
                { label: 'Look for', text: 'Dilated perivascular spaces in the basal ganglia filled with capsule mucin and yeasts (“soap bubbles”), often with little inflammation.' },
              ],
              cite: ['williamson2017'],
            },
          ],
        },
      ],
    },
    {
      id: 'stains',
      title: 'Stains, mimics and the confirmatory test',
      blocks: [
        {
          kind: 'table',
          caption: 'Which stain answers which question',
          head: ['Stain', 'Shows', 'Watch out for'],
          rows: [
            ['GMS', 'Fungal walls black — best screen', 'Also stains CMV cytoplasmic inclusions, Acanthamoeba cysts, *Nocardia*/*Actinomyces*, corpora amylacea, melanin and debris; Mucorales may stain weakly'],
            ['PAS (with diastase)', 'Fungal walls magenta', 'Glycogen if diastase is omitted; corpora amylacea; weak with Mucorales'],
            ['Mucicarmine', '*Cryptococcus* capsule rose-red', 'Capsule-deficient strains stain weakly; *Blastomyces* walls may stain faintly'],
            ['Alcian blue', 'Capsule blue', 'Also stains the *Blastomyces* wall'],
            ['Fontana–Masson', 'Melanin black: dematiaceous molds and the *Cryptococcus* wall', 'Silver also deposits on other melanin and some debris'],
            ['Calcofluor white', 'Chitin and cellulose fluorescence (smears, frozen section)', 'Acanthamoeba cysts also fluoresce'],
          ],
          cite: ['lazcano1993', 'guarner2011', 'woods1996'],
        },
        {
          kind: 'callout',
          tone: 'pearl',
          title: 'The Cryptococcus “double stain”',
          text: '{{Fontana–Masson}} combined with mucicarmine or Alcian blue gives a pattern unique to *C. neoformans* among yeast-like fungi: a Fontana–Masson-positive wall inside a mucin-positive capsule.',
          cite: ['lazcano1993'],
        },
        {
          kind: 'stats',
          items: [
            { value: '79%', label: 'of culture-proven molds and yeasts were correctly identified by morphology in surgical pathology (37 of 47)', cite: ['sangoi2009'] },
            { value: '78%', label: 'accuracy of a histologic “Aspergillus” diagnosis — 13 of 58 grew Scedosporium, Fusarium, Paecilomyces or others', cite: ['shah2013'] },
            { value: '99.3%', label: 'sensitivity of CSF cryptococcal antigen lateral-flow assay (India ink 86%)', cite: ['boulware2014'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Write the report so the clinician gets the right drug',
          text: '“Septate hyaline hyphae with acute-angle branching and angioinvasion, consistent with a {{hyalohyphomycosis}} such as *Aspergillus*; *Fusarium* and *Scedosporium* cannot be excluded morphologically. Culture and fungal DNA sequencing recommended.” Always send **fresh tissue** for culture when fungal infection is possible — formalin ends that option.',
          cite: ['shah2013', 'guarner2011'],
        },
      ],
    },
  ],
  takeaways: [
    'Size is the ruler: Histoplasma 2–4, Candida 3–5, Cryptococcus 4–10, Blastomyces 8–15, Coccidioides spherules 20–100+ µm; Nocardia ≈1 µm.',
    'Aspergillus-like = 3–6 µm, septate, acute dichotomous branching; Mucorales = 6–25 µm ribbons, few septa, wide-angle — often clearer on H&E than GMS.',
    'Histology misidentifies about one in five fungi: report descriptively and send fresh tissue for culture and sequencing.',
    'Candida meningitis in ELBW infants is blood-culture–negative about half the time.',
    'Fontana–Masson + mucicarmine/Alcian blue is a Cryptococcus signature; CrAg LFA beats India ink.',
    'GMS is not specific: CMV inclusions, amebic cysts, Nocardia and corpora amylacea all stain.',
    'Unusual host–fungus pairs (CNS candidiasis in a well child; Aspergillus abscess) → think CARD9 deficiency or CGD.',
  ],
  cards: [
    { id: 'fun1', front: 'Aspergillus vs Mucorales in tissue?', back: 'Aspergillus: 3–6 µm, regular septa, acute dichotomous branching. Mucorales: 6–25 µm ribbons, pauciseptate, irregular wide-angle branching, folds.', cite: ['guarner2011'] },
    { id: 'fun2', front: 'Accuracy of a histologic diagnosis of Aspergillus?', back: '78% — Scedosporium, Fusarium and Paecilomyces mimic it. Culture/sequence.', cite: ['shah2013'] },
    { id: 'fun3', front: 'Which stain combination is specific for Cryptococcus among yeast-like fungi?', back: 'Fontana–Masson (wall) with mucicarmine or Alcian blue (capsule).', cite: ['lazcano1993'] },
    { id: 'fun4', front: 'Capsule-deficient Cryptococcus is mucicarmine-weak — what helps?', back: 'Fontana–Masson (melanin in the wall).', cite: ['lazcano1993'] },
    { id: 'fun5', front: 'Candida meningitis in ELBW infants — blood cultures?', back: 'Negative in about half (13 of 27).', cite: ['benjamin2006'] },
    { id: 'fun6', front: 'Size range: Histoplasma, Candida, Cryptococcus, Blastomyces?', back: '2–4 µm; 3–5 µm; 4–10 µm (variable); 8–15 µm.', cite: ['guarner2011'] },
    { id: 'fun7', front: 'Blastomyces key feature?', back: 'Broad-based budding with a thick double-contoured wall.', cite: ['guarner2011'] },
    { id: 'fun8', front: 'Basilar granulomatous meningitis with CSF eosinophils in a child from Arizona?', back: 'Coccidioidal meningitis (a TB mimic).', cite: ['johnson2006'] },
    { id: 'fun9', front: 'GMS-positive non-fungal structures?', back: 'CMV cytoplasmic inclusions, Acanthamoeba cysts, Nocardia/Actinomyces, corpora amylacea, melanin, debris.', cite: ['woods1996'] },
    { id: 'fun10', front: 'Brain abscess by a pigmented mold in an immunocompetent host?', back: 'Cladophialophora bantiana (phaeohyphomycosis); Fontana–Masson positive.', cite: ['revankar2004'] },
    { id: 'fun11', front: 'CNS candidiasis in an otherwise healthy child — test for…', back: 'CARD9 deficiency.', cite: ['lanternier2015'] },
    { id: 'fun12', front: 'Cryptococcal lesion in the basal ganglia?', back: 'Gelatinous pseudocysts — dilated perivascular spaces with capsular mucin and yeasts.', cite: ['williamson2017'] },
    { id: 'fun13', front: 'Which mold often stains poorly with GMS?', back: 'Mucorales — check the H&E.', cite: ['guarner2011'] },
  ],
}

export default content
