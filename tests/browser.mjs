import { chromium } from 'playwright'
import { createServer } from 'vite'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const server = await createServer({ server: { host: '127.0.0.1', port: 5292 }, logLevel: 'error' })
await server.listen()
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const full = process.argv.includes('--full')
const errors = []
function watch(page) {
  page.on('pageerror', (e) => errors.push(e.stack))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 1200))
  })
}
async function checkDesktop() {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  watch(page)
  const wait = (n) => page.waitForTimeout(n)
  const press = (k) => page.keyboard.press(k)
  const ready = () => page.waitForSelector('#veil', { state: 'detached', timeout: 15000 })
  const data = () => page.evaluate(() => test.game.state)
  // Existing journeys must retain immediate access to western travel.
  await page.addInitScript(() => {
    const key = 'asteria:journey:1'
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ chapter: 1 }))
  })
  await page.goto(url)
  await ready()
  const bodyVisible = () =>
    page.evaluate(() => {
      const actor = test.player.root.getObjectByName('Ryuka')
      return actor?.isSkinnedMesh && actor.skeleton.bones.length === 24 && actor.parent.visible
    })
  assert.equal(await bodyVisible(), true)
  const perf = await page.evaluate(async () => {
    // Count completed display frames, independent of reflection or lens passes.
    let frames = 0,
      start = performance.now()
    const end = await new Promise((resolve) => {
      function sample(t) {
        frames++
        if (t - start > 2400) resolve(t)
        else requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    return {
      fps: Math.round((frames * 1000) / (end - start)),
      triangles: test.render.info.render.triangles,
      calls: test.render.info.render.calls,
    }
  })
  console.log('Initial scene', perf)
  await press('h')
  await page.locator('.tabs button').nth(1).click()
  assert.ok(await page.locator('.keys').isVisible())
  await page.locator('.tabs button').last().click()
  await page.locator('#models button').last().click()
  assert.equal(await bodyVisible(), false)
  assert.equal((await data()).classic, true)
  await page.locator('#models button').first().click()
  assert.equal(await bodyVisible(), true)
  assert.equal((await data()).classic, false)
  for (const [k, width] of [
    [0, 1024],
    [2, 3072],
    [1, 2048],
  ]) {
    await page.locator('#qualities button').nth(k).click()
    await page.waitForFunction(
      (w) => test.scene.children.find((o) => o.isDirectionalLight).shadow.map?.width === w,
      width,
      { timeout: 3000 }
    )
  }
  await page.locator('[data-mix="score"]').fill('41')
  await page.locator('[data-mix="effects"]').fill('66')
  console.log('Graphics profiles: low → high → standard passed')
  await press('Escape')
  await press('m')
  const atlas = await page.locator('#chart').boundingBox()
  await page.mouse.click(
    atlas.x + (atlas.width * (130 - 43)) / 300,
    atlas.y + (atlas.height * (165 + 24.6)) / 300
  )
  assert.equal((await data()).pin[2], '白狐のハク')
  await press('m')
  await page.locator('#mapHint').click()
  assert.equal((await data()).pin, null)
  await press('r')
  for (let i = 0; i < 3; i++) {
    await press('e')
    await wait(540)
    if (i === 0)
      assert.ok(
        await page.evaluate(() => {
          const suzu = test.scene.getObjectByName('Suzu')
          return (
            suzu?.visible &&
            suzu.children.some((obj) => obj.isGroup) &&
            suzu.position.distanceTo(test.pos) < 5
          )
        })
      )
    await page.keyboard.down('w')
    await page.keyboard.down('Shift')
    await page.waitForFunction((i) => test.game.stats.near === i, i, { timeout: 12000 })
    await page.keyboard.up('w')
    await page.keyboard.up('Shift')
    await wait(340)
    await press('e')
    assert.deepEqual(
      (await data()).lit,
      Array.from({ length: i + 1 }, (_, k) => k)
    )
    if (i !== 2) {
      await page.keyboard.down('s')
      await wait(400)
      await page.keyboard.up('s')
      await wait(270)
    }
  }
  console.log('Reached and rang all three bells with normal inputs')
  await page.waitForFunction(() => test.game.film.active)
  if (full) {
    await page.waitForFunction(() => !test.game.film.active)
  } else await press('Escape')
  await page.reload()
  await ready()
  assert.equal((await data()).lit.length, 3)
  await press('h')
  await page.locator('.tabs button').last().click()
  assert.equal(await page.locator('[data-mix="score"]').inputValue(), '41')
  assert.equal(await page.locator('[data-mix="effects"]').inputValue(), '66')
  await press('Escape')
  console.log('Independent sound levels persist across reload')
  await press('Space')
  await wait(230)
  await press('Space')
  assert.equal(await page.evaluate(() => test.game.stats.glide), false)
  await wait(700)
  await press('m')
  await page.locator('#warps button').filter({ hasText: '翼を探す' }).click()
  await wait(300)
  await press('e')
  await page.waitForFunction(() => test.game.ferry.active)
  await press('Escape')
  await page.waitForFunction(() => !test.game.ferry.active)
  await page.waitForFunction(
    () => document.querySelector('#context').textContent.includes('宝箱'),
    null,
    { timeout: 3000 }
  )
  await page.screenshot({ path: 'checks/treasure.png' })
  await press('e')
  assert.ok((await data()).wings)
  await page.reload()
  await ready()
  assert.ok((await data()).wings)
  await press('m')
  await page.locator('#warps button').nth(1).click()
  await press('Space')
  await wait(300)
  await press('Space')
  await page.waitForFunction(() => test.game.stats.glide && test.pos.y > 16)
  await page.waitForFunction(() => test.player.root.getObjectByName('天青の翼')?.visible)
  await wait(350)
  await page.screenshot({ path: 'checks/pinions.png' })
  await press('r')
  await press('p')
  assert.equal(await page.locator('#capture,#photo,#studio').count(), 0)
  await press('m')
  await page.locator('#course').click()
  await page.waitForFunction(() => test.game.race.active)
  await wait(300)
  await page.keyboard.down('d')
  await wait(330)
  await page.keyboard.up('d')
  assert.ok(await page.evaluate(() => test.game.race.offset > 0))
  if (full) {
    await page.waitForFunction(() => !test.game.race.active, null, { timeout: 65000 })
    const score = (await data()).best
    assert.ok(score > 0)
    await page.reload()
    await ready()
    assert.equal(score, (await data()).best)
    console.log('Completed flight, saved score', score)
  } else await press('Escape')
  console.log('Persistence, teleport, updraft, glide and flight controls passed')
  for (let i = 0; i < 18; i++) {
    await page.evaluate((i) => {
      const p = test.world.notes[i].position
      test.pos.set(p.x, test.ground(p.x, p.z), p.z)
    }, i)
    await page.waitForFunction((i) => test.game.state.got.includes(i), i, { timeout: 2500 })
  }
  await page.reload()
  await ready()
  assert.equal((await data()).got.length, 18)
  console.log('All 18 item positions and persistence passed')
  assert.equal((await data()).azure, true)
  await press('h')
  await page.locator('#dress').click()
  assert.equal((await data()).azure, false)
  await press('Space')
  await wait(225)
  await press('Space')
  await wait(360)
  await press('e')
  await page.waitForFunction(() => test.game.stats.glide && test.pos.y > 19, null, { timeout: 3500 })
  await press('r')
  await page.evaluate(() => test.pos.set(0, -1.23, -18))
  await wait(400)
  assert.ok(await page.evaluate(() => test.pos.y < -1.2 && test.cam.position.y > 0))
  await press('e')
  await page.waitForFunction(() => test.game.stats.riding && test.pos.y > 0)
  await wait(350)
  await page.keyboard.down('d')
  await page.waitForFunction(() => test.game.stats.speed > 8.4)
  await page.keyboard.up('d')
  await press('Space')
  await wait(355)
  await press('Space')
  await page.waitForFunction(() => !test.game.stats.riding && test.game.stats.glide && test.pos.y > 3)
  await press('r')
  await page.evaluate(() => test.pos.set(0, -1.23, -18))
  await wait(450)
  await page.locator('#context').click()
  await page.waitForFunction(() => test.game.stats.riding)
  await page.keyboard.down('w')
  await page.waitForFunction(() => !test.game.stats.riding && test.pos.y > 0.04, null, { timeout: 4000 })
  await page.keyboard.up('w')
  await press('r')
  console.log('Map marker, costume, free flight, swimming, skate launch and shoreline landing passed')
  if (full) {
    const animals = await page.evaluate(async () => {
      const m = await import('/src/keepers.js')
      return m.keepers
    })
    for (const [i, { x, z, notes }] of animals.entries()) {
      await page.evaluate(
        ([x, z]) => {
          test.pos.set(x, test.ground(x, z + 1), z + 1)
        },
        [x, z]
      )
      await page.waitForFunction((i) => test.game.song.near === i, i, { timeout: 3000 })
      await press('f')
      const readySong = () => page.waitForSelector('.notes:not(.listening)', { timeout: 11000 })
      await readySong()
      if (!i) {
        await press('4')
        await page.waitForSelector('.notes.listening')
        await readySong()
      }
      for (const n of notes) await press(String(n + 1))
      assert.ok((await data()).songs.includes(i))
      await press('Escape')
    }
    await page.reload()
    await ready()
    assert.equal((await data()).songs.length, 3)
    console.log('3 songs including failed attempt, retry and persistence passed')
  }
  // Start the side trip from the unlocked cherry hill, using the regular
  // map controls and walking all the way to the boarding point.
  await press('m')
  await page.locator('#warps button').nth(2).click()
  await press('m')
  await page.locator('#dock').click()
  await wait(550)
  await page.keyboard.down('w')
  await page.waitForFunction(
    () => document.querySelector('#context').textContent.includes('飛ぶ'),
    null,
    { timeout: 8000 }
  )
  await page.keyboard.up('w')
  await wait(380)
  await press('e')
  await page.waitForFunction(() => test.game.ferry.active, null, { timeout: 2000 })
  if (full) await page.waitForFunction(() => !test.game.ferry.active, null, { timeout: 24000 })
  else await press('Escape')
  await wait(350)
  assert.ok((await data()).garden)
  assert.ok(await page.evaluate(() => test.pos.y > 25))
  await page.keyboard.down('w')
  await page.waitForFunction(
    () => document.querySelector('#context').textContent.includes('竪琴'),
    null,
    { timeout: 5000 }
  )
  await page.keyboard.up('w')
  await wait(380)
  await press('e')
  await page.waitForFunction(() => test.game.lyre.active, null, { timeout: 1800 })
  await press('r')
  for (const n of [1, 3, 5, 8, 6, 4, 2]) {
    await press(String(n))
    await wait(142)
  }
  await press('r')
  assert.equal((await data()).tune.length, 7)
  await press('Space')
  await page.waitForFunction(() => test.game.lyre.playing)
  await page.waitForFunction(() => !test.game.lyre.playing, null, { timeout: 6000 })
  if (full) {
    await page.locator('#together').click()
    await page.waitForFunction(() => test.game.state.harmony, null, { timeout: 18000 })
    assert.ok(await page.evaluate(() => test.game.sunset))
  }
  await press('Escape')
  await page.reload()
  await ready()
  assert.deepEqual(
    (await data()).tune.map((a) => a[0]),
    [0, 2, 4, 7, 5, 3, 1]
  )
  if (full) assert.ok((await data()).harmony)
  await press('m')
  await page.locator('#garden').click()
  await wait(420)
  await page.keyboard.down('s')
  await wait(410)
  await page.keyboard.up('s')
  await wait(370)
  await press('e')
  await page.waitForFunction(() => test.game.ferry.active, null, { timeout: 2000 })
  await press('Escape')
  await wait(340)
  assert.ok(await page.evaluate(() => test.pos.y < 10 && test.pos.z < -18))
  console.log('Airship, garden landing, harp, score recording, replay and return passed')
  await page.close()
}
try {
  if (!process.argv.includes('--touch-only')) await checkDesktop()
  const touch = await browser.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  })
  watch(touch)
  await touch.context().setOffline(true)
  await touch.goto(pathToFileURL('Asteria.html').href)
  await touch.waitForSelector('#veil', { state: 'detached' })
  await touch.tap('#help')
  assert.ok(await touch.locator('#modal').isVisible())
  await touch.locator('.tabs button').last().tap()
  assert.equal(await touch.locator('#models button').first().getAttribute('aria-pressed'), 'true')
  await touch.tap('#close')
  const session = await touch.context().newCDPSession(touch)
  const moveTouch = (type, points) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    })
  const distanceToLumi = () =>
    Number(document.querySelector('#detail').textContent.match(/(\d+)\s*m/)?.[1])
  assert.equal(await touch.evaluate(distanceToLumi), 3)
  await moveTouch('touchStart', [[190, 280]])
  await moveTouch('touchMove', [[190, 218]])
  // The path passes Lumi. At 1.1 s the rounded distance can be 3 m again.
  await touch.waitForFunction(
    () => /\b[12]\s*m/.test(document.querySelector('#detail').textContent),
    null,
    { timeout: 3500 }
  )
  const nearest = await touch.evaluate(distanceToLumi)
  assert.ok(nearest < 3)
  console.log('Touch movement toward Lumi: 3 m →', nearest, 'm')
  const mapBefore = await touch.locator('#mini').evaluate((c) => c.toDataURL())
  await moveTouch('touchStart', [
    [190, 218],
    [609, 150],
  ])
  await moveTouch('touchMove', [
    [190, 218],
    [488, 166],
  ])
  await touch.waitForTimeout(350)
  await moveTouch('touchEnd', [])
  const mapAfter = await touch.locator('#mini').evaluate((c) => c.toDataURL())
  assert.notEqual(mapBefore, mapAfter)
  await touch.tap('#jump')
  await touch.waitForTimeout(240)
  await touch.tap('#jump')
  await touch.waitForTimeout(400)
  await touch.tap('#map')
  assert.ok(await touch.locator('#chart').isVisible())
  await touch.setViewportSize({ width: 390, height: 844 })
  await touch.tap('#close')
  await touch.tap('#sound')
  await touch.close()
  assert.deepEqual(errors, [])
  console.log('Offline HTML and touch layout passed with zero browser errors')
} finally {
  await browser.close()
  await server.close()
}
