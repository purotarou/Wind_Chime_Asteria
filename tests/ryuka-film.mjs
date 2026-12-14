import { createServer } from 'vite'
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('../checks/', import.meta.url))
const out = dir + 'ryuka-film.mp4'

let server, browser
try {
  await mkdir(dir, { recursive: true })
  server = await createServer({ server: { host: '127.0.0.1', port: 5386 }, logLevel: 'error' })
  await server.listen()
  browser = await chromium.launch({ channel: 'chrome', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })

  // Sequential base64 chunks from the page; the first chunk truncates the file.
  await page.exposeFunction('writeClip', async (b64, first) => {
    const buf = Buffer.from(b64, 'base64')
    if (first) await writeFile(out, buf)
    else await appendFile(out, buf)
  })

  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('#veil', { state: 'detached' })
  await page.keyboard.press('Shift') // unlock audio

  await page.evaluate(() => test.set(2.72, 0.11, 3.26))
  await page.waitForTimeout(820)
  const r = await page.evaluate(async () => {
    const { test } = window
    const { render, game } = test
    const { scoreTrack, chime } = await import('/src/sound.js')
    const W = 1600,
      H = 900

    const cv = document.createElement('canvas')
    cv.width = W
    cv.height = H
    const ctx = cv.getContext('2d')
    const stream = cv.captureStream(30)
    stream.addTrack(scoreTrack())
    const mime = 'video/mp4;codecs=avc1.420028,mp4a.40.2'
    if (!MediaRecorder.isTypeSupported(mime)) throw new Error('MediaRecorder cannot encode ' + mime)
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 12e6 })
    const parts = []
    rec.ondataavailable = (e) => e.data.size && parts.push(e.data)
    const stopped = new Promise((res) => (rec.onstop = res))

    const key = (type, code, k) =>
      window.dispatchEvent(new KeyboardEvent(type, { code, key: k, bubbles: true }))
    const hold = (code, k, a, b) => [
      { t: a, fn: () => key('keydown', code, k) },
      { t: b, fn: () => key('keyup', code, k) },
    ]
    const tap = (code, k, a) => hold(code, k, a, a + 0.08)

    const cuts = [3, 6, 12, 15]
    const events = [
      {
        t: 3,
        fn: () => {
          game.warp(-1)
          game.action('power')
        },
      },
      ...hold('KeyW', 'w', 4.1, 5.6),
      { t: 6, fn: () => game.warp(0) },
      { t: 6.3, fn: () => game.action('power') },
      ...tap('Space', ' ', 6.85),
      ...tap('Space', ' ', 7.3),
      ...hold('KeyW', 'w', 7.5, 11.8),
      { t: 12, fn: () => game.warp(-1) },
      {
        t: 15,
        fn: () => {
          game.action('photo')
          document.querySelector('[data-mode=wave]').click()
          chime([84, 88, 91], 1.5, 0.12)
        },
      },
      { t: 17.3, fn: () => document.querySelector('[data-mode=smile]').click() },
    ].sort((a, b) => a.t - b.t)

    const ease = (p) => p * p * (3 - 2 * p)
    const camera = (t) => {
      if (t < 3) test.set(2.72 + (0.66 * t) / 3, 0.11, 3.26 - 0.145 * t)
      else if (t >= 6 && t < 12) test.set(0.35 * Math.sin(t - 8), 0.18, 5.0)
      else if (t >= 12 && t < 15) {
        const p = ease((t - 12) / 3)
        test.set(Math.PI * p, 0.1, 4.67 - 1.53 * p)
      } else if (t >= 15.04) {
        test.set(2.79 + 0.026 * (t - 15), 0.01, 2.29 - 0.044 * (t - 15))
      }
    }

    // Short dip through midnight blue at each cut; the 15s cut stays dark 0.26s so the camera settles.
    const F = 0.31
    const fade = (t) => {
      let a = Math.max(0, 1 - t / 0.38, (t - 19.3) / 0.7, 1 - Math.abs(t - 17.3) / 0.21)
      for (const c of cuts) {
        const d = t < c ? c - t : t - c - (c === 15 ? 0.26 : 0)
        if (d < F) a = Math.max(a, d <= 0 ? 1 : 1 - d / F)
      }
      return Math.min(1, a)
    }

    const orig = game.draw.bind(game)
    let t0 = 0,
      frames = 0,
      glide = false,
      cutIdx = 0,
      ei = 0,
      finished = false
    game.draw = (...args) => {
      const t = (performance.now() - t0) / 1000
      while (ei < events.length && t >= events[ei].t) events[ei++].fn()
      while (cutIdx < cuts.length && t >= cuts[cutIdx]) cutIdx++
      camera(t)
      const ret = orig(...args)
      ctx.drawImage(render.domElement, 0, 0, W, H)
      const a = fade(t)
      if (a > 0) {
        ctx.fillStyle = `rgba(15,33,55,${a})`
        ctx.fillRect(0, 0, W, H)
      }
      frames++
      glide = glide || !!game.stats.glide
      if (t >= 20 && !finished) {
        finished = true
        rec.stop()
        game.draw = orig
      }
      return ret
    }

    t0 = performance.now()
    rec.start(1000)
    await Promise.race([
      stopped,
      new Promise((_, rej) => setTimeout(() => rej(new Error('recording timed out')), 40000)),
    ])

    const blob = new Blob(parts, { type: 'video/mp4' })
    const read = (b) =>
      new Promise((res, rej) => {
        const f = new FileReader()
        f.onload = () => res(f.result.split(',')[1])
        f.onerror = () => rej(f.error)
        f.readAsDataURL(b)
      })
    const CHUNK = 512 * 1024
    for (let o = 0; o < blob.size; o += CHUNK) {
      await window.writeClip(await read(blob.slice(o, o + CHUNK)), o === 0)
    }
    return { frames, scenes: cutIdx, glide, bytes: blob.size }
  })

  console.log(`frames: ${r.frames}`)
  console.log(`scene changes: ${r.scenes}`)
  console.log(`glide seen: ${r.glide}`)
  console.log(`wrote ${out} (${r.bytes} bytes)`)
} finally {
  await browser?.close()
  await server?.close()
}
