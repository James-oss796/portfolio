import { createContext } from 'react'

export const palettes = ['ember', 'lime', 'violet', 'crimson', 'amber', 'moss'] as const
export type Palette = (typeof palettes)[number]
export type PaletteContextValue = {
  palette: Palette
  pinned: boolean
  choosePalette: (palette: Palette) => void
  unpinPalette: () => void
  advancePalette: () => void
}

export const PaletteContext = createContext<PaletteContextValue>({
  palette: 'ember', pinned: false,
  choosePalette: () => undefined, unpinPalette: () => undefined, advancePalette: () => undefined,
})
