import { block } from './space.js'
import { V, pi, tau, sin, cos, group, rock, pole, ball, box, tube, ring, sweep, panel } from './art.js'
import { height } from './land.js'
const wood = '#774138',
  edge = '#ffbb51',
  ochre = '#c08546',
  stone = '#a58378',
  linen = '#fff7d6',
  maroon = '#b33539',
  sea = '#229394',
  deep = '#263b60',
  sun = '#ffdd75'
export function balcony(g) {
  for (let j = 0; j < 20; j++) {
    const p = group(g)
    p.rotation.y = (j * pi) / 10
    box(p, wood, 0, 3.22, 1.74, 0.65, 0.14, 0.81)
    pole(p, wood, [0, 2.38, 1.39], [0, 3.23, 2.07], 0.054)
    pole(p, wood, [0, 3.23, 2.08], [0, 3.98, 2.08], 0.038)
    box(p, ochre, 0, 3.98, 2.08, 0.71, 0.067, 0.068)
    box(p, wood, 0, 3.54, 2.08, 0.71, 0.042, 0.053)
    if (j % 2 === 1) {
      box(p, wood, 0, 2.06, 1.48, 0.43, 0.81, 0.09)
      box(p, '#243c64', 0, 2.06, 1.54, 0.33, 0.73, 0.066)
      for (const y of [1.72, 2.08, 2.42]) box(p, ochre, 0, y, 1.58, 0.5, 0.052, 0.065)
      box(p, ochre, 0, 2.07, 1.58, 0.046, 0.72, 0.058)
    }
    if (j % 2 === 0) {
      pole(p, '#ff9061', [0, 6.31, 2.44], [0, 7.88, 1.26], 0.053)
      pole(p, maroon, [0, 7.78, 1.32], [0, 11.08, 0.07], 0.039)
      box(p, wood, 0, 6.13, 1.71, 0.18, 0.49, 0.15)
    }
  }
  for (const y of [1.35, 2.86, 4.18])
    tube(g, wood, 0, y, 0, 1.65 - y * 0.035, 1.68 - y * 0.035, 0.093, 20)
  tube(g, ochre, 0, 6.58, 0, 2.06, 2.09, 0.09, 20)
  box(g, wood, 0, 1.29, 1.56, 0.86, 1.91, 0.17)
  ball(g, wood, 0, 2.23, 1.56, 0.43, 0.37, 0.09, 12)
  for (let j = -2; j <= 2; j++) box(g, '#92543d', j * 0.153, 1.32, 1.66, 0.125, 1.79, 0.08)
  for (const y of [0.69, 1.85]) box(g, deep, 0, y, 1.72, 0.81, 0.07, 0.04)
  ball(g, edge, 0.19, 1.36, 1.78, 0.06)
}
export function sail(g) {
  box(g, wood, 0, 2.3, 0, 0.135, 4.6, 0.16)
  box(g, ochre, -0.02, 2.32, 0.087, 0.041, 4.52, 0.018)
  const v = (u, w, off = 0) => [
    0.035 + u * (0.5 + 0.46 * w),
    0.87 + 3.45 * w + u * (0.49 - 0.28 * w),
    0.012 + 0.128 * sin(pi * u) * sin(w * pi) + off,
  ]
  for (let y = 0; y < 12; y++)
    for (let x = 0; x < 5; x++) {
      const a = x / 5,
        b = y / 12,
        c = a + 0.2,
        d = b + 1 / 12
      panel(g, y === 10 || y === 1 ? maroon : y === 9 || y === 2 ? edge : x % 2 ? '#f4e4c3' : linen, [
        v(a, b),
        v(c, b),
        v(c, d),
        v(a, d),
      ])
    }
  for (const y of [0, 0.25, 0.5, 0.75, 1]) pole(g, wood, v(0, y, -0.02), v(1, y, -0.02), 0.026)
  for (const x of [0, 1]) pole(g, wood, v(x, 0), v(x, 1), 0.025)
  const motif = group(g, 0.422, 2.83, 0.153)
  ring(motif, maroon, 0, 0, 0, 0.224, 0.018, 22)
  for (let i = 0; i < 4; i++) {
    const p = group(motif)
    p.rotation.z = (pi * i) / 2
    panel(p, maroon, [
      [0, 0, 0],
      [0.047, 0.103, 0],
      [0, i % 2 ? 0.23 : 0.45, 0],
      [-0.047, 0.103, 0],
    ])
  }
  for (const y of [0.51, 0.66, 0.81, 4.28, 4.41]) box(g, edge, 0, y, 0, 0.168, 0.057, 0.191)
}
export function cottage(g) {
  for (const side of [-1, 1]) {
    const p = group(g)
    p.rotation.y = (side * pi) / 2
    panel(p, linen, [
      [-1.8, 2.4, 1.934],
      [1.8, 2.4, 1.934],
      [0, 3.65, 1.934],
    ])
    box(p, wood, 0, 2.4, 1.97, 3.57, 0.143, 0.11)
    box(p, wood, 0, 2.89, 1.97, 0.12, 1.19, 0.126)
    for (const i of [-1, 1]) {
      pole(p, wood, [i * 1.53, 2.41, 1.97], [i * 0.25, 3.48, 1.97], 0.064)
      box(p, wood, i * 1.45, 1.18, 1.97, 0.113, 2.36, 0.12)
    }
    for (const j of [-1, 1]) {
      const v = group(p, j * 0.75, 1.49, 1.96)
      box(v, wood, 0, 0, 0, 0.89, 1.01, 0.095)
      box(v, '#243c64', 0, 0, 0.06, 0.74, 0.89, 0.055)
      box(v, ochre, 0, 0, 0.11, 0.064, 0.9, 0.04)
      box(v, ochre, 0, 0, 0.11, 0.76, 0.07, 0.04)
      box(v, wood, 0, -0.57, 0.16, 1, 0.17, 0.33)
      for (let k = -2; k < 3; k++) {
        rock(v, '#3d9960', k * 0.173, -0.423, 0.2, 0.176, 0.145, 0.125)
        rock(v, k % 2 === 0 ? '#ff806b' : '#fff6cf', k * 0.176, -0.357, 0.256, 0.072, 0.077, 0.088)
      }
    }
  }
  for (const s of [-1, 1]) {
    box(g, wood, 0, 2.24, 1.58 * s, 4, 0.17, 0.14)
    box(g, stone, 0, 0.26, 1.58 * s, 4, 0.46, 0.14)
    for (let j = 0; j < 7; j++) {
      const z = s * (0.14 + j * 0.299)
      box(
        g,
        j % 2 === 0 ? '#bb4b3a' : '#da6041',
        0,
        3.79 - Math.abs(z) * 0.71,
        z,
        4.52,
        0.056,
        0.39
      ).rotation.x = s * 0.62
    }
  }
  for (const side of [-1, 1]) {
    const x = side * 1.26
    for (const d of [-1, 1]) {
      box(g, wood, x + d * 0.353, 1.28, 1.64, 0.069, 0.947, 0.109)
      box(g, wood, x, 1.27 + d * 0.433, 1.64, 0.77, 0.086, 0.14)
      box(g, ochre, x + d * 0.184, 1.28, 1.654, 0.021, 0.832, 0.064)
    }
    box(g, ochre, x, 1.29, 1.655, 0.68, 0.041, 0.072)
    box(g, wood, x, 0.807, 1.706, 0.97, 0.146, 0.339)
    for (let j = 0; j < 9; j++) {
      const f = x + 0.084 * (j - 4)
      const y = 0.89 + 0.022 * cos(j * 8)
      rock(g, j % 3 ? '#41934e' : '#79a343', f, y, 1.79, 0.13, 0.087, 0.099)
      rock(g, j % 4 ? '#ffc978' : '#fff7dd', f, y + 0.053, 1.859, 0.055, 0.059, 0.043)
    }
    box(g, wood, side * 0.48, 1.03, 1.653, 0.11, 2.05, 0.134)
    for (const h of [0.54, 1.31]) {
      box(g, deep, -0.29, h, 1.683, 0.339, 0.051, 0.04)
      rock(g, ochre, -0.123, h, 1.708, 0.051, 0.05, 0.028)
    }
    for (let j = 0; j < 8; j++) box(g, wood, side * (0.013 + j * 0.053), 1.02, 1.669, 0.009, 1.96, 0.019)
  }
  // A quatrefoil in amber glass and its crossed leadwork.
  tube(g, wood, 0, 1.634, 1.689, 0.24, 0.24, 0.042, 8).rotation.x = pi / 2
  tube(g, '#243c64', 0, 1.634, 1.725, 0.182, 0.182, 0.036, 8).rotation.x = pi / 2
  ring(g, edge, 0, 1.634, 1.749, 0.192, 0.011, 22)
  for (const s of [-1, 1]) box(g, ochre, 0, 1.634, 1.747, 0.027, 0.354, 0.028).rotation.z = (s * pi) / 4
  box(g, maroon, 0, 3.74, 0, 4.64, 0.16, 0.23)
  box(g, stone, 0.95, 4.17, -0.51, 0.68, 0.19, 0.64)
  box(g, wood, 0, 2.19, 1.82, 1.38, 0.12, 0.78).rotation.x = 0.25
  ball(g, edge, 0.27, 1.03, 1.71, 0.068)
}
export function observatory(g) {
  for (let i = -3; i <= 3; i++) {
    const p = group(g, 4 + i * 3.45, 0, -54 - Math.abs(i) * 1.23)
    const h = Math.max(6, height(4, -52) + 9 - Math.abs(i) * 2.2),
      r = i ? 1.85 : 3
    for (let j = 0; j < 10; j++) {
      const q = group(p)
      q.rotation.y = (j * tau) / 10
      pole(q, edge, [0, 3 + h + r * 0.81, r * 0.861], [0, 3 + h + r * 2.97, 0.04], r * 0.022)
      if (j % 2 === 0) {
        box(q, '#243c64', 0, 3 + h * 0.52, r, 0.65, 3.8, 0.16)
        box(q, edge, 0, 3 + h * 0.52, r + 0.09, 0.068, 3.9, 0.05)
        for (const y of [-1, 1]) box(q, edge, 0, 3 + h * 0.52 + y, r + 0.09, 0.65, 0.1, 0.07)
      }
    }
    for (let j = 0; j < 20; j++) {
      const q = group(p)
      q.rotation.y = (j * pi) / 10
      box(q, linen, 0, 3 + h * 0.68, r * 1.072, r * 0.17, 0.69, 0.31)
    }
  }
  for (const s of [-1, 1]) {
    const p = group(g, 4 + s * 7.95, 0, -45.76)
    box(p, maroon, 0, 14.4, 0, 1.3, 5.7, 0.09)
    panel(p, maroon, [
      [-0.65, 11.55, 0],
      [0, 10.43, 0],
      [0.65, 11.55, 0],
    ])
    for (const j of [-1, 1]) box(p, edge, j * 0.56, 14.38, 0.05, 0.056, 5.74, 0.038)
    ring(p, edge, 0, 14.7, 0.057, 0.416, 0.038)
    rock(p, sun, 0, 14.7, 0.081, 0.16, 0.86, 0.063)
    box(p, edge, 0, 17.29, 0, 1.91, 0.16, 0.21)
  }
}
export function village(city) {
  for (const [ax, az, bx, bz] of [
    [18, 8, 14, 2],
    [14, 2, 21, 3],
    [19, -2, 21, 3],
    [-32, -8, -29, -4],
    [23, 46, 27, 43],
  ]) {
    const a = V(ax, height(ax, az) + 3.33, az),
      b = V(bx, height(bx, bz) + 3.28, bz),
      pts = []
    for (let j = 0; j <= 10; j++) {
      const pt = a.clone().lerp(b, j / 10)
      pt.y -= 0.72 * sin((j * pi) / 10)
      pts.push(pt.toArray())
      if (j === 0 || j === 10) continue
      const flag = group(city, ...pt.toArray())
      flag.rotation.y = -Math.atan2(bz - az, bx - ax)
      panel(flag, [maroon, linen, sea, edge][j % 4], [
        [-0.235, 0, 0],
        [0.235, 0, 0],
        [0, -0.52, 0.06],
      ])
    }
    sweep(city, wood, pts, 0.018, 4)
  }
  for (const [x, z] of [
    [-2.26, 26],
    [7.23, 10],
    [-19, -16],
    [2, -42],
    [10, 42],
    [-44, 24],
  ]) {
    const y = height(x, z),
      p = group(city, x, y, z)
    block(x, z, 0.13, 2.45, y, 'post')
    box(p, wood, 0, 1.14, 0, 0.14, 2.54, 0.14)
    for (const h of [0.3, 1.76, 2.25]) box(p, edge, 0, h, 0, 0.18, 0.093, 0.18)
    box(p, wood, 0.25, 2.34, 0, 1.14, 0.138, 0.16)
    for (const q of [-0.31, 0.82]) {
      box(p, ochre, q, 2.34, 0, 0.074, 0.173, 0.191)
      rock(p, edge, q, 2.34, 0.1, 0.032, 0.048, 0.02)
    }
    tube(p, deep, 0, 0.17, 0, 0.114, 0.139, 0.44, 8)
    tube(p, edge, 0, 0.399, 0, 0.114, 0.124, 0.039, 8)
    tube(p, wood, 0, 2.452, 0, 0.117, 0.121, 0.089, 8)
    tube(p, deep, 0, 2.532, 0, 0.04, 0.147, 0.085, 8)
    rock(p, edge, 0, 2.641, 0, 0.051, 0.131, 0.061)
    sweep(
      p,
      ochre,
      [
        [0, 1.995, 0.089],
        [0.18, 2.173, 0.088],
        [0.33, 2.24, 0.082],
        [0.56, 2.272, 0.061],
      ],
      0.014
    )
    for (const dir of [-1, 1]) rock(p, edge, 0.024, 2.317, dir * 0.086, 0.046, 0.047, 0.031)

    pole(p, wood, [0, 1.82, 0], [0.56, 2.32, 0], 0.053)
    const lamp = group(p, 0.63, 1.89, 0)
    pole(lamp, deep, [0, 0.13, 0], [0, 0.45, 0], 0.024)
    tube(lamp, deep, 0, 0.155, 0, 0.06, 0.247, 0.178, 6)
    tube(lamp, '#fff1ad', 0, -0.093, 0, 0.189, 0.139, 0.349, 6)
    tube(lamp, deep, 0, -0.31, 0, 0.161, 0.04, 0.12, 6)
    tube(lamp, edge, 0, 0.071, 0, 0.218, 0.224, 0.031, 6)
    tube(lamp, edge, 0, -0.256, 0, 0.17, 0.151, 0.023, 6)
    rock(lamp, edge, 0, -0.397, 0, 0.038, 0.066, 0.043)
    rock(lamp, sea, 0, -0.497, 0, 0.027, 0.064, 0.028)
    for (let j = 0; j < 6; j++) {
      const q = group(lamp)
      q.rotation.y = (tau * (j + 0.5)) / 6
      for (const dir of [-1, 1]) pole(q, ochre, [0, -0.166, 0.153], [dir * 0.083, -0.08, 0.157], 0.009)
      rock(q, edge, 0, -0.086, 0.163, 0.024, 0.051, 0.017)
    }
    for (let j = 0; j < 6; j++)
      pole(
        lamp,
        edge,
        [sin((j * pi) / 3) * 0.191, 0.092, cos((j * pi) / 3) * 0.191],
        [sin((j * pi) / 3) * 0.141, -0.26, cos((j * pi) / 3) * 0.141],
        0.014
      )
  }
}
