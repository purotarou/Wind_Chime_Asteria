import { route, passes, entering, nextTurn } from './passage.js'
import { tablet } from './device.js'
import { limit } from './land.js'
export const chartBounds = { x: -130, z: -165, span: 300 }
import { docks, garden } from './harbor.js'
import { keepers } from './keepers.js'
import { forest } from './space.js'
import { tau, cos, sin } from './art.js'
import { height, bells, motes, trail, clamp } from './land.js'
const points = [
  [-106, 100, '暁の岬'],
  [-101, -22, '潮風の峠'],
  [54, 60, '南の渡り道'],
  [-86, 38, '夕映えの高原'],
  [-85, -36, '風見の里'],
  [-55, -25, '青磁の湖'],
  [90, -145, '潮冠城'],
  [90, 66, '春風の原'],
  [120, 26, '鏡の泉'],
  [-1, -65, '天環の聖堂'],
  [-34, -61, garden.name],
  [-49, -14, '桜守の丘'],
  [39, -32, '東の石門'],
  [34, 8, '潮騒の風車'],
  [-3, 37, '風待ちの原'],
  [-47, 29, '西の離宮'],
  [26, 56, '麦風の里'],
]
export function topography() {
  const cv = document.createElement('canvas'),
    n = tablet ? 510 : 810
  cv.width = cv.height = n
  const ctx = cv.getContext('2d'),
    im = ctx.createImageData(n, n),
    data = im.data
  const step = chartBounds.span / n
  const mix = (a, b, k) => a + (b - a) * clamp(k)
  const row = new Float32Array(n)
  for (let j = 0; j < n; j++) {
    let last = 0
    for (let i = 0; i < n; i++) {
      const x = i * step + chartBounds.x,
        z = j * step + chartBounds.z,
        h = height(x, z),
        s = trail(x, z)
      const p = (j * n + i) * 4,
        light = clamp((h - last + h - row[i]) * 0.59, -0.15, 0.15)
      last = h
      row[i] = h
      const noise = sin(i * 11.17 + j * 24.71) * 1.8 + cos(i * 3.1 - j * 15.9) * 2
      let r, g, b
      if (h < 0) {
        const q = Math.exp(h * 0.65),
          w = Math.sin(h * 12)
        r = mix(31, 128, q)
        g = mix(109, 221, q)
        b = mix(154, 211, q)
        const current =
          sin(0.31 * x + 0.22 * z + sin(z * 0.47)) + cos(0.18 * x - 0.29 * z) + sin(0.29 * z)
        const line = sin(h * 13.6)
        r += current * 2 + line * 1.74
        g += current * 3.1 + line * 2.1
        b += current * 3.7
        if (h > -2.6 && h < -0.87 && line > 0.958) {
          r += 14
          g += 18
          b += 14
        }
        if (h > -1.05 && w > 0.91) {
          r += 38
          g += 23
          b += 22
        }
        if ((i % 55 === 0 || j % 55 === 0) && h < -1.4) {
          r += 4
          g += 5
          b += 6
        }
      } else {
        const f = clamp(h / 16),
          l = light * 156 - (h % 2.75 < 0.12 ? 11 : 0)
        r = 92 + 68 * f + l
        g = 153 + 37 * f + l
        b = 94 + 18 * f + l
        if (h < 0.55 || (s < 0.91 && z > -46 && z < 48)) {
          const a = h < 0.55 ? 1 : clamp((1 - s) * 3.2)
          r = mix(r, 242, a)
          g = mix(g, 213, a)
          b = mix(b, 148, a)
        }
        if (h < 0.1) {
          r = 254
          g = 249
          b = 216
        }
      }
      data[p] = r + noise
      data[p + 1] = g + noise
      data[p + 2] = b + noise
      data[p + 3] = 255
    }
  }
  ctx.putImageData(im, 0, 0)
  ctx.translate(n / 2, n / 2)
  ctx.scale(1 / step, 1 / step)
  ctx.translate(-20, 15)
  ctx.fillStyle = '#eedcb9'
  ctx.fillRect(86.5, -88, 7, 50)
  ctx.fillRect(68, -138, 44, 52)
  ctx.fillStyle = '#375f84'
  ctx.fillRect(69, -136, 42, 23)
  ctx.fillStyle = '#59bbc7'
  ctx.beginPath()
  ctx.arc(90, -99.5, 4.5, 0, tau)
  ctx.fill()
  for (const { x, z, k, pink } of forest) {
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = pink ? '#d98e98' : '#438468'
      ctx.beginPath()
      ctx.arc(x + sin(i * 2), z + cos(i * 2), 1.15 * k, 0, tau)
      ctx.fill()
      ctx.fillStyle = pink ? '#ffcaca' : '#68a06b'
      ctx.beginPath()
      ctx.arc(x + sin(i * 2) - 0.22, z + cos(i * 2) - 0.31, 0.92 * k, 0, tau)
      ctx.fill()
    }
  }
  for (const [x, z, w, h] of [
    [4, -53, 10.5, 2.3],
    [15, 2, 2, 2],
    [-32, -8, 2, 2],
    [23, 46, 2, 2],
    [-82, -22, 3, 2.5],
    [-90, -26, 3, 2.5],
    [-76, -14, 3, 2.5],
    [-81, 24, 3, 2.5],
    [20, 8, 3, 2.5],
    [-31, 1, 3, 2.5],
    [16, 47, 3, 2.5],
  ]) {
    ctx.fillStyle = '#8b604b'
    ctx.fillRect(x - w, z - h, w * 2, h * 2)
    ctx.fillStyle = '#ffedc0'
    ctx.fillRect(x - w + 0.36, z - h + 0.34, w * 2 - 0.76, h * 2 - 0.81)
  }
  for (let j = -3; j <= 3; j++) {
    const x = 4 + j * 3.47,
      z = -52 - Math.abs(j) * 1.28
    ctx.fillStyle = '#87623c'
    ctx.beginPath()
    ctx.arc(x, z, j === 0 ? 3.7 : 2, 0, tau)
    ctx.fill()
    ctx.fillStyle = '#fff2cd'
    ctx.beginPath()
    ctx.arc(x, z, j === 0 ? 3.35 : 1.7, 0, tau)
    ctx.fill()
    ctx.fillStyle = '#437c8a'
    ctx.beginPath()
    ctx.arc(x, z, j === 0 ? 2.5 : 1.1, 0, tau)
    ctx.fill()
  }
  ctx.save()
  ctx.translate(garden.x, garden.z)
  ctx.fillStyle = '#2a516d81'
  ctx.beginPath()
  ctx.arc(1, 1, garden.r + 0.63, 0, tau)
  ctx.fill()
  ctx.fillStyle = '#6bb392'
  ctx.strokeStyle = '#fff0c0'
  ctx.lineWidth = 0.83
  ctx.beginPath()
  ctx.arc(0, 0, garden.r, 0, tau)
  ctx.fill()
  ctx.stroke()
  ctx.strokeStyle = '#fde8b6'
  ctx.lineWidth = 0.51
  ctx.beginPath()
  ctx.arc(0, 0, garden.r - 1.4, 0, tau)
  ctx.stroke()
  ctx.fillStyle = '#faf2c0'
  ctx.fillRect(-1.1, 3, 2.2, 7.3)
  ctx.beginPath()
  ctx.arc(0, 0, 5.06, 0, tau)
  ctx.fill()
  ctx.restore()
  ctx.lineWidth = 0.48
  ctx.strokeStyle = '#faefc9'
  ctx.setLineDash([0.84, 1.11])
  ctx.beginPath()
  ctx.moveTo(docks[0].x, docks[0].z)
  ctx.bezierCurveTo(-27, -36, -58, -24, docks[1].x, docks[1].z)
  ctx.stroke()
  ctx.setLineDash([])
  // Small engraved wave marks in the deeper water.
  ctx.lineWidth = 0.216
  for (let j = 0; j < 370; j++) {
    const x = 140 * ((0.61803399 * j) % 1) - 70,
      z = 130 * ((0.754877666 * j) % 1) - 68
    if (height(x, z) > -3.6 || Math.hypot(x - garden.x, z - garden.z) < 14) continue
    ctx.strokeStyle = j % 3 ? '#b8ecdb53' : '#e6f7f884'
    ctx.beginPath()
    ctx.moveTo(x - 2, z)
    for (let i = -2; i < 2; i += 2) ctx.quadraticCurveTo(x + i + 1, z + 0.72, x + i + 2, z)
    ctx.stroke()
  }
  ctx.save()
  ctx.translate(138, 84)
  ctx.strokeStyle = '#ffedb2dd'
  ctx.font = 'bold 4px Georgia'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff1c4'
  ctx.fillText('N', 0, -11.2)
  for (const r of [6.9, 8.27]) {
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, tau)
    ctx.stroke()
  }
  for (let i = 0; i < 8; i++) {
    const w = i % 2 ? 0.84 : 1.57,
      h = i % 2 ? 5.78 : 10.2
    for (const s of [-1, 1]) {
      ctx.fillStyle = s === 1 ? '#efe3b4de' : '#275071ec'
      ctx.beginPath()
      ctx.moveTo(0, -0.66)
      ctx.lineTo(w * s, -1.4)
      ctx.lineTo(0, -h)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    ctx.rotate(tau / 8)
  }
  ctx.restore()
  return cv
}
export function cartography(ctx, pos, yaw, state, full, chart) {
  const size = ctx.canvas.width,
    k = full ? size / chartBounds.span : 6.1,
    h = size / 2
  ctx.save()
  ctx.fillStyle = '#286284'
  ctx.fillRect(0, 0, size, size)
  ctx.translate(h, h)
  if (!full) ctx.translate(-pos.x * k, -(pos.z + 4) * k)
  else ctx.translate(-20 * k, 11 * k)
  ctx.drawImage(
    chart,
    chartBounds.x * k,
    (chartBounds.z + 4) * k,
    chartBounds.span * k,
    chartBounds.span * k
  )
  if (state.chapter === 0 || entering(state)) {
    ctx.save()
    ctx.beginPath()
    const first = state.chapter === 0 ? 0 : nextTurn(pos, state.passage) - 1
    for (let i = first; i < route.length; i++) {
      const [x, z] = route[i]
      ctx.lineTo(x * k, (z + 4) * k)
    }
    ctx.strokeStyle = '#70482ab0'
    ctx.lineWidth = full ? 5 : 4
    ctx.stroke()
    ctx.strokeStyle = '#fff1a2'
    ctx.lineWidth = full ? 3 : 2
    ctx.setLineDash([7, 4])
    ctx.stroke()
    ctx.restore()
  }
  const mark = (x, z, s, color, w = 23) => {
    ctx.save()
    ctx.translate(x * k, (z + 4) * k)
    ctx.font = 'bold ' + Math.round(w * (full ? 1.22 : 1)) + 'px serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 4
    ctx.strokeStyle = '#243d52'
    ctx.strokeText(s, 0, 0)
    ctx.fillStyle = color
    ctx.fillText(s, 0, 0)
    ctx.restore()
  }
  if (full) {
    for (const [x, z, name] of points) {
      ctx.save()
      ctx.translate(x * k, (z + 4) * k)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = '600 21px "Hiragino Mincho ProN",serif'
      ctx.lineWidth = 5
      ctx.strokeStyle = '#15375695'
      ctx.strokeText(name, 0, 0)
      ctx.fillStyle = '#fffbed'
      ctx.fillText(name, 0, 0)
      ctx.restore()
    }
    keepers.forEach(({ x, z }, i) =>
      mark(x, z, '♫', state.songs.includes(i) ? '#4ffff0' : '#ffb7da', 27)
    )
    mark(0, 28, '⌂', 'white', 31)
  }
  if (full || state.chapter <= 1) {
    for (const [i, index] of passes.entries())
      mark(...route[index], '✦', state.passage > i ? '#70ffee' : '#ffdf81', 32)
    mark(90, -124, '♛', '#ffe585', 36)
  }
  mark(garden.x, garden.z, '♪', state.garden ? '#9fffff' : 'white', full ? 35 : 26)
  for (const site of docks) mark(site.x, site.z, '⚓︎', '#fff3b3', full ? 24 : 22)
  motes.forEach(([x, z], i) => {
    if (!state.got.includes(i) && (full || Math.hypot(x - pos.x, z - pos.z) < 14))
      mark(x, z, '✦', '#fff5a3', full ? 18 : 16)
  })
  bells.forEach(([x, z], i) => {
    const lit = state.lit.includes(i)
    if (!full) {
      const dx = x - pos.x,
        dz = z - pos.z,
        d = Math.hypot(dx, dz)
      if (d > 22) {
        if (lit) return
        x = pos.x + (dx / d) * 22
        z = pos.z + (dz / d) * 22
      }
    }
    mark(x, z, lit ? '✧' : '◆', lit ? '#66fff6' : '#ffce4b', full ? 29 : 24)
  })
  if (state.destination && !state.pin) {
    const [tx, tz] = state.destination,
      dx = tx - pos.x,
      dz = tz - pos.z
    const t = full ? 1 : Math.min(1, 20 / Math.max(0.1, Math.hypot(dx, dz)))
    mark(pos.x + dx * t, pos.z + dz * t, '♢', '#fff1a1', full ? 38 : 32)
  }
  if (state.pin) {
    const [x, z] = state.pin,
      dx = x - pos.x,
      dz = z - pos.z
    const d = full ? 1 : Math.min(1, 21 / Math.max(0.01, Math.hypot(dx, dz)))
    mark(pos.x + dx * d, pos.z + dz * d, '◎', '#84fffc', 32)
  }
  ctx.translate(pos.x * k, (pos.z + 4) * k)
  ctx.rotate(-yaw)
  const beam = ctx.createRadialGradient(0, 0, 4, 0, 0, full ? 50 : 92)
  beam.addColorStop(0, '#fffdecaa')
  beam.addColorStop(1, '#fffdec00')
  ctx.fillStyle = beam
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.arc(0, 0, full ? 50 : 92, -2.12, -1.02)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(0, -19)
  ctx.lineTo(12, 13)
  ctx.lineTo(0, 7)
  ctx.lineTo(-12, 13)
  ctx.closePath()
  ctx.fillStyle = '#26e9ea'
  ctx.strokeStyle = '#fffeea'
  ctx.lineWidth = 4
  ctx.shadowBlur = 7
  ctx.shadowColor = '#173e4a'
  ctx.stroke()
  ctx.fill()
  ctx.restore()
}

export function mapPoint(x, z, state) {
  const port = docks[0]
  if (Math.hypot(x - garden.x, z - garden.z) < 11 || Math.hypot(x - port.x, z - port.z) < 4.2) {
    return [port.x, port.z, '桜の船着場']
  }
  const places = [
    ...keepers.map(({ x, z, name }) => [x, z, name]),
    ...bells,
    ...motes.filter((_, i) => !state.got.includes(i)).map(([x, z]) => [x, z, '星のかけら']),
  ]
  const dist = (p) => Math.hypot(p[0] - x, p[1] - z)
  const first = places.sort((a, b) => dist(a) - dist(b))[0]
  if (dist(first) < 4.2) return first
  if (Math.hypot(x - limit.x, z - limit.z) > limit.r) return null
  return [x, z, '地図の目印']
}
