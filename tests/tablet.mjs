import { chromium, webkit } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const label = process.argv.slice(2).find((s) => !s.startsWith('--')) || 'tablet'
const apple = process.argv.includes('--webkit')
const driver = apple ? webkit : chromium
const browser = await driver.launch({ headless: true, ...(apple ? {} : { channel: 'chrome' }) })
const server = await createServer({ server: { host: '127.0.0.1', port: 5324 }, logLevel: 'error' })
try {
  await server.listen()
  await mkdir('checks', { recursive: true })
  const p = await browser.newPage({
    viewport: { width: 1194, height: 834 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
    userAgent:
      'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  })
  const errors = []
  p.on('pageerror', (e) => {
    console.log(e.message.slice(0, 250))
    errors.push(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text().slice(0, 520))
      console.log(errors.at(-1))
    }
  })
  await p.addInitScript(() => localStorage.setItem('asteria:quality', '2'))
  await p.goto(server.resolvedUrls.local[0])
  await p.waitForSelector('#veil', { state: 'detached', timeout: 35000 })
  const measure = async (name) => {
    await p.waitForTimeout(690)
    const data = await p.evaluate(async () => {
      const { render: r, scene } = test
      const times = [],
        ms = [],
        draws = new Map()
      const { quality } = await import('/src/quality.js')
      const gl = r.getContext(),
        mat = r.info
      const restore = []
      let t = performance.now()
      scene.traverse((o) => {
        if (o.isMesh) {
          const old = o.onBeforeRender
          restore.push(() => (o.onBeforeRender = old))
          o.onBeforeRender = function (...args) {
            draws.set(o.uuid, [
              Math.round(
                ((o.geometry.index?.count || o.geometry.attributes.position.count) / 3) * (o.count ?? 1)
              ),
              o.name ||
                o.parent?.name ||
                o.geometry.type +
                  ':' +
                  (o.geometry.attributes.glazeUV ? 'glaze' : o.material.type) +
                  ':' +
                  (o.geometry.boundingSphere?.center.toArray().map(Math.round) || '').toString(),
            ])
            return old.apply(this, args)
          }
        }
      })
      for (let i = 0; i < 60; i++) {
        await new Promise(requestAnimationFrame)
        const n = performance.now()
        ms.push(n - t)
        t = n
        times.push(mat.render.triangles)
      }
      restore.forEach((fn) => fn())
      const a = ms.sort((x, y) => x - y)
      return {
        shadows: r.shadowMap.enabled,
        msaa: gl.getContextAttributes().antialias,
        buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
        level: quality.level,
        ms50: a[30].toFixed(1),
        ms95: a[56].toFixed(1),
        fps: Math.round(60000 / ms.reduce((s, v) => s + v, 0)),
        triangles: Math.max(...times),
        calls: mat.render.calls,
        textures: mat.memory.textures,
        top: [...draws.values()].sort((a, b) => b[0] - a[0]).slice(0, 9),
      }
    })
    const { top, ...metrics } = data
    console.log(label, name, JSON.stringify(process.argv.includes('--verbose') ? data : metrics))
    assert.equal(data.level, 0)
    assert.equal(data.shadows, false)
    assert.equal(data.msaa, false)
    assert.ok(data.buffer[0] * data.buffer[1] <= 620000)
    assert.ok(data.triangles < 1200000)
    await p.screenshot({ path: 'checks/' + label + '-' + name + '.png', scale: 'css' })
  }
  await measure('hill')
  await p.tap('#context')
  await p.locator('#tale').waitFor({ state: 'visible', timeout: 5000 })
  await p.tap('#leaveTale')
  await p.tap('#frost')
  await p.locator('#frost em').waitFor({ state: 'visible', timeout: 3500 })
  await p.waitForTimeout(450)
  await p.screenshot({ path: 'checks/' + label + '-spell.png', scale: 'css' })
  await p.waitForTimeout(1050)
  await p.evaluate(() => {
    test.pos.set(90, 4, -91)
    test.set(0, -0.11, 5)
  })
  await measure('castle')
  await p.evaluate(() => {
    test.pos.set(111, -1.36, 4)
    test.set(3, 0.03, 5)
  })
  await measure('water')
  await p.evaluate(() => test.game.warp(7))
  await p.tap('#context')
  for (let i = 0; i < 3; i++) await p.tap('#tale')
  await p.waitForFunction(() => test.game.state.chapter === 1)
  for (let i = 0; i < 2; i++) {
    await p.evaluate(async (i) => {
      const { route, passes } = await import('/src/passage.js')
      const [x, z] = route[passes[i]]
      test.pos.set(x, test.ground(x, z), z)
    }, i)
    await p.waitForFunction((i) => test.game.state.passage === i + 1, i)
  }
  await p.evaluate(() => test.game.warp(4))
  await p.keyboard.down('w')
  await p.keyboard.down('Shift')
  await p.waitForFunction(() => test.pos.z < 33, null, { timeout: 14000 })
  await p.keyboard.up('w')
  await p.keyboard.up('Shift')
  await measure('field')
  await p.locator('#frost em').waitFor({ state: 'hidden', timeout: 7500 })
  await p.tap('#frost')
  await p.waitForTimeout(710)
  await p.tap('#wave')
  await p
    .locator('.hit')
    .filter({ hasText: '砕氷' })
    .first()
    .waitFor({ state: 'attached', timeout: 2800 })
  await p.screenshot({ path: 'checks/' + label + '-combo.png', scale: 'css' })
  console.log('Touch spell combination passed')
  await p.setViewportSize({ width: 834, height: 1194 })
  await p.waitForTimeout(320)
  const rotate = await p.evaluate(() => [test.render.domElement.width, test.render.domElement.height])
  assert.ok(rotate[0] < rotate[1] && rotate[0] * rotate[1] <= 620000)
  for (const level of [1, 2, 0]) {
    await p.evaluate(
      (level) => window.dispatchEvent(new CustomEvent('asteria-quality', { detail: level })),
      level
    )
    await p.waitForTimeout(340)
    const [w, h, shadow] = await p.evaluate(() => [
      test.render.domElement.width,
      test.render.domElement.height,
      test.render.shadowMap.enabled,
    ])
    assert.equal(shadow, level !== 0)
    assert.ok(w * h <= [620000, 940000, 1460000][level])
  }
  assert.deepEqual(errors, [])
} finally {
  await server.close()
  await browser.close()
}
