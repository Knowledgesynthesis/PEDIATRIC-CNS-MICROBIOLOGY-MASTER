import type { SlideRef } from '@/content/types'

export interface KeyQuestion {
  kind: 'q'
  id: string
  question: string
  hint?: string
  options: { label: string; detail?: string; next: string; slide?: SlideRef }[]
}

export interface KeyResult {
  kind: 'r'
  id: string
  title: string
  isFungus: boolean
  summary: string
  alsoConsider: string[]
  confirm: string[]
  pitfalls: string[]
  report: string
  slide?: SlideRef
}

export type KeyNode = KeyQuestion | KeyResult

export const KEY: Record<string, KeyNode> = {
  start: {
    kind: 'q',
    id: 'start',
    question: 'What are the organisms like at high power?',
    hint: 'Use a GMS or PAS section alongside the H&E; measure against a red cell (~7 µm).',
    options: [
      { label: 'Round or oval cells (yeast-like)', next: 'yeastSize', slide: { organism: 'cryptococcus', stain: 'gms' } },
      { label: 'Filaments (hyphae or pseudohyphae)', next: 'width', slide: { organism: 'aspergillus', stain: 'gms' } },
      { label: 'Large spheres packed with small endospores', next: 'cocci', slide: { organism: 'coccidioides', stain: 'he' } },
      { label: 'Brown pigment in the organisms on H&E', next: 'demat', slide: { organism: 'dematiaceous', stain: 'he' } },
    ],
  },
  yeastSize: {
    kind: 'q',
    id: 'yeastSize',
    question: 'Size, location and budding?',
    options: [
      { label: '2–4 µm, packed inside macrophages', next: 'intracellular', slide: { organism: 'histoplasma', stain: 'gms' } },
      { label: '3–5 µm budding yeasts with pseudohyphae', next: 'candida', slide: { organism: 'candida', stain: 'gms' } },
      { label: '4–10 µm, strikingly variable, clear halo, narrow-based buds', next: 'crypto', slide: { organism: 'cryptococcus', stain: 'mucicarmine' } },
      { label: '8–15 µm, thick double-contoured wall, broad-based bud', next: 'blasto', slide: { organism: 'blastomyces', stain: 'he' } },
      { label: '10–25 µm double-walled “cysts” with large trophozoites nearby', next: 'ameba', slide: { organism: 'acanthamoeba', stain: 'gms' } },
    ],
  },
  intracellular: {
    kind: 'q',
    id: 'intracellular',
    question: 'GMS and Giemsa results?',
    hint: 'Small intracellular forms are the classic look-alike set.',
    options: [
      { label: 'GMS-positive, budding, no kinetoplast', next: 'histo', slide: { organism: 'histoplasma', stain: 'gms' } },
      { label: 'GMS-negative; kinetoplast (rod beside the nucleus) on Giemsa', next: 'leish' },
      { label: 'GMS-negative crescents at a necrotic edge; IHC positive', next: 'toxo', slide: { organism: 'toxoplasma', stain: 'he' } },
    ],
  },
  width: {
    kind: 'q',
    id: 'width',
    question: 'How wide are the filaments?',
    options: [
      { label: '≈1 µm, beaded, branching — thinner than a fungal hypha', next: 'nocardia', slide: { organism: 'nocardia', stain: 'gms' } },
      { label: '3–6 µm, parallel walls', next: 'septa', slide: { organism: 'aspergillus', stain: 'gms' } },
      { label: '6–25 µm, ribbon-like, irregular, folded', next: 'mucor', slide: { organism: 'mucorales', stain: 'he' } },
      { label: 'Constricted at septa (“sausage links”) with budding yeasts', next: 'candida', slide: { organism: 'candida', stain: 'gms' } },
    ],
  },
  septa: {
    kind: 'q',
    id: 'septa',
    question: 'Septa, branching and pigment?',
    options: [
      { label: 'Regular septa, acute-angle (~45°) dichotomous branching, hyaline', next: 'asper', slide: { organism: 'aspergillus', stain: 'he' } },
      { label: 'Golden-brown walls on H&E, Fontana–Masson positive', next: 'demat', slide: { organism: 'dematiaceous', stain: 'fontana' } },
    ],
  },
  candida: {
    kind: 'r',
    id: 'candida',
    title: 'Candida species',
    isFungus: true,
    summary: 'Budding yeasts 3–5 µm with pseudohyphae (± true hyphae); Gram-positive.',
    alsoConsider: ['*Trichosporon* (arthroconidia)', 'Small yeasts without pseudohyphae: *Nakaseomyces (Candida) glabrata* vs *Histoplasma*'],
    confirm: ['Culture with speciation and susceptibility', 'Blood and CSF cultures (CSF may be positive with negative blood cultures in preterm infants)'],
    pitfalls: ['Pseudohyphae can be mistaken for septate hyphae — look for constrictions and budding.'],
    report: 'Yeasts and pseudohyphae consistent with *Candida* species; culture for speciation recommended.',
    slide: { organism: 'candida', stain: 'pas' },
  },
  crypto: {
    kind: 'r',
    id: 'crypto',
    title: 'Cryptococcus neoformans / gattii',
    isFungus: true,
    summary: 'Variable-size round yeasts, narrow-based buds, mucicarmine/Alcian blue capsule, Fontana–Masson-positive wall.',
    alsoConsider: ['Capsule-deficient strains (mucicarmine weak — use Fontana–Masson)', '*Blastomyces* (broad-based bud; wall may be weakly mucicarmine+)'],
    confirm: ['CSF/serum cryptococcal antigen (LFA)', 'Culture'],
    pitfalls: ['India ink is insensitive (≈86%) and mimicked by leukocytes and bubbles.'],
    report: 'Encapsulated yeasts (mucicarmine- and Fontana–Masson-positive) consistent with *Cryptococcus*; correlate with cryptococcal antigen.',
    slide: { organism: 'cryptococcus', stain: 'fontana' },
  },
  histo: {
    kind: 'r',
    id: 'histo',
    title: 'Histoplasma capsulatum',
    isFungus: true,
    summary: 'Uniform 2–4 µm oval yeasts with narrow-based buds inside macrophages; GMS-positive; no kinetoplast.',
    alsoConsider: ['*Talaromyces marneffei* (fission, septum)', '*Nakaseomyces glabratus*', 'Small capsule-deficient *Cryptococcus* (mucicarmine/Fontana)'],
    confirm: ['Urine/serum *Histoplasma* antigen', 'Culture; fungal PCR'],
    pitfalls: ['Retraction halo on H&E mimics a capsule — mucicarmine is negative.'],
    report: 'Small intracellular yeasts consistent with *Histoplasma*; antigen testing and culture recommended.',
    slide: { organism: 'histoplasma', stain: 'gms' },
  },
  blasto: {
    kind: 'r',
    id: 'blasto',
    title: 'Blastomyces dermatitidis / gilchristii',
    isFungus: true,
    summary: 'Large yeasts with thick refractile double-contoured walls and broad-based buds.',
    alsoConsider: ['*Cryptococcus* (narrow-based buds, true capsule)', 'Coccidioides endospores (smaller, no budding)'],
    confirm: ['Culture', 'Antigen testing; fungal PCR'],
    pitfalls: ['Weak mucicarmine staining of the wall is not a capsule.'],
    report: 'Broad-based budding thick-walled yeasts consistent with *Blastomyces*.',
    slide: { organism: 'blastomyces', stain: 'gms' },
  },
  cocci: {
    kind: 'r',
    id: 'cocci',
    title: 'Coccidioides immitis / posadasii',
    isFungus: true,
    summary: 'Spherules 20–100+ µm containing 2–5 µm endospores; released endospores mimic small yeasts.',
    alsoConsider: ['*Rhinosporidium* (larger sporangia, mucosal)', 'Released endospores vs *Histoplasma*/*Candida*'],
    confirm: ['Coccidioidal serology (CSF complement-fixing antibody)', 'Culture — laboratory biohazard: alert the laboratory'],
    pitfalls: ['Basilar granulomatous meningitis with eosinophils mimics tuberculosis.'],
    report: 'Spherules with endospores diagnostic of coccidioidomycosis.',
    slide: { organism: 'coccidioides', stain: 'gms' },
  },
  asper: {
    kind: 'r',
    id: 'asper',
    title: 'Hyalohyphomycosis — Aspergillus-like',
    isFungus: true,
    summary: 'Hyaline septate hyphae 3–6 µm with regular acute-angle dichotomous branching, often angioinvasive.',
    alsoConsider: ['*Fusarium*', '*Scedosporium / Lomentospora*', '*Paecilomyces*, *Trichosporon*', 'Crushed Mucorales'],
    confirm: ['Fungal culture', 'Fungal DNA sequencing (ITS/28S) on fresh or FFPE tissue', 'Galactomannan (serum/CSF)'],
    pitfalls: ['Histologic “Aspergillus” was correct in only 78% of culture-proven cases.'],
    report: 'Septate hyaline hyphae with acute-angle branching and angioinvasion, consistent with a hyalohyphomycosis such as *Aspergillus*; *Fusarium* and *Scedosporium* cannot be excluded morphologically. Culture and sequencing recommended.',
    slide: { organism: 'aspergillus', stain: 'gms' },
  },
  mucor: {
    kind: 'r',
    id: 'mucor',
    title: 'Mucormycosis (order Mucorales)',
    isFungus: true,
    summary: 'Broad (6–25 µm) ribbon-like pauciseptate hyphae with irregular wide-angle branching; angioinvasion, infarction, perineural spread.',
    alsoConsider: ['Folded *Aspergillus* hyphae', '*Basidiobolus*/*Conidiobolus* (Entomophthorales; Splendore–Hoeppli)'],
    confirm: ['Culture (often fails — avoid grinding tissue)', 'Mucorales PCR/sequencing'],
    pitfalls: ['GMS and PAS may stain weakly — check the H&E.'],
    report: 'Broad pauciseptate ribbon-like hyphae with angioinvasion, consistent with mucormycosis; molecular confirmation recommended.',
    slide: { organism: 'mucorales', stain: 'he' },
  },
  demat: {
    kind: 'r',
    id: 'demat',
    title: 'Phaeohyphomycosis (dematiaceous mold)',
    isFungus: true,
    summary: 'Pigmented septate hyphae and yeast-like cells; Fontana–Masson positive. *Cladophialophora bantiana* causes brain abscess, often in immunocompetent hosts.',
    alsoConsider: ['Melanin from tissue (melanocytes)', 'Hyaline molds with hemosiderin coating'],
    confirm: ['Culture', 'Sequencing'],
    pitfalls: ['Pigment can be faint — Fontana–Masson settles it.'],
    report: 'Pigmented septate hyphae (Fontana–Masson positive) consistent with a dematiaceous mold (phaeohyphomycosis).',
    slide: { organism: 'dematiaceous', stain: 'fontana' },
  },
  nocardia: {
    kind: 'r',
    id: 'nocardia',
    title: 'Not a fungus: Nocardia (aerobic actinomycete)',
    isFungus: false,
    summary: 'Thin (~1 µm) beaded branching filaments; Gram-positive, GMS-positive, modified acid-fast (Fite) positive.',
    alsoConsider: ['*Actinomyces* (sulfur granules, modified AFB negative)', '*Streptomyces*'],
    confirm: ['Modified acid-fast stain', 'Culture (slow growing — alert the laboratory)', '16S rRNA sequencing'],
    pitfalls: ['Invisible on H&E; often negative with strong-acid Ziehl–Neelsen.'],
    report: 'Beaded branching filaments, Gram-positive and modified acid-fast positive, consistent with *Nocardia*.',
    slide: { organism: 'nocardia', stain: 'fite' },
  },
  ameba: {
    kind: 'r',
    id: 'ameba',
    title: 'Not a fungus: Acanthamoeba / Balamuthia cysts',
    isFungus: false,
    summary: 'Double-walled cysts (GMS/PAS-positive walls) with trophozoites that have a central karyosome, in necrotizing granulomatous angiitis.',
    alsoConsider: ['Yeasts (no karyosome-bearing trophozoites)', 'Macrophages (CD68-positive)'],
    confirm: ['Reference-laboratory immunofluorescence/IHC and PCR', 'Metagenomic sequencing'],
    pitfalls: ['GMS-positive cyst walls are easily misread as yeasts.'],
    report: 'Amebic trophozoites and double-walled cysts consistent with granulomatous amebic encephalitis; reference-laboratory confirmation requested.',
    slide: { organism: 'acanthamoeba', stain: 'he' },
  },
  leish: {
    kind: 'r',
    id: 'leish',
    title: 'Not a fungus: Leishmania amastigotes',
    isFungus: false,
    summary: 'Small intracellular forms with a kinetoplast on Giemsa; GMS-negative. CNS involvement is rare.',
    alsoConsider: ['*Histoplasma* (GMS+)', '*Toxoplasma* (IHC+)', '*Trypanosoma cruzi* amastigotes'],
    confirm: ['PCR', 'Culture/serology'],
    pitfalls: ['Without Giemsa the kinetoplast is easily missed.'],
    report: 'Intracellular amastigotes with kinetoplasts, consistent with *Leishmania*; molecular confirmation recommended.',
  },
  toxo: {
    kind: 'r',
    id: 'toxo',
    title: 'Not a fungus: Toxoplasma gondii',
    isFungus: false,
    summary: 'Crescent tachyzoites at the necrotic edge and tissue cysts with PAS-positive bradyzoites; GMS-negative.',
    alsoConsider: ['*Histoplasma*', 'Apoptotic debris'],
    confirm: ['Toxoplasma IHC', 'PCR'],
    pitfalls: ['Tachyzoites are tiny on H&E — IHC is decisive.'],
    report: 'Necrotizing encephalitis with tachyzoites and tissue cysts; *Toxoplasma* immunostain positive.',
    slide: { organism: 'toxoplasma', stain: 'ihc' },
  },
}
