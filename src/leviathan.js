import { whalePosition } from './sequence.js'
import {
  T,
  V,
  C,
  pi,
  tau,
  sin,
  cos,
  group,
  bake,
  mesh,
  ball,
  panel,
  rock,
  pole,
  ring,
  sweep,
  glow,
} from './art.js'
import { stream } from './ribbons.js'

// A single continuous skin, including flukes, markings and the ribbons at the jaw.
// The artist's profile runs from the tail root to the tip of the snout.
const profile = [
  [-6, 0.15, 0.14, 0.08],
  [-5, 0.38, 0.31, 0.04],
  [-3.75, 0.53, 0.59, 0.015],
  [-2.6, 0.94, 0.86, 0],
  [-1.3, 1.47, 1.21, 0],
  [0, 1.82, 1.51, 0],
  [1.5, 1.97, 1.64, 0.008],
  [2.8, 1.86, 1.56, 0.061],
  [3.9, 1.54, 1.26, 0.04],
  [4.65, 1.08, 0.92, 0.019],
  [5.1, 0.56, 0.48, -0.006],
  [5.25, 0.01, 0.01, 0],
]
const navy = '#123174',
  deep = '#153d87',
  aqua = '#1dadaa',
  ice = '#a6fbff',
  gold = '#ffe68d',
  pearl = '#fff8e6'
