import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { safeStorage } from '@/lib/storage'

export interface ScoreRecord {
  correct: number
  total: number
  at: number
}

export interface CardState {
  box: number
  due: number
  reviews: number
  lapses: number
}

export interface AssessmentRecord extends ScoreRecord {
  byModule: Record<string, [correct: number, total: number]>
}

export type Grade = 'again' | 'hard' | 'good' | 'easy'

const DAY = 86_400_000
/** Leitner box → review interval. Box 1 cards come back within the session. */
export const BOX_INTERVALS = [0, 10 * 60_000, 1 * DAY, 3 * DAY, 7 * DAY, 21 * DAY]
export const MAX_BOX = 5

export function nextCardState(prev: CardState | undefined, grade: Grade, now = Date.now()): CardState {
  const box = prev?.box ?? 0
  let nextBox: number
  if (grade === 'again') nextBox = 1
  else if (grade === 'hard') nextBox = Math.max(1, box)
  else if (grade === 'good') nextBox = Math.min(MAX_BOX, Math.max(1, box) + 1)
  else nextBox = Math.min(MAX_BOX, Math.max(1, box) + 2)
  const interval = grade === 'hard' ? BOX_INTERVALS[nextBox] / 2 : BOX_INTERVALS[nextBox]
  return {
    box: nextBox,
    due: now + interval,
    reviews: (prev?.reviews ?? 0) + 1,
    lapses: (prev?.lapses ?? 0) + (grade === 'again' && box > 1 ? 1 : 0),
  }
}

interface ProgressState {
  visited: Record<string, number>
  completed: Record<string, number>
  quiz: Record<string, ScoreRecord>
  cases: Record<string, ScoreRecord>
  cards: Record<string, CardState>
  assessments: AssessmentRecord[]
  missed: Record<string, number>
  markVisited: (moduleId: string) => void
  setComplete: (moduleId: string, done: boolean) => void
  recordQuiz: (moduleId: string, correct: number, total: number) => void
  recordCase: (caseId: string, correct: number, total: number) => void
  recordAnswer: (questionId: string, correct: boolean) => void
  recordAssessment: (rec: AssessmentRecord) => void
  reviewCard: (cardId: string, grade: Grade) => void
  reset: () => void
}

const empty = {
  visited: {},
  completed: {},
  quiz: {},
  cases: {},
  cards: {},
  assessments: [],
  missed: {},
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty,
      markVisited: (id) => set((s) => ({ visited: { ...s.visited, [id]: Date.now() } })),
      setComplete: (id, done) =>
        set((s) => {
          const completed = { ...s.completed }
          if (done) completed[id] = Date.now()
          else delete completed[id]
          return { completed }
        }),
      recordQuiz: (id, correct, total) =>
        set((s) => {
          const prev = s.quiz[id]
          const better = !prev || correct / total >= prev.correct / prev.total
          return better ? { quiz: { ...s.quiz, [id]: { correct, total, at: Date.now() } } } : {}
        }),
      recordCase: (id, correct, total) =>
        set((s) => ({ cases: { ...s.cases, [id]: { correct, total, at: Date.now() } } })),
      recordAnswer: (qid, correct) =>
        set((s) => {
          const missed = { ...s.missed }
          if (correct) {
            if (missed[qid]) missed[qid] = Math.max(0, missed[qid] - 1)
            if (!missed[qid]) delete missed[qid]
          } else missed[qid] = (missed[qid] ?? 0) + 1
          return { missed }
        }),
      recordAssessment: (rec) => set((s) => ({ assessments: [rec, ...s.assessments].slice(0, 25) })),
      reviewCard: (id, grade) => set((s) => ({ cards: { ...s.cards, [id]: nextCardState(s.cards[id], grade) } })),
      reset: () => set({ ...empty }),
    }),
    { name: 'pcm-progress-v1', storage: safeStorage, version: 1 },
  ),
)
