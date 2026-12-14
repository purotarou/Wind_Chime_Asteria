import { T, R, tau, sin, cos, paint } from './art.js'

// Shapes share upward-biased normals. Even thin, backlit leaves keep a soft
// local colour on the shaded side of an island.
function patch() {
  const pos = [],
    colors = [],
    normals = [],
    index = []
  function vertex(x, y, z, pigment, nx = 0, ny = 1, nz = 0) {
    const i = pos.length / 3
    pos.push(x, y, z)
    colors.push(...pigment)
    normals.push(nx, ny, nz)
    return i
  }
  function triangle(...points) {
    index.push(...points)
  }
  function geometry() {
    const g = new T.BufferGeometry()
    for (const [name, list] of [
      ['position', pos],
      ['color', colors],
      ['normal', normals],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(list, 3))
    g.setIndex(index)
    return g
  }
  return { vertex, triangle, geometry }
}
export function bladeGeometry() {
  const { vertex, triangle, geometry } = patch()
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      dx = cos(a),
      dz = sin(a),
      x = dx * R(0, 0.46),
      z = dz * R(0, 0.46)
    const w = R(0.014, 0.038),
      h = R(0.44, 1.21)
    const point = (s, v, ink) => {
      const r = (0.08 + 0.032 * cos(i * 11)) * v * v + 0.018 * v
      const tilt = s * 0.16
      return vertex(
        x + dx * w * s - r * dz,
        v * h,
        z + dz * w * s + r * dx,
        ink,
        dx * tilt - dz * 0.22,
        0.96,
        dz * tilt + dx * 0.22
      )
    }
    const base = [0.2, 0.39, 0.33],
      light = [0.71, 0.88, 0.81],
      bright = [1.16, 1.09, 0.84]
    const k = point(-1, -0.22, base)
    point(1, -0.22, base)
    point(-0.65, 0.53, light)
    point(0.65, 0.53, light)
    point(0.04, 1, bright)
    triangle(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4)
  }
  return geometry()
}
export function flowerGeometry() {
  const { vertex, triangle, geometry } = patch()
  // A triangular stem, two small leaves, and individually cupped petals.
  for (let j = 0; j < 3; j++) {
    const a = (tau * j) / 3,
      x = 0.0065 * sin(a),
      z = 0.0065 * cos(a)
    const k = vertex(x, -0.038, z, [0.043, 0.19, 0.043])
    vertex(x * 0.72, 0.33, z * 0.72, [0.16, 0.43, 0.09])
    const l = (k + 2) % 6
    triangle(k, l, k + 1, k + 1, l, l + 1)
  }
  for (const s of [-1, 1]) {
    const y = 0.18 + s * 0.036
    const k = vertex(0, y, 0, [0.06, 0.22, 0.057])
    vertex(0.048 * s, y + 0.033, 0.017, [0.14, 0.39, 0.086])
    vertex(0.048 * s, y + 0.037, -0.019, [0.23, 0.47, 0.06])
    vertex(0.12 * s, y + 0.067, 0.012, [0.42, 0.62, 0.091])
    triangle(k, k + 1, k + 2, k + 1, k + 3, k + 2)
  }
  for (let j = 0; j < 7; j++) {
    const a = (tau * j) / 7,
      x = cos(a),
      z = sin(a),
      len = 1 + 0.07 * sin(a * 3),
      tilt = 0.007 * cos(a * 2) + 0.015 * x
    const point = (r, s, y, ink) => {
      const spread = r * 0.92
      return vertex(
        x * r * len - z * s,
        0.328 + y + tilt * r * 10,
        z * r * len + x * s,
        ink,
        -x * spread,
        0.945,
        -z * spread
      )
    }
    const core = [1, 0.58, 0.086],
      mid = [1, 0.95, 0.77],
      edge = [1.09, 1.08, 1.11]
    const k = point(0.009, 0, 0, core)
    point(0.047, -0.025, 0.011, mid)
    point(0.043, 0, 0.006, mid)
    point(0.047, 0.025, 0.011, mid)
    point(0.085, -0.023, 0.027, edge)
    point(0.1, 0, 0.021, edge)
    point(0.085, 0.023, 0.027, edge)
    triangle(
      k,
      k + 2,
      k + 1,
      k,
      k + 3,
      k + 2,
      k + 1,
      k + 2,
      k + 4,
      k + 2,
      k + 5,
      k + 4,
      k + 2,
      k + 3,
      k + 5,
      k + 3,
      k + 6,
      k + 5
    )
  }
  const center = vertex(0, 0.355, 0, [1.65, 0.81, 0.027])
  for (let i = 0; i < 9; i++) {
    const a = (tau * i) / 9,
      k = vertex(0.029 * sin(a), 0.332, 0.029 * cos(a), [1.3, 0.36, 0.01])
    triangle(center, k, center + 1 + ((i + 1) % 9))
  }
  return geometry()
}
// Construct differently shaped outer sprays for cherry and bay leaves. Keep
// the middle densely layered and the silhouette lacy enough to let light pass.
export function foliageTexture(cherry) {
  let seed = cherry ? 7161 : 2331
  const f = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  return paint(512, (ctx) => {
    for (let i = 0; i < (cherry ? 710 : 1120); i++) {
      const a = i * 2.39996323 + 0.21 * sin(i)
      const r = Math.sqrt(f()) * (197 + 23 * sin(a * 7 + 0.54) + 12 * sin(a * 13))
      const x = 256 + cos(a) * r,
        y = 256 + sin(a) * r
      const scale = 0.42 + 0.65 * f()
      const hue = f() - 0.0017 * (y - 256)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(a + 0.8 * sin(i))
      ctx.scale(scale, scale)
      ctx.fillStyle = hue > 0.71 ? '#ffffff' : hue > 0.34 ? '#ededed' : '#d4d2d9'
      if (cherry) {
        for (let k = 0; k < 5; k++) {
          ctx.rotate(tau / 5)
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.bezierCurveTo(5, -11, 14, -9, 16, -3)
          ctx.lineTo(13, -1)
          ctx.lineTo(17, 1)
          ctx.bezierCurveTo(14, 9, 6, 8, 0, 0)
          ctx.fill()
        }
        ctx.fillStyle = '#eebeb8'
        ctx.beginPath()
        ctx.arc(0, 0, 2.21, 0, tau)
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.moveTo(-16, 0)
        ctx.quadraticCurveTo(-2, -15, 20, 1)
        ctx.quadraticCurveTo(6, 12, -16, 0)
        ctx.fill()
        ctx.fillStyle = '#80858a37'
        ctx.beginPath()
        ctx.moveTo(-16, 0)
        ctx.quadraticCurveTo(4, 11, 20, 1)
        ctx.lineTo(-16, 0)
        ctx.fill()
      }
      ctx.restore()
    }
  })
}
