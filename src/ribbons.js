import { T, V, C, pi, sin, mesh, group, rock, pole, ring, sweep, panel } from './art.js'
import { finish } from './tailor.js'
const sun = '#ffcc65',
  bone = '#fff5dc',
  navy = '#14234e',
  blue = '#234975',
  teal = '#19abad',
  ice = '#80f9e9'
export function wing(parent, s) {
  const g = group(parent)
  g.scale.x = s
  const w = group(g),
    anchor = group(g, 2.07, 0.475, -0.58)
  const arc = [
    [0.02, 0.015, 0],
    [0.45, 0.315, -0.065],
    [0.84, 0.422, -0.134],
    [1.37, 0.53, -0.32],
    [1.72, 0.506, -0.423],
    [2.11, 0.46, -0.55],
  ]
  sweep(w, navy, arc, 0.041)
  sweep(
    w,
    sun,
    arc.map(([x, y, z]) => [x, y + 0.02, z - 0.03]),
    0.019
  )
  const point = (u, t, off = 0) => {
    const x = 0.06 + u * 1.98,
      taper = 1 - u
    return [
      x + 0.21 * t * sin(u * pi) - 0.037 * t,
      0.014 +
        0.48 * sin(u * 2.03) +
        0.036 * sin(u * 6) -
        (0.36 + 0.1 * sin(u * pi)) * t * (1.1 - u * 0.74) -
        0.035 * sin(t * pi) +
        off,
      -0.53 * u * u - 0.04 - (0.31 + 0.44 * sin(u * 2.87)) * t * (1 - u ** 4) + off,
    ]
  }
  for (let j = 0; j < 10; j++) {
    const a = j / 10,
      b = (j + 1) / 10,
      len = 0.97 + 0.13 * sin(j * 0.91)
    const end = point(b, len)
    end[1] -= 0.085
    end[2] -= 0.057
    const start = point(a, 0),
      edge = point(b, 0),
      mid = point(a, len * 0.74)
    panel(w, [blue, teal, blue, bone, teal][j % 5], [start, edge, end, mid])
    const outline = point(a, len * 0.74, -0.005)
    sweep(w, sun, [outline, end, edge], 0.012, 4)
    const tip = point(b, len * 0.8, -0.015),
      base = point(a, len * 0.61, -0.015)
    panel(w, navy, [outline, base, tip, end])
    pole(w, bone, base, tip, 0.008, 0.006)
    if (j % 2 === 1) rock(w, ice, ...point(b, len * 0.88, -0.025), 0.031, 0.045, 0.027)
  }
  for (let j = 0; j < 16; j++) {
    const a = j / 16,
      b = a + 1 / 16,
      c = (a + b) / 2
    panel(w, j % 2 ? bone : '#ffdd91', [
      point(a, 0, -0.052),
      point(b, 0, -0.052),
      point(c, 0.263, -0.052),
    ])
  }
  const med = group(w, 0.54, 0.165, -0.33)
  med.rotation.x = -0.74
  ring(med, sun, 0, 0, 0, 0.145, 0.018, 32)
  rock(med, navy, 0, 0, 0, 0.138, 0.186, 0.068)
  rock(med, ice, 0, 0, -0.066, 0.072, 0.134, 0.046)
  for (let j = 0; j < 3; j++) {
    const q = group(w, 1.88, 0.46, -0.48)
    q.rotation.y = j * 0.32
    pole(q, sun, [0, 0, 0], [0.32, 0.08 - j * 0.047, -0.1], 0.026, 0.001)
  }
  finish(w, false)
  g.userData.anchor = anchor
  return g
}
export function stream(scene, color = 0x93fff3, width = 0.057) {
  const N = 24,
    geo = new T.BufferGeometry(),
    xyz = new Float32Array(N * 6),
    age = new Float32Array(N * 2),
    idx = []
  for (let i = 0; i < N; i++) {
    age[i * 2] = age[i * 2 + 1] = 1 - i / (N - 1)
    if (i) {
      const a = i * 2
      idx.push(a - 2, a - 1, a, a, a - 1, a + 1)
    }
  }
  geo.setAttribute('position', new T.BufferAttribute(xyz, 3).setUsage(T.DynamicDrawUsage))
  geo.setAttribute('life', new T.BufferAttribute(age, 1))
  geo.setIndex(idx)
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    depthWrite: false,
    transparent: true,
    blending: T.AdditiveBlending,
    uniforms: { col: { value: C(color) } },
    vertexShader:
      'attribute float life;varying float v;void main(){v=life;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 col;varying float v;void main(){gl_FragColor=vec4(col,v*v*.84);
 #include <colorspace_fragment>
 }`,
  })
  const strip = mesh(scene, geo, mat)
  strip.castShadow = strip.receiveShadow = strip.frustumCulled = false
  const trail = Array.from({ length: N }, () => V())
  let live = false,
    acc = 0
  return (at, on, dt) => {
    strip.visible = on
    if (!on) {
      live = false
      return
    }
    if (!live || trail[0].distanceTo(at) > 3.3) {
      for (const p of trail) p.copy(at)
      live = true
    }
    acc += dt
    const count = Math.max(0, Math.min(N - 1, Math.floor(acc * 60)))
    if (count) {
      acc -= count / 60
      for (let i = N - 1; i >= count; i--) trail[i].copy(trail[i - count])
      for (let i = 0; i < count; i++) trail[i].copy(at).lerp(trail[count], i / count)
    } else trail[0].copy(at)
    for (let i = 0; i < N; i++) {
      const p = trail[i],
        w = width * age[i * 2]
      xyz.set([p.x, p.y + w, p.z, p.x, p.y - w, p.z], i * 6)
    }
    geo.attributes.position.needsUpdate = true
  }
}