function outline(z) {
  let i = 1
  while (i < profile.length - 1 && profile[i][0] < z) i++
  const a = profile[i - 1],
    b = profile[i],
    u = (z - a[0]) / (b[0] - a[0])
  return [1, 2, 3].map((j) => a[j] * (1 - u) + b[j] * u)
}
function skin(z, a, e = 0) {
  const [w, h, y] = outline(z)
  return [sin(a) * (w + e), cos(a) * (h + e) + y, z]
}
function whale(scene) {
  const g = group(scene),
    body = group(g),
    sides = 48
  const rows = profile.map((p) => p[0])
  const pos = [],
    colors = [],
    idx = []
  for (let i = 0; i < rows.length; i++) {
    const z = rows[i]
    for (let j = 0; j < sides; j++) {
      const a = (j * tau) / sides
      pos.push(...skin(z, a))
      const c = C('#123365').lerp(C('#2379b6'), Math.max(0, 1 - cos(a)))
      if (cos(a) < -0.16) c.lerp(C('#68e8e7'), 0.83)
      if (cos(a) < -0.28) c.copy(C('#d3f3fb'))
      colors.push(c.r, c.g, c.b)
      if (!i) continue
      const k = i * sides + j,
        l = i * sides + ((j + 1) % sides)
      idx.push(k - sides, k, l, l, l - sides, k - sides)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const textures = group(body)
  for (const s of [-1, 1]) {
    const side = s * 1.58
    sweep(
      textures,
      gold,
      rows.map((z) => skin(z, side + 0.14 * s, 0.006)),
      0.046
    )
    sweep(
      textures,
      ice,
      rows.map((z) => skin(z, side - 0.041 * s, 0.011)),
      0.022
    )
    for (let j = 0; j < 7; j++) {
      const a = side + s * (0.43 + j * 0.144)
      sweep(
        textures,
        '#7fcade',
        rows.slice(3).map((z) => skin(z, a, 0.009)),
        0.018
      )
    }
    const eye = skin(3.67, s * 1.48, 0.022)
    ball(textures, navy, ...eye, 0.141, 0.235, 0.336)
    ball(textures, gold, eye[0] + s * 0.078, eye[1], eye[2] + 0.043, 0.135, 0.163, 0.213)
    ball(textures, pearl, eye[0] + s * 0.167, eye[1] + 0.026, eye[2] + 0.05, 0.085, 0.096, 0.137)
    sweep(
      textures,
      gold,
      [
        [s * 1.43, 0.14, 4.25],
        [s * 1.88, 0.39, 3.28],
        [s * 2, 0.36, 2.73],
        [s * 2.25, 0.74, 1.56],
      ],
      0.054
    )
    for (let j = 0; j < 26; j++) {
      const z = -3.9 + j * 0.25,
        a = s * (1.05 + 0.29 * sin(j * 0.61))
      const p = skin(z, a, 0.025)
      rock(textures, j % 4 === 0 ? gold : ice, ...p, 0.054, j % 4 === 0 ? 0.196 : 0.074, 0.065)
      if (j % 4 === 0) rock(textures, pearl, ...p, 0.057, 0.049, 0.163)
    }
    for (let k = 0; k < 3; k++) {
      const start = [s * 1.52, -0.55, 0.83 - k * 0.47]
      const end = [s * (6.14 - k * 0.69), -0.36 - k * 0.13, -2.93 - k * 0.54]
      const left = [s * (3.58 - k * 0.51), -0.72, 0.18 - k * 0.97]
      const right = [s * (2.91 - k * 0.54), -0.47 - k * 0.15, -1.73 - k * 0.61]
      panel(textures, k === 0 ? deep : k === 1 ? aqua : ice, [start, left, end, right])
      sweep(textures, k === 0 ? gold : ice, [start, left, end], 0.046)
      pole(textures, pearl, end, right, 0.014, 0.035)
    }
    for (let k = 0; k < 2; k++) {
      const outer = [s * (3.42 - 0.38 * k), 0.34, -7.54 - 0.49 * k]
      const pts = [
        [0, 0, -5.12],
        [s * 1.85, 0.28, -5.85 - k * 0.42],
        outer,
        [s * 0.62, 0.17, -6.76 - k * 0.3],
        [0, 0, -5.84],
      ]
      panel(textures, k === 0 ? deep : aqua, pts)
      sweep(textures, k === 0 ? gold : ice, pts.slice(0, 3), 0.052)
    }
    for (let k = 0; k < 2; k++) {
      const pts = [
        [s * 1.4, -0.58, 3.81],
        [s * 2.09, -0.82, 2.64],
        [s * (2.75 + k * 0.46), -1.25, 0.41],
        [s * (2.91 + k * 0.52), -1.65, -2.33],
        [s * (2.36 + k * 0.63), -1.07, -4.44 - k * 1.21],
        [s * (1.7 + k * 0.7), -0.77, -7.44 - k * 1.4],
      ]
      sweep(textures, k === 0 ? gold : ice, pts, 0.029)
      rock(textures, pearl, ...pts.at(-1), 0.112, 0.154, 0.242)
    }
  }
  panel(textures, navy, [
    [0, 1.19, 0.39],
    [0, 2.42, -1.77],
    [0, 2.86, -3.38],
    [0, 1.06, -2.41],
    [0, 0.51, -3.76],
  ])
  sweep(
    textures,
    gold,
    [
      [0, 1.27, 0.45],
      [0, 2.38, -1.79],
      [0, 2.86, -3.38],
    ],
    0.055
  )
  const crown = group(textures, 0, 1.98, 2.16)
  ring(crown, gold, 0, 0, 0, 1.32, 0.033).rotation.x = pi / 2
  for (let j = 0; j < 12; j++)
    rock(crown, pearl, sin((j * pi) / 6) * 1.32, 0, cos((j * pi) / 6) * 1.32, 0.084, 0.185, 0.084)
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: 0x0d1944 })
  const wave = { value: 0 }
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.oceanTime = wave
    sh.vertexShader =
      'uniform float oceanTime;\n' +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 float t=oceanTime;
 float tail=1.-smoothstep(-8.,1.,position.z);
 float fins=smoothstep(1.55,6.4,abs(position.x));
 transformed.y+=tail*tail*1.54*sin(1.88*t+.43*position.z)+fins*1.32*cos(1.49*t+.23*abs(position.x));
 transformed.x+=tail*tail*.65*cos(t*1.4+.27*position.z);
 `
      )
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
 outgoingLight+=vec3(.025,.27,.44)*edge+diffuseColor.rgb*.48;
 #include <opaque_fragment>
 `
    )
  }
  bake(textures, mat).castShadow = false
  mesh(body, geo, mat).castShadow = false
  glow(g, 0x3af8ff, 0, 0, 1, 8).material.opacity = 0.29
  const trails = [stream(scene, 0xffeaa7, 0.071), stream(scene, 0x56fffb, 0.071)]
  return function (t, dt, show) {
    g.visible = show
    if (!show) {
      trails.forEach((f) => f(null, false, dt))
      return
    }
    wave.value = t
    g.position.copy(whalePosition(t))
    g.lookAt(whalePosition(t + 0.362))
    g.rotateZ(0.18 * sin(t * 0.69) - 0.13)
    g.scale.setScalar(1.22)
    trails.forEach((f, i) => {
      const s = i ? -1 : 1
      const at = V(s * 5.88, -0.36 + 1.32 * cos(1.49 * t + 1.4), -2.93)
      g.localToWorld(at)
      f(at, true, dt)
    })
  }
}
export { whale }
