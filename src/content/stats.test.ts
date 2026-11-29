import { expect, it } from 'vitest'
import { STATS } from './stats'
import { references } from './references'
import { modules, moduleLoaders } from './modules/meta'
import { loadAllQuestions } from './questions'
import { cases } from './cases'
import { glossary } from './glossary'
import { tools } from '@/app/nav'

it('home-page counts match the content', async () => {
  const contents = await Promise.all(modules.map((m) => moduleLoaders[m.id]().then((x) => x.default)))
  const cited = new Set<string>()
  const walk = (n: unknown): void => {
    if (Array.isArray(n)) n.forEach(walk)
    else if (n && typeof n === 'object')
      for (const [k, v] of Object.entries(n)) {
        if (k === 'cite' && Array.isArray(v)) v.forEach((c) => cited.add(c as string))
        else walk(v)
      }
  }
  const questions = await loadAllQuestions()
  walk([contents, questions, cases])
  expect({
    modules: modules.length,
    questions: questions.length,
    cases: cases.length,
    cards: contents.reduce((s, c) => s + c.cards.length, 0),
    references: Object.keys(references).length,
    tools: Object.keys(tools).length,
    glossary: glossary.length,
  }).toEqual(STATS)
  // Every reference in the bibliography is cited somewhere.
  expect(Object.keys(references).filter((k) => !cited.has(k))).toEqual([])
})
