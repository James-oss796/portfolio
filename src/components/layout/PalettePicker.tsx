import { Check, Palette as PaletteIcon, Pin, PinOff } from 'lucide-react'
import { palettes, type Palette } from '../../contexts/PaletteContext'
import { useContext } from 'react'
import { PaletteContext } from '../../contexts/PaletteContext'

const labels: Record<Palette, string> = { ember: 'Ember', lime: 'Lime', violet: 'Violet', crimson: 'Crimson', amber: 'Amber', moss: 'Moss' }

export default function PalettePicker() {
  const { palette, pinned, choosePalette, unpinPalette } = useContext(PaletteContext)
  return <details className="palette-picker">
    <summary aria-label="Choose accent palette"><PaletteIcon size={17}/><span className="palette-picker-label">Accent</span></summary>
    <div className="palette-popover" role="group" aria-label="Accent palette">
      <p className="palette-popover-title">Choose a colour</p>
      <div className="palette-swatches">{palettes.map((option) => <button key={option} type="button" className={`palette-swatch palette-${option}`} aria-label={`${labels[option]} accent palette`} aria-pressed={palette === option} title={labels[option]} onClick={() => choosePalette(option)}><span aria-hidden="true">{palette === option && <Check size={14}/>}</span></button>)}</div>
      <p className="palette-current">{labels[palette]} {pinned ? '· pinned' : '· rotates each session'}</p>
      {pinned && <button className="palette-unpin" type="button" onClick={unpinPalette}><PinOff size={14}/> Resume rotation</button>}
      {!pinned && <span className="palette-pin-note"><Pin size={13}/> Choosing a swatch pins it</span>}
    </div>
  </details>
}
