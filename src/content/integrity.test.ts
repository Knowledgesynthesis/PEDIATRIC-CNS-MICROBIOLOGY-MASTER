import { describe, expect, it } from 'vitest'
import { references } from './references'
import { modules, moduleLoaders } from './modules/meta'
import { loadAllQuestions, questionLoaders } from './questions'
import { cases } from './cases'
import { glossary } from './glossary'
import { organismById, organisms, stains, type StainId } from './stains'
import type { ModuleContent, ModuleId, Question, SlideRef } from './types'
import { KEY } from '@/tools/fungal-key-data'
import { FINDINGS, AGENTS, PRESETS } from '@/tools/congenital-data'
import { ENTITIES } from '@/tools/pattern-data'
import { tools } from '@/app/nav'
import { slugify } from '@/lib/inline'

const contents: ModuleContent[] = await Promise.all(modules.map((m) => moduleLoaders[m.id]().then((x) => x.default)))
const questions: Question[] = await loadAllQuestions()

/** Walk any content object, yielding every string and every `cite` array. */
function walk(node: unknown, onString: (s: string) => void, onCite: (c: string[]) => void) {
  if (typeof node === 'string') return onString(node)
  if (Array.isArray(node)) return node.forEach((n) => walk(n, onString, onCite))
  if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (k === 'cite' && Array.isArray(v)) onCite(v as string[])
      else walk(v, onString, onCite)
    }
  }
}

const everything = { contents, questions, cases, glossary }
const strings: string[] = []
const cites: string[] = []
walk(everything, (s) => strings.push(s), (c) => cites.push(...c))

const staticRoutes = new Set(['/', '/framework', '/cases', '/assessment', '/flashcards', '/tools', '/glossary', '/references', '/settings', ...Object.values(tools).map((t) => t.to), ...modules.map((m) => m.path)])
const caseIds = new Set(cases.map((c) => c.id))
const glossaryTerms = new Set(glossary.flatMap((g) => [g.term, ...(g.aka ?? [])].map(slugify)))

function validSlide(s: SlideRef) {
  const org = organismById[s.organism]
  return Boolean(org && s.stain in stains && org.reactions[s.stain as StainId])
}

describe('references', () => {
  it('every cite key resolves to a reference', () => {
    const missing = [...new Set(cites.filter((c) => !references[c]))]
    expect(missing).toEqual([])
  })
  it('every reference has a year and a way to reach it', () => {
    for (const r of Object.values(references)) {
      expect(r.year, r.id).toBeGreaterThan(1900)
      expect(Boolean(r.pmid || r.doi || r.url), r.id).toBe(true)
    }
  })
})

describe('modules', () => {
  it('loads one content file per module with matching ids', () => {
    expect(contents.map((c) => c.id)).toEqual(modules.map((m) => m.id))
  })
  it('section ids are unique within a module', () => {
    for (const c of contents) {
      const ids = c.sections.map((s) => s.id)
      expect(new Set(ids).size, c.id).toBe(ids.length)
    }
  })
  it('flashcard ids are unique across the app', () => {
    const ids = contents.flatMap((c) => c.cards.map((k) => k.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('every module lists tools that exist', () => {
    for (const m of modules) for (const t of m.tools) expect(tools[t], `${m.id}:${t}`).toBeDefined()
  })
})

describe('inline markup', () => {
  it('internal links point to real routes and sections', () => {
    const bad: string[] = []
    for (const s of strings) {
      for (const [, inner] of s.matchAll(/\[\[([^\]]+)\]\]/g)) {
        const href = inner.split('|')[1] ?? ''
        const [path, hash] = href.split('#')
        const caseMatch = path.match(/^\/cases\/(.+)$/)
        const ok = staticRoutes.has(path) || (caseMatch !== null && caseIds.has(caseMatch[1]))
        if (!ok) bad.push(href)
        if (ok && hash) {
          const mod = modules.find((m) => m.path === path)
          const content = mod && contents.find((c) => c.id === mod.id)
          if (content && !content.sections.some((sec) => sec.id === hash)) bad.push(href)
        }
      }
    }
    expect(bad).toEqual([])
  })
  it('glossary links resolve to glossary entries', () => {
    const bad: string[] = []
    for (const s of strings) for (const [, term] of s.matchAll(/\{\{([^}]+)\}\}/g)) if (!glossaryTerms.has(slugify(term))) bad.push(term)
    expect(bad).toEqual([])
  })
  it('emphasis markers are balanced', () => {
    const bad = strings.filter((s) => (s.match(/\*\*/g)?.length ?? 0) % 2 !== 0)
    expect(bad).toEqual([])
  })
})

describe('question bank', () => {
  it('has questions for every module', () => {
    for (const id of Object.keys(questionLoaders) as ModuleId[]) expect(questions.filter((q) => q.module === id).length, id).toBeGreaterThanOrEqual(8)
  })
  it('ids are unique', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
  })
  it('answers, rationales and options are well formed', () => {
    for (const q of questions) {
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(3)
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0)
      expect(q.answer, q.id).toBeLessThan(q.options.length)
      expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options.length)
      if (q.whyNot) {
        expect(q.whyNot.length, q.id).toBe(q.options.length)
        expect(q.whyNot[q.answer], q.id).toBe('')
        q.whyNot.forEach((w, i) => i !== q.answer && expect(w.length, `${q.id} whyNot ${i}`).toBeGreaterThan(0))
      }
      expect(q.explanation.length, q.id).toBeGreaterThan(20)
    }
  })
  it('never uses “all/none of the above” (options are shuffled)', () => {
    const bad = questions.filter((q) => q.options.some((o) => /\b(all|none|both) of the (above|following)\b/i.test(o)))
    expect(bad.map((q) => q.id)).toEqual([])
  })
  it('question files only contain their own module', () => {
    return Promise.all(
      (Object.entries(questionLoaders) as [ModuleId, () => Promise<{ default: Question[] }>][]).map(async ([id, load]) => {
        const qs = (await load()).default
        expect(qs.every((q) => q.module === id), id).toBe(true)
      }),
    )
  })
  it('slides show a stain the organism actually has', () => {
    const bad = questions.filter((q) => q.slide && !validSlide(q.slide)).map((q) => q.id)
    expect(bad).toEqual([])
  })
})

