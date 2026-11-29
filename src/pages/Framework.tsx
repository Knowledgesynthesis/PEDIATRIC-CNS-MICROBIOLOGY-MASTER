import { useState } from 'react'
import { Link } from 'react-router'
import { Check, ClipboardCopy, ListChecks, ShieldAlert } from 'lucide-react'
import { CiteContext } from '@/components/content/CiteContext'
import { BlockRenderer } from '@/components/content/BlockRenderer'
import type { Block } from '@/content/types'
import { usePageTitle } from '@/lib/usePageTitle'
import { renderInline } from '@/lib/inline'

const STEPS: { title: string; items: string[] }[] = [
  {
    title: 'Before you cut',
    items: [
      'Age, immune status, vaccines, travel, animal, water and food exposures; prior antibiotics and their timing.',
      'Imaging pattern (ring lesion, basal enhancement, symmetric deep gray, white matter) and CSF results.',
      'Biosafety flags: suspected prion disease, *Coccidioides*, *M. tuberculosis*, rabies — warn the laboratory before processing.',
    ],
  },
  {
    title: 'Divide the tissue',
    items: [
      'Fresh, sterile portions for bacterial (aerobic and anaerobic), fungal and mycobacterial culture.',
      'A frozen or fresh portion for molecular tests (16S rRNA, fungal ITS/28S, mycobacterial PCR, mNGS); FFPE works, with lower yield.',
      'Touch or smear preparations at frozen section — organisms are often easier to see than on frozen tissue.',
    ],
  },
  {
    title: 'Read the H&E: pattern first',
    items: [
      'Dominant inflammatory cell: neutrophils, lymphocytes, granulomas, eosinophils, necrosis, or almost none.',
      'Compartment: meninges, epidural/subdural, gray matter, white matter, ventricles, vessels, focal mass.',
      'Distribution and topography (temporal-limbic, symmetric thalami, anterior horn, periventricular) — then the host.',
    ],
  },
  {
    title: 'Stain for what the pattern predicts',
    items: [
      'Order the panel for the pattern (below) up front, on levels, rather than one stain at a time.',
      'Two lines of evidence for every organism: morphology plus a stain, culture or molecular result — and a host reaction where it sits.',
      'Know each stain’s blind spots: GMS also stains CMV inclusions, amebic cysts and corpora amylacea; ZN often misses *Nocardia*.',
    ],
  },
  {
    title: 'Sign out and communicate',
    items: [
      'Describe what you see, name the most likely organism group, and say what confirms it.',
      'Phone critical results (organisms in CSF or brain, amebae, prion suspicion) and document the call.',
      'Recommend a host evaluation when the organism–host pair is unusual; notify public health where required.',
    ],
  },
]

const PANEL_CITES = ['woods1996', 'eyzaguirre2008', 'bodilsen2024', 'rampini2011', 'wilson2019', 'brown1990']
const citeOrder = new Map(PANEL_CITES.map((c, i) => [c, i + 1]))

