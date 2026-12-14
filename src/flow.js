import { T, pi, sin, cos, ball, rock, sweep, group, loft, ring, panel } from './art.js'
import { finish } from './tailor.js'
const gold = '#ffce6c',
  snow = '#fff6f3',
  shade = '#dcd4ef'
export function comb(head) {
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const a = 0.23 * j + 0.06
      loft(
        head,
        j % 2 ? '#eee5f6' : snow,
        [
          [s * (sin(a) * 0.194 + 0.03), -0.254 + j * 0.023, -cos(a) * 0.214 - 0.053, 0.001, 0.001],
          [s * sin(a) * 0.208, -0.116, -cos(a) * 0.232 - 0.05, 0.037, 0.03],
          [s * sin(a + 0.12) * 0.226, 0.006, -cos(a + 0.12) * 0.237 - 0.041, 0.058, 0.04],
          [s * sin(a) * 0.177, 0.164, -cos(a) * 0.186 - 0.043, 0.062, 0.05],
          [s * sin(a) * 0.096, 0.264, -cos(a) * 0.11 - 0.032, 0.041, 0.026],
          [0, 0.3, -0.022, 0.009, 0.014],
        ],
        12
      )
    }
    const pts = [
      [s * 0.197, 0.14, -0.159],
      [s * 0.166, 0.097, -0.223],
      [s * 0.095, 0.061, -0.295],
      [0, 0.039, -0.325],
    ]
    sweep(head, gold, pts, 0.009)
    for (let j = 0; j < 5; j++) {
      const x = s * (0.041 + j * 0.03),
        y = 0.046 + j * 0.012,
        z = -0.32 + j * 0.017
      ball(head, j % 2 ? '#fff3d0' : '#f6eaff', x, y, z, 0.021, 0.014, 0.015, 8).rotation.z = s * 0.48
    }
  }
  const pin = group(head, 0, 0.043, -0.334)
  ring(pin, gold, 0, 0, 0, 0.053, 0.007, 24)
  for (let j = 0; j < 4; j++) {
    const a = group(pin)
    a.rotation.z = j * pi * 0.5
    rock(a, gold, 0, 0.035, 0, 0.019, 0.05, 0.012)
  }
  rock(pin, '#14c6dc', 0, 0, -0.011, 0.026, 0.037, 0.016)
  sweep(
    pin,
    gold,
    [
      [0, -0.052, 0],
      [0.001, -0.089, 0.002],
      [0, -0.107, 0.005],
    ],
    0.004
  )
  rock(pin, '#ec5850', 0, -0.128, 0.006, 0.015, 0.03, 0.011)
}
export function scarf(g, l, s) {
  const curve = (u, v) => [
    u * (0.038 + 0.038 * sin(v * 1.75)) + 0.081 * sin(v * 4.4),
    -l * v + 0.052 * Math.abs(u) * v,
    -0.094 * sin(v * 3.46) + 0.033 * sin(v * 8 + u) * v,
  ]
  for (let j = 0; j < 28; j++) {
    const v = j / 28,
      t = (j + 1) / 28
    for (let i = 0; i < 6; i++) {
      const u = i / 3 - 1,
        k = u + 1 / 3
      const color =
        j === 25 || j === 23 ? gold : i === 0 || i === 5 ? '#ed4f38' : i < 3 ? '#d6233d' : '#e83141'
      panel(g, color, [curve(u, v), curve(k, v), curve(k, t), curve(u, t)])
    }
  }
  for (const e of [-1, 1]) {
    sweep(
      g,
      gold,
      Array.from({ length: 14 }, (_, j) => curve(e * 0.92, j / 13)),
      0.004,
      4
    )
    sweep(g, '#fff2c5', [curve(0, 0.805), curve(e * 0.39, 0.727), curve(0, 0.668)], 0.006, 5)
  }
  rock(g, gold, ...curve(0, 0.735), 0.014, 0.036, 0.017)
  finish(g, false)
}
export function pony(g, s) {
  loft(g, shade, [
    [s * 0.003, -0.665, -0.155, 0.001, 0.001],
    [s * 0.075, -0.491, -0.082, 0.064, 0.065],
    [s * 0.102, -0.253, -0.05, 0.085, 0.076],
    [s * 0.07, -0.103, -0.043, 0.08, 0.068],
    [0, 0, 0, 0.05, 0.061],
  ])
  for (let j = 0; j < 6; j++) {
    const a = (j - 2.5) * 0.033,
      u = sin(j * 7.6),
      color = [shade, '#f5ebfa', '#fff7ef'][j % 3]
    loft(
      g,
      color,
      [
        [s * (0.02 + a + 0.061 * u), -0.735 + 0.057 * u, -0.197 + 0.039 * u, 0.001, 0.001],
        [s * (0.045 + a + 0.024 * u), -0.589 + 0.022 * u, -0.137 + 0.021 * u, 0.024, 0.02],
        [s * (0.11 + a), -0.405, -0.111 + 0.017 * u, 0.034, 0.031],
        [s * (0.092 + a), -0.206, -0.092 + 0.009 * u, 0.035, 0.039],
        [s * (0.035 + a * 0.36), -0.067, -0.054, 0.036, 0.03],
        [0, 0, 0, 0.015, 0.025],
      ],
      10
    )
  }
  for (let j = 0; j < 3; j++) {
    const a = (j - 1) * 0.058
    sweep(
      g,
      snow,
      [
        [s * 0.04, -0.057, -0.065],
        [s * (0.114 + a), -0.242, -0.14],
        [s * (0.091 + a), -0.457, -0.145],
        [s * (0.039 + a), -0.608, -0.166],
        [s * (0.022 + a), -0.719, -0.185],
      ],
      0.005
    )
  }
}
// Deform the cloth after triangulation so embroidery and fabric always stay together.
export function flexible(g, s, amount) {
  const entries = []
  g.traverse((o) => {
    if (!o.isMesh || entries.some((e) => e.attr === o.geometry.attributes.position)) return
    const attr = o.geometry.attributes.position
    attr.setUsage(T.DynamicDrawUsage)
    entries.push({ attr, source: attr.array.slice() })
  })
  const table = new Float32Array(129 * 2)
  return (t, motion) => {
    for (let j = 0; j < 129; j++) {
      const v = j / 128,
        k = t * (3.6 + motion * 0.4) - v * 7 + s * 0.91
      table[j * 2] = v * v * amount * (sin(k) + 0.34 * sin(k * 1.58))
      table[j * 2 + 1] = v * v * amount * (0.56 * cos(k) + 0.36 * cos(k * 1.65))
    }
    for (const { attr, source } of entries) {
      const a = attr.array
      for (let j = 0; j < a.length; j += 3) {
        const i = Math.min(128, Math.max(0, Math.round(-source[j + 1] * 128))) * 2
        a[j] = source[j] + table[i]
        a[j + 2] = source[j + 2] + table[i + 1]
      }
      attr.needsUpdate = true
    }
  }
}
