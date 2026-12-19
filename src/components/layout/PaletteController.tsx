import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { PaletteContext, palettes, type Palette } from '../../contexts/PaletteContext'
import useTheme from '../../hooks/useTheme'

function storedPalette(): Palette {
  const active = document.documentElement.dataset.palette
  return palettes.find((palette) => palette === active) ?? 'ember'
}

function readPinned(): boolean {
  try { return palettes.includes(localStorage.getItem('jb-palette-pinned') as Palette) } catch { return false }
}

export default function PaletteController({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState<Palette>(storedPalette)
  const [pinned, setPinned] = useState(readPinned)
  const { theme } = useTheme()

  useEffect(() => {
    document.documentElement.dataset.palette = palette
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim()
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', accent))
    const index = palettes.indexOf(palette)
    try { localStorage.setItem('jb-palette-index', String(index)) } catch { /* Palette remains selected for this visit. */ }
  }, [palette, theme])

  const choosePalette = useCallback((next: Palette) => {
    setPalette(next)
    setPinned(true)
    try { localStorage.setItem('jb-palette-pinned', next); localStorage.setItem('jb-palette-index', String(palettes.indexOf(next))) } catch { /* Pinning remains active for this visit. */ }
  }, [])

  const unpinPalette = useCallback(() => {
    setPinned(false)
    try { localStorage.removeItem('jb-palette-pinned') } catch { /* Automatic rotation remains active for this visit. */ }
  }, [])

  const advancePalette = useCallback(() => {
    if (pinned) return
    setPalette((current) => palettes[(palettes.indexOf(current) + 1) % palettes.length])
  }, [pinned])

  return <PaletteContext.Provider value={{ palette, pinned, choosePalette, unpinPalette, advancePalette }}>{children}</PaletteContext.Provider>
}