const PANEL: Block = {
  kind: 'table',
  caption: 'Starting panels by inflammatory pattern (order on levels with the H&E)',
  head: ['Pattern', 'First-line', 'Add when…', 'Molecular / send-out'],
  rows: [
    ['Neutrophilic / abscess', 'Tissue Gram, GMS', 'Fite for thin branching filaments; PAS for fungi; anaerobic culture always', '16S rRNA PCR/sequencing on aspirate or tissue'],
    ['Necrotizing granulomatous', 'ZN or auramine, GMS, PAS', 'Fite (Nocardia, weakly acid-fast); mucicarmine and Fontana–Masson for yeasts; *T. pallidum* IHC; amebae (CD68, reference IIF/IHC)', 'Mycobacterial PCR, fungal ITS/28S, amebic PCR (CDC)'],
    ['Lymphocytic encephalitis', 'HSV-1/2, CMV and SV40 IHC; CD3, CD8, CD20, CD68', 'VZV, adenovirus, measles, *Toxoplasma* IHC; EBER; rabies or arbovirus testing through public health', 'Tissue PCR; CSF serology (arbovirus IgM); mNGS for unexplained cases'],
    ['Eosinophil-rich', 'Levels for larvae; GMS, PAS', 'Look for spherules (*Coccidioides*) and cestode tegument', 'Parasite serology/PCR (CDC); EITB for cysticercosis'],
    ['Necrotizing / hemorrhagic', 'HSV IHC, GMS', '*Toxoplasma* IHC; amebae (Naegleria IHC at CDC); angioinvasive molds on PAS/H&E', 'Fungal sequencing; Naegleria PCR'],
    ['Little or no inflammation', 'H&E with a pattern hypothesis', 'PrP IHC after formic acid (warn the lab); SV40 for PML; Giemsa for malaria; mucicarmine for cryptococcal pseudocysts', 'RT-QuIC (CSF), PRNP sequencing'],
  ],
  cite: PANEL_CITES,
}

const TEMPLATES: { title: string; text: string }[] = [
  {
    title: 'Abscess with bacteria',
    text: 'Brain, [site], excision: Abscess with necrotic center, acute inflammation, granulation tissue and collagenous capsule. Tissue Gram stain shows Gram-positive cocci in chains; GMS negative for fungi.\nComment: Morphology is compatible with streptococci (e.g., Streptococcus anginosus group). Correlation with aerobic and anaerobic cultures is recommended; tissue has been submitted for 16S rRNA sequencing.',
  },
  {
    title: 'Septate mold',
    text: 'Brain, [site], biopsy: Necrotizing inflammation with angioinvasive fungal hyphae. The hyphae are 3–6 µm wide, septate and branch at acute angles (GMS, PAS).\nComment: The morphology is consistent with a hyalohyphomycosis such as Aspergillus; Fusarium and Scedosporium cannot be excluded morphologically. Culture and fungal DNA sequencing are recommended. In a patient without known immunosuppression, evaluation for an inborn error of immunity (e.g., chronic granulomatous disease) is suggested.',
  },
  {
    title: 'Viral encephalitis (HSV)',
    text: 'Brain, [site], biopsy: Necrotizing encephalitis with perivascular lymphocytic cuffs, microglial nodules and neuronophagia. Immunohistochemistry for herpes simplex virus is positive in neurons and glia.\nComment: Findings are diagnostic of herpes simplex encephalitis. The immunostain does not distinguish HSV-1 from HSV-2; typing requires PCR. Results were communicated to Dr [name] on [date/time].',
  },
  {
    title: 'Granulomas, stains negative',
    text: 'Brain/meninges, [site], biopsy: Necrotizing granulomatous inflammation. Ziehl–Neelsen, Fite, GMS and PAS stains are negative for organisms.\nComment: Negative special stains do not exclude infection; mycobacteria and fungi are often scarce. Tissue has been sent for mycobacterial and fungal PCR. Free-living amebae and Treponema pallidum were considered (CD68 and T. pallidum IHC). Sarcoidosis remains a diagnosis of exclusion.',
  },
  {
    title: 'Pseudo-TORCH',
    text: 'Brain, autopsy: Calcifying microangiopathy with white-matter injury and microcephaly; no organisms or viral cytopathic effect; CMV and Toxoplasma immunostains are negative.\nComment: The findings resemble congenital infection, but infection studies are negative. A genetic interferonopathy (pseudo-TORCH), such as Aicardi–Goutières syndrome, should be considered; CSF interferon-α and genetic testing are suggested.',
  },
  {
    title: 'Possible prion disease',
    text: 'Brain, [site]: Spongiform change of the neuropil with neuronal loss and gliosis, without inflammation.\nComment: The findings raise concern for a prion disease. Tissue was formic acid–treated; PrP immunohistochemistry and confirmatory testing have been requested from the reference center. Clinical correlation with CSF RT-QuIC and MRI is recommended. The case has been reported per local surveillance requirements.',
  },
]

