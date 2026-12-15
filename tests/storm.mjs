import { cape, route, passes } from '../src/passage.js'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createServer } from 'vite'
await mkdir('checks', { recursive: true })
const server = await createServer({ server: { host: '127.0.0.1', port: 5345 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } })
const errors = []
try {
  page.on('pageerror', (e) => errors.push(e.stack))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 590))
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('#veil', { state: 'detached', timeout: 15000 })
  const K = Number(process.env.SLOW || 3) // timeout multiplier for slow CPU/GPU
  const S = () =>
    page.evaluate(() => ({
      ...test.game.story.stats,
      z: test.pos.z,
      x: test.pos.x,
      talk: test.game.story.talking,
    }))
  const shot = (n) => page.screenshot({ path: `checks/storm-${n}.png` })
  const near = (s, r) => s.enemies.some(([hp, x, z]) => hp > 0 && Math.hypot(x - s.x, z - s.z) <= r)
  async function until(pred, ms, what) {
    const t0 = Date.now()
    let s
    while (Date.now() - t0 < ms * K) {
      s = await S()
      assert.ok(!s.lost && s.hp > 0, `Player lost/died while waiting for ${what}: ${JSON.stringify(s)}`)
      if (pred(s)) return s
      await page.waitForTimeout(50)
    }
    await shot(`timeout-${what.replace(/\W+/g, '-')}`).catch(() => {})
    throw new Error(`Timeout (${ms * K}ms) waiting for ${what}. Last state: ${JSON.stringify(s)}`)
  }
  async function run(zTarget, sprint = true) {
    if (sprint) await page.keyboard.down('Shift')
    await page.keyboard.down('w')
    try {
      await until((s) => s.z <= zTarget, 17500, `reach z<=${zTarget}`)
    } finally {
      await page.keyboard.up('w')
      if (sprint) await page.keyboard.up('Shift')
    }
  }
  async function aroundFountain() {
    async function side(key, to) {
      await page.keyboard.down(key)
      try {
        await until(to, 4000, 'clear fountain')
      } finally {
        await page.keyboard.up(key)
      }
      await page.waitForTimeout(320)
    }
    await side('d', (s) => s.x > 95.45)
    await run(-103.6, false)
    await side('a', (s) => s.x < 90.56)
    await run(-120)
  }
  async function talk(chapter, what) {
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('e')
      await page.waitForTimeout(200)
      if (i === 0) await shot('lumi-' + chapter)
    }
    const s = await until((s) => s.chapter === chapter && !s.talk, 10000, what)
    assert.equal(s.chapter, chapter, `${what}: expected chapter ${chapter}, got ${s.chapter}`)
  }
  async function fight(chapter, tag, minFoes) {
    await until(
      (s) => s.enemies.filter((e) => e[0] > 0).length >= minFoes && near(s, 6),
      5000,
      `${tag} foes approaching`
    )
    await shot(`${tag}-1-before`)
    await page.keyboard.press('x')
    await page.waitForTimeout(450)
    assert.ok(await page.locator('#frost em').isVisible())
    await shot(`${tag}-frost`)
    await page.waitForTimeout(210)
    await page.keyboard.press('q')
    if (tag === 'battle1') {
      await page
        .locator('.hit')
        .filter({ hasText: '砕氷' })
        .first()
        .waitFor({ state: 'attached', timeout: 2400 })
      await shot('shatter')
    }
    let lastQ = Date.now(),
      shots = 0
    const t0 = Date.now()
    let evading = false
    while (Date.now() - t0 < 10000 * K) {
      const s = await S()
      assert.ok(!s.lost && s.hp > 0, `${tag}: player lost/died mid-battle: ${JSON.stringify(s)}`)
      if (s.chapter >= chapter) return s
      const wind = s.enemies[0]?.[3] || 0
      if (tag === 'boss' && wind < 0.483 && wind > 0.225 && !evading) {
        await page.keyboard.press('Space')
        evading = true
      }
      if (!wind) evading = false
      if (Date.now() - lastQ > 4700 || !lastQ) {
        await page.keyboard.press('q')
        lastQ = Date.now()
      }
      await page.keyboard.press('j')
      if (++shots === 8 || shots === 2) await shot(`${tag}-2-during`)
      await page.waitForTimeout(139)
    }
    await shot(`${tag}-timeout`).catch(() => {})
    throw new Error(
      `${tag}: battle did not reach chapter ${chapter}. State: ${JSON.stringify(await S())}`
    )
  }

  let s = await S()
  assert.ok(
    Math.hypot(s.x - cape[0], s.z - cape[1]) < 0.1,
    `Unexpected start position: ${JSON.stringify(s)}`
  )
  await shot('00-start')
  await talk(1, 'intro dialogue')
  await shot('01-chapter1')
  async function road(points) {
    await page.evaluate(async (points) => {
      const { pos, game } = test
      const key = (code, on) =>
        window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true }))
      key('ShiftLeft', true)
      for (const [x, z] of points) {
        const deadline = performance.now() + 15000
        const steer = () => {
          const v = game.targetView,
            delta = Math.atan2(pos.x - x, pos.z - z) - v.yaw
          v.yaw += Math.atan2(Math.sin(delta), Math.cos(delta))
          v.pitch = 0.21
        }
        steer()
        await new Promise((r) => setTimeout(r, 175))
        key('KeyW', true)
        while (Math.hypot(pos.x - x, pos.z - z) > 1.4) {
          steer()
          await new Promise((r) => requestAnimationFrame(r))
          if (performance.now() > deadline)
            throw Error('Blocked en route to ' + [x, z] + ' at ' + pos.toArray())
        }
        key('KeyW', false)
      }
      key('ShiftLeft', false)
    }, points)
  }
  await page.evaluate(() => test.game.warp(4))
  assert.equal((await S()).x, cape[0])
  await road(route.slice(1, passes[0] + 1))
  assert.equal(await page.evaluate(() => test.game.state.passage), 1)
  await shot('pass')
  await page.reload()
  await page.waitForSelector('#veil', { state: 'detached', timeout: 20000 })
  assert.equal((await S()).x, route[passes[0]][0])
  await page.keyboard.press('r')
  assert.equal((await S()).x, route[passes[0]][0])
  await road(route.slice(passes[0] + 1, 24))
  assert.equal(await page.evaluate(() => test.game.state.passage), 2)
  console.log('Cape → north gate → resume → southern crossing → eastern field passed')
  await page.evaluate(() => test.set(0, 0.105, 5.2))
  await page.waitForTimeout(900)

  await run(33)
  await fight(2, 'battle1', 2)
  assert.equal((await S()).chapter, 2, 'chapter 2 after first battle')

  await run(-13)
  await fight(3, 'battle2', 2)
  assert.equal((await S()).chapter, 3, 'chapter 3 after second battle')

  await run(-35)
  await shot('bridge')
  await run(-90)
  await shot('square')
  await aroundFountain()
  s = await S()
  assert.ok(s.z <= -120, `Did not pass the stone gate at -113: ${JSON.stringify(s)}`)
  await shot('boss-0-arrived')
  await fight(4, 'boss', 1)
  assert.equal((await S()).chapter, 4, 'chapter 4 after boss')
  await shot('boss-3-defeated')

  await run(-128, false)
  await talk(5, 'ending dialogue')
  await shot('05-chapter5')

  await page.reload()
  await page.locator('#veil').waitFor({ state: 'detached', timeout: 60000 * K })
  await page.waitForFunction(() => typeof test !== 'undefined' && test.game?.story?.stats, null, {
    timeout: 30000 * K,
  })
  s = await S()
  assert.equal(s.chapter, 5, `Chapter not persisted after reload: ${JSON.stringify(s)}`)
  await shot('06-after-reload')
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press('e')
    await page.waitForTimeout(250)
  }
  await page.waitForFunction(
    () => {
      const t = test.game.story.stats
      return t.enemies.length === 1 && t.enemies[0][0] === 680
    },
    null,
    { timeout: 10000 * K }
  )
  s = await S()
  assert.ok(
    s.chapter === 5 && s.hp === 100 && s.z > -100 && !s.talk,
    `Rematch did not start: ${JSON.stringify(s)}`
  )
  await shot('07-rematch-warp')

  await aroundFountain()
  s = await S()
  assert.ok(s.z <= -120 && s.chapter === 5, `Rematch gate not crossed: ${JSON.stringify(s)}`)
  await shot('07-rematch-gate')

  // Stand still with no input; wait for the boss to land enough hits. Don't use until(): it asserts the player is alive.
  await page.waitForFunction(() => test.game.story.stats.lost > 0, null, { timeout: 14000 * K })
  await shot('08-rematch-lost')
  await page.waitForFunction(
    () => {
      const t = test.game.story.stats
      return (
        !t.lost && t.hp === 100 && t.enemies.length === 1 && t.enemies[0][0] === 680 && test.pos.z > -100
      )
    },
    null,
    { timeout: 20000 * K }
  )
  s = await S()
  assert.ok(
    s.chapter === 5 && s.hp === 100 && s.enemies[0][0] === 680,
    `Bad respawn state: ${JSON.stringify(s)}`
  )
  await shot('09-rematch-respawn')

  // Reload mid-rematch: the chapter persists, but rehearsal is not saved, so no enemy is active.
  await page.reload()
  await page.locator('#veil').waitFor({ state: 'detached', timeout: 60000 * K })
  await page.waitForFunction(() => typeof test !== 'undefined' && test.game?.story?.stats, null, {
    timeout: 30000 * K,
  })
  s = await S()
  assert.equal(s.chapter, 5, `Chapter lost after rematch reload: ${JSON.stringify(s)}`)
  assert.equal(s.enemies.length, 0, `Enemies active after reload: ${JSON.stringify(s)}`)
  await shot('10-rematch-reload')
  assert.deepEqual(errors, [])

  console.log(
    'Story complete, two field battles, crossing, boss, ending, rematch, defeat, respawn and reload',
    s
  )
} catch (err) {
  await page.screenshot({ path: 'checks/storm-error.png' })
  console.log(await page.evaluate(() => test.game.story.stats), errors.slice(0, 3))
  throw err
} finally {
  await browser.close()
  await server.close()
}
