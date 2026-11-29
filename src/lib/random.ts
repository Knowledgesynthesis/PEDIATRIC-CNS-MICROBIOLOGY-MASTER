/** Deterministic PRNG (mulberry32) so figures and shuffles are reproducible from a seed. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Returns a permutation of option indices; `order[k]` is the original index shown at position k. */
export function optionOrder(count: number, seed: number): number[] {
  return shuffle(
    Array.from({ length: count }, (_, i) => i),
    mulberry32(seed),
  )
}

export function newSeed(): number {
  return Math.floor(Math.random() * 2 ** 31)
}
