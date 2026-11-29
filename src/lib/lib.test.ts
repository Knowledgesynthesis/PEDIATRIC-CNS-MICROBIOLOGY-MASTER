import { describe, expect, it } from 'vitest'
import { hashString, mulberry32, optionOrder, shuffle } from './random'
import { slugify } from './slug'
import { stripInline } from './inline'
import { BOX_INTERVALS, MAX_BOX, nextCardState } from '@/store/progress'

describe('random', () => {
  it('mulberry32 is deterministic and in [0, 1)', () => {
    const a = mulberry32(42)
    const b = mulberry32(42)
    for (let i = 0; i < 1000; i++) {
      const x = a()
      expect(x).toBe(b())
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(1)
    }
  })
  it('shuffle is a permutation and does not mutate input', () => {
    const src = [1, 2, 3, 4, 5, 6, 7, 8]
    const out = shuffle(src, mulberry32(7))
    expect([...out].sort()).toEqual(src)
    expect(src).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })
  it('optionOrder places the first option roughly uniformly', () => {
    const counts = [0, 0, 0, 0]
    for (let s = 0; s < 4000; s++) counts[optionOrder(4, s * 2654435761).indexOf(0)]++
    for (const c of counts) expect(c).toBeGreaterThan(800)
  })
  it('hashString is stable', () => {
    expect(hashString('abc')).toBe(hashString('abc'))
    expect(hashString('abc')).not.toBe(hashString('abd'))
  })
})

describe('inline helpers', () => {
  it('slugifies with diacritics and punctuation', () => {
    expect(slugify('Aicardi–Goutières syndrome')).toBe('aicardi-goutieres-syndrome')
    expect(slugify('Pott’s puffy tumor')).toBe('pott-s-puffy-tumor')
  })
  it('strips markup to plain text', () => {
    expect(stripInline('**Bold** *it* {{Term}} [[Label|/x]]')).toBe('Bold it Term Label')
  })
})

describe('spaced repetition', () => {
  const now = 1_000_000
  it('a new card graded good goes to box 2 for a day', () => {
    const s = nextCardState(undefined, 'good', now)
    expect(s.box).toBe(2)
    expect(s.due).toBe(now + BOX_INTERVALS[2])
  })
  it('again resets to box 1 and counts a lapse only for learned cards', () => {
    expect(nextCardState({ box: 4, due: 0, reviews: 3, lapses: 0 }, 'again', now)).toMatchObject({ box: 1, lapses: 1 })
    expect(nextCardState(undefined, 'again', now)).toMatchObject({ box: 1, lapses: 0 })
  })
  it('never exceeds the top box', () => {
    let s = nextCardState(undefined, 'easy', now)
    for (let i = 0; i < 10; i++) s = nextCardState(s, 'easy', now)
    expect(s.box).toBe(MAX_BOX)
  })
  it('hard keeps the box and halves the interval', () => {
    const s = nextCardState({ box: 3, due: 0, reviews: 2, lapses: 0 }, 'hard', now)
    expect(s.box).toBe(3)
    expect(s.due).toBe(now + BOX_INTERVALS[3] / 2)
  })
})
