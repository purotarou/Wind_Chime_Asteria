import { lostGarden } from './outliers.js'
import { chimeStone } from './chimes.js'
import { sanctuary } from './sanctuary.js'
import { finishVillage } from './glaze.js'
import { balcony, sail, cottage, observatory, village } from './craft.js'
import { T, pi, tau, sin, cos, R, mesh, group, rock, pole, ball, box, tube, ring, glow } from './art.js'
import { height, bells, motes, clock } from './land.js'
import { block, footprint } from './space.js'
const chalk = '#fff0ca',
  trim = '#d19c51',
  gold = '#ffcd64',
  dark = '#354067',
  roof = '#218396',
  stone = '#b8a797',
  tile = '#e35d3e'
function spire(g, x, y, z, r, h, c = roof) {
  const p = group(g, x, y, z)
  tube(p, chalk, 0, h / 2, 0, r * 0.86, r, h, 10)
  for (const u of [0.08, 0.69, 0.91, 1])
    tube(p, u === 0.69 ? trim : stone, 0, h * u, 0, r * 1.08, r * 1.1, 0.17 * r, 10)
  tube(p, dark, 0, h, 0, r * 1.4, r * 1.12, r * 0.35, 10)
  tube(p, c, 0, h + r * 0.51, 0, r * 0.77, r * 1.54, r * 0.76, 10)
  tube(p, c, 0, h + r * 1.91, 0, 0.03, r * 0.86, 2.22 * r, 10)
  tube(p, trim, 0, h + r * 0.87, 0, r * 0.87, r * 0.94, r * 0.12, 10)
  pole(p, trim, [0, h + r * 2.8, 0], [0, h + 3.63 * r, 0], r * 0.06, 0.014)
  ball(p, gold, 0, h + 3.08 * r, 0, r * 0.14, r * 0.19, r * 0.14, 8)
  for (let i = 0; i < 8; i++) {
    const t = group(p)
    t.rotation.y = (tau * i) / 8
    box(t, '#243c64', 0, h * 0.8, 0.902 * r, 0.28 * r, h * 0.15, 0.054 * r)
    ball(t, '#243c64', 0, h * 0.872, 0.903 * r, 0.14 * r, 0.19 * r, 0.036 * r, 8)
    box(t, stone, 0.31 * r, h * 0.4, 0.86 * r, 0.15 * r, h * 0.8, 0.14 * r)
  }
}
function arch(p, x, y, z, k) {
  const g = group(p, x, y, z)
  g.scale.setScalar(k)
  for (const s of [-1, 1]) {
    box(g, chalk, s * 2, 2, 0, 0.52, 4, 0.78)
    for (const h of [0.28, 0.65, 3.86]) box(g, h == 0.65 ? trim : stone, s * 2, h, 0, 0.78, 0.31, 1)
  }
  mesh(g, new T.TorusGeometry(2, 0.316, 6, 22, pi), chalk, 0, 4, 0)
  mesh(g, new T.TorusGeometry(2, 0.064, 6, 22, pi), trim, 0, 4, 0.295)
  box(g, gold, 0, 6, 0, 0.6, 0.6, 0.86).rotation.z = pi / 4
}
export function temple(scene) {
  const windows = []
  const city = group(scene),
    moving = []
  const base = height(4, -52)
  for (let i = -3; i <= 3; i++) {
    const x = 4 + i * 3.45,
      z = -54 - Math.abs(i) * 1.23
    spire(
      city,
      x,
      3,
      z,
      i === 0 ? 3 : 1.85,
      Math.max(6, base + 9 - Math.abs(i) * 2.2),
      i % 2 === 0 ? roof : '#456898'
    )
    block(x, z, i === 0 ? 3 : 1.91, 21, 3, 'tower')
  }
  for (let i = -2; i <= 2; i++) arch(city, 4 + i * 4.2, base - 2, -50, 1.04)
  for (const s of [-1, 1]) {
    spire(city, 4 + s * 8, 3, -47, 1.24, 12)
    block(4 + s * 8, -47, 1.27, 15, 3, 'tower')
  }
  const hub = group(scene, 4, base + 22, -54)
  for (const [r, t, c] of [
    [13, 0.49, stone],
    [12.6, 0.17, gold],
    [11.9, 0.12, trim],
    [9, 0.26, trim],
    [8.5, 0.084, gold],
    [3, 0.21, trim],
  ])
    ring(hub, c, 0, 0, 0, r, t, 112)
  for (let i = 0; i < 48; i++) {
    const arm = group(hub)
    arm.rotation.z = (i * tau) / 48
    box(arm, gold, 0, 11.43, 0, 0.095, i % 4 === 0 ? 1.38 : 0.52, 0.22)
    if (i % 4 === 0) {
      rock(arm, chalk, 0, 13, 0, 0.74, 1.65, 0.72)
      rock(arm, trim, 0, 9, 0, 0.63, 1.63, 0.47)
    }
  }
  finishVillage(hub)
  moving.push((t) => (hub.rotation.z = t * 0.042))
  const sun = mesh(
    scene,
    new T.OctahedronGeometry(2.36),
    new T.MeshBasicMaterial({ color: 0xfff9bb }),
    ...hub.position.toArray()
  )
  sun.scale.set(0.62, 1.5, 0.62)
  glow(scene, 0xffc335, ...hub.position.toArray(), 15)
  moving.push((t) => (sun.rotation.y = t))
  const outer = Array.from({ length: 4 }, () => group(scene))
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4,
      d = R(175, 191),
      x = cos(a) * d,
      z = sin(a) * d,
      y = R(48, 66),
      k = R(4.35, 5.8)
    if (Math.abs(x) < 18 && z < 0) continue
    const isle = group(outer[Number(x > 0) + Number(z > 0) * 2], x, y, z)
    isle.scale.setScalar(k)
    isle.rotation.y = Math.atan2(-x, -z)
    lostGarden(isle, i, spire, arch)
    for (let j = 0; j < 6; j++)
      rock(isle, '#737999', R(-1.36, 1.36), R(-3.12, -1), R(-1, 1), 0.13, 0.32, 0.16)
    if (i % 3 === 0) {
      const mat = new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { time: clock },
        side: T.DoubleSide,
        vertexShader:
          'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 v;uniform float time;void main(){
 float b=sin(v.x*75.+sin(v.y*22.+time*3.))+sin(v.x*31.+v.y*3.+time);
 gl_FragColor=vec4(.78,.99,1.,(.5+.16*b)*smoothstep(0.,.74,v.y));}`,
      })
      const f = mesh(
        scene,
        new T.CylinderGeometry(k * 0.18, k * 0.31, y, 12, 1, true),
        mat,
        x - (x / d) * k * 1.12,
        y * 0.5,
        z - (z / d) * k * 1.12
      )
      f.castShadow = false
    }
  }
  for (const p of outer) {
    if(!p.children.length)continue
    const distant = finishVillage(p)
    distant.castShadow = distant.receiveShadow = false
  }
  function mill(x, z, k) {
    const y = height(x, z) - 0.66,
      p = group(city, x, y, z)
    block(x, z, k * 1.62, k * 10.5, y, 'tower')
    p.scale.setScalar(k)
    spire(p, 0, 0, 0, 1.58, 6.5, tile)
    balcony(p)
    const blades = group(scene, x, y + 5.7 * k, z + 2.46 * k)
    blades.scale.setScalar(k)
    for (let j = 0; j < 4; j++) {
      const blade = group(blades)
      blade.rotation.z = (j * pi) / 2
      sail(blade)
    }
    ring(blades, trim, 0, 0, 0.09, 0.48, 0.043)
    rock(blades, gold, 0, 0, 0.44, 0.147, 0.147, 0.124)
    ball(blades, trim, 0, 0, 0.1, 0.39)
    finishVillage(blades)
    moving.push((t) => (blades.rotation.z = t * 0.52))
  }
  mill(14, 2, 1.48)
  mill(-32, -8, 0.96)
  mill(23, 46, 1.05)
  for (const [x, z] of [
    [18, 8],
    [21, 3],
    [19, -2],
    [-29, -4],
    [-31, -3],
    [27, 43],
    [13, 44],
  ]) {
    const y = height(x, z),
      g = group(city, x, y, z)
    g.rotation.y = R(-0.5, 0.5)
    footprint(x, z, 1.98, 1.62, g.rotation.y, 3.7)
    for (const side of [-1, 1]) {
      const a = g.rotation.y,
        b = side * 1.26
      windows.push([x + b * cos(a) + 1.79 * sin(a), y + 1.27, z + 1.79 * cos(a) - b * sin(a)])
    }
    box(g, '#fff0cb', 0, 0.75, 0, 3.9, 3.3, 3.14)
    for (const s of [-1, 1]) {
      box(g, tile, 0, 2.95, s * 0.96, 4.5, 0.21, 2.47).rotation.x = s * 0.62
      box(g, '#243c64', s * 1.26, 1.27, 1.59, 0.63, 0.8, 0.06)
      box(g, trim, s * 1.26, 1.27, 1.63, 0.07, 0.81, 0.07)
      box(g, '#674344', s * 1.84, 1.1, 1.57, 0.13, 2.7, 0.18)
    }
    box(g, '#734440', 0, 1, 1.61, 0.83, 2, 0.11)
    box(g, chalk, 0.95, 3.3, -0.51, 0.5, 1.78, 0.52)
    cottage(g)
  }
  for (const [x, z, k] of [
    [-23, -13, 1.27],
    [-43, 21, 1],
    [40, -23, 1.44],
    [-12, -26, 0.81],
  ]) {
    arch(city, x, height(x, z) - 0.43, z, k)
    for (const s of [-1, 1]) {
      const a = x + 2 * k * s
      const above = height(x, z) - 0.43
      const base = Math.min(height(a, z) - 0.88, above)
      box(city, stone, a, (above + base) * 0.5, z, 0.692 * k, above - base + 0.1, 0.931 * k)
    }
    for (const sign of [-1, 1]) block(x + 2 * k * sign, z, k * 0.37, k * 4, height(x, z) - 0.43, 'arch')
  }
  for (let i = 0; i < 17; i++) {
    const x = -2.3 + sin(i * 0.5) * 0.4,
      z = 27 - i * 1.5,
      y = height(x, z)
    if (i > 5 && i < 10) continue
    block(x, z, 0.102, 0.84, y, 'post')
    if (i < 5 || (i >= 10 && i < 16))
      for (let j = 1; j <= 4; j++)
        block(x + ((-2.3 + sin((i + 1) * 0.5) * 0.4 - x) * j) / 5, z - j * 0.3, 0.056, 0.68, y, 'rail')
    box(city, '#915740', x, y + 0.31, z, 0.14, 1.13, 0.15).rotation.z = 0.07 * sin(i)
    const cap = group(city, x, y + 0.31, z)
    cap.rotation.z = 0.07 * sin(i)
    box(cap, trim, 0, 0.488, 0, 0.154, 0.049, 0.164)
    tube(cap, '#774138', 0, 0.582, 0, 0.028, 0.124, 0.094, 4).rotation.y = pi / 4
    for (const h of [0, 0.34]) {
      box(cap, '#774138', 0, h, 0, 0.16, 0.117, 0.171)
      ball(cap, '#f1b75a', 0, h, 0.092, 0.029, 0.029, 0.012, 7)
      ball(cap, '#f1b75a', 0.081, h, 0, 0.012, 0.029, 0.027, 7)
    }
    if (i < 5 || (i >= 10 && i < 16))
      for (const h of [0.28, 0.68])
        pole(
          city,
          '#ae734b',
          [x, y + h, z],
          [-2.3 + sin((i + 1) * 0.5) * 0.4, height(x, z - 1.5) + h, z - 1.5],
          0.066
        )
  }
  observatory(city)
  village(city)
  finishVillage(city)
  const shrines = bells.map(([x, z], i) => chimeStone(group(scene, x, height(x, z), z), i, moving))
  const notes = motes.map(([x, z], i) => {
    const y = Math.max(0.55, height(x, z)),
      g = group(scene, x, y + 1, z)
    mesh(g, new T.OctahedronGeometry(0.23), new T.MeshBasicMaterial({ color: 0xfff8bd })).scale.y = 1.68
    ring(g, gold, 0, 0, 0, 0.33, 0.019)
    glow(g, 0xffbf23, 0, 0, 0, 1.78)
    moving.push((t) => {
      g.position.y = y + 1 + 0.14 * sin(t * 2 + i)
      g.rotation.y = t * 1.6 + i
    })
    return g
  })
  const device = sanctuary(scene)
  return { shrines, notes, windows, device, update: (t) => moving.forEach((f) => f(t)) }
}
