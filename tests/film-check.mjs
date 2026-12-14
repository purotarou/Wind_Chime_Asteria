import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
const server = await createServer({ server: { host: '127.0.0.1', port: 5348 }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const p = await browser.newPage()
  await p.goto(server.resolvedUrls.local[0] + 'checks/ryuka-film.mp4')
  const r = await p.evaluate(async () => {
    const v = document.querySelector('video')
    v.pause()
    if (v.readyState < 1) await new Promise((res) => (v.onloadedmetadata = res))
    const c = document.createElement('canvas')
    c.width = 1280
    c.height = 900
    const ctx = c.getContext('2d')
    for (const [i, t] of [
      0.65, 1.55, 2.6, 3.6, 4.4, 5.5, 6.5, 7.4, 8.1, 9.4, 10.6, 11.5, 12.4, 13.5, 14.55, 15.8, 16.35,
      17.6, 18.65, 19.1,
    ].entries()) {
      v.currentTime = t
      await new Promise((resolve) => (v.onseeked = resolve))
      ctx.drawImage(v, (i % 4) * 320, Math.floor(i / 4) * 180, 320, 180)
    }
    const audio = await new AudioContext().decodeAudioData(
      await (await fetch(location.href)).arrayBuffer()
    )
    const a = audio.getChannelData(0)
    let peak = 0,
      acc = 0
    for (let i = 0; i < a.length; i++) {
      peak = Math.max(peak, Math.abs(a[i]))
      acc += a[i] * a[i]
    }
    return { peak, rms: Math.sqrt(acc / a.length), duration: v.duration, im: c.toDataURL() }
  })
  console.log(r.duration, r.peak, r.rms)
  assert.ok(r.duration > 19.5 && r.duration < 21 && r.rms > 0.0005)
  await writeFile('checks/ryuka-strip.png', Buffer.from(r.im.split(',')[1], 'base64'))
} finally {
  await browser.close()
  await server.close()
}
