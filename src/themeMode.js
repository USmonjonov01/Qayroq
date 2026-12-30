import { useSyncExternalStore } from 'react'
import { palettes } from './theme'

const KEY = 'qayroq_theme'
const listeners = new Set()

function initialMode() {
  try {
    const saved = localStorage.getItem(KEY)
    if (palettes[saved]) return saved
  } catch {
    // Xotira yopiq bo'lsa, tizim sozlamasiga qaraymiz.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function apply(next) {
  const root = document.documentElement
  Object.entries(palettes[next]).forEach(([key, value]) => root.style.setProperty(`--c-${key}`, value))
  root.style.colorScheme = next
}

let mode = initialMode()
apply(mode)

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function toggleThemeMode() {
  mode = mode === 'dark' ? 'light' : 'dark'
  apply(mode)
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    // Tanlov faqat shu sahifa ochiq turguncha saqlanadi.
  }
  listeners.forEach((listener) => listener())
}

export function useThemeMode() {
  return useSyncExternalStore(subscribe, () => mode)
}
