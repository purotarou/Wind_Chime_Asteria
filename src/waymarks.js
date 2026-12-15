import { T, V, rock, bake, group, box, tube, ring, ball, pole, sweep, glow, pi } from './art.js'

const IV = 0xf3ead2,
  GD = 0xd9a93a,
  SG = 0x2fae94

export function windGate(parent) {
  const g = group(parent)
  for (const s of [-1, 1]) {
    const x = 3.6 * s
    box(g, IV, x, 0.25, 0, 1.4, 0.5, 1.4)
    box(g, GD, x, 0.6, 0, 1.1, 0.2, 1.1)
    tube(g, IV, x, 3.65, 0, 0.42, 0.5, 6.1, 16)
    for (const y of [1.2, 3.65, 6.1]) ring(g, GD, x, y, 0, 0.5, 0.07).rotation.x = pi / 2
    box(g, GD, x, 6.85, 0, 1.2, 0.3, 1.2)
    tube(g, SG, x, 7.9, 0, 0.01, 0.4, 1.6, 8)
    ball(g, GD, x, 8.8, 0, 0.12)
    sweep(
      g,
      SG,
      [
        [x, 7.2, 0],
        [x + s * 0.8, 7.5, 0],
        [x + s * 1.5, 8.4, 0],
      ],
      0.09
    )
  }
  box(g, IV, 0, 7.25, 0, 8.8, 0.5, 1.1)
  box(g, GD, 0, 7.55, 0, 9, 0.12, 1.3)
  sweep(
    g,
    GD,
    [
      [-3.4, 7.6, 0],
      [-1.8, 8.2, 0],
      [0, 8.7, 0],
      [1.8, 8.2, 0],
      [3.4, 7.6, 0],
    ],
    0.1
  )
  tube(g, SG, 0, 9.7, 0, 0.01, 0.35, 2, 8)
  ball(g, GD, 0, 10.8, 0, 0.14)
  pole(g, GD, [0, 7, 0], [0, 6.1, 0], 0.025)
  ball(g, GD, 0, 5.7, 0, 0.16)
  for (let i = 0; i < 4; i++) {
    const a = (i * pi) / 2
    tube(g, GD, -Math.sin(a) * 0.3, 5.7 + Math.cos(a) * 0.3, 0, 0.01, 0.12, 0.5, 6).rotation.z = a
  }
  bake(g)
  return g
}

import { height } from './land.js'
import { block } from './space.js'
import { terrace, radius, deck, route, passes, entering, nextTurn } from './passage.js'

