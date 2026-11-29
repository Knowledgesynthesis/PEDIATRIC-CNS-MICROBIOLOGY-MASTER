import type { Block } from '@/content/types'
import { modules, moduleLoaders } from '@/content/modules/meta'
import { stripInline, slugify } from './inline'
import { tools } from '@/app/nav'
import { glossary } from '@/content/glossary'

export type DocKind = 'Module' | 'Section' | 'Tool' | 'Case' | 'Glossary' | 'Page'

export interface SearchDoc {
  id: string
  kind: DocKind
  title: string
  subtitle: string
  to: string
  text: string
}

function blockText(b: Block): string {
  switch (b.kind) {
    case 'p':
      return b.text
    case 'list':
      return b.items.join(' ')
    case 'table':
      return [b.caption ?? '', b.head.join(' '), b.rows.flat().join(' ')].join(' ')
    case 'callout':
      return [b.title, ...(Array.isArray(b.text) ? b.text : [b.text])].join(' ')
    case 'figure':
      return b.caption
    case 'cards':
      return b.items.map((c) => [c.title, c.subtitle ?? '', c.tag ?? '', ...c.rows.map((r) => `${r.label} ${r.text}`)].join(' ')).join(' ')
    case 'compare':
      return b.columns.map((c) => [c.title, ...c.items].join(' ')).join(' ')
    case 'steps':
      return b.items.map((s) => `${s.title} ${s.text}`).join(' ')
    case 'stats':
      return b.items.map((s) => `${s.value} ${s.label}`).join(' ')
    default:
      return ''
  }
}

const norm = (s: string) =>
  stripInline(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')

let cache: Promise<SearchDoc[]> | null = null

export function loadIndex(): Promise<SearchDoc[]> {
  cache ??= (async () => {
    const [contents, { cases }] = await Promise.all([
      Promise.all(modules.map((m) => moduleLoaders[m.id]().then((x) => x.default))),
      import('@/content/cases'),
    ])
    const docs: SearchDoc[] = []
    modules.forEach((m, i) => {
      const c = contents[i]
      docs.push({ id: `m-${m.id}`, kind: 'Module', title: m.title, subtitle: `Module ${m.number}`, to: m.path, text: norm(`${m.tagline} ${c.objectives.join(' ')}`) })
      for (const s of c.sections) {
        docs.push({
          id: `s-${m.id}-${s.id}`,
          kind: 'Section',
          title: s.title,
          subtitle: `${m.number}. ${m.short}`,
          to: `${m.path}#${s.id}`,
          text: norm(s.blocks.map(blockText).join(' ')),
        })
      }
    })
    for (const t of Object.values(tools)) docs.push({ id: `t-${t.to}`, kind: 'Tool', title: t.label, subtitle: 'Interactive tool', to: t.to, text: norm(t.blurb) })
    for (const g of glossary)
      docs.push({ id: `g-${g.term}`, kind: 'Glossary', title: g.term, subtitle: 'Glossary', to: `/glossary#${slugify(g.term)}`, text: norm(`${g.def} ${(g.aka ?? []).join(' ')}`) })
    for (const c of cases)
      docs.push({ id: `c-${c.id}`, kind: 'Case', title: c.title, subtitle: `Case · ${c.age}`, to: `/cases/${c.id}`, text: norm(`${c.diagnosis} ${c.teaching.join(' ')}`) })
    const pages: [string, string, string][] = [
      ['Question bank', '/assessment', 'exam tutor mode mcq questions assessment'],
      ['Flashcards', '/flashcards', 'spaced repetition review leitner cards'],
      ['Case bank', '/cases', 'cases unknowns stepwise'],
      ['Sign-out framework', '/framework', 'approach checklist report stain panel'],
      ['References', '/references', 'bibliography citations evidence pubmed'],
      ['Glossary', '/glossary', 'terms definitions'],
      ['Settings & about', '/settings', 'theme dark light text size reset progress about'],
    ]
    for (const [title, to, text] of pages) docs.push({ id: `p-${to}`, kind: 'Page', title, subtitle: 'Page', to, text })
    return docs
  })()
  return cache
}

const KIND_WEIGHT: Record<DocKind, number> = { Module: 6, Tool: 5, Page: 4, Glossary: 3, Section: 2, Case: 1 }

export function searchDocs(docs: SearchDoc[], query: string, limit = 40): SearchDoc[] {
  const tokens = norm(query).split(/\s+/).filter(Boolean)
  if (!tokens.length) return []
  const scored: [number, SearchDoc][] = []
  for (const d of docs) {
    const title = norm(d.title)
    const sub = norm(d.subtitle)
    let score = 0
    let ok = true
    for (const t of tokens) {
      const inTitle = title.includes(t)
      const inSub = sub.includes(t)
      const inText = d.text.includes(t)
      if (!inTitle && !inSub && !inText) {
        ok = false
        break
      }
      if (inTitle) score += new RegExp(`(^|\\W)${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title) ? 14 : 9
      if (inSub) score += 3
      if (inText) score += 1
    }
    if (ok) scored.push([score + KIND_WEIGHT[d.kind] * 0.5, d])
  }
  return scored
    .sort((a, b) => b[0] - a[0])
    .slice(0, limit)
    .map(([, d]) => d)
}
