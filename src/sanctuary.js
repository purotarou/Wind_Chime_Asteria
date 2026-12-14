import {
  T,
  C,
  pi,
  tau,
  sin,
  cos,
  group,
  rock,
  mesh,
  ball,
  box,
  tube,
  ring,
  pole,
  sweep,
  panel,
  glow,
} from './art.js'
import { docks, garden, harp } from './harbor.js'
import { finishVillage } from './glaze.js'
import { block } from './space.js'
import { clock } from './land.js'
import { dusk } from './skytime.js'
import { bladeGeometry, flowerGeometry } from './sprouts.js'
const gold = '#ffcd64',
  honey = '#d19c51',
  tile = '#218396',
  teal = '#29b8b6',
  stone = '#bcb7ac',
  shell = '#fff0ca',
  sky = '#acedef',
  deep = '#354067',
  plum = '#a93e55',
  wood = '#92543d'

function pier(g, site) {
  const { x, y, z, dir } = site
  const p = group(g, x, y, z)
  for (let i = -6; i <= 6; i++) {
    box(p, i % 2 ? '#915740' : '#ae734b', 0, -0.072, i * 0.328, 3.15, 0.152, 0.319)
    for (const s of [-1, 1]) ball(p, honey, s * 1.17, 0.001, i * 0.328, 0.032, 0.013, 0.032, 6)
  }
  for (const s of [-1, 1]) {
    box(p, wood, s * 1.13, -0.23, 0, 0.25, 0.286, 4.45)
    box(p, honey, s * 1.499, -0.13, 0, 0.078, 0.11, 4.22)
    for (let i = -1; i <= 1; i++) {
      const a = s * 1.447,
        b = i * 1.92
      block(x + a, z + b, 0.116, 1.08, y, 'post')
      const r = group(p, a, 0, b)
      tube(r, wood, 0, -0.35, 0, 0.103, 0.116, 2.63, 10)
      if (dir < 0) tube(r, wood, 0, -1.96, 0, 0.125, 0.164, 3.51, 10)
      tube(r, gold, 0, 0.848, 0, 0.146, 0.136, 0.11, 10)
      tube(r, deep, 0, 0.993, 0, 0.159, 0.137, 0.161, 10)
      for (const h of [0.25, 0.32, 0.39]) tube(r, shell, 0, h, 0, 0.122, 0.122, 0.058, 10)
      if (i === dir) {
        tube(r, '#fff1ad', 0, 1.26, 0, 0.188, 0.126, 0.4, 6)
        tube(r, deep, 0, 1.531, 0, 0.04, 0.226, 0.16, 6)
        tube(r, gold, 0, 1.475, 0, 0.223, 0.221, 0.034, 6)
        rock(r, gold, 0, 1.661, 0, 0.053, 0.112, 0.053)
        for (let j = 0; j < 6; j++) {
          const a = (tau * j) / 6
          pole(
            r,
            honey,
            [0.125 * sin(a), 1.04, 0.125 * cos(a)],
            [0.189 * sin(a), 1.481, 0.189 * cos(a)],
            0.015
          )
        }
      } else rock(r, gold, 0, 1.113, 0, 0.068, 0.114, 0.068)
      if (i === 1) continue
      sweep(
        p,
        shell,
        [
          [a, 0.88, b],
          [a, 0.641, b + 0.96],
          [a, 0.88, b + 1.92],
        ],
        0.031
      )
      sweep(
        p,
        honey,
        [
          [a, 0.41, b],
          [a, 0.291, b + 0.96],
          [a, 0.41, b + 1.92],
        ],
        0.024
      )
    }
    pole(p, wood, [s * 1.16, -1.42, -dir * 1.31], [s * 1.16, -0.258, dir * 1.83], 0.107)
  }
  const q = group(p, 0, 0.025, 0)
  for (const r of [0.67, 0.76]) ring(q, gold, 0, 0, 0, r, 0.023, 48).rotation.x = pi / 2
  for (let i = 0; i < 8; i++) {
    const s = group(q)
    s.rotation.y = (i * pi) / 4
    panel(s, i % 2 ? teal : gold, [
      [0, 0, 0.085],
      [0.076, 0, 0.414],
      [0, 0, i % 2 ? 0.57 : 0.844],
      [-0.076, 0, 0.414],
    ])
  }
}
function cascade(scene, x, y, z, w) {
  const geo = new T.PlaneGeometry(w, y + 0.4, 12, 24)
  const a = geo.attributes.position
  for (let i = 0; i < a.count; i++) {
    const v = 0.5 + a.getY(i) / (y + 0.4)
    a.setZ(i, Math.sqrt(1.002 - v) * 1.46 + sin(a.getX(i) * 7) * 0.075)
    a.setX(i, a.getX(i) * (1 + 0.44 * (1 - v)))
  }
  const shader = new T.ShaderMaterial({
    uniforms: { clock, dusk },
    side: T.DoubleSide,
    depthWrite: false,
    transparent: true,
    vertexShader: `varying vec2 coord;uniform float clock;
  void main(){coord=uv;vec3 p=position;p.z+=.093*sin(uv.y*19.+uv.x*8.+clock*4.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 coord;uniform float clock,dusk;
  void main(){
    float t=clock*.54;
    float x=coord.x+.007*sin(8.*clock+coord.y*19.);
    float v=coord.y;
    float streak=sin(x*96.+v*3.)*.21+sin(x*29.)*.24+.1*cos(x*213.+v*2.);
    float wave=smoothstep(.37,.92,sin(v*12.+t*8.+streak*8.));
    float foam=smoothstep(.66,1.,sin(v*35.+t*20.+streak*9.)*.57+sin(x*32.)*.46);
    float alpha=smoothstep(.04,.56,v)*smoothstep(.0,.14,min(x,1.-x));
    vec3 shade=mix(vec3(.07,.67,.89),vec3(1.),clamp(.28+streak+.28*wave+.71*foam,0.,1.));
    shade*=mix(vec3(1.),vec3(.28,.48,.84),dusk);
    gl_FragColor=vec4(shade,alpha*(.63+streak+.29*wave+.16*foam));
    #include <colorspace_fragment>
  }`,
  })
  const water = mesh(scene, geo, shader, x, y * 0.5 - 0.2, z)
  water.castShadow = water.receiveShadow = false
}
function rim(p) {
  for (let i = 0; i < 24; i++) {
    const a = (tau * i) / 24
    if (i === 0 || i === 1 || i === 23) continue
    const q = group(p)
    q.rotation.y = a
    const tall = i % 3 === 0
    const h = tall ? 2.91 + 0.56 * sin(i) : 0.79
    tube(q, stone, 0, 0.216, 8.06, 0.369, 0.41, 0.526, 8)
    tube(q, shell, 0, h * 0.5, 8.06, 0.195, 0.28, h, 8)
    for (const y of [0.46, h]) tube(q, honey, 0, y, 8.06, 0.297, 0.321, 0.096, 8)
    tube(q, shell, 0, h + 0.139, 8.06, 0.339, 0.276, 0.194, 8)
    if (tall) {
      tube(q, tile, 0, h + 0.326, 8.06, 0.254, 0.398, 0.201, 8)
      rock(q, gold, 0, h + 0.719, 8.06, 0.162, 0.426, 0.165)
      rock(q, teal, 0, h + 0.737, 7.987, 0.123, 0.284, 0.154)
    }
    block(garden.x + sin(a) * 8.06, garden.z + cos(a) * 8.06, 0.27, h + 0.32, garden.y, 'ruin')
    if (i < 22) {
      const b = tau / 24
      const x = sin(b) * 8.06,
        z = cos(b) * 8.06
      sweep(
        q,
        honey,
        [
          [0, 0.84, 8.06],
          [x * 0.5, 0.518, (8.06 + z) * 0.5],
          [x, 0.84, z],
        ],
        0.031
      )
      if (i % 3 === 0 && i < 20) {
        const chain = []
        for (let j = 0; j <= 12; j++) {
          const k = j / 12,
            angle = (k * pi) / 4
          const y = h + 0.08 - 0.81 * sin(k * pi) + (0.56 * sin(i + 3) + 2.91 - h) * k
          const px = sin(angle) * 8.06,
            pz = cos(angle) * 8.06
          chain.push([px, y, pz])
          if (j % 2) rock(q, j % 4 === 1 ? teal : gold, px, y - 0.151, pz, 0.061, 0.155, 0.061)
        }
        sweep(q, honey, chain, 0.024)
      }
    }
  }
}
function instrument(scene, p) {
  const arch = group(p, 0, 0, harp.z - garden.z)
  const strings = [],
    lights = []
  block(harp.x, harp.z, 1.17, 4.6, harp.y, 'instrument')
  for (const [r, y, c, h] of [
    [2.05, 0.028, stone, 0.09],
    [1.93, 0.079, gold, 0.032],
    [1.89, 0.111, shell, 0.058],
    [1.54, 0.162, honey, 0.097],
    [1.49, 0.226, deep, 0.061],
  ]) {
    tube(arch, c, 0, y, 0, r, r + 0.04, h, 32)
  }
  box(arch, deep, 0, 0.65, 0, 2.85, 0.79, 0.61)
  for (const y of [0.31, 0.43, 0.94, 1.044]) box(arch, gold, 0, y, 0, 3.02, 0.09, 0.71)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.31,
      h = 3.96 + 0.43 * cos(i * 0.76)
    const str = group(scene, harp.x + x, harp.y + 1.12, harp.z)
    const c = C(
      ['#ffbfae', '#ffd392', '#ffedac', '#b1ffb2', '#7fffe7', '#92ddff', '#c1aeff', '#fba1d8'][i]
    )
    const mat = new T.MeshBasicMaterial({ color: c })
    const cord = mesh(
      str,
      new T.CylinderGeometry(0.012, 0.012, h - 1.11, 8),
      mat,
      0,
      (h - 1.11) * 0.5,
      0
    )
    cord.castShadow = false
    rock(arch, gold, x, h - 0.062, 0, 0.078, 0.19, 0.078)
    rock(arch, gold, x, 1.04, 0, 0.07, 0.136, 0.072)
    const crystal = mesh(str, new T.OctahedronGeometry(0.101), mat, 0, 0.91 + i * 0.074, 0)
    crystal.scale.y = 1.94
    const halo = glow(str, c, 0, crystal.position.y, 0.022, 1.07)
    strings.push({ cord, crystal, halo, mat, c })
    lights.push(0)
  }
  for (const side of [-1, 1]) {
    const curve = [
      [side * 1.28, 0.45, 0],
      [side * 1.384, 1.2, 0],
      [side * 1.76, 2.4, 0],
      [side * 1.81, 3.48, 0],
      [side * 1.36, 4.4, 0],
      [side * 1.58, 5.31, 0],
    ]
    sweep(arch, gold, curve, 0.153, 12)
    sweep(
      arch,
      tile,
      curve.map(([x, y, z]) => [x + side * 0.03, y, z + 0.088]),
      0.089,
      8
    )
    sweep(
      arch,
      shell,
      curve.map(([x, y, z]) => [x + side * 0.1, y, z + 0.096]),
      0.031
    )
    for (let j = 0; j < 5; j++) {
      const x = side * (1.71 + 0.024 * j),
        y = 2.18 + 0.298 * j
      const tip = [x + side * (0.47 + j * 0.164), y + 0.72 + j * 0.143, -0.12]
      for (const f of [-1, 1])
        panel(arch, f > 0 ? shell : teal, [
          [x, y, 0],
          [x + side * (0.349 + j * 0.104), y + 0.29 + f * 0.188, -0.08],
          tip,
        ])
      pole(arch, gold, [x, y, 0.009], tip, 0.03, 0.009)
    }
    rock(arch, gold, 1.587 * side, 5.56, 0, 0.144, 0.429, 0.141)
    ring(arch, gold, side * 1.39, 4.44, 0, 0.414, 0.047, 32)
    ring(arch, teal, side * 1.39, 4.44, 0, 0.34, 0.032, 32)
    for (let i = 0; i < 5; i++)
      rock(arch, i % 2 ? gold : teal, side * (0.26 + 0.222 * i), 0.679, 0.324, 0.061, 0.184, 0.047)
  }
  const bar = Array.from({ length: 12 }, (_, i) => [
    (i - 5.5) * 0.31,
    4.01 + 0.43 * cos((i - 2) * 0.76),
    0,
  ])
  sweep(arch, gold, bar, 0.119, 9)
  sweep(
    arch,
    deep,
    bar.map(([x, y, z]) => [x, y + 0.042, z + 0.064]),
    0.064
  )
  for (const r of [0.56, 0.72]) ring(arch, honey, 0, 4.941, 0, r, 0.046, 46)
  rock(arch, gold, 0, 4.941, 0, 0.328, 0.691, 0.171)
  rock(arch, sky, 0, 4.941, 0.111, 0.241, 0.56, 0.191)
  const flare = glow(scene, 0x89ffee, harp.x, harp.y + 4.941, harp.z + 0.26, 2.34)
  return {
    strike(i) {
      lights[i] = 1
    },
    tick(t, dt) {
      flare.scale.setScalar(2.11 + 0.21 * sin(t * 3.6))
      strings.forEach(({ crystal, cord, halo, mat, c }, i) => {
        lights[i] = Math.max(0, lights[i] - dt * 1.61)
        const u = lights[i]
        halo.material.opacity = 0.49 + u * 0.49
        halo.scale.setScalar(0.88 + 0.15 * sin(t * 2 + i) + u * 2.78)
        crystal.rotation.y = t * 1.36 + i
        crystal.position.x = 0.092 * sin(t * 34) * u
        cord.scale.x = 1 + u * 4
        cord.rotation.z = sin(t * 34) * u * 0.039
        mat.color.copy(c).multiplyScalar(0.82 + u * 0.69)
      })
    },
  }
}
// Blue alpine flowers and ferns growing in the gaps between the flagstones.
function orchard(scene, p) {
  let seed = 45008
  const f = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const flowers = [],
    tufts = []
  for (let j = 0; j < 1600; j++) {
    const a = j * 2.4,
      r = 4.31 + f() * 4.17
    const x = r * cos(a),
      z = r * sin(a)
    if (((Math.abs(x) < 1.29 || Math.abs(z) < 1.12) && r < 7.85) || (z > 0 && Math.abs(x) < 1.52))
      continue
    if (f() > 0.87) continue
    const size = 0.69 + f() * 0.58
    tufts.push([x, z, size, a, C('#42a89a').lerp(C('#a4d368'), f())])
    if (sin(a * 1.948 + x * 0.37) < 0.05 && f() > 0.46) {
      const c = C(['#91dfff', '#bcabff', '#fdf9eb', '#5dd8fb'][Math.floor(f() * 4)])
      flowers.push([x, z, size, a, c])
    }
  }
  function plant(list, geometry, floral) {
    const mat = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      emissive: floral ? 0x1b213d : 0x0a1e25,
    })
    mat.onBeforeCompile = (s) => {
      s.uniforms.wind = clock
      s.vertexShader =
        'uniform float wind;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
    transformed.x+=.134*max(0.,position.y)*sin(wind*2.45+instanceMatrix[3].x*.77+instanceMatrix[3].z);`
        )
      s.fragmentShader = s.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        '#include <normal_fragment_begin>\nnormal*=faceDirection;'
      )
    }
    const m = new T.InstancedMesh(geometry, mat, list.length)
    scene.add(m)
    const tmp = new T.Object3D()
    list.forEach(([x, z, size, a, color], i) => {
      tmp.position.set(x + garden.x, garden.y + 0.02, z + garden.z)
      tmp.scale.set(size, floral ? size * 1.36 : size * 0.29, size)
      tmp.rotation.y = a
      tmp.updateMatrix()
      m.setMatrixAt(i, tmp.matrix)
      m.setColorAt(i, color)
    })
    m.receiveShadow = true
  }
  plant(tufts, bladeGeometry(), false)
  plant(flowers, flowerGeometry(), true)
  for (let j = 0; j < 37; j++) {
    const a = (j * tau) / 37
    if (j < 2 || j >= 36) continue
    const x = sin(a) * 8.45,
      z = cos(a) * 8.45
    const len = 1.31 + f() * 4.37
    const path = []
    for (let k = 0; k < 13; k++) {
      const t = k / 12
      const pos = [
        x * (1 + 0.046 * t) + 0.126 * sin(a + t * 4),
        0.03 - t * len,
        z * (1 + 0.076 * t) + 0.092 * sin(t * 6 + a),
      ]
      path.push(pos)
      for (const u of [-1, 1]) {
        const q = group(p, ...pos)
        q.rotation.y = a + u * 0.94 + 0.49 * f()
        q.rotation.x = 0.61 + f() * 0.37
        rock(q, k % 3 === 1 ? '#50ab87' : '#8cbb53', 0, 0, 0.22, 0.137, 0.062, 0.285).rotation.z = 0.21
        if (k % 3 === 0) rock(q, k % 2 ? '#d8d5ff' : '#8ed3ff', 0, 0.073, 0.318, 0.12, 0.088, 0.097)
      }
    }
    sweep(p, '#41956e', path, 0.031, 4)
  }
}
export function sanctuary(scene) {
  const g = group(scene)
  const p = group(g, garden.x, garden.y, garden.z)
  for (const d of docks) pier(g, d)
  for (let j = 0; j < 32; j++) {
    const a = (tau * j) / 32,
      h = 0.5 + 0.5 * sin(j * 21.86)
    const q = group(p)
    q.rotation.y = a
    const d = 6.51 + h * 0.14
    rock(q, j % 2 ? '#778293' : '#8991a9', 0, -2.88, d, 1.48, 2.91, 2.21)
    rock(q, j % 3 ? '#517383' : '#69888a', 0, -4.89 - h * 3.49, d - 2.3, 1.35, 1.9 + h * 3.1, 1.13)
    rock(q, j % 3 ? '#589966' : '#7eb354', 0, -0.67, d + 1.291, 1.41, 0.689, 1.033)
    if (j % 3 === 0) rock(q, '#778293', 0, -8.1 - h * 4.79, 5.52 + 0.9 * h, 0.424, 0.91, 0.52)
    if (j % 5 === 0) {
      tube(q, gold, 0, -4.31, d, 0.116, 0.1, 5.28, 6)
      rock(q, sky, 0, -7.07, d, 0.164, 0.56, 0.153)
    }
  }
  tube(p, '#778293', 0, -7.56, 0, 7.95, 0.69, 10.99, 19)
  tube(p, deep, 0, -12.36, 0, 1.76, 1.45, 0.44, 16)
  tube(p, gold, 0, -12.68, 0, 1.81, 1.68, 0.29, 16)
  rock(p, sky, 0, -13.46, 0, 0.62, 1.74, 0.61)
  glow(scene, 0x61faff, garden.x, garden.y - 13.64, garden.z, 4.84)
  tube(p, '#668d73', 0, -1.1, 0, 8.73, 8.28, 2.01, 48)
  tube(p, '#83bb62', 0, -0.12, 0, 8.8, 8.84, 0.24, 48)
  for (const r of [7.8, 7.96, 6.02]) {
    const y = r === 6.02 ? -4.8 : -2.71
    ring(p, honey, 0, y, 0, r, 0.084, 86).rotation.x = pi / 2
  }
  tube(p, shell, 0, -0.062, 0, 4.72, 4.86, 0.181, 56)
  tube(p, '#66bebb', 0, 0.021, 0, 4.31, 4.32, 0.032, 56)
  tube(p, '#d1e7d5', 0, 0.028, 0, 4.03, 4.05, 0.03, 56)
  for (const r of [4.56, 4.28, 4.13, 3.97, 3.54]) {
    ring(p, r === 3.54 ? teal : honey, 0, 0.051, 0, r, 0.022, 86).rotation.x = pi / 2
  }
  for (let i = 0; i < 32; i++) {
    const q = group(p)
    q.rotation.y = (i * pi) / 16
    panel(q, i % 2 ? honey : tile, [
      [0, 0.054, i % 2 ? 3.57 : 2.6],
      [0.14, 0.054, 3.789],
      [0, 0.054, 4.061],
      [-0.14, 0.054, 3.789],
    ])
    if (i % 8 === 0)
      for (let j = 0; j < 5; j++) {
        box(q, j % 2 ? shell : '#f6f0d0', 0, -0.049, 4.91 + j * 0.798, 2.16, 0.141, 0.767)
        for (const s of [-1, 1]) box(q, honey, s * 1.031, -0.025, 4.91 + j * 0.798, 0.068, 0.099, 0.77)
      }
  }
  rim(p)
  orchard(scene, p)
  const device = instrument(scene, p)
  for (const side of [-1, 1]) {
    const x = garden.x + side * 4.69,
      z = garden.z + 7.02
    cascade(scene, x, garden.y - 0.16, z, 1.55)
    for (let j = 0; j < 4; j++)
      rock(p, '#659e9d', side * 4.69 + 0.44 * (j - 1.5), -0.166, 7.2, 0.42, 0.265, 0.622)
  }
  finishVillage(g)
  return device
}
