// Coordinates are metres on the ground plane. The path bends round two opposite inlets.
export const throne = [90, -126]
export const terrace = [-111, 90],
  radius = 4.4,
  deck = 38.18
const far = Math.hypot(terrace[0] - throne[0], terrace[1] - throne[1])
// Stand one character radius inside the outermost edge, on the ray from the throne.
export const cape = terrace.map((v, i) => v + ((v - throne[i]) * (radius - 0.32)) / far)
export const openingView = { yaw: -0.61, pitch: 0.231, zoom: 5.85 }
export const route = [
  cape,
  [-111, 80],
  [-115, 64],
  [-111, 46],
  [-114, 28],
  [-110, 7],
  [-109, -6],
  [-102, -12],
  [-96, -8],
  [-90, 3],
  [-78, 13],
  [-63, 17],
  [-47, 15],
  [-32, 19],
  [-17, 24],
  [-6, 30],
  [5, 34],
  [16, 39],
  [25, 42],
  [39, 48],
  [54, 49],
  [67, 49],
  [78, 53],
  [90, 53],
  [90, 28],
  [90, -18],
  [90, -38],
  [90, -89],
  [96, -95],
  [96, -104],
  [90, -106],
  throne,
]
export const passes = [7, 20]
export const gateNames = ['潮風の峠', '南の渡り道']
export const passageOpen = (state) => state.passage >= passes.length
export const entering = (state) => state.chapter === 1 && !passageOpen(state)
export const resumeAt = (state) => (state.passage ? route[passes[state.passage - 1]] : cape)

const segments = route.slice(1).map(([u, v], i) => {
  const [x, z] = route[i],
    a = u - x,
    b = v - z
  return {
    x,
    z,
    a,
    b,
    n: a * a + b * b,
    l: Math.min(x, u) - 6,
    r: Math.max(x, u) + 6,
    t: Math.min(z, v) - 6,
    d: Math.max(z, v) + 6,
  }
})
// Blend the roadbed into the terrain at its edges. Avoid grading the central bell sites.
const level = [
  38, 36, 29, 23, 18, 13, 11.5, 11.5, 11.5, 11.8, 11.9, 7, 5.8, 5.8, 5.9, 9, 12, 11, 10.6, 8.1, 4.6, 8.6,
  13.7, 16.1,
]
export function roadbed(x, z, base) {
  if ((x > -45 && x < 32) || z < -19 || x > 89) return base
  let best = 30,
    grade = base
  for (let i = x < 0 ? 0 : 17; i < (x < 0 ? 13 : 23); i++) {
    const s = segments[i]
    if (x < s.l || x > s.r || z < s.t || z > s.d) continue
    const u = x - s.x,
      v = z - s.z,
      t = Math.max(0, Math.min(1, (s.a * u + s.b * v) / s.n))
    const d = (u - t * s.a) ** 2 + (v - t * s.b) ** 2
    if (d >= best) continue
    best = d
    grade = level[i] + (level[i + 1] - level[i]) * t
  }
  if (best >= 30) return base
  const w = 1 - smooth((Math.sqrt(best) - 1.55) / 3.84)
  const join = x < 0 ? smooth((-45 - x) / 8) : smooth((x - 32) / 7) * smooth((89 - x) / 10)
  return base + (grade - base) * w * join
}
function distance2(x, z, s) {
  const u = x - s.x,
    v = z - s.z,
    t = Math.max(0, Math.min(1, (s.a * u + s.b * v) / s.n))
  return (u - t * s.a) ** 2 + (v - t * s.b) ** 2
}
export function pathDistance(x, z) {
  let d = 36
  for (let i = 0; i < 23; i++) {
    const s = segments[i]
    if (x < s.l || x > s.r || z < s.t || z > s.d) continue
    d = Math.min(d, distance2(x, z, s))
  }
  return Math.sqrt(d)
}
// Select a point ahead on the nearest stretch, even after exploring off the road.
export function nextTurn(pos, stage) {
  const end = passes[stage] ?? 23
  let current = stage === 0 ? 0 : passes[stage - 1],
    best = Infinity
  for (let i = current; i < end; i++) {
    const ds = distance2(pos.x, pos.z, segments[i])
    if (ds <= best) {
      best = ds
      current = i
    }
  }
  let target = current + 1
  const [x, z] = route[target]
  if (target < end && Math.hypot(pos.x - x, pos.z - z) < 3.3) target++
  return target
}
const smooth = (x) => {
  const t = Math.max(0, Math.min(1, x))
  return t * t * (3 - 2 * t)
}

export function headland(x, z, mainland) {
  // The tidal cleft opens southward. Only its northern saddle is above sea level.
  const centre = -112 + 1.9 * Math.sin(z * 0.147)
  const spine = 1 - smooth((Math.abs(x - centre) - 6.5) / 6)
  const tip = 1 - smooth((z - 93) / 8)
  const cliff =
    10.8 + 27 * smooth((z + 6) / 95) + 0.64 * Math.sin(z * 0.21) + 0.32 * Math.cos(x * 0.52 - z * 0.17)
  const capeHeight = -6 + (cliff + 6) * spine * tip * smooth((z + 22) / 14)
  const coast = -96 + 3 * Math.sin(z * 0.125)
  const cleft = smooth((z + 11) / 15) * (1 - smooth((x - coast) / 8))
  const shore = mainland - (mainland + 6) * cleft
  const saddle = Math.min(11.3, 13.3 - ((z + 12) / 3.3) ** 2) - 2 * Math.max(0, x + 92, -110 - x)
  const h = roadbed(x, z, Math.max(shore, capeHeight, z < 4 ? Math.max(-6, saddle) : -6))
  const lip = smooth((x + 109) / 5) * smooth((z - 62) / 14)
  const approach = smooth((Math.hypot(x - terrace[0], z - terrace[1]) - radius) / 5.7)
  const top = 38 + (h - 38 - lip * 22) * approach
  // The last walkable edge is a sheer drop into the open sea just behind the traveller.
  return Math.max(
    -6,
    top - (top + 6) * smooth((Math.hypot(x - throne[0], z - throne[1]) - far - 1.45) / 1.34)
  )
}
