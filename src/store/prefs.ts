import { create } from 'zustand'

export type Theme = 'dark' | 'light'
export type TextSize = 'base' | 'lg'

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
}
function applyText(size: TextSize) {
  document.documentElement.dataset.text = size
}

interface PrefsState {
  theme: Theme
  textSize: TextSize
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  setTextSize: (s: TextSize) => void
}

const initialTheme: Theme = read('pcm-theme') === 'light' ? 'light' : 'dark'
const initialText: TextSize = read('pcm-text') === 'lg' ? 'lg' : 'base'
if (typeof document !== 'undefined') applyText(initialText)

export const usePrefs = create<PrefsState>((set, get) => ({
  theme: initialTheme,
  textSize: initialText,
  setTheme: (theme) => {
    applyTheme(theme)
    write('pcm-theme', theme)
    set({ theme })
  },
  toggleTheme: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
  setTextSize: (textSize) => {
    applyText(textSize)
    write('pcm-text', textSize)
    set({ textSize })
  },
}))
