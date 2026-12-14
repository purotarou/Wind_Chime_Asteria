import {
  T,
  group,
  tube,
  ring,
  ball,
  pole,
  sweep,
  bake,
  glow,
  paint,
  C,
  pi,
  tau,
  sin,
  cos,
  R,
  pick,
} from './art.js'

const W = '#fff2da',
  G = '#ffbe51',
  B = '#153c68',
  Q = '#48dfe6'
const P = (a, r, y) => [cos(a) * r, y, sin(a) * r]

export function fountain(parent) {
  // ---- static marble + gilding (one baked opaque mesh) ----
  const s = group(parent),
    f = (c, y, r, h, b = r, n = 48) => tube(s, c, 0, y, 0, r, b, h, n),
    rim = (c, y, r, t) => (ring(s, c, 0, y, 0, r, t, 64).rotation.x = pi / 2)
  f(W, 0.15, 4.5, 0.3)
  f(W, 0.45, 4.3, 0.3, 4.4)
  f(W, 0.8, 4.1, 0.4, 4.25)
  f(B, 1, 3.95, 0.1)
  rim(W, 1.1, 4.1, 0.2)
  rim(G, 1.32, 4.1, 0.06)
  f(W, 1.85, 0.8, 1.7, 1.1, 24)
  rim(G, 1.1, 1.1, 0.07)
  rim(G, 2.65, 0.85, 0.07)
  f(W, 2.9, 1.95, 0.4, 1.3, 40)
  f(B, 3.08, 1.85, 0.04)
  rim(W, 3.2, 1.95, 0.1)
  rim(G, 3.31, 1.95, 0.04)
  f(W, 3.75, 0.3, 1.3, 0.5, 16)
  ball(s, G, 0, 3.7, 0, 0.45, 0.3, 0.45)
  f(W, 4.55, 1.05, 0.3, 0.45, 32)
  f(B, 4.67, 0.95, 0.04, 0.95, 32)
  rim(G, 4.72, 1.05, 0.07)
  ball(s, G, 0, 4.75, 0, 0.16, 0.1, 0.16)
  for (let i = 0; i < 36; i++) tube(s, G, ...P((i * tau) / 36, 4.2, 0.8), 0.05, 0.05, 0.4, 5)
  for (let i = 0; i < 12; i++) tube(s, G, ...P((i * tau) / 12, 0.97, 1.85), 0.05, 0.05, 1.5, 5)
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8,
      b = a + pi / 8
    ball(s, G, ...P(a, 2, 3.3), 0.24, 0.18, 0.24)
    pole(s, G, P(a, 2, 3.3), P(a, 2.3, 3.26), 0.07, 0.1)
    sweep(s, G, [P(a, 1.95, 3.2), P(a, 1.8, 3.6), P(a, 1.9, 3.9)], 0.05)
    sweep(
      s,
      '#a1faff',
      Array.from({ length: 9 }, (_, j) => {
        const u = j / 8
        return P(a, 2.3 + 1.4 * u, 3.28 - 2.16 * u + 6.4 * u * (1 - u))
      }),
      0.025,
      5
    )
    tube(s, Q, ...P(b, 1.95, 3.5), 0, 0.12, 0.6, 5)
    tube(s, Q, ...P(b, 0.75, 4.95), 0, 0.1, 0.5, 5)
  }
  bake(s, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: T.DoubleSide }))

  // ---- dynamic: transparent, depthWrite false ----
  const d = group(parent),
    tx = paint(256, (c) => {
      const g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
      g.addColorStop(0, 'rgba(72,223,230,.95)')
      g.addColorStop(0.6, 'rgba(30,140,205,.85)')
      g.addColorStop(1, 'rgba(21,60,104,.9)')
      c.fillStyle = g
      c.fillRect(0, 0, 256, 256)
      c.strokeStyle = 'rgba(255,242,218,.55)'
      c.lineWidth = 3
      c.setLineDash([22, 14])
      for (let r = 24; r < 128; r += 20) {
        c.lineDashOffset = r * 3
        c.beginPath()
        c.arc(128, 128, r, 0, tau)
        c.stroke()
      }
    })
  tx.center.set(0.5, 0.5)
  const wm = new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }),
    wg = new T.CircleGeometry(1, 48).rotateX(-pi / 2)
  for (const [y, r] of [
    [1.11, 3.95],
    [3.14, 1.85],
    [4.72, 0.95],
  ]) {
    const m = new T.Mesh(wg, wm)
    m.position.y = y
    m.scale.setScalar(r)
    d.add(m)
  }
  const gy = new T.Mesh(
    new T.CylinderGeometry(0.08, 0.3, 1, 14, 1, true).translate(0, 0.5, 0),
    new T.MeshBasicMaterial({
      color: Q,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
    })
  )
  gy.position.y = 4.74
  d.add(gy)
  const g1 = glow(d, Q, 0, 6.3, 0, 1.4)
  glow(d, W, 0, 4.9, 0, 1.8)

  const N = 314,
    im = new T.InstancedMesh(
      new T.OctahedronGeometry(1),
      new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
      N
    ),
    o = new T.Object3D(),
    pal = [C(W), C(Q), C(G), C(Q)],
    sp = [],
    sq = []
  for (let i = 0; i < N; i++) {
    sp.push(R(-1, 1))
    sq.push(R(-1, 1))
    im.setColorAt(i, pick(pal))
  }
  im.frustumCulled = false
  d.add(im)

  return (t) => {
    let k = 0
    const put = (sc) => {
      o.scale.setScalar(sc)
      o.updateMatrix()
      im.setMatrixAt(k, o.matrix)
    }
    for (let j = 0; j < 8; j++) {
      const a = (j * tau) / 8,
        c = cos(a),
        n = sin(a)
      for (let i = 0; i < 28; i++, k++) {
        const u = (t * 0.45 + i / 28) % 1,
          r = 2.3 + 1.4 * u,
          l = sp[k] * 0.06 * (1 + 2 * u)
        o.position.set(c * r - n * l, 3.28 - 2.16 * u + 6.4 * u * (1 - u) + sq[k] * 0.04, n * r + c * l)
        put(0.05 * (0.7 + 0.5 * sin(t * 18 + k * 5.3)) * Math.min(1, (1 - u) * 10))
      }
    }
    for (let i = 0; i < 90; i++, k++) {
      const u = (t * 0.55 + i / 90) % 1,
        r = 0.6 * u * (sp[k] * 0.5 + 0.5),
        a = sq[k] * pi
      o.position.set(cos(a) * r, 4.76 + 7.4 * u * (1 - u), sin(a) * r)
      put(0.055 * (0.7 + 0.5 * sin(t * 16 + k * 3.1)))
    }
    im.instanceMatrix.needsUpdate = true
    const w = 1 + 0.1 * sin(t * 9)
    gy.scale.set(w, 1.5 + 0.25 * sin(t * 4), w)
    g1.scale.setScalar(1.3 + 0.2 * sin(t * 5))
    wm.opacity = 0.9 + 0.08 * sin(t * 2)
    tx.rotation = t * 0.12
  }
}
