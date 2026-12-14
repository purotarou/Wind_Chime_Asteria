import { sin, cos, tau, pi, rock, group, pole, tube, box, ring, panel } from './art.js'
const blue = '#243c64',
  gold = '#ffcd64',
  brass = '#d19c51',
  wall = '#fff0ca'
function solstice(g) {
  const sun = group(g)
  sun.rotation.z = -0.187
  for (const s of [-1, 1]) {
    const p = group(sun)
    p.rotation.z = 0.53 * s
    pole(p, wall, [0, 0.298, 0], [0, 1.244, 0], 0.092, 0.05)
  }
  for (const r of [0.497, 0.622, 0.696]) {
    const q = ring(sun, r === 0.622 ? wall : gold, 0, 1.41, 0, r, r === 0.622 ? 0.059 : 0.019, 36)
    q.rotation.y = r === 0.497 ? 0.66 : -0.122
  }
  for (let i = 0; i < 8; i++) {
    const q = group(sun, 0, 1.41, 0)
    q.rotation.z = (i * tau) / 8
    rock(q, i % 2 === 0 ? gold : wall, 0, 0.683, 0, 0.061, i % 2 ? 0.111 : 0.215, 0.068)
  }
  rock(sun, '#fff1ad', 0, 1.403, 0, 0.106, 0.279, 0.112)
}
function silkOak(isle, offset, crown) {
  const tree = group(isle, offset, 0.211, -0.291)
  const s = Math.sign(offset)
  pole(tree, '#684550', [0, 0, 0], [0.136 * s, 0.417, 0], 0.077, 0.043, 6)
  pole(tree, '#684550', [0.136 * s, 0.417, 0], [0.242 * s, 0.823, -0.023], 0.047, 0.029, 6)
  const shades = crown ? ['#d46890', '#fba4bd', '#ffbaca'] : ['#507e58', '#77aa48', '#becf50']
  for (let j = 0; j < 5; j++) {
    const a = j * 2.405
    const x = 0.267 * s + 0.298 * sin(a),
      z = 0.346 * cos(a),
      y = 0.681 + j * 0.061
    pole(tree, '#684550', [0.11 * s, 0.32, 0], [x, y, z], 0.043, 0.013, 5)
    rock(tree, shades[0], x, y - 0.043, z, 0.311, 0.149, 0.303)
    rock(tree, shades[1], x + 0.071, y + 0.076, z, 0.341, 0.165, 0.306)
    rock(tree, shades[2], x - 0.023, y + 0.15, z - 0.024, 0.236, 0.097, 0.205)
  }
}

// Beyond the outer wind. The stone, growth and ornaments are different on
// each fragment, but the same broken aqueduct runs along their tops.
export function lostGarden(isle, index, spire, arch) {
  let seed = 53673 + index * 92413
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const reach = 0.941 + rand() * 0.456
  const mode = index % 5
  const rocks = ['#717e9a', '#818597', '#737999', '#768b98']
  rock(isle, '#717e9a', 0, -0.48, 0, 1.316 * reach, 0.706, 1.035, 1)
  rock(isle, '#8fb957', 0, 0.056, 0, 1.374 * reach, 0.211, 1.063, 1)
  for (let j = 0; j < 22; j++) {
    const a = (tau * j) / 22
    const u = sin(a),
      v = cos(a),
      d = 0.84 + 0.26 * rand(),
      h = 0.36 + 0.416 * rand() * (1 + 0.561 * cos(a * 3))
    const x = d * u * reach,
      z = d * v
    const dark = rocks[Math.floor(rand() * 4)]
    const face = rock(isle, dark, x, -h + 0.053, z, 0.183 + rand() * 0.35, h, 0.241 + rand() * 0.19)
    face.rotation.z = -u * (0.14 + rand() * 0.267)
    face.rotation.x = v * 0.284
    if (j % 3 !== 1) {
      const r = 0.19 + rand() * 0.278
      rock(isle, j % 2 ? '#5e984e' : '#96bc4f', x, 0.041, z, r, 0.106 + rand() * 0.104, r)
    }
    if (j % 2 === 0) {
      const dir = group(isle, x * 1.27, 0, z * 1.28)
      for (let f = 0; f < 3; f++) {
        const length = 0.12 + rand() * 0.643
        rock(
          dir,
          f ? '#437965' : '#649d64',
          0.053 * f,
          -length * 0.41,
          0,
          0.041 + rand() * 0.047,
          length * 0.65,
          0.067
        )
      }
    }
  }
  for (let j = 0; j < 9; j++) {
    const u = sin(j * 2.459),
      v = cos(j * 2.459),
      size = 0.38 + rand() * 0.21,
      h = 0.79 + rand() * 0.79
    tube(isle, rocks[j % 4], u * 0.45, -0.69 - h * 0.35, v * 0.45, size, size * 0.12, h, 5).rotation.z =
      -u * 0.245
  }
  const sign = index % 2 ? 1 : -1
  const stage = group(isle)
  stage.rotation.y = pi * 0.162 * sin(index)
  if (mode === 0 || mode === 3) {
    spire(
      stage,
      -sign * 0.163,
      0.147,
      0.023,
      0.314,
      mode === 3 ? 1.59 : 1.27,
      mode === 0 ? '#456898' : '#218396'
    )
    if (mode === 3) spire(stage, 0.618, 0.09, -0.136, 0.146, 0.873)
  } else if (mode === 1) solstice(stage)
  else {
    const gateway = group(stage)
    gateway.rotation.z = index % 4 === 2 ? 0.136 : 0
    arch(gateway, 0, 0.169, 0, mode === 2 ? 0.278 : 0.216)
    if (mode === 2) {
      pole(stage, brass, [0, 1.22, 0], [0.088, 1.666, 0], 0.014)
      rock(stage, gold, 0, 1.099, 0, 0.111, 0.218, 0.096)
    }
  }
  if (index % 3 !== 2) silkOak(stage, -0.86 * reach, index % 4 === 0 || index % 3 === 0)
  if (mode === 4 || index % 3 === 2) silkOak(stage, 0.875 * reach, false)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.61
    const a = 0.139 + rand() * 0.428
    tube(stage, wall, x, 0.176 + a * 0.5, 0.726, 0.069, 0.082, a, 8)
    tube(stage, brass, x, 0.176 + a, 0.726, 0.104, 0.082, 0.054, 8)
    if (i % 2 === 0) {
      const b = 0.172 + rand() * 0.276
      box(stage, blue, x, 0.176 + a - 0.5 * b, 0.814, 0.111, b, 0.021)
      panel(stage, '#218396', [
        [x - 0.056, 0.176 + a - b, 0.818],
        [x, 0.061 + a - b, 0.819],
        [x + 0.056, 0.176 + a - b, 0.818],
      ])
    }
  }
  // Fragments torn from the lower face catch the light under the island.
  for (let j = 0; j < 5; j++) {
    const x = rand() * 2.7 - 1.35,
      y = -0.78 - 1.63 * rand(),
      z = rand() * 1.9 - 0.95
    rock(isle, j % 2 ? '#59b6ba' : '#7bb6d8', x, y, z, 0.036, 0.142 + rand() * 0.187, 0.058)
  }
}
