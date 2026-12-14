import { breezeColumn } from './chimes.js'
import { companion } from './suzu.js'
import {
  T,
  V,
  C,
  pi,
  tau,
  sin,
  cos,
  R,
  pick,
  mesh,
  group,
  bake,
  ball,
  ring,
  sweep,
  glow,
  panel,
  halo,
} from './art.js'
import { height, bells } from './land.js'
export function effects(scene) {
  const petals = new T.InstancedMesh(
      new T.SphereGeometry(1, 5, 3),
      new T.MeshBasicMaterial({ side: T.DoubleSide }),
      230
    ),
    obj = new T.Object3D()
  petals.frustumCulled = false
  // Shrink petals in front of the lens so a near clipping plane can't
  // slice one into an opaque stripe across a portrait.
  petals.material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      float depth=-(modelViewMatrix*instanceMatrix[3]).z;
      transformed*=smoothstep(.92,2.6,depth);
    `
    )
  }
  scene.add(petals)
  const seeds = Array.from({ length: 230 }, (_, i) => {
    petals.setColorAt(i, C(pick(['#ffb5c7', '#ffe6c3', '#ff819f', '#fffaff'])))
    return [R(-16, 16), R(-6, 11), R(-18, 18), R(0.54, 1.28)]
  })
  const dust = new T.BufferGeometry(),
    pts = new Float32Array(240 * 3)
  dust.setAttribute('position', new T.BufferAttribute(pts, 3))
  const motes = new T.Points(
    dust,
    new T.PointsMaterial({
      color: 0xfff398,
      map: halo,
      transparent: true,
      size: 0.195,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  motes.frustumCulled = false
  scene.add(motes)
  const gulls = []
  for (let i = 0; i < 19; i++) {
    const g = group(scene),
      wings = []
    for (const s of [-1, 1]) {
      const w = group(g)
      panel(w, '#fff9ed', [
        [0, 0, 0.16],
        [s * 0.58, 0.19, 0.05],
        [s * 1.12, 0.07, -0.27],
        [s * 0.48, 0.16, -0.15],
        [0, 0, -0.12],
      ])
      panel(w, '#455173', [
        [s * 0.94, 0.111, -0.173],
        [s * 1.18, 0.043, -0.346],
        [s * 0.76, 0.132, -0.19],
      ])
      bake(w).castShadow = false
      wings.push(w)
    }
    ball(g, '#fffbee', 0, 0, 0, 0.085, 0.082, 0.32, 7).castShadow = false
    gulls.push({ g, wings, a: R(0, tau), r: R(8, 29), y: R(25, 38) })
  }
  const bursts = [],
    rings = []
  function burst(origin, col = 0xffdd68, n = 20) {
    const ps = new Float32Array(n * 3),
      v = []
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.BufferAttribute(ps, 3))
    for (let i = 0; i < n; i++)
      v.push(V(R(-1, 1), R(-0.26, 1), R(-1, 1)).normalize().multiplyScalar(R(0.6, 2.5)))
    const cloud = new T.Points(
      geo,
      new T.PointsMaterial({
        map: halo,
        size: 0.39,
        color: col,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      })
    )
    cloud.position.copy(origin)
    cloud.frustumCulled = false
    scene.add(cloud)
    bursts.push({ cloud, ps, v, life: 1 })
  }
  function pulse(origin, col = 0xfff3b4, radius = 5) {
    const r = ring(
      scene,
      new T.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false }),
      ...origin.toArray(),
      1,
      0.012
    )
    r.rotation.x = pi / 2
    r.castShadow = false
    rings.push({ r, life: 1, radius })
  }
  const currents = bells.map(([x, z]) => breezeColumn(scene, x, height(x, z), z))
  const spirit = group(scene),
    fins = []
  const star = mesh(
    spirit,
    new T.OctahedronGeometry(0.145),
    new T.MeshBasicMaterial({ color: 0xfffada })
  )
  star.scale.y = 1.42
  ring(spirit, '#ffb340', 0, 0, 0, 0.22, 0.018).rotation.x = 0.32
  glow(spirit, 0x6fffff, 0, 0, 0, 1.32)
  for (const s of [-1, 1]) {
    const fin = group(spirit, s * 0.16, 0, 0)
    ball(fin, '#fffbd8', s * 0.103, 0.033, 0, 0.148, 0.047, 0.074).rotation.z = s * 0.38
    ball(fin, '#61f4fa', s * 0.077, -0.039, 0, 0.105, 0.031, 0.066).rotation.z = -s * 0.25
    fins.push(fin)
  }
  // Wrap the weather volume around the traveller, without attaching particles to the camera.
  const wrap = (p, center, span) => p - Math.round((p - center) / span) * span
  const suzu = companion(scene, spirit)
  function update(t, dt, pos, lit, guide, yaw = 0, leading = false) {
    seeds.forEach(([x, y, z, s], i) => {
      obj.position.set(
        wrap(x + t * s * 1.42, pos.x, 32),
        wrap(y - t * s * 0.54 + sin(t + i) * 0.44, pos.y + 2, 16),
        wrap(z + sin(t * 0.4 + i) * 1.52, pos.z, 36)
      )
      obj.rotation.set(t * s + i, t * s * 3, i * 1.7 + t)
      obj.scale.set(0.057 * s, 0.009, 0.026 * s)
      obj.updateMatrix()
      petals.setMatrixAt(i, obj.matrix)
      pts[i * 3] = wrap(x * 0.67 + sin(t + i), pos.x, 22)
      pts[i * 3 + 1] = wrap(y * 0.52 + sin(t * 1.6 + i) * 0.36, pos.y + 1, 10)
      pts[i * 3 + 2] = wrap(z * 0.57, pos.z, 21)
    })
    petals.instanceMatrix.needsUpdate = true
    dust.attributes.position.needsUpdate = true
    gulls.forEach(({ g, wings, a, r, y }, i) => {
      const th = a + t * 0.093
      g.position.set(sin(th) * r + ((i % 3) - 1) * 24, y + sin(th * 2) * 2, cos(th) * r - 20)
      if(i%3===2){g.position.x+=66;g.position.z+=30}
      g.position.y=Math.max(g.position.y,height(g.position.x,g.position.z)+9)
      if(Math.hypot(g.position.x+31,g.position.z+48)<17)g.position.y=Math.max(36,g.position.y)
      g.rotation.y = th + pi / 2
      g.rotation.z = -0.19
      wings[0].rotation.z = 0.31 * sin(t * 4 + i)
      wings[1].rotation.z = -wings[0].rotation.z
    })
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i]
      b.life -= dt * 1.46
      b.v.forEach((v, j) => {
        b.ps[j * 3] += v.x * dt
        b.ps[j * 3 + 1] += v.y * dt
        b.ps[j * 3 + 2] += v.z * dt
      })
      b.cloud.geometry.attributes.position.needsUpdate = true
      b.cloud.material.opacity = b.life
      if (b.life <= 0) {
        scene.remove(b.cloud)
        b.cloud.geometry.dispose()
        b.cloud.material.dispose()
        bursts.splice(i, 1)
      }
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const b = rings[i]
      b.life -= dt * 0.8
      b.r.scale.setScalar(0.22 + b.radius * (1 - b.life))
      b.r.material.opacity = b.life * (b.radius === 5 ? 1 : 0.64)
      if (b.life <= 0) {
        scene.remove(b.r)
        b.r.material.dispose()
        rings.splice(i, 1)
      }
    }
    currents.forEach((g, i) => {
      g.visible = lit.includes(i)
      g.rotation.y = -t * 1.76
    })
    suzu.tick(t, dt, guide, pos, yaw, leading)
    if (guide) {
      fins[0].rotation.z = 0.48 * sin(t * 13)
      fins[1].rotation.z = -fins[0].rotation.z
    }
  }
  return { burst, pulse, update, suzu }
}
