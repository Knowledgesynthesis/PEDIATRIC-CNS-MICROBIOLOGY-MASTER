import { describe, expect, it } from 'vitest'
import { EMPTY_INPUT, PRESETS, interpretCsf, type CsfInput } from './csf-logic'
import { buildDrill } from './atlas-drill'
import { rankAgents, PRESETS as CONGENITAL_PRESETS } from './congenital-data'
import { navigate } from './pattern-data'
import { organismById } from '@/content/stains'

const csf = (p: Partial<CsfInput>) => interpretCsf({ ...EMPTY_INPUT, ...p })
const preset = (id: string) => csf(PRESETS.find((p) => p.id === id)!.input)

describe('CSF interpreter', () => {
  it('uses age-specific limits (Thomson 2018)', () => {
    expect(csf({ age: 'neo', wbc: 12 }).pleocytosis).toBe(false)
    expect(csf({ age: 'infant', wbc: 12 }).pleocytosis).toBe(true)
    expect(csf({ age: 'older', wbc: 6 }).pleocytosis).toBe(true)
  })
  it('computes ANC and the glucose ratio', () => {
    const r = csf({ age: 'older', wbc: 1000, neutPct: 80, glucose: 30, serumGlucose: 100 })
    expect(r.anc).toBe(800)
    expect(r.ratio).toBeCloseTo(0.3, 5)
  })
  it('ranks the classic presets correctly', () => {
    expect(preset('pneumo').patterns[0].id).toBe('bacterial')
    expect(preset('entero').patterns[0].id).toBe('viral')
    expect(preset('tbm').patterns[0].id).toBe('tbfungal')
    expect(preset('eos').patterns[0].id).toBe('eosinophilic')
    expect(preset('neo-normal').pleocytosis).toBe(false)
  })
  it('flags primary amebic meningoencephalitis in the differential of a Gram-negative neutrophilic CSF', () => {
    const text = JSON.stringify(preset('pam').patterns)
    expect(text).toMatch(/Naegleria|amebic/i)
  })
  it('does not apply the BMS under 2 months or after antibiotics', () => {
    expect(csf({ age: 'infant', wbc: 300, neutPct: 50 }).bms.applicable).toBe(false)
    expect(csf({ age: 'older', wbc: 300, neutPct: 50, antibiotics: true }).bms.applicable).toBe(false)
  })
  it('scores the BMS (Nigrovic 2007)', () => {
    const zero = csf({ age: 'older', wbc: 100, neutPct: 50, protein: 50, gram: 'negative', bloodAnc: 6000, seizure: false })
    expect(zero.bms.applicable).toBe(true)
    expect(zero.bms.score).toBe(0)
    const gram = csf({ age: 'older', wbc: 100, neutPct: 50, protein: 50, gram: 'gpc', bloodAnc: 6000, seizure: false })
    expect(gram.bms.score).toBe(2)
    const many = csf({ age: 'older', wbc: 2000, neutPct: 80, protein: 120, gram: 'negative', bloodAnc: 12000, seizure: true })
    expect(many.bms.score).toBe(4)
  })
  it('survives empty input', () => {
    expect(() => interpretCsf(EMPTY_INPUT)).not.toThrow()
  })
})

describe('atlas drill', () => {
  it('builds 10 unique organisms, each under a stain that shows it, with 4 distinct options', () => {
    for (let seed = 1; seed < 200; seed++) {
      const items = buildDrill(seed)
      expect(items).toHaveLength(10)
      expect(new Set(items.map((i) => i.org.id)).size).toBe(10)
      for (const it of items) {
        expect(organismById[it.org.id].reactions[it.stain]?.result).toBe('positive')
        expect(it.options).toHaveLength(4)
        expect(new Set(it.options.map((o) => o.id)).size).toBe(4)
        expect(it.options.some((o) => o.id === it.org.id)).toBe(true)
      }
    }
  })
  it('does not always put the answer in the same position', () => {
    const positions = new Set<number>()
    for (let seed = 1; seed < 50; seed++) for (const it of buildDrill(seed)) positions.add(it.options.findIndex((o) => o.id === it.org.id))
    expect(positions.size).toBe(4)
  })
})

describe('congenital mapper', () => {
  const top = (label: string) => rankAgents(new Set(CONGENITAL_PRESETS.find((p) => p.label === label)!.ids))[0].agent.id
  it('puts the expected agent first for each example', () => {
    expect(top('Classic cCMV')).toBe('cmv')
    expect(top('Classic toxoplasmosis')).toBe('toxo')
    expect(top('Congenital Zika')).toBe('zika')
    expect(top('Congenital syphilis')).toBe('syphilis')
    expect(top('Negative TORCH screen')).toBe('pseudo')
  })
  it('returns nothing for no findings', () => {
    expect(rankAgents(new Set())).toEqual([])
  })
})

describe('pattern navigator', () => {
  it('needs a pattern or compartment', () => {
    expect(navigate({ compartment: null, pattern: null, host: 'child' })).toEqual([])
  })
  it('leads with bacterial meningitis for neutrophilic leptomeningitis in a neonate', () => {
    expect(navigate({ compartment: 'meninges', pattern: 'neutrophilic', host: 'neonate' })[0].entity.id).toBe('bacterial-meningitis')
  })
  it('leads with an angioinvasive mold for necrotizing focal disease in the immunocompromised', () => {
    expect(navigate({ compartment: 'focal', pattern: 'necrotizing', host: 'immunocompromised' })[0].entity.id).toBe('molds')
  })
  it('leads with TB meningitis for granulomatous leptomeningitis in a child', () => {
    expect(navigate({ compartment: 'meninges', pattern: 'granulomatous', host: 'child' })[0].entity.id).toBe('tbm')
  })
  it('leads with HSV for necrotizing gray-matter disease in a child', () => {
    expect(navigate({ compartment: 'gray', pattern: 'necrotizing', host: 'child' })[0].entity.id).toBe('hsv')
  })
  it('leads with Naegleria for necrotizing leptomeningitis after water exposure', () => {
    expect(navigate({ compartment: 'meninges', pattern: 'necrotizing', host: 'exposure' })[0].entity.id).toBe('naegleria')
  })
  it('flags atypical hosts instead of hiding them', () => {
    const hits = navigate({ compartment: 'white', pattern: 'paucicellular', host: 'child' })
    const pml = hits.find((h) => h.entity.id === 'pml')
    expect(pml?.atypicalHost).toBe(true)
  })
})
