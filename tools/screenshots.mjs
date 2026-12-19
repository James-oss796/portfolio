import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const captures = [
  { id: 'gwenbooks', url: 'https://gwen-books.vercel.app' },
  { id: 'koditrack', url: 'https://koditrack.koditrack.workers.dev/' },
]

await mkdir(new URL('../public/shots/', import.meta.url), { recursive: true })
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
  for (const capture of captures) {
    const response = await page.goto(capture.url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    if (!response?.ok()) throw new Error(`Could not capture ${capture.url}: HTTP ${response?.status() ?? 'no response'}`)
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined)
    await page.screenshot({ path: new URL(`../public/shots/${capture.id}-1.png`, import.meta.url), fullPage: true })
    process.stdout.write(`Captured ${capture.id}\n`)
  }
} finally {
  await browser.close()
}
