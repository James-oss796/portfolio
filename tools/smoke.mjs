import { chromium } from 'playwright'

const origin = process.env.SMOKE_ORIGIN ?? 'http://127.0.0.1:5173'
const routes = ['/', '/projects', '/project/gwenbooks', '/project/koditrack', '/project/afyaflow', '/skills', '/experience', '/about', '/contact', '/playground', '/not-a-real-route']
const errors = []
const paths = new Set(routes)
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 820 } })
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console error: ${message.text()}`) })
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of routes) {
      const response = await page.goto(new URL(route, origin).href, { waitUntil: 'domcontentloaded' })
      if (!response?.ok()) errors.push(`${route}: HTTP ${response?.status() ?? 'no response'}`)
      await page.locator('main').waitFor({ state: 'attached' })
      const state = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, internal: [...document.querySelectorAll('a[href^="/"]')].map((link) => new URL(link.href).pathname), externalBad: [...document.querySelectorAll('a[target="_blank"]')].filter((link) => link.rel !== 'noopener noreferrer').map((link) => link.href) }))
      if (state.overflow) errors.push(`${route}: horizontal overflow at ${width}px`)
      state.internal.forEach((path) => paths.add(path))
      state.externalBad.forEach((href) => errors.push(`${route}: external link missing safe rel: ${href}`))
    }
  }
  for (const path of paths) {
    const response = await page.request.get(new URL(path, origin).href)
    if (!response.ok()) errors.push(`internal link ${path}: HTTP ${response.status()}`)
  }
  const manifest = await page.request.get(new URL('/manifest.webmanifest', origin).href)
  if (!manifest.ok()) errors.push(`manifest: HTTP ${manifest.status()}`)
  else {
    const data = await manifest.json()
    if (data.name !== 'JB Portfolio' || data.short_name !== 'JB Portfolio') errors.push('manifest name mismatch')
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(new URL('/', origin).href, { waitUntil: 'domcontentloaded' })
  const themeButton = page.locator('button[aria-label^="Switch to "]').first()
  const themeBefore = await page.locator('html').getAttribute('data-theme')
  await themeButton.click()
  if (await page.locator('html').getAttribute('data-theme') === themeBefore) errors.push('theme toggle did not change the site theme')
  await page.locator('.hero-actions a[href="/projects"]').click()
  if (new URL(page.url()).pathname !== '/projects') errors.push('hero projects action did not navigate')
  await page.locator('.project-card-link').first().click()
  if (!new URL(page.url()).pathname.startsWith('/project/')) errors.push('project card did not open its case study')
  await page.goto(new URL('/playground', origin).href, { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: /Send request/ }).click()
  if (!(await page.locator('.response-heading').innerText()).includes('200')) errors.push('API Explorer did not return a successful local response')
  await page.goto(new URL('/contact', origin).href, { waitUntil: 'domcontentloaded' })
  for (const scheme of ['tel:', 'mailto:', 'https://wa.me/', 'https://linkedin.com/', 'https://github.com/', '/James_swe_Resume.pdf']) {
    if (!(await page.locator(`a[href^="${scheme}"]`).count())) errors.push(`contact action missing: ${scheme}`)
  }
  await page.goto(new URL('/', origin).href, { waitUntil: 'domcontentloaded' })
  await page.locator('.mobile-contact-bar a').click()
  if (new URL(page.url()).pathname !== '/contact') errors.push('mobile contact action did not navigate')
} finally {
  await browser.close()
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Smoke checks passed: ${routes.length} routes at six viewport widths, ${paths.size} internal destinations, manifest, link safety, responsive overflow, theme, project navigation, API Explorer, contact links, mobile contact action, and no console errors.`)
