import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  await mkdir('checks', { recursive: true })
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  const errors = []
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) errors.push(m.text().slice(0, 150))
  })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.context().setOffline(true)
  await page.goto(pathToFileURL('Asteria.html').href)
  await page.waitForSelector('#veil', { state: 'detached', timeout: 15000 })
  const wait = (ms) => page.waitForTimeout(ms)
  await page.keyboard.press('h')
  await page.locator('.tabs button').last().click()
  assert.equal(await page.locator('#models button').first().getAttribute('aria-pressed'), 'true')
  await page.locator('#qualities button').last().click()
  await page.keyboard.press('Escape')
  await wait(600)
  await page.screenshot({ path: 'checks/ryuka-meadow.jpg', quality: 96 })
  await page.keyboard.press('p')
  for (const id of ['wave', 'smile']) {
    await page.locator('[data-mode="' + id + '"]').click()
    await wait(1200)
    const pending = page.waitForEvent('download')
    await page.locator('#save').click()
    const file = await pending
    await file.saveAs('checks/ryuka-' + id + '.png')
  }
  await page.keyboard.press('Escape')
  await wait(800)
  await page.keyboard.press('e')
  await wait(1900)
  await page.screenshot({ path: 'checks/ryuka-guide.jpg', quality: 96 })
  await page.keyboard.down('w')
  await wait(1200)
  await page.screenshot({ path: 'checks/ryuka-road.jpg', quality: 96 })
  await page.keyboard.up('w')
  assert.deepEqual(errors, [])
  console.log('Offline portraits and summon captured')
} finally {
  await browser.close()
}
