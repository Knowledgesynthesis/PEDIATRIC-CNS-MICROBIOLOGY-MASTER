import { mulberry32 } from '@/lib/random'

/** Hematoxylin & eosin palette used by all histology schematics. */
export const HE = {
  bg: '#f8dbe6',
  bgLight: '#fceaf1',
  fibril: '#ebbfd2',
  nucleus: '#4a2c7d',
  nucleusLight: '#7552a8',
  chromatin: '#2f1a57',
  nucleolus: '#24123f',
  cytoplasm: '#e9a9c4',
  neuron: '#df93b6',
  rbc: '#e2475f',
  rbcEdge: '#b92a45',
  neutroCyto: '#f6d3e2',
  lymph: '#3a1f6b',
  macroCyto: '#f3dbe8',
  necrosis: '#f2c7d7',
  debris: '#7d5aa8',
  collagen: '#ee9fbf',
  collagenLine: '#d9729c',
  inclusionEo: '#d9306f',
  inclusionBaso: '#5a3a8f',
  calcium: '#3e4f9c',
  hypha: '#c9a9dc',
  hyphaEdge: '#8e67b0',
  pigment: '#3b2a1c',
  label: '#1e293b',
} as const

export function seeded(seed: number) {
  const r = mulberry32(seed)
  return {
    r,
    between: (a: number, b: number) => a + (b - a) * r(),
    pick: <T,>(arr: readonly T[]) => arr[Math.floor(r() * arr.length)],
  }
}