export function roadsigns(scene, cam, state) {
  const marks = group(scene)
  for (let i = 1; i <= 22; i++) {
    if (passes.includes(i)) continue
    const [x, z] = route[i],
      [u, v] = route[i + 1],
      a = Math.atan2(u - x, v - z)
    const xx = x + Math.cos(a) * 1.88,
      zz = z - Math.sin(a) * 1.88
    const post = group(marks, xx, height(xx, zz), zz)
    post.rotation.y = a
    tube(post, IV, 0, 0.46, 0, 0.15, 0.23, 1.46, 7)
    for (const y of [0.2, 1.02, 1.21]) tube(post, GD, 0, y, 0, 0.2, 0.21, 0.09, 8)
    rock(post, SG, 0, 1.43, 0, 0.127, 0.26, 0.127)
    for (const s of [-1, 1]) pole(post, GD, [0, 1.47, 0.43], [0.28 * s, 1.47, -0.13], 0.045, 0.082, 5)
  }
  // Wind-carved stone lip at the brink. The path leaves to the north.
  const [sx, sz] = terrace
  const floor = group(marks, sx, deck, sz)
  tube(floor, 0xad9988, 0, -4.2, 0, radius - 0.12, radius - 0.84, 8, 64)
  tube(floor, IV, 0, -0.15, 0, radius, radius, 0.3, 64)
  tube(floor, GD, 0, -0.32, 0, radius - 0.02, radius - 0.02, 0.09, 64)
  for (const [r, w, c] of [
    [4.1, 0.035, GD],
    [3.69, 0.095, SG],
    [3.49, 0.025, GD],
    [1.23, 0.038, GD],
    [0.86, 0.042, SG],
  ]) {
    ring(floor, c, 0, -0.006, 0, r, w).rotation.x = pi / 2
  }
  for (let j = 0; j < 16; j++) {
    const a = -0.75 + (j * pi) / 8
    const ray = group(floor)
    ray.rotation.y = a
    const l = j % 2 === 0 ? 1.53 : 0.94
    rock(ray, GD, 0, 0.009, l + 0.23, 0.26, 0.012, l)
    rock(ray, SG, 0, 0.022, l + 0.23, 0.17, 0.01, l * 0.85)
    box(ray, GD, 0, 0.006, 3.69, 0.26, 0.02, 0.26).rotation.y = pi / 4
    if ((j > 3 && j < 13) || !j) continue
    tube(ray, IV, 0, 0.21, 4.13, 0.128, 0.23, 0.48, 6)
    tube(ray, GD, 0, 0.48, 4.13, 0.18, 0.126, 0.091, 6)
    rock(ray, SG, 0, 0.68, 4.13, 0.102, 0.18, 0.102)
  }
  for (let i = -12; i <= 12; i++) {
    const arc = group(floor)
    arc.rotation.y = -0.75 + i * 0.095
    box(arc, IV, 0, 0.14, 4.32, 0.42, 0.28, 0.18)
    box(arc, GD, 0, 0.29, 4.32, 0.42, 0.04, 0.21)
  }
  bake(marks)
  const gates = passes.map((j) => {
    const [x, z] = route[j],
      y = height(x, z)
    const g = group(scene, x, y, z)
    g.rotation.y = pi / 2
    windGate(g)
    for (const s of [-1, 1]) block(x, z + 3.6 * s, 0.68, 7, y, 'arch')
    return glow(g, GD, 0, 5.7, 0, 3)
  })
  const next = group(scene)
  for (const a of [0, pi / 2]) rock(next, 0xffe599, 0, 0, 0, 0.082, 0.44, 0.08).rotation.z = a
  bake(next, new T.MeshBasicMaterial({ vertexColors: true }))
  glow(next, 0xffbc37, 0, 0, 0, 1.69)
  const beacon = glow(scene, 0xffdf7c, 90, 58, -122, 18)
  const target = V()
  const label = document.createElement('div')
  label.id = 'castleHint'
  label.innerHTML = '<span>潮冠城</span><i></i>'
  document.getElementById('hud').append(label)
  return {
    update(t, pos) {
      for (const [i, star] of gates.entries()) {
        star.material.color.setHex(state.passage > i ? 0x54fefe : 0xffcc62)
        star.material.opacity = state.passage === i ? 0.9 + 0.09 * Math.sin(t * 4) : 0.47
      }
      next.visible = entering(state) && !state.pin
      if (next.visible) {
        const [x, z] = route[nextTurn(pos, state.passage)]
        const y = height(x, z)
        const lift = Math.min(2.5, Math.max(0, (pos.y - y) * 0.84))
        next.position.set(x, y + 1.52 + lift + 0.18 * Math.sin(t * 3.4), z)
        next.rotation.y = t * 1.45
      }
      beacon.visible = pos.x < 56 && state.chapter < 4
      beacon.scale.setScalar(17 + Math.sin(t * 2.1) * 3)
    },
    label(pos) {
      label.hidden = pos.x > -89 || pos.z < 36 || state.chapter > 1
      if (label.hidden) return
      cam.updateMatrixWorld()
      target.set(90, 63, -122).project(cam)
      label.hidden = target.z > 1 || Math.abs(target.x) > 0.82 || target.y > 0.75 || target.y < -0.36
      label.style.left = 50 + 50 * target.x + '%'
      label.style.top = 50 - 50 * target.y + '%'
    },
  }
}
