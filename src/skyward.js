import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { T, pi, tau, cos, sin, group, box, rock, ring, tube, bake, glow, pole } from './art.js'
import { fitTexture } from './device.js'
import { garden } from './harbor.js'
import source from '../assets/wings.glb?url'

// The feather fan stretches along model Z. Flutter stays anchored at the scapula.
export function pinions(yoke) {
  const mount = group(yoke, 0, 0.3, -0.208),
    beat = { value: 0 }
  mount.name = '天青の翼'
  mount.visible = false
  let ready = false
  new GLTFLoader(new T.LoadingManager())
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(source)
    .then(({ scene }) => {
      scene.rotation.y = pi / 2
      scene.scale.set(1.09, 1.88, 4.68)
      scene.position.y = -0.71
      scene.traverse((m) => {
        if (!m.isMesh) return
        m.castShadow = true
        m.material = new T.MeshLambertMaterial({
          map: fitTexture(m.material.map, 1024),
          emissive: 0x17192a,
        })
        m.material.onBeforeCompile = (s) => {
          s.uniforms.flight = beat
          s.vertexShader =
            'uniform float flight;\n' +
            s.vertexShader.replace(
              '#include <begin_vertex>',
              `#include <begin_vertex>
          float flex=smoothstep(.08,.5,abs(position.z));
          transformed.y+=flex*(.063*sin(flight*3.3-abs(position.z)*4.)+.035);
          transformed.x+=flex*(.32+.10*cos(flight*3.-position.y*3.));`
            )
        }
      })
      mount.add(scene)
      ready = true
    })
    .catch((error) => console.warn('翼の代替モデルを使用します', error))
  return (t, k) => {
    beat.value = t
    mount.visible = ready && k > 0.01
    mount.scale.set(k, k * k, k)
    mount.rotation.x = -0.44 + 0.035 * sin(3 * t)
    return ready
  }
}

export function skyChest(scene, state) {
  const p = group(scene, garden.x + 1.05, garden.y + 0.04, garden.z + 4.66)
  p.name = '雲の宝箱'
  const navy = '#14426c',
    gold = '#fbbc58',
    teal = '#4ee7ec',
    white = '#fff6cb'
  const base = group(p),
    lid = group(p, 0, 0.62, -0.37)
  box(base, navy, 0, 0.34, 0, 1.23, 0.57, 0.74)
  box(lid, navy, 0, 0.124, 0.37, 1.25, 0.25, 0.75)
  for (const y of [0.075, 0.57]) box(base, gold, 0, y, 0, 1.33, 0.095, 0.81)
  box(lid, gold, 0, 0.26, 0.37, 1.24, 0.041, 0.73)
  for (const s of [-1, 1]) {
    box(base, gold, s * 0.47, 0.336, 0, 0.092, 0.56, 0.792)
    box(lid, gold, s * 0.47, 0.142, 0.37, 0.102, 0.304, 0.8)
    for (let i = 0; i < 3; i++)
      pole(
        base,
        white,
        [s * 0.105, 0.327, 0.409],
        [s * (0.375 - i * 0.06), 0.41 - i * 0.103, 0.412],
        0.027,
        0.01
      )
  }
  rock(base, gold, 0, 0.41, 0.424, 0.16, 0.229, 0.078)
  rock(base, teal, 0, 0.41, 0.472, 0.1, 0.147, 0.051)
  for (let i = 0; i < 9; i++)
    rock(base, i % 2 ? teal : white, 0.42 * sin(i * 2.4), 0.62, 0.21 * cos(i * 2.4), 0.12, 0.19, 0.126)
  for (const m of [base, lid]) bake(m, new T.MeshLambertMaterial({ vertexColors: true }))
  const beacon = group(p, 0, 1.42, 0)
  ring(beacon, gold, 0, 0, 0, 0.22, 0.019)
  rock(beacon, white, 0, 0, 0, 0.116, 0.31, 0.084)
  glow(beacon, 0xffde6b, 0, 0, 0, 1.55)
  let openness = Number(state.wings)
  function tick(t, dt, pos) {
    p.visible = p.position.distanceToSquared(pos) < 2300
    if (!p.visible) return
    openness += (Number(state.wings) - openness) * (1 - Math.exp(-dt * 8))
    lid.rotation.x = -1.91 * openness
    beacon.visible = openness < 0.96
    beacon.position.y = 1.43 + 0.109 * sin(t * 3.1) + 1.51 * openness
    beacon.rotation.y = t * 2
  }
  return {
    tick,
    point: p.position,
    near: (pos) => !state.wings && pos.distanceToSquared(p.position) < 6.65,
  }
}

// A travelling chime with a crescent and six suspended points of starlight.
export function staff(hand, scale = 1) {
  const grip = group(hand, 0, -0.061 * scale, 0.02 * scale)
  grip.scale.setScalar(scale)
  const gold = '#ffbd54',
    blue = '#132954',
    ice = '#5ffaff'
  const g = group(grip)
  tube(g, blue, 0, 0.129, 0, 0.026, 0.021, 1.07, 10)
  for (const y of [-0.39, -0.134, 0.123, 0.55, 0.64]) tube(g, gold, 0, y, 0, 0.037, 0.042, 0.049, 10)
  rock(g, ice, 0, -0.451, 0, 0.038, 0.079, 0.038)
  for (const [r, t] of [
    [0.178, 0.015],
    [0.138, 0.007],
  ])
    ring(g, gold, 0, 0.792, 0, r, t, 36)
  for (let i = 0; i < 6; i++) {
    const a = (tau * i) / 6
    rock(
      g,
      gold,
      0.174 * sin(a),
      0.792 + 0.174 * cos(a),
      0,
      0.03,
      i % 3 ? 0.054 : 0.106,
      0.028
    ).rotation.z = -a
  }
  rock(g, ice, 0, 0.792, 0, 0.064, 0.129, 0.057)
  bake(g, new T.MeshStandardMaterial({ vertexColors: true, emissive: 0x10152a }))
  const spark = glow(grip, 0x5efbff, 0, 0.79, 0, 0.42)
  return (t, force, move, hidden) => {
    grip.visible = !hidden
    grip.rotation.set(1.69 + 0.67 * move - 0.84 * force, -0.51 + 0.35 * move, 0.14, 'YXZ')
    spark.scale.setScalar(0.35 + 0.06 * sin(t * 4.5) + force * 0.6)
  }
}
