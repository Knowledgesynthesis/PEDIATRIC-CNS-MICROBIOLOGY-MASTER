import type { ModuleId, Question } from '../types'

export const questionLoaders: Record<ModuleId, () => Promise<{ default: Question[] }>> = {
  foundations: () => import('./foundations'),
  csf: () => import('./csf'),
  bacterial: () => import('./bacterial'),
  viral: () => import('./viral'),
  congenital: () => import('./congenital'),
  fungal: () => import('./fungal'),
  parasitic: () => import('./parasitic'),
  mycobacterial: () => import('./mycobacterial'),
  abscess: () => import('./abscess'),
  prion: () => import('./prion'),
  lab: () => import('./lab'),
  pitfalls: () => import('./pitfalls'),
}

export async function loadAllQuestions(): Promise<Question[]> {
  const parts = await Promise.all(Object.values(questionLoaders).map((l) => l().then((m) => m.default)))
  return parts.flat()
}
