import type { ModuleId } from './types'

export type StainId =
  | 'he'
  | 'gram'
  | 'gms'
  | 'pas'
  | 'mucicarmine'
  | 'fontana'
  | 'zn'
  | 'fite'
  | 'auramine'
  | 'giemsa'
  | 'warthin'
  | 'ihc'
  | 'calcofluor'
  | 'indiaink'

export interface StainDef {
  id: StainId
  name: string
  short: string
  /** What the stain binds / how it works. */
  principle: string
  bg: string
  texture: string
  hostNucleus: string
  hostCyto: string
  rbc: string
  dark?: boolean
}

export const stains: Record<StainId, StainDef> = {
  he: { id: 'he', name: 'Hematoxylin & eosin', short: 'H&E', principle: 'Hematoxylin stains nucleic acids blue-purple; eosin stains proteins pink. Shows the host reaction and some organisms.', bg: '#f8dbe6', texture: '#ebbfd2', hostNucleus: '#4a2c7d', hostCyto: '#e9a9c4', rbc: '#e2475f' },
  gram: { id: 'gram', name: 'Tissue Gram (Brown–Hopps / Brown–Brenn)', short: 'Gram', principle: 'Crystal violet–iodine retained by thick peptidoglycan (Gram-positive, blue-black); Gram-negative bacteria take the red counterstain. Tissue background is yellow.', bg: '#f7efc4', texture: '#e8dd9b', hostNucleus: '#c0394f', hostCyto: '#f2dfb2', rbc: '#e7b26b' },
  gms: { id: 'gms', name: 'Grocott methenamine silver', short: 'GMS', principle: 'Chromic acid oxidizes cell-wall polysaccharides to aldehydes that reduce silver: fungal walls black on a green counterstain.', bg: '#dcebd3', texture: '#c4dbb7', hostNucleus: '#9fbf93', hostCyto: '#d2e6c8', rbc: '#cbdcc1' },
  pas: { id: 'pas', name: 'Periodic acid–Schiff', short: 'PAS', principle: 'Periodic acid creates aldehydes from vicinal glycols (glycogen, mucins, fungal walls) that turn Schiff reagent magenta. Diastase removes glycogen.', bg: '#f7e7f0', texture: '#ecc9dc', hostNucleus: '#3f4fa0', hostCyto: '#f0d3e2', rbc: '#f4cbd8' },
  mucicarmine: { id: 'mucicarmine', name: 'Mayer mucicarmine', short: 'Mucicarmine', principle: 'Carmine binds acidic mucopolysaccharide — the cryptococcal capsule stains rose-red on a yellow background.', bg: '#f3ecb2', texture: '#e2d78a', hostNucleus: '#2b2b2b', hostCyto: '#ede2a3', rbc: '#eadb93' },
  fontana: { id: 'fontana', name: 'Fontana–Masson', short: 'Fontana–Masson', principle: 'Argentaffin reaction: melanin reduces ammoniacal silver without an external reducer — black melanin in dematiaceous fungi and Cryptococcus.', bg: '#f6dce4', texture: '#ebc2cf', hostNucleus: '#d0405f', hostCyto: '#f3d2dc', rbc: '#f0c7d2' },
  zn: { id: 'zn', name: 'Ziehl–Neelsen (acid-fast)', short: 'ZN / AFB', principle: 'Heated carbol fuchsin penetrates mycolic-acid–rich walls and resists strong acid-alcohol: red bacilli on a methylene-blue background.', bg: '#dbe6f3', texture: '#c2d4ea', hostNucleus: '#3f6db5', hostCyto: '#cfddef', rbc: '#d7e1f0' },
  fite: { id: 'fite', name: 'Fite (modified acid-fast)', short: 'Fite', principle: 'Gentler decolorization (weak acid, oil protection) retains fuchsin in weakly acid-fast organisms — Nocardia, M. leprae.', bg: '#dce7f2', texture: '#c4d5e8', hostNucleus: '#4370b2', hostCyto: '#d1deee', rbc: '#d8e2ef' },
  auramine: { id: 'auramine', name: 'Auramine–rhodamine', short: 'Auramine', principle: 'Fluorochrome binds mycolic acids: yellow-orange bacilli on black — more sensitive than ZN for screening.', bg: '#05070d', texture: '#0b1222', hostNucleus: '#111a2e', hostCyto: '#0b1222', rbc: '#0b1222', dark: true },
  giemsa: { id: 'giemsa', name: 'Giemsa / Wright', short: 'Giemsa', principle: 'Romanowsky dyes: chromatin purple, cytoplasm blue — protozoa, malaria parasites, Histoplasma; Leishmania shows a kinetoplast.', bg: '#e8eaf7', texture: '#d0d4ef', hostNucleus: '#4b3c9b', hostCyto: '#c9d2f1', rbc: '#f1b5c6' },
  warthin: { id: 'warthin', name: 'Warthin–Starry / Steiner (silver)', short: 'Warthin–Starry', principle: 'Silver impregnation blackens spirochetes and small bacteria (Bartonella) on a golden background; also deposits on reticulin and melanin.', bg: '#e9c98a', texture: '#d8b26a', hostNucleus: '#9a7540', hostCyto: '#e2bf7e', rbc: '#d8ad68' },
  ihc: { id: 'ihc', name: 'Immunohistochemistry (DAB)', short: 'IHC', principle: 'Organism-specific antibody detected with brown DAB chromogen; hematoxylin counterstain. Specificity depends on the antibody.', bg: '#f5f6f8', texture: '#e2e6ec', hostNucleus: '#6a7db8', hostCyto: '#eceff4', rbc: '#eef0f4' },
  calcofluor: { id: 'calcofluor', name: 'Calcofluor white', short: 'Calcofluor', principle: 'Fluorescent brightener binds chitin and cellulose — fungal walls and Acanthamoeba cyst walls glow blue-white (smears, frozen sections).', bg: '#05070d', texture: '#0b1222', hostNucleus: '#0f182c', hostCyto: '#0b1222', rbc: '#0b1222', dark: true },
  indiaink: { id: 'indiaink', name: 'India ink (CSF wet prep)', short: 'India ink', principle: 'Negative stain: ink particles cannot enter the polysaccharide capsule, leaving a clear halo around Cryptococcus.', bg: '#1d1d1f', texture: '#333336', hostNucleus: '#bdbdbd', hostCyto: '#d6d6d6', rbc: '#cfcfcf', dark: true },
}

