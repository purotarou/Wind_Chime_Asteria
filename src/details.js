import { terrain } from './land.js'
import { tablet } from './device.js'
import { districts } from './glaze.js'
import { keepers } from './keepers.js'
import {
  T,
  V,
  C,
  pi,
  tau,
  sin,
  cos,
  R,
  rand,
  pick,
  group,
  rock,
  tube,
  ring,
  sweep,
  glow,
  halo,
} from './art.js'
import { height, bells, trail, clamp, clock } from './land.js'
import { forest, block } from './space.js'

const shell = '#f7eac6',
  stone = '#bcb7ac',
  trim = '#f1b75a',
  azure = '#2a9099',
  deep = '#374369'
export function details(scene, ground) {
  const world = group(scene),
    leaves = [],
    fountains = []
  // Bake broad contact shadows into the land, independent of the moving sun cascade.
  const colors = ground.geometry.attributes.color
  const shadow = (x, z, r, power) => {
    const { width, height, widthSegments: nx, heightSegments: nz } = ground.geometry.parameters
    const dx = width / nx,
      dz = height / nz
    const a = (x + width / 2 - terrain.x) / dx,
      b = (z + height / 2 - terrain.z) / dz
    for (let i = Math.max(0, Math.floor(a - r / dx)); i <= Math.min(nx, a + r / dx); i++) {
      for (let j = Math.max(0, Math.floor(b - r / dz)); j <= Math.min(nz, b + r / dz); j++) {
        const k = j * (nx + 1) + i,
          q = clamp(1 - (((i - a) * dx) ** 2 + ((j - b) * dz) ** 2) / (r * r)) ** 2 * power
        colors.setXYZ(
          k,
          colors.getX(k) * (1 - q),
          colors.getY(k) * (1 - q * 0.87),
          colors.getZ(k) * (1 - q * 0.52)
        )
      }
    }
  }
  for (const tree of forest) {
    const { x, z, k, pink } = tree
    shadow(x, z, k * 4.3, 0.61)
    for (let j = 0; j < 10; j++) {
      const a = (tau * j) / 10 + R(-0.12, 0.12),
        r = R(0.56, 2.75) * k
      const dx = x + cos(a) * r,
        dz = z + sin(a) * r
      if (trail(dx, dz) < 1.35 || height(dx, dz) < 0.1) continue
      for (let i = 0; i < 9; i++) {
        const u = dx + R(-0.57, 0.57),
          v = dz + R(-0.53, 0.53)
        leaves.push([
          u,
          height(u, v),
          v,
          R(0.32, 0.88),
          a + R(-pi, pi),
          pick(['#367f57', '#79b242', '#398950', '#4b9973', '#90c44e']),
        ])
      }
      if (pink && j < 4) {
        for (let i = 0; i < 24; i++) {
          const u = dx + R(-1.4, 1.4),
            v = dz + R(-1.4, 1.4)
          rock(
            world,
            pick(['#ffa5bf', '#ffcfcb', '#ffebd8']),
            u,
            height(u, v) + 0.028,
            v,
            0.072,
            0.011,
            0.032
          ).rotation.y = rand() * pi
        }
      }
    }
  }
  for (const [x, z] of bells) shadow(x, z, 2.42, 0.71)
  for (let i = 0; i < 230; i++) {
    const x = R(-50, 50),
      z = R(-55, 55),
      h = height(x, z)
    if (h < 0.5 || trail(x, z) < 1.84 || bells.some(([a, b]) => Math.hypot(a - x, b - z) < 3)) continue
    for (let j = 0; j < 15; j++) {
      const u = x + R(-0.63, 0.63),
        v = z + R(-0.7, 0.7)
      leaves.push([
        u,
        height(u, v),
        v,
        R(0.32, 0.83),
        R(0, tau),
        pick(['#2a9b74', '#419f4a', '#6fa339', '#77ba3e']),
      ])
    }
  }
  const herb = new T.BufferGeometry(),
    a = [],
    idx = [],
    c = []
  for (let j = 0; j < 4; j++) {
    const v = j / 3,
      w = [0.01, 0.108, 0.097, 0.001][j]
    for (let i = -1; i <= 1; i++) {
      a.push(w * i, v * 0.59 + sin(v * pi) * 0.136 - 0.04, 0.53 * v * v + Math.abs(i) * 0.047)
      c.push(0.44 + 0.46 * v, 0.58 + 0.4 * v, 0.71 + 0.28 * v)
      if (i === 1 || j === 0) continue
      const k = j * 3 + i + 1
      idx.push(k - 3, k, k + 1, k - 3, k + 1, k - 2)
    }
  }
  herb.setAttribute('position', new T.Float32BufferAttribute(a, 3))
  herb.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  herb.setIndex(idx)
  herb.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true, emissive: 0x061806 })
  mat.onBeforeCompile = (s) => {
    s.uniforms.windTime = clock
    s.vertexShader =
      'uniform float windTime;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 transformed*=smoothstep(.7,1.85,distance(instanceMatrix[3].xyz,cameraPosition));
 transformed.x+=position.y*.17*sin(windTime*2.22+instanceMatrix[3].x*.61+instanceMatrix[3].z);
 `
      )
  }
  for (let i = leaves.length - 1; i >= 0; i--) {
    const [x, y, z] = leaves[i]
    if (
      (Math.abs(x + 23.65) < 1.96 && Math.abs(z + 20.18) < 2.16) ||
      keepers.some((h) => Math.hypot(x - h.x, z - h.z - 0.61) < 1.58)
    )
      leaves.splice(i, 1)
  }
  const zones = new Map(),
    patches = []
  for (const row of leaves) {
    const key = tablet ? Math.floor(row[0] / 24) + ',' + Math.floor(row[2] / 24) : 'all'
    if (!zones.has(key)) zones.set(key, [])
    zones.get(key).push(row)
  }
  for (const rows of zones.values()) {
    const fern = new T.InstancedMesh(herb, mat, rows.length),
      ob = new T.Object3D()
    rows.forEach(([x, y, z, k, r, color], i) => {
      ob.position.set(x, y, z)
      ob.scale.setScalar(k)
      ob.rotation.y = r
      ob.updateMatrix()
      fern.setMatrixAt(i, ob.matrix)
      fern.setColorAt(i, C(color))
    })
    fern.receiveShadow = true
    scene.add(fern)
    if (tablet) {
      fern.computeBoundingSphere()
      patches.push(fern)
    }
  }
  // Pale strata and broken stone outcrops on steep banks.
  for (let i = 0; i < 1600; i++) {
    const x = R(-52, 54),
      z = R(-61, 56),
      y = height(x, z)
    if (y < -0.34 || trail(x, z) < 2.3 || Math.hypot(x, z - 28) < 6) continue
    const slope = Math.hypot(height(x + 0.45, z) - y, height(x, z + 0.45) - y)
    if (slope < 0.481) continue
    const r = R(0.43, 1.62)
    const column = rock(
      world,
      pick(['#778293', '#818597', '#768b98', '#80858b']),
      x,
      y - 0.49,
      z,
      r,
      r * 0.76,
      r * 0.86
    )
    column.rotation.y = R(0, pi)
    rock(world, '#7d9b68', x, y + r * 0.44 - 0.45, z, r * 0.78, r * 0.24, r * 0.7).rotation.y =
      column.rotation.y
    shadow(x, z, r * 1.73, 0.4)
  }
  function pool(x, z) {
    const y = height(x, z),
      g = group(world, x, y, z)
    shadow(x, z, 3.4, 0.51)
    block(x, z, 1.68, 1.03, y, 'pond')
    tube(g, stone, 0, 0.06, 0, 1.88, 2.12, 1.42, 12)
    tube(g, shell, 0, 0.69, 0, 2.04, 1.86, 0.21, 12)
    ring(g, trim, 0, 0.837, 0, 1.85, 0.065).rotation.x = pi / 2
    tube(g, '#32c6d2', 0, 0.802, 0, 1.79, 1.79, 0.036, 24)
    tube(g, shell, 0, 1.58, 0, 0.33, 0.57, 1.64, 10)
    tube(g, azure, 0, 2.19, 0, 1.06, 0.36, 0.37, 12)
    tube(g, trim, 0, 2.38, 0, 1.11, 1.04, 0.091, 12)
    for (let j = 0; j < 8; j++) {
      const p = group(g)
      p.rotation.y = (j * pi) / 4
      rock(p, trim, 0, 2.6, 0.73, 0.135, 0.42, 0.174).rotation.x = 0.65
      sweep(
        p,
        '#85e9e6',
        [
          [0, 2.41, 0.95],
          [0, 2.36, 1.18],
          [0, 1.96, 1.33],
          [0, 0.82, 1.47],
        ],
        0.045
      )
    }
    rock(g, '#90f7ff', 0, 2.97, 0, 0.28, 0.57, 0.28)
    glow(scene, 0x71f8ff, x, y + 3, z, 2.79)
    fountains.push(V(x, y + 0.87, z))
  }
  pool(-46, 25)
  pool(42, -27)
  for (const [x, z, angle] of [
    [-47, 21, -0.6],
    [-40, 24, 0.4],
    [39, -29, 0.8],
    [44, -24, 1.01],
    [-10, -25, 0.6],
    [13, -36, 0.5],
    [-14, 34, 0.9],
  ]) {
    const h = height(x, z)
    const p = group(world, x, h, z)
    p.rotation.z = angle * 0.14
    const k = R(2, 4.66)
    tube(p, stone, 0, 0.02, 0, 0.74, 0.98, 0.62, 8)
    tube(p, shell, 0, k * 0.5, 0, 0.412, 0.56, k, 10)
    tube(p, trim, 0, 0.52, 0, 0.66, 0.68, 0.13, 10)
    tube(p, stone, 0, k, 0, 0.75, 0.5, 0.45, 8)
    block(x, z, 0.52, k, h, 'ruin')
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4
      rock(
        p,
        j % 2 ? '#6d9941' : '#518243',
        sin(a) * 0.55,
        k - 0.11 - rand() * 0.51,
        cos(a) * 0.55,
        0.23,
        0.27,
        0.27
      )
    }
  }
  // Small wayside cairns mark the path through the pass.
  for (const [x, z] of [
    [-5, -4],
    [-11, -13],
    [-16, -26],
    [-3, -32],
    [1, 19],
    [6, 36],
    [25, 41],
  ]) {
    const y = height(x, z)
    if (y <= 0) continue
    const p = group(world, x, y, z)
    for (let j = 0; j < 4; j++)
      rock(
        p,
        j % 2 ? stone : '#798896',
        j * 0.027,
        j * 0.216,
        0,
        0.49 - 0.082 * j,
        0.149,
        0.34 - 0.042 * j
      ).rotation.y = j * 2.4
    rock(p, trim, 0.06, 0.91, 0, 0.071, 0.16, 0.071)
    shadow(x, z, 0.82, 0.51)
  }
  colors.needsUpdate = true
  districts(world, 32)
  const drops = new Float32Array(128 * 3)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(drops, 3))
  const water = new T.Points(
    geo,
    new T.PointsMaterial({
      map: halo,
      blending: T.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      color: 0x96ffff,
      size: 0.21,
    })
  )
  water.frustumCulled = false
  scene.add(water)
  return (t, cam) => {
    for (const mesh of patches) mesh.visible = mesh.boundingSphere.center.distanceTo(cam.position) < 42
    fountains.forEach((p, j) => {
      for (let i = 0; i < 64; i++) {
        const k = (i + j * 64) * 3,
          a = (i * pi) / 4,
          u = (i * 0.6753 + t * 0.86) % 1
        drops[k] = p.x + sin(a) * (0.97 + 0.56 * u)
        drops[k + 1] = p.y + 1.6 * (1 - u * u)
        drops[k + 2] = p.z + cos(a) * (0.97 + 0.56 * u)
      }
    })
    geo.attributes.position.needsUpdate = true
  }
}
