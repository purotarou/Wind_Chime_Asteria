import { chromium } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
import { writeFile, mkdir } from 'node:fs/promises'
await mkdir('checks', { recursive: true })
const server = await createServer({ server: { host: '127.0.0.1', port: 5293 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.stack)
    console.log(e.stack)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
    if (m.type() === 'log' || m.type() === 'error') console.log(m.text().slice(-1200))
  })
  // Existing journeys must retain immediate access to western travel.
  await page.addInitScript(() => {
    const key = 'asteria:journey:1'
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ chapter: 1 }))
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('#veil', { state: 'detached', timeout: 15000 })
  // Use a user gesture to start audio in this fresh browser profile.
  await page.keyboard.press('r')
  await page.keyboard.press('Shift')
  const result = await page
    .evaluate(async () => {
      const { motes, bells } = await import('/src/land.js')
      const { keepers } = await import('/src/keepers.js')
      const { docks } = await import('/src/harbor.js')
      const { pos, game, obstacles, height } = window.test
      const begin = performance.now()
      const held = new Set()
      const key = (code, down) => {
        if (held.has(code) === down) return
        window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }))
        if (down) held.add(code)
        else held.delete(code)
      }
      const press = (k) => {
        key(k, true)
        key(k, false)
      }
      const stop = () => {
        for (const k of held) key(k, false)
      }
      const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      // This is a read-only survey of the terrain. Every movement, note and
      // action goes through exactly the same listeners as the keyboard.
      const step = 0.32,
        n = 445,
        offset = (n - 1) / 2,
        total = n * n
      const cell = (x) => Math.round(x / step) + offset
      const world = (i) => (i - offset) * step
      const id = (x, z) => cell(x) + cell(z) * n
      const px = (i) => world(i % n),
        pz = (i) => world((i / n) | 0)
      const cost = new Float32Array(total)
      for (let i = 0; i < total; i++) {
        const x = px(i),
          z = pz(i),
          h = height(x, z)
        cost[i] = Math.hypot(x, z + 3) > 66.9 ? 0 : h < -0.56 ? 2.45 : 1
      }
      for (const b of obstacles) {
        const limit = b.r + 0.72
        for (let i = cell(b.x - limit); i <= cell(b.x + limit); i++) {
          for (let j = cell(b.z - limit); j <= cell(b.z + limit); j++) {
            if (i < 0 || j < 0 || i >= n || j >= n) continue
            const dx = world(i) - b.x,
              dz = world(j) - b.z
            const hit =
              b.kind === 'house'
                ? Math.abs(dx * b.cos - dz * b.sin) < b.w + 0.448 &&
                  Math.abs(dz * b.cos + dx * b.sin) < b.d + 0.448
                : dx * dx + dz * dz < (b.r + 0.468) ** 2
            if (hit) cost[i + n * j] = 0
          }
        }
      }
      function path(x, z, tolerance) {
        const start = id(pos.x, pos.z),
          best = new Float32Array(total).fill(Infinity),
          prior = new Int32Array(total).fill(-1)
        const queue = []
        function push(i, score) {
          let a = queue.length
          while (a > 0) {
            const b = (a - 1) >> 1
            if (queue[b].score <= score) break
            queue[a] = queue[b]
            a = b
          }
          queue[a] = { i, score }
        }
        function pop() {
          const item = queue[0],
            last = queue.pop()
          if (!queue.length) return item.i
          let i = 0
          while (i * 2 + 1 < queue.length) {
            let b = 2 * i + 1
            if (b + 1 < queue.length && queue[b + 1].score < queue[b].score) b++
            if (queue[b].score >= last.score) break
            queue[i] = queue[b]
            i = b
          }
          queue[i] = last
          return item.i
        }
        const delta = (i) => Math.hypot(px(i) - x, pz(i) - z)
        best[start] = 0
        push(start, 0)
        let closest = start
        while (queue.length) {
          const i = pop()
          if (delta(i) < delta(closest)) closest = i
          if (delta(i) < tolerance) break
          for (const d of [1, -1, n, -n, n + 1, n - 1, -n + 1, -n - 1]) {
            const q = i + d
            if (!cost[q] && Math.hypot(pos.x - px(q), pos.z - pz(q)) > 0.86) continue
            const value =
              best[i] + (cost[q] || 3) * step * (Math.abs(d) === 1 || Math.abs(d) === n ? 1 : Math.SQRT2)
            if (value >= best[q] - 0.0001) continue
            best[q] = value
            prior[q] = i
            push(q, value + delta(q))
          }
        }
        const route = []
        for (let i = closest; i !== -1; i = prior[i]) route.push([px(i), pz(i)])
        if (delta(closest) > 0.99)
          console.log('closest safe grid point ' + delta(closest).toFixed(2) + 'm from ' + [x, z])
        return route.reverse()
      }
      let odo = 0
      const history = []
      async function seek(label, x, z, arrived) {
        const start = performance.now()
        const distance = () => Math.hypot(pos.x - x, pos.z - z)
        let route = path(x, z, 0.29),
          index = 0,
          retries = 0
        let lastCheck = start,
          sx = pos.x,
          sz = pos.z,
          ox = pos.x,
          oz = pos.z
        while (!arrived()) {
          const now = await frame()
          odo += Math.hypot(ox - pos.x, oz - pos.z)
          ox = pos.x
          oz = pos.z
          if (now - start > 35000)
            throw Error('Route timeout ' + label + ' at ' + pos.toArray().map((x) => x.toFixed(2)))
          if (now - lastCheck > 890) {
            const moved = Math.hypot(sx - pos.x, sz - pos.z)
            if (moved < 0.44) {
              retries++
              if (retries > 5)
                throw Error(
                  'Blocked route ' +
                    label +
                    ' at ' +
                    pos.toArray().map((x) => x.toFixed(2)) +
                    ' target ' +
                    [x, z]
                )
              press('Space')
              if (distance() > 1.35) {
                for (let a = -2; a <= 2; a++)
                  for (let b = -2; b <= 2; b++) cost[id(pos.x, pos.z) + a + n * b] = 5
              }
              route = path(x, z, 0.26)
              index = 0
            }
            lastCheck = now
            sx = pos.x
            sz = pos.z
          }
          let nearest = Infinity
          for (let j = index; j < Math.min(route.length, index + 19); j++) {
            const r = Math.hypot(pos.x - route[j][0], pos.z - route[j][1])
            if (r < nearest) {
              nearest = r
              index = j
            }
          }
          const look = route[Math.min(index + 3, route.length - 1)]
          const close = distance() < 1.7 || index >= route.length - 2
          const dx = (close ? x : look[0]) - pos.x,
            dz = (close ? z : look[1]) - pos.z
          const yaw = game.view.yaw
          const u = Math.cos(yaw) * dx - Math.sin(yaw) * dz
          const v = Math.sin(yaw) * dx + Math.cos(yaw) * dz
          const cutoff = Math.hypot(u, v) * 0.38
          key('KeyD', u > cutoff)
          key('KeyA', u < -cutoff)
          key('KeyS', v > cutoff)
          key('KeyW', v < -cutoff)
          key('ShiftLeft', !close && distance() > 3.85 && game.stats.energy > 0.12)
          await frame()
        }
        stop()
        await wait(177)
        const item = {
          label,
          x: pos.x.toFixed(1),
          z: pos.z.toFixed(1),
          sec: +((performance.now() - start) / 1000).toFixed(2),
          retries,
        }
        history.push(item)
        console.log(
          label +
            ' at ' +
            item.x +
            ',' +
            item.z +
            ' in ' +
            item.sec +
            's, ' +
            retries +
            ' course corrections'
        )
      }
      for (const code of [
        's0',
        's1',
        's2',
        'b0',
        's3',
        's4',
        's5',
        's6',
        'b1',
        's7',
        's8',
        's9',
        's10',
        'b2',
        's17',
        's16',
        's15',
        'h1',
        's12',
        's11',
        'h2',
        's13',
        's14',
        'h0',
        'pier',
      ]) {
        const i = Number(code.substring(1))
        if (code[0] === 's') {
          const [x, z] = motes[i]
          await seek(code, x, z, () => game.state.got.includes(i))
        } else if (code[0] === 'b') {
          const [x, z, name] = bells[i]
          await seek(name, x, z, () => game.stats.near === i && !game.stats.air)
          press('KeyE')
          await wait(615)
          if (!game.state.lit.includes(i)) throw Error('Bell: ' + name)
          if (game.film.active) {
            press('Escape')
            await wait(500)
          }
        } else if (code[0] === 'h') {
          const { x, z, name, notes } = keepers[i]
          await seek(name, x, z + 0.87, () => game.song.near === i)
          press('KeyF')
          if (!game.song.active) throw Error('No song ' + name)
          const limit = performance.now() + 9500
          while (!document.querySelector('.notes:not(.listening)')) {
            if (performance.now() > limit) throw Error('Cue timeout ' + name)
            await frame()
          }
          for (const k of notes) {
            press('Digit' + (k + 1))
            await wait(130)
          }
          if (!game.state.songs.includes(i)) throw Error('Song: ' + name)
          press('Escape')
          await wait(440)
        } else {
          const { x, z } = docks[0]
          await seek('桜の船着場', x, z, () =>
            document.querySelector('#context')?.textContent?.includes('飛ぶ')
          )
        }
      }
      return {
        metres: Math.round(odo),
        seconds: ((performance.now() - begin) / 1000).toFixed(2),
        history,
        items: game.state.got.length,
        bells: game.state.lit.length,
        songs: game.state.songs.length,
      }
    })
    .catch(async (e) => {
      await page.screenshot({ path: 'checks/walk-blocked.png' })
      throw e
    })
  await writeFile('checks/walk-result.json', JSON.stringify(result, null, 2))
  assert.equal(result.bells, 3)
  assert.equal(result.items, 18)
  assert.equal(result.songs, 3)
  assert.equal(errors.length, 0)
  console.log(
    'Entire walking route (' +
      result.metres +
      'm) in ' +
      result.seconds +
      's. All 18 fragments, 3 bells, 3 animal songs and pier reached by keyboard events.'
  )
} finally {
  await browser.close()
  await server.close()
}