export type Result = 'positive' | 'weak' | 'negative'

export interface Look {
  /** Organism body colour. */
  body: string
  edge?: string
  /** Capsule/halo colour; omit for none. */
  capsule?: string
  /** Secondary colour (inclusions, pigment, endospores). */
  inner?: string
  opacity?: number
  glow?: boolean
}

export interface Reaction {
  result: Result
  text: string
  look: Look
}

export type DrawKind =
  | 'cocci-chains'
  | 'lancet-diplococci'
  | 'gn-diplococci'
  | 'rods'
  | 'short-rods'
  | 'coccobacilli'
  | 'branching-filaments'
  | 'afb'
  | 'spirochetes'
  | 'candida'
  | 'cryptococcus'
  | 'histoplasma'
  | 'blastomyces'
  | 'coccidioides'
  | 'aspergillus'
  | 'mucorales'
  | 'dematiaceous'
  | 'toxoplasma'
  | 'naegleria'
  | 'acanthamoeba'
  | 'cmv'
  | 'hsv'
  | 'malaria'

export interface OrganismDef {
  id: string
  name: string
  group: 'Bacteria' | 'Mycobacteria & actinomycetes' | 'Fungi' | 'Parasites' | 'Viral cytopathic effect'
  morphology: string
  size: string
  draw: DrawKind
  module: ModuleId
  pearl: string
  reactions: Partial<Record<StainId, Reaction>>
}

const BLUE_BLACK = '#262a87'
const GRAM_RED = '#d02f4b'
const BLACK = '#141414'
const MAGENTA = '#b0177a'
const FUCHSIA = '#c8155a'
const DAB = '#7a4515'

