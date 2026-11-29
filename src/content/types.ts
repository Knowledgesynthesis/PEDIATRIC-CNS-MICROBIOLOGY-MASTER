import type { FigureId } from '@/figures/ids'

/** Inline text. Supports **bold**, *italic* and {{glossary term}} links. */
export type Inline = string

export interface Reference {
  id: string
  authors: string
  title: string
  /** Journal citation ("J Name. 2020;12:34-56") or publisher/organisation. */
  source: string
  year: number
  pmid?: string
  doi?: string
  url?: string
}

export type ModuleId =
  | 'foundations'
  | 'csf'
  | 'bacterial'
  | 'viral'
  | 'congenital'
  | 'fungal'
  | 'parasitic'
  | 'mycobacterial'
  | 'abscess'
  | 'prion'
  | 'lab'
  | 'pitfalls'

export type ToolId =
  | 'csf'
  | 'stain-bench'
  | 'atlas'
  | 'fungal-key'
  | 'congenital-mapper'
  | 'abscess-timeline'
  | 'pattern-navigator'

export type EmbeddedTool = 'csf' | 'abscess-timeline' | 'age-pathogen' | 'stain-bench' | 'fungal-key' | 'congenital-mapper' | 'pattern-navigator'

export type CalloutTone = 'pearl' | 'pitfall' | 'key' | 'update' | 'myth'

export type Tone = 'teal' | 'sky' | 'violet' | 'amber' | 'rose' | 'emerald' | 'slate' | 'pink' | 'orange'

export interface InfoCard {
  title: string
  subtitle?: string
  tag?: string
  figure?: FigureId
  rows: { label: string; text: Inline }[]
  cite?: string[]
}

export type Block =
  | { kind: 'p'; text: Inline; cite?: string[] }
  | { kind: 'list'; items: Inline[]; ordered?: boolean; cite?: string[] }
  | { kind: 'table'; caption?: string; head: string[]; rows: Inline[][]; cite?: string[] }
  | { kind: 'callout'; tone: CalloutTone; title: string; text: Inline | Inline[]; cite?: string[] }
  | { kind: 'figure'; figure: FigureId; caption: Inline; cite?: string[] }
  | { kind: 'cards'; items: InfoCard[] }
  | { kind: 'compare'; columns: { title: string; tone?: Tone; items: Inline[] }[]; cite?: string[] }
  | { kind: 'steps'; items: { title: string; text: Inline }[]; cite?: string[] }
  | { kind: 'stats'; items: { value: string; label: Inline; cite?: string[] }[] }
  | { kind: 'tool'; tool: EmbeddedTool }

export interface Section {
  id: string
  title: string
  blocks: Block[]
}

export interface Flashcard {
  id: string
  front: Inline
  back: Inline
  cite?: string[]
}

export interface ModuleMeta {
  id: ModuleId
  path: string
  number: number
  title: string
  short: string
  tagline: string
  minutes: number
  tools: ToolId[]
}

/** Heavy module body, lazy-loaded per route. */
export interface ModuleContent {
  id: ModuleId
  objectives: string[]
  sections: Section[]
  takeaways: Inline[]
  cards: Flashcard[]
}

/** A rendered stain "slide": organism drawn under a given stain. */
export interface SlideRef {
  organism: string
  stain: string
}

export interface Question {
  id: string
  module: ModuleId
  /** 1 = recall, 2 = application, 3 = integration */
  level: 1 | 2 | 3
  stem: Inline
  figure?: FigureId
  slide?: SlideRef
  options: Inline[]
  answer: number
  explanation: Inline
  /** Optional rationale per option (same order as options); use '' for the correct option. */
  whyNot?: Inline[]
  cite?: string[]
}

export interface CaseQuestion {
  prompt: Inline
  options: Inline[]
  answer: number
  explanation: Inline
}

export interface CaseStep {
  label: string
  findings: Inline[]
  figure?: FigureId
  slide?: SlideRef
  question?: CaseQuestion
}

export type AgeBand = 'Fetus' | 'Neonate' | 'Infant' | 'Child' | 'Adolescent'

export interface ClinicalCase {
  id: string
  title: string
  module: ModuleId
  age: AgeBand
  level: 1 | 2 | 3
  steps: CaseStep[]
  diagnosis: Inline
  teaching: Inline[]
  ddx: { dx: string; why: Inline }[]
  cite?: string[]
}

export interface GlossaryEntry {
  term: string
  def: Inline
  module?: ModuleId
  aka?: string[]
}
