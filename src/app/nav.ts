import type { LucideIcon } from 'lucide-react'
import {
  Baby,
  BookA,
  Brain,
  Bug,
  CircleDot,
  Compass,
  Dna,
  Droplets,
  FlaskConical,
  GitBranch,
  GraduationCap,
  House,
  Layers,
  Library,
  ListChecks,
  Microscope,
  Settings,
  Shapes,
  ShieldPlus,
  Sprout,
  Stethoscope,
  TestTubes,
  Timer,
  TriangleAlert,
  Worm,
} from 'lucide-react'
import { modules } from '@/content/modules/meta'
import type { ModuleId, ToolId } from '@/content/types'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  moduleId?: ModuleId
  number?: number
  hint?: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const moduleIcons: Record<ModuleId, LucideIcon> = {
  foundations: Brain,
  csf: Droplets,
  bacterial: Bug,
  viral: Dna,
  congenital: Baby,
  fungal: Sprout,
  parasitic: Worm,
  mycobacterial: ShieldPlus,
  abscess: CircleDot,
  prion: Shapes,
  lab: TestTubes,
  pitfalls: TriangleAlert,
}

export const tools: Record<ToolId, NavItem & { blurb: string }> = {
  csf: {
    to: '/tools/csf',
    label: 'CSF interpreter',
    icon: Droplets,
    blurb: 'Enter a CSF profile and get age-specific flags, the pattern, a differential and the Bacterial Meningitis Score.',
  },
  'stain-bench': {
    to: '/tools/stain-bench',
    label: 'Stain bench',
    icon: FlaskConical,
    blurb: 'Put 23 organisms under 14 stains and see exactly what each stain shows — and what it misses.',
  },
  atlas: {
    to: '/tools/atlas',
    label: 'Morphology atlas',
    icon: Microscope,
    blurb: 'Inclusions, organisms and tissue patterns side by side, with a spot-diagnosis drill.',
  },
  'fungal-key': {
    to: '/tools/fungal-key',
    label: 'Fungal ID key',
    icon: GitBranch,
    blurb: 'A stepwise morphologic key from “yeast or hypha?” to a defensible report and the test that confirms it.',
  },
  'congenital-mapper': {
    to: '/tools/congenital-mapper',
    label: 'Congenital mapper',
    icon: Baby,
    blurb: 'Tick the findings; see which congenital infections (and pseudo-TORCH mimics) fit, and what to test.',
  },
  'abscess-timeline': {
    to: '/tools/abscess-timeline',
    label: 'Abscess timeline',
    icon: Timer,
    blurb: 'Drag through days 0–28 and watch cerebritis become an encapsulated abscess, with imaging correlates.',
  },
  'pattern-navigator': {
    to: '/tools/pattern-navigator',
    label: 'Pattern navigator',
    icon: Compass,
    blurb: 'Compartment + inflammatory pattern + host → ranked differential, stain panel and pitfalls.',
  },
}

export const navGroups: NavGroup[] = [
  {
    label: 'Start',
    items: [
      { to: '/', label: 'Home', icon: House },
      { to: '/framework', label: 'Sign-out framework', icon: ListChecks },
    ],
  },
  {
    label: 'Learn',
    items: modules.map((m) => ({
      to: m.path,
      label: m.short,
      icon: moduleIcons[m.id],
      moduleId: m.id,
      number: m.number,
    })),
  },
  {
    label: 'Practice',
    items: [
      { to: '/cases', label: 'Case bank', icon: Stethoscope },
      { to: '/assessment', label: 'Question bank', icon: GraduationCap },
      { to: '/flashcards', label: 'Flashcards', icon: Layers },
    ],
  },
  {
    label: 'Tools',
    items: Object.values(tools).map(({ to, label, icon }) => ({ to, label, icon })),
  },
  {
    label: 'Reference',
    items: [
      { to: '/glossary', label: 'Glossary', icon: BookA },
      { to: '/references', label: 'References', icon: Library },
      { to: '/settings', label: 'Settings & about', icon: Settings },
    ],
  },
]