export const organisms: OrganismDef[] = [
  {
    id: 'gbs',
    name: 'Group B Streptococcus (S. agalactiae)',
    group: 'Bacteria',
    morphology: 'Gram-positive cocci in pairs and short chains',
    size: '~1 µm',
    draw: 'cocci-chains',
    module: 'bacterial',
    pearl: 'Report morphology, not species: “Gram-positive cocci in pairs and chains” fits GBS, other streptococci and enterococci.',
    reactions: {
      gram: { result: 'positive', text: 'Blue-black (Gram-positive) cocci in pairs and short chains among neutrophils.', look: { body: BLUE_BLACK } },
      he: { result: 'weak', text: 'Dense colonies may appear as fine basophilic granular clusters; single cocci are hard to resolve on H&E.', look: { body: '#5a3a8f', opacity: 0.55 } },
      gms: { result: 'weak', text: 'GMS can faintly stain some bacteria, but it is not a bacterial stain — never use it to exclude bacteria.', look: { body: '#3b3b3b', opacity: 0.35 } },
    },
  },
  {
    id: 'pneumococcus',
    name: 'Streptococcus pneumoniae',
    group: 'Bacteria',
    morphology: 'Gram-positive lancet-shaped diplococci with a capsular halo',
    size: '~1 µm',
    draw: 'lancet-diplococci',
    module: 'bacterial',
    pearl: 'After antibiotics, pneumococci may stain Gram-variable and cultures can sterilize within ~4 hours — keep CSF for PCR/antigen.',
    reactions: {
      gram: { result: 'positive', text: 'Gram-positive lancet-shaped diplococci, pointed ends facing outward, often with an unstained capsular halo.', look: { body: BLUE_BLACK, capsule: '#fbf6dc' } },
      he: { result: 'weak', text: 'Rarely resolvable on H&E; the purulent exudate is the clue.', look: { body: '#5a3a8f', opacity: 0.5 } },
    },
  },
  {
    id: 'meningococcus',
    name: 'Neisseria meningitidis',
    group: 'Bacteria',
    morphology: 'Gram-negative kidney-bean diplococci, often intracellular',
    size: '0.6–1 µm',
    draw: 'gn-diplococci',
    module: 'bacterial',
    pearl: 'CSF cultures can become sterile within 2 hours of a parenteral third-generation cephalosporin — Gram stain and PCR still help.',
    reactions: {
      gram: { result: 'positive', text: 'Red (Gram-negative) diplococci with flat sides facing, many inside neutrophils.', look: { body: GRAM_RED } },
      he: { result: 'weak', text: 'Not reliably visible; look for neutrophils, fibrin and (in fulminant sepsis) microthrombi.', look: { body: '#5a3a8f', opacity: 0.45 } },
    },
  },
  {
    id: 'ecoli',
    name: 'Escherichia coli (K1)',
    group: 'Bacteria',
    morphology: 'Plump Gram-negative bacilli',
    size: '1 × 2–3 µm',
    draw: 'rods',
    module: 'bacterial',
    pearl: 'Leading cause of early-onset sepsis in preterm infants; the K1 polysialic capsule mimics host NCAM and resists complement.',
    reactions: {
      gram: { result: 'positive', text: 'Red Gram-negative rods, often abundant in neonatal ventriculitis.', look: { body: GRAM_RED } },
      he: { result: 'weak', text: 'Massive bacterial loads may be visible as basophilic rods in necrotic debris.', look: { body: '#5a3a8f', opacity: 0.55 } },
    },
  },
  {
    id: 'listeria',
    name: 'Listeria monocytogenes',
    group: 'Bacteria',
    morphology: 'Short Gram-positive rods/coccobacilli, palisades and V-forms; intracellular',
    size: '0.5 × 1–2 µm',
    draw: 'short-rods',
    module: 'bacterial',
    pearl: 'Easily dismissed as a diphtheroid contaminant or misread as pneumococci; CSF can be mononuclear-predominant.',
    reactions: {
      gram: { result: 'positive', text: 'Short Gram-positive (sometimes Gram-variable) rods, some inside macrophages; coccoid forms mimic streptococci.', look: { body: BLUE_BLACK } },
      he: { result: 'weak', text: 'Microabscesses and macrophage-rich lesions; organisms barely visible.', look: { body: '#5a3a8f', opacity: 0.45 } },
    },
  },
  {
    id: 'hflu',
    name: 'Haemophilus influenzae',
    group: 'Bacteria',
    morphology: 'Tiny pleomorphic Gram-negative coccobacilli',
    size: '0.3–0.5 µm',
    draw: 'coccobacilli',
    module: 'bacterial',
    pearl: 'Pale pink and easy to miss on Gram stain. Since Hib vaccination, invasive disease is mostly non-typeable and serotype a.',
    reactions: {
      gram: { result: 'weak', text: 'Faint pink, pleomorphic coccobacilli and short filaments — scan at high power before calling a stain negative.', look: { body: '#e06a82', opacity: 0.85 } },
    },
  },
  {
    id: 'nocardia',
    name: 'Nocardia species',
    group: 'Mycobacteria & actinomycetes',
    morphology: 'Thin (~1 µm), beaded, branching filaments',
    size: '0.5–1 µm wide',
    draw: 'branching-filaments',
    module: 'abscess',
    pearl: 'Thinner than any fungal hypha. Modified acid-fast positive (Actinomyces is negative). Think of it in brain abscess with chronic granulomatous disease or immunosuppression.',
    reactions: {
      he: { result: 'negative', text: 'Usually invisible on H&E — suspect it in a suppurative abscess with no organisms seen.', look: { body: '#5a3a8f', opacity: 0.12 } },
      gram: { result: 'positive', text: 'Beaded Gram-positive branching filaments.', look: { body: BLUE_BLACK } },
      gms: { result: 'positive', text: 'Black delicate branching filaments — much thinner than fungal hyphae (3–25 µm).', look: { body: BLACK } },
      fite: { result: 'positive', text: 'Red with the modified (weak-acid) acid-fast stain — the key separation from Actinomyces.', look: { body: FUCHSIA } },
      zn: { result: 'weak', text: 'Often negative or patchy with strong-acid Ziehl–Neelsen decolorization; ask for a modified stain.', look: { body: FUCHSIA, opacity: 0.25 } },
    },
  },
  {
    id: 'mtb',
    name: 'Mycobacterium tuberculosis',
    group: 'Mycobacteria & actinomycetes',
    morphology: 'Slender, slightly curved, beaded bacilli',
    size: '0.3 × 2–4 µm',
    draw: 'afb',
    module: 'mycobacterial',
    pearl: 'Bacilli are scarce in CSF and tubercles — a negative AFB stain (or Xpert Ultra) never excludes tuberculous meningitis.',
    reactions: {
      zn: { result: 'positive', text: 'Red-magenta beaded bacilli on blue — usually very few; search the caseous edge.', look: { body: FUCHSIA } },
      fite: { result: 'positive', text: 'Positive (gentler decolorization).', look: { body: FUCHSIA } },
      auramine: { result: 'positive', text: 'Yellow-orange fluorescent bacilli — faster, more sensitive screen; confirm morphology.', look: { body: '#ffd24d', glow: true } },
      gram: { result: 'weak', text: 'Poorly staining “ghost” or weakly Gram-positive beaded rods — Gram is not a screen for mycobacteria.', look: { body: BLUE_BLACK, opacity: 0.25 } },
      he: { result: 'negative', text: 'Not visible; the caseating granuloma is the clue.', look: { body: '#5a3a8f', opacity: 0 } },
    },
  },
  {
    id: 'treponema',
    name: 'Treponema pallidum',
    group: 'Bacteria',
    morphology: 'Thin tightly coiled spirochetes',
    size: '0.15 × 6–15 µm',
    draw: 'spirochetes',
    module: 'congenital',
    pearl: 'Invisible on H&E and Gram. IHC is more sensitive and specific than silver stains, which also blacken reticulin and melanin.',
    reactions: {
      he: { result: 'negative', text: 'Not visible — look for plasma-cell–rich inflammation and endarteritis.', look: { body: '#5a3a8f', opacity: 0 } },
      warthin: { result: 'positive', text: 'Black spirals on a golden background; beware silver deposits on reticulin fibres.', look: { body: BLACK } },
      ihc: { result: 'positive', text: 'Brown spirochetes — the preferred tissue test (placenta, cord, organs).', look: { body: DAB } },
    },
  },
  {
    id: 'candida',
    name: 'Candida albicans',
    group: 'Fungi',
    morphology: 'Budding yeasts with pseudohyphae (constrictions at septa)',
    size: 'yeast 3–5 µm',
    draw: 'candida',
    module: 'fungal',
    pearl: 'Gram-positive on CSF Gram stain. In preterm infants about half of Candida meningitis occurs with negative blood cultures.',
    reactions: {
      he: { result: 'positive', text: 'Visible: pale basophilic budding yeasts and pseudohyphae with “sausage-link” constrictions.', look: { body: '#b48fd0', edge: '#7e57a8' } },
      gms: { result: 'positive', text: 'Black yeasts and pseudohyphae.', look: { body: BLACK } },
      pas: { result: 'positive', text: 'Magenta walls.', look: { body: MAGENTA } },
      gram: { result: 'positive', text: 'Gram-positive (purple) yeasts — a useful clue on CSF and tissue Gram stains.', look: { body: BLUE_BLACK } },
      calcofluor: { result: 'positive', text: 'Bright blue-white fluorescence on smears and frozen sections.', look: { body: '#bfe3ff', glow: true } },
    },
  },
  {
    id: 'cryptococcus',
    name: 'Cryptococcus neoformans / gattii',
    group: 'Fungi',
    morphology: 'Round yeasts of variable size, narrow-based budding, thick polysaccharide capsule',
    size: '4–10 µm (2–20)',
    draw: 'cryptococcus',
    module: 'fungal',
    pearl: 'CrAg lateral-flow assay is ~99% sensitive in CSF; India ink only ~86%. Capsule-deficient strains are mucicarmine-weak but Fontana–Masson positive.',
    reactions: {
      he: { result: 'positive', text: 'Pale yeasts in clear halos (unstained capsule) — clusters look like “soap bubbles”.', look: { body: '#c7aed9', edge: '#8e67b0', capsule: '#fff6fa' } },
      gms: { result: 'positive', text: 'Black yeasts of strikingly variable size with narrow-based buds; capsule unstained.', look: { body: BLACK, capsule: '#eef6ea' } },
      pas: { result: 'positive', text: 'Magenta cell wall; capsule pale pink.', look: { body: MAGENTA, capsule: '#f6d3e6' } },
      mucicarmine: { result: 'positive', text: 'Capsule stains rose-red — the classic confirmation.', look: { body: '#7c1d3f', capsule: '#d4396c' } },
      fontana: { result: 'positive', text: 'Brown-black wall (melanin) — positive even in capsule-deficient strains.', look: { body: '#2a1a12', capsule: '#f6dce4' } },
      indiaink: { result: 'positive', text: 'CSF: refractile yeast within a clear capsular halo against black ink. Lymphocytes, bubbles and talc can mimic it.', look: { body: '#d9d9d9', edge: '#8c8c8c', capsule: '#f4f4f4' } },
      gram: { result: 'weak', text: 'May appear as Gram-positive or stippled Gram-variable round forms in CSF.', look: { body: BLUE_BLACK, opacity: 0.55, capsule: '#fbf6dc' } },
    },
  },
  {
    id: 'histoplasma',
    name: 'Histoplasma capsulatum',
    group: 'Fungi',
    morphology: 'Tiny oval yeasts packed inside macrophages',
    size: '2–4 µm',
    draw: 'histoplasma',
    module: 'fungal',
    pearl: 'Small intracellular forms: Histoplasma (GMS+, no kinetoplast), Leishmania (kinetoplast, GMS−), Toxoplasma tachyzoites (GMS−), Talaromyces (septate, fission).',
    reactions: {
      he: { result: 'positive', text: 'Clusters of 2–4 µm yeasts with retraction halos inside histiocytes.', look: { body: '#a985c9', edge: '#6e4c98', capsule: '#fbeef5' } },
      gms: { result: 'positive', text: 'Uniform black ovoid yeasts with narrow-based buds inside macrophages.', look: { body: BLACK } },
      pas: { result: 'positive', text: 'Magenta yeast walls.', look: { body: MAGENTA } },
      giemsa: { result: 'positive', text: 'Stained, with no kinetoplast (unlike Leishmania).', look: { body: '#4b3c9b', capsule: '#eef0fb' } },
      mucicarmine: { result: 'negative', text: 'No capsule staining — helps exclude small Cryptococcus.', look: { body: '#bdb27a', opacity: 0.5 } },
    },
  },
  {
    id: 'blastomyces',
    name: 'Blastomyces dermatitidis/gilchristii',
    group: 'Fungi',
    morphology: 'Large thick-walled yeasts with broad-based budding',
    size: '8–15 µm',
    draw: 'blastomyces',
    module: 'fungal',
    pearl: 'Broad-based bud + double-contoured wall. Its wall may stain weakly with mucicarmine — not a capsule, so do not call Cryptococcus.',
    reactions: {
      he: { result: 'positive', text: 'Refractile double-contoured walls, multiple nuclei, broad-based buds; suppurative and granulomatous reaction.', look: { body: '#d6bde6', edge: '#7e57a8', inner: '#5a3a8f' } },
      gms: { result: 'positive', text: 'Large black yeasts with broad-based buds.', look: { body: BLACK } },
      pas: { result: 'positive', text: 'Magenta thick walls.', look: { body: MAGENTA } },
      mucicarmine: { result: 'weak', text: 'Wall may stain faintly — there is no capsule.', look: { body: '#c45a7d', opacity: 0.45 } },
    },
  },
  {
    id: 'coccidioides',
    name: 'Coccidioides immitis/posadasii',
    group: 'Fungi',
    morphology: 'Spherules containing endospores',
    size: 'spherules 20–100+ µm; endospores 2–5 µm',
    draw: 'coccidioides',
    module: 'fungal',
    pearl: 'Basilar granulomatous meningitis with CSF eosinophils mimics tuberculosis; released endospores mimic small yeasts.',
    reactions: {
      he: { result: 'positive', text: 'Large thick-walled spherules packed with endospores; ruptured spherules spill endospores.', look: { body: '#efd7e5', edge: '#8e67b0', inner: '#6d4aa0' } },
      gms: { result: 'positive', text: 'Black spherule walls and endospores.', look: { body: '#e1ecd9', edge: BLACK, inner: BLACK } },
      pas: { result: 'positive', text: 'Magenta spherule walls and endospores.', look: { body: '#f6e6ef', edge: MAGENTA, inner: MAGENTA } },
    },
  },
  {
    id: 'aspergillus',
    name: 'Aspergillus species',
    group: 'Fungi',
    morphology: 'Hyaline septate hyphae, parallel walls, acute-angle dichotomous branching',
    size: '3–6 µm wide',
    draw: 'aspergillus',
    module: 'fungal',
    pearl: 'Fusarium, Scedosporium and Paecilomyces look identical in tissue — histology alone was wrong in 22% of “Aspergillus” diagnoses. Report as hyalohyphomycosis and culture/sequence.',
    reactions: {
      he: { result: 'positive', text: 'Pale lilac septate hyphae with regular 45° branching, often invading vessel walls.', look: { body: '#c9a9dc', edge: '#8e67b0' } },
      gms: { result: 'positive', text: 'Black uniform septate hyphae — best screening stain.', look: { body: BLACK } },
      pas: { result: 'positive', text: 'Magenta hyphae.', look: { body: MAGENTA } },
      fontana: { result: 'negative', text: 'Negative (hyaline mold). A strongly positive result suggests a dematiaceous fungus.', look: { body: '#e3c0cc', opacity: 0.35 } },
      calcofluor: { result: 'positive', text: 'Brightly fluorescent hyphae on frozen section or smear.', look: { body: '#bfe3ff', glow: true } },
    },
  },
  {
    id: 'mucorales',
    name: 'Mucorales (Rhizopus, Mucor, Lichtheimia)',
    group: 'Fungi',
    morphology: 'Broad ribbon-like pauciseptate hyphae, irregular wide-angle branching, folds',
    size: '6–25 µm wide',
    draw: 'mucorales',
    module: 'fungal',
    pearl: 'Often clearer on H&E than GMS. Angioinvasion with infarction; crushed/folded hyphae can be mistaken for Aspergillus — and vice versa.',
    reactions: {
      he: { result: 'positive', text: 'Broad, thin-walled, ribbon-like hyphae with few septa and right-angle branches in necrotic, infarcted tissue.', look: { body: '#d8bfe6', edge: '#8e67b0' } },
      gms: { result: 'weak', text: 'Frequently stains weakly or patchily — don’t let a pale GMS talk you out of mucormycosis.', look: { body: '#3b3b3b', opacity: 0.5 } },
      pas: { result: 'weak', text: 'Variable, often weak.', look: { body: MAGENTA, opacity: 0.5 } },
      calcofluor: { result: 'positive', text: 'Fluorescent broad hyphae.', look: { body: '#bfe3ff', glow: true } },
    },
  },
  {
    id: 'dematiaceous',
    name: 'Dematiaceous mold (Cladophialophora bantiana)',
    group: 'Fungi',
    morphology: 'Pigmented (brown) septate hyphae and yeast-like cells',
    size: '2–5 µm wide',
    draw: 'dematiaceous',
    module: 'fungal',
    pearl: 'Causes brain abscess in immunocompetent hosts; over half of reported CNS phaeohyphomycoses had no immunodeficiency.',
    reactions: {
      he: { result: 'positive', text: 'Golden-brown pigment visible in the walls on H&E.', look: { body: '#a86e2c', edge: '#6b4114' } },
      fontana: { result: 'positive', text: 'Black melanin in hyphal walls.', look: { body: BLACK } },
      gms: { result: 'positive', text: 'Black hyphae (does not distinguish pigmented from hyaline molds).', look: { body: BLACK } },
    },
  },
  {
    id: 'toxoplasma',
    name: 'Toxoplasma gondii',
    group: 'Parasites',
    morphology: 'Crescent tachyzoites; tissue cysts packed with bradyzoites',
    size: 'tachyzoite 4–8 × 2–3 µm; cyst up to ~70 µm',
    draw: 'toxoplasma',
    module: 'parasitic',
    pearl: 'Bradyzoites are PAS-positive (amylopectin); tachyzoites are not. IHC is the most reliable confirmation, especially when organisms are sparse.',
    reactions: {
      he: { result: 'positive', text: 'Tachyzoites at the necrotic edge; cysts in adjacent viable tissue with little inflammation.', look: { body: '#5a3a8f', inner: '#f6d9e6' } },
      ihc: { result: 'positive', text: 'Brown tachyzoites and cysts.', look: { body: DAB, inner: '#f1e6da' } },
      pas: { result: 'weak', text: 'Bradyzoites within cysts are PAS-positive; free tachyzoites are not.', look: { body: MAGENTA, inner: '#f7e7f0', opacity: 0.9 } },
      giemsa: { result: 'positive', text: 'Purple nuclei, blue cytoplasm in smears and touch preps.', look: { body: '#4b3c9b', inner: '#e8eaf7' } },
      gms: { result: 'negative', text: 'Not stained — a useful separation from Histoplasma.', look: { body: '#9fbf93', opacity: 0.4, inner: '#dcebd3' } },
    },
  },
  {
    id: 'naegleria',
    name: 'Naegleria fowleri',
    group: 'Parasites',
    morphology: 'Trophozoites with a large central karyosome; no cysts in tissue',
    size: '8–15 µm in tissue',
    draw: 'naegleria',
    module: 'parasitic',
    pearl: 'CSF looks bacterial (median WBC ~2,400, glucose ~23 mg/dL) with a negative Gram stain. Examine fresh, unrefrigerated CSF as a wet mount.',
    reactions: {
      he: { result: 'positive', text: 'Clusters of trophozoites around vessels; nucleus with a large central karyosome and no peripheral chromatin.', look: { body: '#efc3d8', edge: '#b9789c', inner: '#2f1a57' } },
      giemsa: { result: 'positive', text: 'CSF cytospin: amebae with prominent karyosome — do not dismiss as macrophages.', look: { body: '#c9d2f1', edge: '#7f8fd0', inner: '#3c2f8f' } },
      ihc: { result: 'positive', text: 'Genus-specific IIF/IHC and PCR are available through CDC.', look: { body: '#e8d6c6', edge: DAB, inner: DAB } },
      gms: { result: 'negative', text: 'Trophozoites are not highlighted.', look: { body: '#d2e6c8', edge: '#a9c79c', inner: '#9fbf93' } },
    },
  },
  {
    id: 'acanthamoeba',
    name: 'Acanthamoeba / Balamuthia (GAE)',
    group: 'Parasites',
    morphology: 'Trophozoites plus double-walled cysts in tissue; granulomatous angiitis',
    size: 'trophozoite 15–45 µm; cyst 10–25 µm',
    draw: 'acanthamoeba',
    module: 'parasitic',
    pearl: 'Cyst walls are GMS/PAS-positive and can be mistaken for yeasts. Balamuthia affects immunocompetent people and often starts with a skin lesion.',
    reactions: {
      he: { result: 'positive', text: 'Trophozoites and double-walled cysts around vessels in necrotizing granulomatous encephalitis.', look: { body: '#efc3d8', edge: '#b9789c', inner: '#4a2c7d' } },
      gms: { result: 'positive', text: 'Cyst walls black — a yeast mimic; trophozoites unstained.', look: { body: '#d2e6c8', edge: BLACK, inner: '#9fbf93' } },
      pas: { result: 'positive', text: 'Cyst walls magenta.', look: { body: '#f6e6ef', edge: MAGENTA, inner: '#3f4fa0' } },
      calcofluor: { result: 'positive', text: 'Acanthamoeba cyst walls fluoresce (cellulose).', look: { body: '#0b1222', edge: '#bfe3ff', glow: true } },
      ihc: { result: 'positive', text: 'CDC IIF/IHC and PCR distinguish Acanthamoeba from Balamuthia.', look: { body: '#e8d6c6', edge: DAB, inner: DAB } },
    },
  },
  {
    id: 'cmv',
    name: 'Cytomegalovirus-infected cell',
    group: 'Viral cytopathic effect',
    morphology: 'Cytomegaly, owl-eye nuclear inclusion, granular cytoplasmic inclusions',
    size: 'cell 25–40 µm',
    draw: 'cmv',
    module: 'viral',
    pearl: 'Cytoplasmic CMV inclusions are GMS- and PAS-positive — a classic “fungus” mimic. IHC labels infected cells that lack inclusions.',
    reactions: {
      he: { result: 'positive', text: 'Enlarged cell, amphophilic nuclear inclusion with halo, granular basophilic cytoplasmic inclusions.', look: { body: '#e3a1c6', inner: '#7b4fa3' } },
      ihc: { result: 'positive', text: 'Brown nuclear (± cytoplasmic) staining, including cells without classic inclusions.', look: { body: '#eceff4', inner: DAB } },
      gms: { result: 'weak', text: 'Cytoplasmic inclusions may be GMS-positive — don’t mistake them for yeast.', look: { body: '#d2e6c8', inner: '#3b3b3b' } },
      pas: { result: 'weak', text: 'Cytoplasmic inclusions PAS-positive.', look: { body: '#f0d3e2', inner: MAGENTA } },
    },
  },
  {
    id: 'hsv',
    name: 'Herpes simplex virus–infected cells',
    group: 'Viral cytopathic effect',
    morphology: 'Cowdry A inclusions, ground-glass nuclei, marginated chromatin; necrosis',
    size: 'neurons and glia',
    draw: 'hsv',
    module: 'viral',
    pearl: 'Inclusions are most frequent early; in late or treated lesions use IHC/PCR. Commercial antibodies cross-react between HSV-1 and HSV-2 — type by PCR.',
    reactions: {
      he: { result: 'positive', text: 'Eosinophilic intranuclear inclusions with halos and ground-glass nuclei amid hemorrhagic necrosis.', look: { body: '#df93b6', inner: '#d9306f' } },
      ihc: { result: 'positive', text: 'Brown nuclear and cytoplasmic staining in neurons and glia.', look: { body: '#eceff4', inner: DAB } },
    },
  },
  {
    id: 'malaria',
    name: 'Plasmodium falciparum (cerebral malaria)',
    group: 'Parasites',
    morphology: 'Sequestered parasitized RBCs with hemozoin',
    size: 'RBC ~7 µm',
    draw: 'malaria',
    module: 'parasitic',
    pearl: 'Formalin pigment mimics hemozoin, but lies extracellularly over tissue and is not confined to RBCs.',
    reactions: {
      he: { result: 'positive', text: 'Capillaries stuffed with RBCs containing brown-black hemozoin; ring hemorrhages.', look: { body: '#e2475f', inner: '#3b2a1c' } },
      giemsa: { result: 'positive', text: 'Ring forms with blue cytoplasm and red chromatin dots (smear).', look: { body: '#f1b5c6', inner: '#4f63c9' } },
    },
  },
]


export const organismById = Object.fromEntries(organisms.map((o) => [o.id, o])) as Record<string, OrganismDef>
