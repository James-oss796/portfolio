import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../src/styles/theme.css', import.meta.url), 'utf8')
const palettes = ['ember', 'lime', 'violet', 'crimson', 'amber', 'moss']
const themes = ['light', 'dark']
const base = { light: '#F6F3EC', dark: '#12110E' }
const surface = { light: '#FFFFFF', dark: '#1B1A16' }
function ratio(a, b) {
  const luminance = (hex) => {
    const rgb = hex.replace('#', '').match(/../g).map((part) => parseInt(part, 16) / 255).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
  }
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (values[0] + 0.05) / (values[1] + 0.05)
}
let failed = false
for (const palette of palettes) for (const theme of themes) {
  const pattern = new RegExp(`:root\\[data-palette=['"]${palette}['"]\\]\\[data-theme=['"]${theme}['"]\\]\\s*\\{([^}]+)\\}`)
  const block = css.match(pattern)?.[1]
  if (!block) { console.error(`Missing ${palette}/${theme} token block`); failed = true; continue }
  const token = (name) => block.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`))?.[1]
  const fill = token('accent-primary')
  const ink = token('accent-ink')
  const text = token('accent-text')
  if (!fill || !ink || !text) { console.error(`Missing accent color in ${palette}/${theme}`); failed = true; continue }
  const fillRatio = ratio(fill, ink)
  const bgRatio = ratio(text, base[theme])
  const surfaceRatio = ratio(text, surface[theme])
  if (fillRatio < 4.5 || bgRatio < 4.5 || surfaceRatio < 4.5) { console.error(`${palette}/${theme}: ink/fill ${fillRatio.toFixed(2)}:1, accent/background ${bgRatio.toFixed(2)}:1, accent/surface ${surfaceRatio.toFixed(2)}:1`); failed = true }
  else console.log(`${palette.padEnd(8)} ${theme.padEnd(5)} ink/fill ${fillRatio.toFixed(2)}:1 · text/background ${bgRatio.toFixed(2)}:1 · text/surface ${surfaceRatio.toFixed(2)}:1`)
}
if (failed) process.exit(1)
console.log('All accent text and fill combinations meet WCAG AA (4.5:1).')
