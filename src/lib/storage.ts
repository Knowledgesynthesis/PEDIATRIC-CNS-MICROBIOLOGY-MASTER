import { createJSONStorage, type StateStorage } from 'zustand/middleware'

/** localStorage that never throws (private mode, blocked storage, quota). */
const safeLocal: StateStorage = {
  getItem: (k) => {
    try {
      return window.localStorage.getItem(k)
    } catch {
      return null
    }
  },
  setItem: (k, v) => {
    try {
      window.localStorage.setItem(k, v)
    } catch {
      /* storage unavailable — keep state in memory only */
    }
  },
  removeItem: (k) => {
    try {
      window.localStorage.removeItem(k)
    } catch {
      /* ignore */
    }
  },
}

export const safeStorage = createJSONStorage(() => safeLocal)