describe('cases', () => {
  it('ids are unique and modules valid', () => {
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length)
    for (const c of cases) expect(modules.some((m) => m.id === c.module), c.id).toBe(true)
  })
  it('every step question has a valid answer and every slide is valid', () => {
    for (const c of cases) {
      expect(c.steps.length, c.id).toBeGreaterThanOrEqual(2)
      for (const s of c.steps) {
        if (s.slide) expect(validSlide(s.slide), `${c.id} slide`).toBe(true)
        if (s.question) {
          expect(s.question.answer, c.id).toBeLessThan(s.question.options.length)
          expect(new Set(s.question.options).size, c.id).toBe(s.question.options.length)
        }
      }
    }
  })
})

describe('glossary', () => {
  it('terms are unique', () => {
    const slugs = glossary.map((g) => slugify(g.term))
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})

describe('tool data', () => {
  it('fungal key: every branch leads to a node and every node is reachable', () => {
    const seen = new Set<string>()
    const visit = (id: string) => {
      expect(KEY[id], `missing node ${id}`).toBeDefined()
      if (seen.has(id)) return
      seen.add(id)
      const n = KEY[id]
      if (n.kind === 'q') n.options.forEach((o) => visit(o.next))
    }
    visit('start')
    expect([...seen].sort()).toEqual(Object.keys(KEY).sort())
  })
  it('fungal key: slides are valid', () => {
    for (const n of Object.values(KEY)) {
      const slides = n.kind === 'q' ? n.options.map((o) => o.slide) : [n.slide]
      for (const s of slides) if (s) expect(validSlide(s), `${n.id} ${s.organism}/${s.stain}`).toBe(true)
    }
  })
  it('congenital mapper: weights reference real agents and presets real findings', () => {
    const agentIds = new Set(AGENTS.map((a) => a.id))
    for (const f of FINDINGS) for (const a of Object.keys(f.w)) expect(agentIds.has(a as never), `${f.id}:${a}`).toBe(true)
    const fids = new Set(FINDINGS.map((f) => f.id))
    expect(fids.size).toBe(FINDINGS.length)
    for (const p of PRESETS) for (const id of p.ids) expect(fids.has(id), `${p.label}:${id}`).toBe(true)
  })
  it('pattern navigator: entities use known stains and modules', () => {
    for (const e of ENTITIES) {
      for (const s of e.stains) expect(s in stains, `${e.id}:${s}`).toBe(true)
      expect(modules.some((m) => m.id === e.module), e.id).toBe(true)
    }
    expect(new Set(ENTITIES.map((e) => e.id)).size).toBe(ENTITIES.length)
  })
  it('every organism has at least one stain reaction and a module', () => {
    for (const o of organisms) {
      expect(Object.keys(o.reactions).length, o.id).toBeGreaterThan(0)
      expect(modules.some((m) => m.id === o.module), o.id).toBe(true)
    }
  })
})
