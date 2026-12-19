import { useCallback, useLayoutEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext, type Theme } from '../../contexts/ThemeContext'

function initialTheme(): Theme {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  if (typeof localStorage !== 'undefined') {
    try { const saved = localStorage.getItem('jb-theme'); if (saved === 'light' || saved === 'dark') return saved } catch { /* Storage can be unavailable in private contexts. */ }
  }
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeController({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('jb-theme', theme) } catch { /* Theme remains active for this session. */ }
  }, [theme])
  const toggleTheme = useCallback(() => setTheme((value) => value === 'dark' ? 'light' : 'dark'), [])
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