const SAFETY: { title: string; items: string[] }[] = [
  {
    title: 'Warn the laboratory first',
    items: ['Suspected prion disease (formalin does not inactivate; formic acid step, dedicated handling)', '*Coccidioides* — culture forms infectious arthroconidia', '*M. tuberculosis* — BSL-3 culture', 'Rabies — coordinate with public health before sampling'],
  },
  {
    title: 'Call the clinician now',
    items: ['Any organism in CSF or brain tissue', 'Motile amebae in CSF; amebae in tissue', 'Angioinvasive molds', 'Spirochetes or neurosyphilis in a neonate'],
  },
  {
    title: 'Usually notifiable (check local rules)',
    items: ['*N. meningitidis*, *H. influenzae* (invasive), tuberculosis', 'Congenital syphilis; *Cronobacter* in infants (US, since 2024)', 'Arboviral disease, rabies, measles (including SSPE where reportable)', 'CJD and other prion diseases; amebic encephalitis'],
  },
]

function Template({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="card flex flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
        <button type="button" className="btn-ghost px-2 py-1 text-xs" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined)}>
          {copied ? <Check className="size-3.5" /> : <ClipboardCopy className="size-3.5" />} {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="mt-2 flex-1 text-sm whitespace-pre-line text-slate-700 dark:text-slate-300">{text}</p>
    </div>
  )
}

export default function Framework() {
  usePageTitle('Sign-out framework')
  return (
    <CiteContext.Provider value={citeOrder}>
      <div className="animate-fade-in">
        <header className="max-w-3xl">
          <p className="eyebrow flex items-center gap-2">
            <ListChecks className="size-4" aria-hidden /> Start here
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">Sign-out framework</h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">The same five steps for every suspected CNS infection — from the request form to the phone call. Each module applies them to one group of organisms.</p>
        </header>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card p-4">
              <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-teal-600 text-sm text-white dark:bg-teal-400 dark:text-ink-950">{i + 1}</span>
                {s.title}
              </p>
              <ul className="rich mt-2 space-y-1.5 text-[15px]">
                {s.items.map((t) => (
                  <li key={t}>• {renderInline(t)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <section className="mt-10" aria-labelledby="panels-h">
          <h2 id="panels-h" className="h-section">
            Stain panels by pattern
          </h2>
          <p className="muted mt-1 max-w-3xl">
            Not sure which pattern you are looking at? The{' '}
            <Link to="/tools/pattern-navigator" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
              pattern navigator
            </Link>{' '}
            ranks the differential for any pattern, compartment and host.
          </p>
          <div className="mt-4">
            <BlockRenderer block={PANEL} />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="tpl-h">
          <h2 id="tpl-h" className="h-section">
            Report templates
          </h2>
          <p className="muted mt-1 max-w-3xl">Describe, name the organism group, state what confirms it, and record the communication. Replace the bracketed fields.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {TEMPLATES.map((t) => (
              <Template key={t.title} {...t} />
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="safety-h">
          <h2 id="safety-h" className="h-section flex items-center gap-2">
            <ShieldAlert className="size-5 text-rose-500" aria-hidden /> Safety, calls and notifications
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {SAFETY.map((s) => (
              <div key={s.title} className="card p-4">
                <p className="font-semibold text-slate-900 dark:text-white">{s.title}</p>
                <ul className="rich mt-2 space-y-1.5 text-[15px]">
                  {s.items.map((t) => (
                    <li key={t}>• {renderInline(t)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/normal-development" className="btn-primary">
            Start Module 1
          </Link>
          <Link to="/cases" className="btn-secondary">
            Practise on cases
          </Link>
        </div>
      </div>
    </CiteContext.Provider>
  )
}
