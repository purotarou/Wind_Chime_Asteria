import { tablet } from './device.js'
import * as T from 'three'
export { T }
export const pi = Math.PI,
  tau = 2 * pi,
  sin = Math.sin,
  cos = Math.cos,
  V = (...a) => new T.Vector3(...a),
  C = (c) => new T.Color(c)
let seed = 99415
export const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296,
  R = (a, b) => a + (b - a) * rand(),
  pick = (a) => a[Math.floor(rand() * a.length)]
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}
const mats = new Map(),
  geos = new Map()
export function material(c) {
  if (c.isMaterial) return c
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.88, side: T.DoubleSide }))
  return mats.get(c)
}
export function mesh(p, g, c, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(g, material(c))
  m.position.set(x, y, z)
  p.add(m)
  m.castShadow = m.receiveShadow = true
  return m
}
export function shape(p, key, build, c, x, y, z, w = 1, h = 1, d = 1) {
  if (!geos.has(key)) geos.set(key, build())
  const m = mesh(p, geos.get(key), c, x, y, z)
  m.scale.set(w, h, d)
  return m
}
export const box = (p, c, x, y, z, w, h, d) =>
    shape(p, 'b', () => new T.BoxGeometry(), c, x, y, z, w, h, d),
  ball = (p, c, x, y, z, w, h = w, d = w, n = 20) =>
    shape(
      p,
      's' + n,
      () =>
        new T.SphereGeometry(
          1,
          tablet ? Math.max(6, Math.round(n * 0.58)) : n,
          Math.max(4, (n * (tablet ? 0.39 : 0.7)) | 0)
        ),
      c,
      x,
      y,
      z,
      w,
      h,
      d
    ),
  rock = (p, c, x, y, z, w, h, d, n = 0) =>
    shape(p, 'r' + n, () => new T.DodecahedronGeometry(1, n), c, x, y, z, w, h, d),
  tube = (p, c, x, y, z, r, s, h, n = 16) =>
    shape(
      p,
      'c' + [r, s, n],
      () => new T.CylinderGeometry(r, s, 1, tablet && n > 8 ? Math.max(8, Math.round(n * 0.62)) : n),
      c,
      x,
      y,
      z,
      1,
      h,
      1
    ),
  ring = (p, c, x, y, z, r, t, n = 56) =>
    shape(
      p,
      't' + [r, t, n],
      () => new T.TorusGeometry(r, t, tablet ? 4 : 7, tablet ? Math.max(12, Math.round(n * 0.5)) : n),
      c,
      x,
      y,
      z
    )
export function pole(p, c, a, b, r, s = r, n = 8) {
  const u = V(...a),
    v = V(...b),
    m = tube(p, c, ...u.clone().lerp(v, 0.5).toArray(), s, r, u.distanceTo(v), n)
  m.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize())
  return m
}
export function sweep(p, c, points, r, n = 6) {
  return mesh(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map((a) => V(...a))),
      points.length * (tablet ? 2 : 3),
      r,
      tablet ? Math.min(n, 4) : n
    ),
    c
  )
}
// Ring cross sections for clothing, hair and organic silhouettes.
export function loft(p, c, rows, n = 20) {
  const pos = [],
    idx = []
  rows.forEach(([x, y, z, w, d], j) => {
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n,
        k = j * n + i,
        l = j * n + ((i + 1) % n)
      pos.push(x + sin(a) * w, y, z + cos(a) * d)
      if (j) idx.push(k - n, l - n, k, k, l - n, l)
    }
  })
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return mesh(p, g, c)
}
export function panel(p, c, pts) {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3))
  const i = []
  for (let a = 2; a < pts.length; a++) i.push(0, a - 1, a)
  g.setIndex(i)
  g.computeVertexNormals()
  return mesh(p, g, c)
}
// Bake static assemblies into a single indexed buffer in local coordinates.
export function bake(p, mat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide })) {
  const pos = [],
    col = [],
    norm = [],
    idx = [],
    v = V(),
    nm = new T.Matrix3()
  p.updateWorldMatrix(true, true)
  const inv = p.matrixWorld.clone().invert()
  p.traverse((m) => {
    if (!m.isMesh) return
    const g = m.geometry,
      { position: a, normal: b } = g.attributes,
      c = m.material.color,
      off = pos.length / 3,
      mt = new T.Matrix4().multiplyMatrices(inv, m.matrixWorld)
    nm.getNormalMatrix(mt)
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(mt)
      pos.push(v.x, v.y, v.z)
      v.fromBufferAttribute(b, i).applyNormalMatrix(nm)
      norm.push(v.x, v.y, v.z)
      col.push(c.r, c.g, c.b)
    }
    for (let i = 0; i < (g.index?.count || a.count); i++) idx.push(off + (g.index ? g.index.getX(i) : i))
  })
  p.clear()
  const g = new T.BufferGeometry()
  for (const [k, a] of [
    ['position', pos],
    ['normal', norm],
    ['color', col],
  ])
    g.setAttribute(k, new T.Float32BufferAttribute(a, 3))
  g.setIndex(idx)
  return mesh(p, g, mat)
}
export function paint(size, draw) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = size
  draw(cv.getContext('2d'), size)
  const t = new T.CanvasTexture(cv)
  t.colorSpace = T.SRGBColorSpace
  return t
}
export const halo = paint(128, (ctx) => {
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [i, a] of [
    [0, 1],
    [0.14, 0.72],
    [0.4, 0.25],
    [1, 0],
  ])
    g.addColorStop(i, 'rgba(255,255,255,' + a + ')')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
})
export function glow(p, c, x, y, z, size) {
  const m = new T.Sprite(
    new T.SpriteMaterial({
      map: halo,
      color: c,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  p.add(m)
  m.position.set(x, y, z)
  m.scale.setScalar(size)
  return m
}
