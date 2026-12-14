import {
  pi,
  tau,
  sin,
  cos,
  group,
  rock,
  ball,
  pole,
  panel,
  ring,
  sweep,
  tube,
  box,
  glow,
  bake,
} from './art.js'
import { finishVillage } from './glaze.js'
const cyan = '#24aeae',
  navy = '#2e406a',
  sail = '#fff5d4',
  red = '#bb4247',
  copper = '#d19c51',
  gold = '#ffcd64',
  timber = '#915740',
  mahogany = '#774138'
function envelope(p) {
  const center = 4.61
  // Transverse sections for a silk envelope sewn from twenty curved gores.
  function surface(u, v, d = 0) {
    const a = tau * u,
      b = pi * v
    const shape = (1.02 + 0.08 * cos(b)) * Math.pow(Math.max(0.001, sin(b)), 0.77)
    const r = shape * (1 + 0.024 * cos(20 * a)) + d
    return [1.815 * sin(a) * r, center + cos(a) * 1.65 * r, -3.83 * cos(b)]
  }
  const colors = [cyan, sail, cyan, sail, navy, sail, '#d54a48', sail, cyan, sail]
  for (let j = 0; j < 20; j++) {
    const start = j / 20
    for (let i = 0; i < 28; i++) {
      const v = i / 28,
        w = (i + 1) / 28
      for (let n = 0; n < 4; n++) {
        const lo = start + n / 80,
          hi = lo + 1 / 80
        const ink =
          i < 2 || i >= 26
            ? copper
            : i < 4 || i >= 24
              ? navy
              : i === 5 || i === 22
                ? gold
                : colors[j % 10]
        panel(p, ink, [surface(lo, v), surface(lo, w), surface(hi, w), surface(hi, v)])
      }
    }
    const pts = Array.from({ length: 23 }, (_, i) => surface(start, i / 22, 0.011))
    sweep(p, gold, pts, 0.017, 4)
  }
  for (const v of [0.21, 0.24, 0.5, 0.76, 0.79])
    sweep(
      p,
      v === 0.5 ? gold : '#8b5c42',
      Array.from({ length: 33 }, (_, j) => surface(j / 32, v, 0.017)),
      v === 0.5 ? 0.041 : 0.022,
      6
    )
  for (const s of [-1, 1]) {
    const emblem = group(p, s * 1.899, center, 0)
    emblem.rotation.y = (s * pi) / 2
    ring(emblem, navy, 0, 0, -0.072, 0.701, 0.092, 36)
    ring(emblem, gold, 0, 0, -0.023, 0.671, 0.04, 36)
    ring(emblem, gold, 0, 0, -0.027, 0.51, 0.017, 32)
    for (let i = 0; i < 8; i++) {
      const q = group(emblem)
      q.rotation.z = (tau * i) / 8
      panel(q, i % 2 ? gold : navy, [
        [0, 0, 0],
        [0.12, 0.352, -0.01],
        [0, i % 2 ? 0.636 : 1.044, -0.04],
        [-0.12, 0.352, -0.01],
      ])
    }
    ball(emblem, gold, 0, 0, 0.02, 0.269, 0.269, 0.12)
    rock(emblem, cyan, 0, 0, 0.154, 0.114, 0.22, 0.094)
    const cap = group(p, 0, center, 3.79 * s)
    cap.rotation.x = (pi / 2) * s
    tube(cap, navy, 0, 0, 0, 0.191, 0.58, 0.341, 12)
    tube(cap, gold, 0, 0.207, 0, 0.045, 0.241, 0.201, 12)
    rock(cap, cyan, 0, 0.31, 0, 0.066, 0.19, 0.067)
    // Two stabilisers and a dorsal fin.
    const wing = [
      [s * 0.47, center, 1.59],
      [s * 1.43, center - 0.014, 2.016],
      [s * 2.37, center - 0.14, 3.67],
      [s * 0.22, center, 3.41],
    ]
    panel(p, red, wing)
    for (let k = 0; k < 4; k++) pole(p, gold, wing[k], wing[(k + 1) % 4], 0.035)
  }
  const fin = [
    [0, center + 1.14, 2.2],
    [0, center + 2.06, 2.91],
    [0, center + 2.14, 3.8],
    [0, center + 0.148, 3.12],
  ]
  panel(p, navy, fin)
  for (let k = 0; k < 4; k++) pole(p, gold, fin[k], fin[(k + 1) % 4], 0.038)
}
function hull(p) {
  function curve(t, level, side) {
    const r = Math.pow(Math.max(0.0001, sin(t * pi)), 0.64)
    const z = t * 5.77 - 2.884
    return [
      side * 1.056 * r * (0.38 + 0.62 * level),
      -0.992 * (1 - level) * r + 0.135 * (1 - r) - 0.136,
      z,
    ]
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 18; j++) {
      const a = j / 18,
        b = (j + 1) / 18
      for (let k = 0; k < 6; k++) {
        const lo = k / 6,
          hi = (k + 1) / 6
        panel(p, [navy, cyan, copper, mahogany, timber, mahogany][k], [
          curve(a, lo, s),
          curve(b, lo, s),
          curve(b, hi, s),
          curve(a, hi, s),
        ])
      }
      if (s === 1) panel(p, mahogany, [curve(a, 0, s), curve(b, 0, s), curve(b, 0, -s), curve(a, 0, -s)])
    }
    const line = (level, offset) =>
      Array.from({ length: 17 }, (_, i) => {
        const v = curve(i / 16, level, s)
        v[1] += offset
        return v
      })
    sweep(p, gold, line(0.518, 0), 0.04)
    sweep(p, gold, line(1, 0.077), 0.063)
    const rail = line(1, 0.664)
    sweep(p, mahogany, rail, 0.061)
    for (let j = 0; j <= 16; j += 2) {
      const a = curve(j / 16, 1, s),
        b = rail[j]
      pole(p, timber, a, b, 0.046)
      ball(p, gold, ...b, 0.064, 0.078, 0.064, 8)
      if (j > 0 && j < 16)
        rock(p, gold, s * Math.abs(a[0]) * 0.91, a[1] - 0.293, a[2], 0.054, 0.129, 0.071)
    }
    for (const side of [-1, 1]) {
      const start = [s * 0.805, 0.11, side * 1.71],
        end = [s * 1.19, 3.543, side * 1.849]
      pole(p, mahogany, start, end, 0.057, 0.027)
      for (const offset of [-1, 1]) {
        pole(
          p,
          copper,
          [s * 1.014, 0.51, side * 1.288],
          [s * 1.575, 4.71, side * (1.617 + offset * 0.547)],
          0.022
        )
      }
      const lamp = group(p, s * 0.97, 0.896, side * 1.63)
      tube(lamp, '#fff1ad', 0, 0, 0, 0.134, 0.102, 0.24, 8)
      tube(lamp, gold, 0, 0.158, 0, 0.034, 0.175, 0.099, 8)
      tube(lamp, navy, 0, -0.149, 0, 0.14, 0.101, 0.054, 8)
    }
    for (let j = 0; j < 4; j++) {
      const z = -1.1 + j * 0.6
      const wing = [
        [s * 0.879, -0.4, z],
        [s * (1.719 - 0.138 * j), -0.26, z - 0.16],
        [s * (3.1 - j * 0.3), -0.048, z + 0.81],
        [s * 1.069, -0.44, z + 0.82],
      ]
      panel(p, j % 2 ? cyan : sail, wing)
      for (let k = 0; k < 4; k++) pole(p, gold, wing[k], wing[(k + 1) % 4], 0.016)
    }
  }
  for (let j = 0; j < 25; j++) {
    const v = (j + 0.5) / 25,
      x = curve(v, 1, 1)[0]
    box(p, j % 2 ? '#ae734b' : timber, 0, -0.083, (v - 0.5) * 5.72, 2 * x, 0.161, 0.225)
  }
  const bow = group(p, 0, 0.21, -2.741)
  ring(bow, gold, 0, 0.422, 0, 0.411, 0.049, 36)
  rock(bow, cyan, 0, 0.41, -0.074, 0.183, 0.47, 0.129)
  rock(bow, gold, 0, 0.41, -0.15, 0.086, 0.254, 0.067)
  box(p, mahogany, 0, 0.219, -1.69, 0.95, 0.421, 0.344)
  ring(p, copper, 0, 0.551, -1.519, 0.266, 0.034, 24)
  for (let i = 0; i < 3; i++) {
    const a = (pi * i) / 3
    pole(
      p,
      copper,
      [-0.378 * sin(a), 0.551 - 0.378 * cos(a), -1.52],
      [0.378 * sin(a), 0.551 + 0.378 * cos(a), -1.52],
      0.026
    )
  }
}
export function airship(scene) {
  const root = group(scene),
    body = group(root)
  envelope(body)
  hull(body)
  for (const s of [-1, 1]) {
    const p = group(body, s * 0.926, -0.073, 1.996)
    p.rotation.x = pi / 2
    tube(p, copper, 0, 0, 0, 0.265, 0.326, 0.539, 12)
    tube(p, navy, 0, 0.223, 0, 0.279, 0.293, 0.169, 12)
    ring(body, gold, s * 0.926, -0.073, 2.431, 0.632, 0.044, 31)
  }
  finishVillage(body)
  const props = []
  for (const s of [-1, 1]) {
    const rotor = group(root, 0.926 * s, -0.073, 2.453)
    ball(rotor, cyan, 0, 0, 0.03, 0.139)
    for (let j = 0; j < 3; j++) {
      const arm = group(rotor)
      arm.rotation.z = (j * tau) / 3
      ball(arm, sail, 0, 0.331, 0, 0.081, 0.274, 0.052, 12).rotation.y = 0.54
      ball(arm, red, 0, 0.52, 0.002, 0.065, 0.053, 0.051, 9)
    }
    bake(rotor)
    props.push(rotor)
  }
  const shine = glow(root, 0x63fffa, 0, 0.64, -2.96, 1.94)
  return {
    root,
    animate(t, running) {
      for (const r of props) r.rotation.z = t * (running ? 13 : 2.6)
      shine.material.opacity = running ? 0.77 : 0.38
    },
  }
}
