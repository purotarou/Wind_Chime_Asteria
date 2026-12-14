import { T, pi, tau, sin, cos, group, panel, ring, ball, rock, sweep, tube } from './art.js'
import { finish } from './tailor.js'
const gold = '#ffc968',
  foil = '#fff1b1',
  azure = '#17bdbb',
  teal = '#147e92',
  ink = '#232447',
  silk = '#fff6de'
function kite(p, c, x, y, z, w, h) {
  panel(p, c, [
    [x, y + h, z],
    [x - w, y, z],
    [x, y - h, z],
    [x + w, y, z],
  ])
}
// A compass rose cut in relief. The same four-point star is in the traveller's
// irises, her cloak pins, the sails, the wind dial and the night sky.
export function compass(p, x, y, z, r, side = 1) {
  const q = group(p, x, y, z)
  q.rotation.y = side === 1 ? 0 : pi
  ring(q, foil, 0, 0, 0, r, 0.0046, 28)
  ring(q, gold, 0, 0, 0.001, r * 0.81, 0.0027, 24)
  for (let i = 0; i < 4; i++) {
    const point = group(q)
    point.rotation.z = i * pi * 0.5
    rock(point, gold, 0, r * 1.04, 0, 0.011, i % 2 ? r * 0.53 : r * 0.72, 0.009)
    rock(point, foil, 0, r, 0.005, 0.006, r * 0.39, 0.007)
  }
  rock(q, teal, 0, 0, 0.006, r * 0.51, r * 0.82, 0.017)
  rock(q, azure, 0, 0, 0.012, r * 0.41, r * 0.6, 0.015)
  rock(q, foil, -0.007, 0.009, 0.024, 0.006, 0.013, 0.004)
}
export function jacket(p) {
  compass(p, 0, 0.452, 0.188, 0.046)
  compass(p, 0, 0.446, -0.247, 0.049, -1)
  compass(p, 0, 0.095, 0.152, 0.037)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      sweep(
        p,
        j ? foil : gold,
        [
          [s * 0.022, 0.485 + 0.015 * j, 0.164],
          [s * 0.09, 0.486 + 0.014 * j, 0.143],
          [s * 0.152, 0.506 + 0.014 * j, 0.112],
          [s * 0.19, 0.529 + 0.01 * j, 0.048],
        ],
        j ? 0.002 : 0.004
      )
    }
    // Scalloped wings laid along the lapel seam.
    for (let i = 0; i < 3; i++) {
      const v = s * (0.051 + 0.023 * i),
        h = 0.332 + i * 0.028,
        z = 0.166 - 0.014 * i
      const q = group(p, v, h, z)
      q.rotation.y = s * (0.29 + 0.12 * i)
      q.rotation.z = -s * 0.21
      kite(q, i === 1 ? foil : silk, 0, 0, 0.003, 0.009, 0.028)
      rock(q, gold, 0, 0, 0.007, 0.005, 0.013, 0.004)
    }
    const cord = [
      [s * 0.045, 0.295, 0.158],
      [s * 0.056, 0.236, 0.117],
      [s * 0.088, 0.171, 0.087],
      [s * 0.116, 0.136, 0.057],
    ]
    sweep(p, foil, cord, 0.0034)
    sweep(
      p,
      teal,
      [
        [s * 0.055, 0.296, 0.155],
        [s * 0.068, 0.238, 0.111],
        [s * 0.098, 0.177, 0.082],
      ],
      0.004
    )
    for (let j = 0; j < 3; j++) {
      const y = 0.106,
        x = s * (0.066 + j * 0.026)
      ball(p, gold, x, y, 0.125 - 0.013 * j, 0.007, 0.007, 0.007, 8)
    }
    // Belt chain and a small moon charm.
    if (s < 0) {
      const chain = []
      for (let i = 0; i < 13; i++) {
        const u = i / 12,
          a = 0.15 + u * 1.47
        const pt = [-0.229 * sin(a), 0.074 - 0.113 * sin(pi * u), 0.207 * cos(a)]
        chain.push(pt)
        ball(p, i % 3 ? gold : foil, ...pt, 0.006, 0.009, 0.006, 7)
      }
      sweep(p, gold, chain, 0.0029, 4)
      ring(p, gold, -0.177, -0.067, 0.143, 0.029, 0.003, 21)
      rock(p, azure, -0.177, -0.067, 0.146, 0.012, 0.028, 0.009)
    }
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.354 - i * 0.051
    const z = [0.168, 0.156, 0.128, 0.114][i]
    rock(p, i === 0 ? azure : gold, 0, y, z, i === 0 ? 0.015 : 0.008, i === 0 ? 0.025 : 0.012, 0.009)
  }
}
export function cuffs(upper, fore, s) {
  const cap = group(upper, s * 0.082, -0.064, 0)
  cap.rotation.y = (s * pi) / 2
  ring(cap, gold, 0, 0, 0.007, 0.04, 0.005, 24)
  for (let j = 0; j < 5; j++) {
    const p = group(cap)
    p.rotation.z = (j * tau) / 5
    rock(p, foil, 0, 0.039, 0.009, 0.009, 0.024, 0.006)
  }
  rock(cap, gold, 0, 0, 0.021, 0.023, 0.044, 0.009)
  rock(cap, teal, 0, 0, 0.026, 0.017, 0.036, 0.008)
  for (const d of [-1, 1]) {
    sweep(
      upper,
      teal,
      [
        [s * 0.025, 0.027, d * 0.04],
        [s * 0.049, -0.046, d * 0.078],
        [s * 0.052, -0.098, d * 0.079],
        [s * 0.031, -0.15, d * 0.066],
      ],
      0.004
    )
    sweep(
      upper,
      gold,
      [
        [s * 0.014, 0.022, d * 0.048],
        [s * 0.033, -0.059, d * 0.089],
        [s * 0.032, -0.108, d * 0.091],
        [s * 0.017, -0.152, d * 0.068],
      ],
      0.0037
    )
  }
  for (let j = 0; j < 6; j++) {
    const q = group(fore)
    q.rotation.y = (j * pi) / 3
    sweep(
      q,
      gold,
      [
        [0, -0.04, 0.062],
        [-0.019, -0.086, 0.066],
        [0, -0.15, 0.094],
      ],
      0.003,
      4
    )
    sweep(
      q,
      teal,
      [
        [0, -0.08, 0.067],
        [0.021, -0.137, 0.084],
        [0, -0.164, 0.094],
      ],
      0.0036,
      4
    )
    rock(q, foil, 0, -0.207, 0.094, 0.009, 0.018, 0.006)
  }
  tube(fore, gold, 0, -0.05, 0, 0.06, 0.063, 0.007, 16)
}
export function overskirt(g) {
  const n = 16
  function point(a, t, d = 0) {
    const fold = 0.019 * cos(a * n) * t * t
    const radius = 0.154 + 0.176 * t ** 0.94 + fold + d
    return [sin(a) * radius, 0.065 - 0.335 * t + 0.018 * t * t * cos(a * n), cos(a) * radius * 0.86]
  }
  for (let i = 0; i < n; i++) {
    const start = (tau * i) / n
    const at = (u, t, d) => point(start + (u * tau) / n, t, d)
    const colors = i % 2 === 0 ? ['#2b3a63', '#344976', '#283864'] : ['#1e294d', '#263355', '#192443']
    const stops = [0, 0.31, 0.6, 0.67, 0.69, 0.765, 0.781, 0.902, 0.918, 1]
    for (let v = 0; v < stops.length - 1; v++) {
      const a = stops[v],
        b = stops[v + 1]
      for (let j = 0; j < 4; j++) {
        const u = j * 0.25,
          w = u + 0.25
        const col =
          v === 3 || v === 5
            ? gold
            : v === 4
              ? teal
              : v === 7
                ? foil
                : v === 8
                  ? silk
                  : colors[j === 0 ? 1 : j === 3 ? 2 : 0]
        panel(g, col, [at(u, a), at(w, a), at(w, b), at(u, b)])
      }
    }
    if (!(i % 2)) {
      for (const sign of [-1, 1]) {
        sweep(
          g,
          gold,
          [
            at(0.01 * sign, 0.01, 0.005),
            at(0.062 * sign, 0.3, 0.004),
            at(0.19 * sign, 0.555, 0.006),
            at(0.02 * sign, 0.68, 0.004),
          ],
          0.0032,
          4
        )
        sweep(
          g,
          foil,
          [at(sign * 0.24, 0.804, 0.004), at(sign * 0.102, 0.89, 0.005), at(0, 0.918, 0.004)],
          0.0029,
          4
        )
      }
      const q = group(g, ...at(0, 0.533, 0.006))
      q.rotation.y = start
      q.rotation.x = -0.44
      kite(q, gold, 0, 0, 0.006, 0.018, 0.038)
      kite(q, azure, 0, 0, 0.008, 0.011, 0.026)
      const h = group(g, ...at(0, 0.843, 0.006))
      h.rotation.y = start
      h.rotation.x = -0.44
      kite(h, gold, 0, 0, 0.009, 0.013, 0.021)
    }
  }
  const lining = tube(g, ink, 0, -0.099, 0, 0.142, 0.306, 0.343, 32)
  lining.scale.z = 0.84
  const obj = finish(g, false)
  const attr = obj.geometry.attributes.position
  const original = attr.array.slice(),
    weights = new Float32Array(attr.count * 3)
  for (let i = 0; i < attr.count; i++) {
    const x = attr.getX(i),
      y = attr.getY(i),
      z = attr.getZ(i)
    const k = Math.max(0, (0.06 - y) / 0.34)
    weights[i * 3] = k * k
    weights[i * 3 + 1] = Math.min(1, Math.abs(z) * 4.8)
    weights[i * 3 + 2] = Math.min(1, Math.abs(x) * 8)
  }
  attr.setUsage(T.DynamicDrawUsage)
  return (t, stride, hips, air) => {
    for (let k = 0; k < original.length; k += 3) {
      const x = original[k],
        z = original[k + 2]
      const u = weights[k],
        v = weights[k + 1],
        s = weights[k + 2]
      const rotation = x > 0 ? hips[1].hip.rotation.x : hips[0].hip.rotation.x
      const kick = Math.max(0, -Math.sign(z) * rotation - 0.23) * v * (0.95 + 0.16 * s)
      attr.array[k] = x * (1 + (0.072 * stride + 0.051 * air) * u)
      attr.array[k + 1] = original[k + 1] + u * (0.035 * kick + 0.008 * v * stride)
      attr.array[k + 2] =
        z +
        u *
          (Math.sign(z) * (0.186 * kick + 0.042 * stride * v + 0.013 * air) -
            0.012 * sin(t * 2.65 + x * 8))
    }
    attr.needsUpdate = true
  }
}
