import {
  T,
  V,
  group,
  box,
  rock,
  tube,
  ring,
  pole,
  ball,
  glow,
  sweep,
  pi,
  tau,
  sin,
  cos,
  mesh,
} from './art.js'
import { sentinel } from './sentinel.js'
import { towers } from './towers.js'
import { finishVillage } from './glaze.js'
import { obstacles, block } from './space.js'
const white = '#ffefd1',
  gold = '#f9bf57',
  navy = '#254173',
  stone = '#a49690',
  jade = '#39cfcd'
export function palace(scene) {
  const root = group(scene, 90, 4, -113),
    hall = group(root),
    court = group(root),
    keep = group(root)
  const rect = (x, z, w, d, h = 13, y = 4) =>
    obstacles.push({
      x: 90 + x,
      z: z - 113,
      w: w / 2,
      d: d / 2,
      r: Math.hypot(w, d) / 2,
      cos: 1,
      sin: 0,
      kind: 'house',
      y,
      h,
      top: y + h,
    })
  towers(keep)
  // Inlaid facade, hanging silk standards and gilded mullions.
  for (const s of [-1, 1]) {
    for (const x of [3.41, 5.18, 7.93, 10.7]) {
      box(keep, navy, s * x, 5.36, 1.28, 0.17, 9.57, 0.21)
      for (const y of [0.5, 1, 7, 9.68, 10.42]) {
        box(keep, gold, s * x, y, 1.31, 0.76, 0.19, 0.45)
        rock(keep, jade, s * x, y + 0.34, 1.34, 0.22, 0.34, 0.22)
      }
    }
    for (const x of [4.38, 6.92]) {
      const flag = group(keep, s * x, 14.1, 1.27)
      box(flag, navy, 0, 0, 0, 1.62, 4.58, 0.22)
      box(flag, navy, 0, -2.24, 0, 1.15, 1.15, 0.2).rotation.z = pi * 0.25
      for (const k of [-1, 1]) box(flag, gold, k * 0.71, 0, 0.14, 0.045, 4.5, 0.062)
      box(flag, gold, 0, 2.35, 0, 2.1, 0.16, 0.33)
      rock(flag, gold, 0, 0.2, 0.19, 0.58, 1.68, 0.15)
      rock(flag, jade, 0, 0.2, 0.27, 0.29, 0.8, 0.12)
      ring(flag, gold, 0, 0.2, 0.32, 0.54, 0.04)
      for (let i = 0; i < 3; i++) rock(flag, white, 0, -1.58 - i * 0.29, 0.19, 0.11, 0.14, 0.1)
    }
    for (let i = 0; i < 3; i++) {
      let x = (1.2 + i * 1.8) * s
      box(keep, navy, x, 18.94, 1, 0.97, 2.95, 0.2)
      rock(keep, jade, x, 18.95, 1.11, 0.36, 1.72, 0.16)
      ring(keep, gold, x, 19.05, 1.25, 0.52, 0.065)
    }
    for (const [x, y] of [
      [6.55, 3.81],
      [9.35, 3.81],
    ]) {
      box(keep, gold, x * s, y, 0.52, 0.06, 4.91, 0.11)
      box(keep, gold, x * s, y, 0.52, 1.52, 0.09, 0.11)
    }
  }
  finishVillage(keep)
  box(court, stone, 0, -3.07, 1, 44, 6, 52)
  box(court, white, 0, -0.14, 1, 44.2, 0.26, 52.2)
  box(court, navy, 0, -0.68, 1, 44.3, 0.33, 52.3)
  for (let i = 0; i < 22; i++)
    for (let j = 0; j < 26; j++)
      box(court, (i + j) % 2 ? '#ded5bd' : '#ece0ca', i * 2 - 21, -0.04, j * 2 - 24, 1.987, 0.08, 1.987)
  // A viaduct with dressed keystones, inset parapets and paired lanterns.
  box(court, stone, 0, -0.56, 51, 7.4, 1, 48)
  for (let i = 0; i < 48; i++) {
    box(court, i % 2 ? '#e2cfb3' : '#e8dac4', 0, -0.065, i + 27.5, 7.4, 0.13, 0.987)
  }
  for (const s of [-1, 1]) {
    box(court, navy, s * 2.79, 0.006, 51, 0.18, 0.012, 48)
    box(court, gold, s * 2.62, 0.008, 51, 0.047, 0.014, 48)
    box(court, white, s * 3.48, 0.76, 51, 0.32, 0.16, 48)
    rect(s * 3.55, 51, 0.31, 48, 0.93)
    for (let j = 0; j <= 48; j++) box(court, white, s * 3.48, 0.35, 27 + j, 0.18, 0.7, 0.27)
    for (let j = 0; j <= 6; j++) {
      const z = 27 + 8 * j
      box(court, white, s * 3, -3, z, 1.4, 5.7, 1.5)
      box(court, white, s * 3.43, 0.65, z, 0.72, 1.3, 0.72)
      box(court, navy, s * 3.43, 1.34, z, 0.87, 0.14, 0.87)
      tube(court, gold, s * 3.43, 1.72, z, 0.065, 0.15, 0.7, 8)
      rock(court, jade, s * 3.43, 2.19, z, 0.19, 0.39, 0.19)
      glow(root, 0x66fff2, s * 3.43, 2.2, z, 1.15)
      if (j < 6)
        for (let a = 0; a < 14; a++) {
          const theta = (pi * (a + 0.5)) / 14
          box(
            court,
            a === 6 || a === 7 ? gold : white,
            s * 3.17,
            -4.75 + 3.6 * sin(theta),
            z + 4 + 3.68 * cos(theta),
            0.93,
            0.68,
            0.87
          ).rotation.x = theta
        }
    }
    for (const x of [s * 13, s * 18]) {
      for (let j = 0; j < 3; j++) {
        let z = 5 + 8 * j
        tube(court, white, x, 0.3, z, 1.38, 1.65, 0.6, 12)
        tube(court, '#597853', x, 0.64, z, 1.25, 1.27, 0.15, 12)
        tube(court, '#28695e', x, 2.76, z, 0.08, 1.21, 4.4, 10)
        tube(court, '#4e9864', x, 3.82, z, 0.03, 0.84, 3.79, 10)
        block(90 + x, z - 113, 1.32, 5, 4)
      }
    }
    box(court, white, s * 21.79, 0.55, 1, 0.43, 1.1, 52)
    rect(s * 21.79, 1, 0.43, 52, 1.2)
    box(court, white, s * 12.8, 0.54, 26.8, 18.4, 1.08, 0.4)
    rect(s * 12.8, 26.8, 18.4, 0.4, 1.2)
    rect(s * 16.5, -11, 11, 22, 25)
    rect(s * 16.5, 2, 5.6, 5.6, 24)
    rect(s * 6.9, 0.64, 8, 0.9, 10)
    box(hall, white, s * 11, 5.5, -11, 0.6, 11, 22)
    box(hall, white, s * 7, 5.5, 0, 8, 11, 0.63)
    rect(s * 7, 0, 8, 0.68)
    box(hall, gold, s * 2.83, 0.04, -10, 0.11, 0.04, 20)
    for (let i = 0; i < 4; i++) {
      const z = -2.4 - i * 5.45,
        x = s * 8.9
      block(90 + x, z - 113, 0.78, 11, 4)
      tube(hall, white, x, 5.25, z, 0.48, 0.64, 10.5, 12)
      for (let y of [0.35, 1.1, 8.38, 9.64, 10.22])
        tube(hall, y === 1.1 || y === 8.38 ? gold : navy, x, y, z, 0.81, 0.82, 0.23, 12)
      box(hall, navy, s * 10.6, 5, z, 0.18, 8, 3.61)
      for (let j = -1; j <= 1; j++) {
        box(
          hall,
          j === 0 ? '#83e5fb' : '#5e9de7',
          s * 10.49,
          4.92,
          z + j,
          0.09,
          6.42 - Math.abs(j),
          0.82
        )
        rock(hall, gold, s * 10.36, 4.92, z + j, 0.123, 1, 0.23)
      }
      glow(root, 0x84efff, s * 10.24, 5, z, 4)
      if (s === 1) box(hall, navy, 0, 9.96, z, 18, 0.51, 0.65)
      if (s === 1) box(hall, gold, 0, 9.61, z, 18, 0.12, 0.75)
    }
  }
  box(hall, white, 0, 9, 0, 6, 4, 0.65)
  box(hall, navy, 0, 10.76, -11, 22, 0.4, 22)
  box(hall, '#2e5387', 0, 5.5, -22, 22, 11, 0.54)
  rect(0, -22, 44, 0.61)
  box(hall, '#354b8a', 0, 0.014, -10, 5.55, 0.028, 20)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 22; j++) {
      const z = -j * 0.878 - 0.41
      box(hall, gold, s * 2.47, 0.041, z, 0.13, 0.017, 0.13).rotation.y = pi * 0.25
    }
    box(hall, gold, s * 2.28, 0.041, -10, 0.034, 0.016, 19.9)
    for (let j = 0; j < 4; j++) {
      const z = -2.42 - j * 5.45
      for (let k = 0; k < 8; k++) {
        const a = ((k + 0.5) * pi) / 16
        box(
          hall,
          white,
          s * (8.94 - 4.76 * (1 - cos(a))),
          6.3 + 3.7 * sin(a),
          z,
          0.78,
          1.18,
          0.64
        ).rotation.z = s * a
        box(
          hall,
          gold,
          s * (8.41 - 4.47 * (1 - cos(a))),
          6.3 + 3.12 * sin(a),
          z,
          0.138,
          1.06,
          0.68
        ).rotation.z = s * a
      }
      const x = 6.2 * s
      tube(hall, navy, x, 1.36, z, 0.13, 0.32, 2.72, 8)
      tube(hall, gold, x, 2.67, z, 0.53, 0.17, 0.48, 8)
      rock(hall, jade, x, 3.23, z, 0.31, 0.64, 0.31)
      glow(root, 0x7cdfff, x, 3.21, z, 1.9)
      block(x + 90, z - 113, 0.34, 3.81, 4)
    }
  }
  for (let r of [3.97, 4.21, 4.73]) ring(hall, gold, 0, 0.057, -12, r, 0.028, 72).rotation.x = pi / 2
  for (let j = 0; j < 24; j++) {
    let a = (j * tau) / 24
    const g = group(hall, 0, 0.052, -12)
    g.rotation.y = a
    rock(g, gold, 0, 0, 4.46, 0.12, 0.027, j % 3 ? 0.25 : 0.83)
  }
  for (let r of [1.93, 2.35, 3.75, 4.18]) ring(hall, gold, 0, 5.5, -21.5, r, 0.078)
  for (let a = 0; a < 12; a++) {
    const g = group(hall, 0, 5.5, -21.42)
    g.rotation.z = (tau * a) / 12
    rock(g, gold, 0, 3, 0, 0.24, a % 3 ? 0.62 : 1.4, 0.12)
  }
  rock(hall, jade, 0, 5.5, -21.44, 1, 1.88, 0.35)
  glow(root, 0x49f9ff, 0, 5.5, -20.96, 5)
  // A pair of sculpted winged sentinels at the stair to the audience hall.
  for (const s of [-1, 1]) {
    const g = group(court, s * 6.6, 0, 5)
    block(90 + s * 6.6, -108, 1.47, 6, 4)
    g.rotation.y = -s * 0.32
    for (let j = 0; j < 4; j++)
      box(g, j === 2 ? gold : stone, 0, 0.2 + j * 0.32, 0, 2.64 - 0.28 * j, 0.37, 2.64 - 0.28 * j)
    sentinel(g)
    glow(root, 0x5cffe3, s * 6.6 + 0.55, 3.63, 5.87, 1.02)
  }
  // The court fountain. Water follows ballistic arcs, spray runs along the streams.
  const fountain = group(court, -7.4, 0, 16)
  block(82.6, -97, 3.33, 2, 4)
  for (let [y, r] of [
    [0.19, 3.45],
    [0.51, 3.24],
    [1.68, 1.64],
    [2.95, 0.9],
  ]) {
    tube(fountain, white, 0, y, 0, r, r * 0.91, 0.39, 32)
    tube(fountain, jade, 0, y + 0.21, 0, r * 0.94, r * 0.95, 0.08, 32)
    ring(fountain, gold, 0, y + 0.2, 0, r, 0.052).rotation.x = pi / 2
  }
  tube(fountain, white, 0, 1.9, 0, 0.16, 0.51, 3.24, 12)
  rock(fountain, gold, 0, 3.93, 0, 0.34, 0.79, 0.34)
  const spray = new T.InstancedMesh(
    new T.SphereGeometry(0.048, 6, 4),
    new T.MeshBasicMaterial({ color: 0xcaffff }),
    144
  )
  spray.frustumCulled = false
  root.add(spray)
  const obj = new T.Object3D()
  function flow(i, u) {
    const r = 0.29 + 2.6 * u,
      a = (i * tau) / 12
    return [r * cos(a), 3.19 + u * 3.45 - u * u * 5.9, r * sin(a)]
  }
  for (let i = 0; i < 12; i++)
    sweep(
      fountain,
      '#87e9fc',
      Array.from({ length: 13 }, (_, j) => flow(i, j / 12)),
      0.032
    )
  finishVillage(court)
  finishVillage(hall)
  return (t) => {
    if (!root.visible) return
    for (let i = 0; i < 144; i++) {
      obj.position.set(...flow(i, (t * 0.91 + i / 144) % 1)).add(fountain.position)
      obj.updateMatrix()
      spray.setMatrixAt(i, obj.matrix)
    }
    spray.instanceMatrix.needsUpdate = true
  }
}
