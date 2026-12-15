import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdir, readFile } from 'node:fs/promises'
import { chromium, webkit } from 'playwright'

async function smoke(page, url) {
  assert.ok(new URL(url).pathname.startsWith('/Wind_Chime_Asteria/'), 'wrong base path')
  const errs = []
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
  page.on('console', (m) => m.type() === 'error' && errs.push('console: ' + m.text()))
  page.on('requestfailed', (r) => errs.push('failed: ' + r.url()))
  page.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()))

  await page.addInitScript(() => {
    window.__pct = []
    const rec = () => {
      const t = document.querySelector('#bootPercent')?.textContent.trim()
      if (t && window.__pct[window.__pct.length - 1] !== t) window.__pct.push(t)
    }
    new MutationObserver(rec).observe(document, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
    })
    document.addEventListener('DOMContentLoaded', rec)
  })

  await page.goto(url, { waitUntil: 'domcontentloaded' })
  try {
    await page.waitForFunction(
      () => !document.querySelector('#veil') || !document.querySelector('#bootRetry')?.hidden,
      null,
      { timeout: 60000 }
    )
    assert.equal(await page.locator('#veil').count(), 0)
  } catch (e) {
    console.log(errs.slice(0, 3), await page.locator('#veil').textContent())
    throw e
  }
  await page.screenshot({
    path:
      'checks/pages-' + (apple ? 'webkit-' : '') + (url.startsWith('https') ? 'live' : 'local') + '.png',
  })
  await page.locator('#goal').waitFor({ state: 'visible' })
  await page.locator('#castleHint').waitFor({ state: 'visible', timeout: 4500 })
  assert.match(await page.locator('#castleHint').textContent(), /潮冠城/)

  const raw = await page.evaluate(() => window.__pct)
  const pct = raw.map((t) => {
    assert.match(t, /^\d{1,3}%$/, 'bad percent text: ' + t)
    return parseInt(t, 10)
  })
  assert.ok(pct.length > 0, 'no #bootPercent updates seen')
  assert.ok(pct[0] < 100, 'progress never started below 100%: ' + raw)
  assert.equal(pct.at(-1), 100, 'progress did not reach 100%: ' + raw)
  pct.forEach((v, i) => i && assert.ok(v >= pct[i - 1], 'progress went backwards: ' + raw))

  await page.keyboard.press('e')
  await page.locator('#tale').waitFor({ state: 'visible', timeout: 5000 })

  assert.deepEqual(errs, [])
  console.log('Boot OK', url, pct.length, pct.slice(-9))
}

const base = '/Wind_Chime_Asteria/'
const live = process.argv.includes('--live')
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  const f = path.slice(base.length) || 'index.html'
  if (!path.startsWith(base) || !/^(index\.html|web\/game\.js|assets\/[a-z0-9.-]+)$/i.test(f)) {
    res.writeHead(404)
    res.end()
    return
  }
  try {
    const data = await readFile(f)
    res.setHeader(
      'Content-Type',
      f.endsWith('.js')
        ? 'text/javascript'
        : f.endsWith('.html')
          ? 'text/html; charset=utf-8'
          : 'application/octet-stream'
    )
    for (let p = 0; p < data.length; p += 98304) {
      res.write(data.subarray(p, p + 98304))
      await new Promise((r) => setTimeout(r, 12))
    }
    res.end()
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await mkdir('checks', { recursive: true })
if (!live) await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const url = live
  ? 'https://purotarou.github.io' + base + '?check=' + Date.now()
  : 'http://127.0.0.1:' + server.address().port + base
const apple = process.argv.includes('--webkit')
const browser = apple
  ? await webkit.launch({ headless: true })
  : await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  if (!live) {
    await page.route('**/assets/Ryuka*', (route) => route.abort())
    await page.goto(url)
    await page.locator('#bootRetry').waitFor({ timeout: 6000 })
    console.log('Network error shows recovery option')
    await page.close()
  }
  const game = await browser.newPage(
    apple
      ? {
          viewport: { width: 1194, height: 834 },
          hasTouch: true,
          isMobile: true,
          deviceScaleFactor: 2,
          userAgent:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
        }
      : { viewport: { width: 1440, height: 810 } }
  )
  if (apple)
    await game.addInitScript(() => Object.defineProperty(navigator, 'maxTouchPoints', { value: 5 }))
  if (!live)
    game.on('domcontentloaded', () =>
      game
        .waitForFunction(() => parseInt(document.getElementById('bootPercent')?.textContent) > 14)
        .then(() => game.screenshot({ path: 'checks/pages-loading.png' }))
        .catch(() => {})
    )
  await smoke(game, url)
  if (apple && !live) {
    const pixels = await game.locator('body > canvas').evaluate((c) => c.width * c.height)
    assert.ok(pixels > 0 && pixels <= 620000)
    console.log('Desktop-style iPad profile', pixels, 'pixels')
  }
} finally {
  await browser.close()
  if (!live) server.close()
}
