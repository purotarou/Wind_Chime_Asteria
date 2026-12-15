import { pathDistance, terrace, radius } from './passage.js'
import { tablet } from './device.js'
import { cloudShade } from './daylight.js'
import { bladeGeometry, flowerGeometry, foliageTexture } from './sprouts.js'
import { districts } from './glaze.js'
import { quality } from './quality.js'
import { keepers } from './keepers.js'
import { dusk, amber } from './skytime.js'
import { T, V, C, tau, sin, cos, R, rand, pick, group, rock, pole } from './art.js'
import { height, trail, clock, bells } from './land.js'
import { block, forest } from './space.js'
function instanced(scene, g, mat, instances, shadow = false) {
  if (!shadow)
    instances = instances.filter(
      ([x, y, z]) =>
        !(Math.abs(x + 23.65) < 1.69 && Math.abs(z + 20.18) < 2.17) &&
        !keepers.some((h) => Math.hypot(x - h.x, z - h.z - 0.41) < 1.19 && y < height(x, z) + 1)
    )
  if (!instances.length) return null
  const obj = new T.InstancedMesh(g, mat, instances.length),
    o = new T.Object3D()
  instances.forEach(([x, y, z, w, h, d, a, c], i) => {
    o.position.set(x, y, z)
    o.scale.set(w, h, d)
    o.rotation.y = a
    o.updateMatrix()
    obj.setMatrixAt(i, o.matrix)
    obj.setColorAt(i, c)
  })
  obj.castShadow = shadow
  obj.receiveShadow = true
  if (tablet) obj.computeBoundingSphere()
  scene.add(obj)
  return obj
}
const visitor = { value: V() }
function leafy(mat, k, kind) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.windTime = clock
    s.uniforms.visitor = visitor
    s.fragmentShader = s.fragmentShader.replace(
      '#include <normal_fragment_begin>',
      '#include <normal_fragment_begin>\nnormal *= faceDirection;'
    )
    s.vertexShader =
      'uniform vec3 visitor;uniform float windTime;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 vec3 center=instanceMatrix[3].xyz;
 float gust=smoothstep(.18,1.,sin(center.x*.67+center.z*.44-windTime*2.04+.41*sin(center.z)));
 float wave=.71*sin(windTime*2.4+center.x*1.6+center.z*.8)+.33*sin(windTime*3.3+center.z*3.)+gust*.83;
 ${kind === 'grass' ? 'vColor.rgb+=vec3(.14,.12,.026)*gust*max(position.y,0.);' : ''}

 transformed.x+=${k};
 vec3 away=center-visitor;
 float bend=1.-smoothstep(.04,.98,length(away));
 transformed.xz+=transpose(mat2(normalize(instanceMatrix[0].xz),normalize(instanceMatrix[2].xz)))*(away.xz*bend*.86+vec2(.11,.039)*gust)*max(position.y,0.);
 transformed.y*=1.-bend*.7;
 transformed.y*=smoothstep(.75,2.45,distance(center,cameraPosition));
 ${kind === 'tree' ? 'transformed*=smoothstep(1.,3.,distance(center,cameraPosition));' : ''}
 `
      )
  }
  mat.customProgramCacheKey = () => k + kind
  return kind === 'tree' ? mat : cloudShade(mat)
}
export function meadow(scene) {
  const flowers = new Map(),
    stones = group(scene),
    trees = group(scene),
    leaves = []
  const blossom = flowerGeometry()
  const tiles = new Map()
  for (let i = 0; i < 369000; i++) {
    const x =
        i >= 335000
          ? R(-123, -101)
          : i < 115000
            ? R(-56, 55)
            : i < 251000
              ? R(55, 146)
              : i < 307000
                ? R(-116, -56)
                : R(-56, 55),
      z =
        i >= 335000
          ? R(-15, 95)
          : i < 115000
            ? R(-63, 57)
            : i < 251000
              ? R(-50, 82)
              : i < 307000
                ? R(-62, 76)
                : i % 2
                  ? R(-82, -63)
                  : R(57, 89),
      h = height(x, z),
      s = trail(x, z)
    if (z < -37.85 && Math.abs(x - 90) < 3.85) continue
    if (h < 1 || Math.abs(height(x + 0.4, z) - h) > 0.42 || Math.abs(height(x, z + 0.4) - h) > 0.45)
      continue
    if (Math.hypot(x - terrace[0], z - terrace[1]) < radius + 0.06) continue
    if (s < R(0.69, 1.65)) {
      if (rand() < 0.16)
        rock(
          stones,
          pick(['#ffe0a2', '#be995c', '#f9d398']),
          x,
          h,
          z,
          R(0.04, 0.21),
          0.035,
          R(0.03, 0.14)
        )
      continue
    }
    const f = sin(x * 0.47 + z * 0.29) + sin(x * 0.17 - z * 0.58) + sin(x * 1.3 + z * 0.28),
      scale = R(0.75, 1.35)
    const grade = Math.min(1, Math.hypot(height(x + 0.33, z) - h, height(x, z + 0.33) - h) / 0.33)
    const c = C('#6fbc43')
      .lerp(C('#c9ed55'), 0.45 + f * 0.15)
      .lerp(C('#369859'), rand() * 0.42)
      .multiplyScalar(1 - 0.38 * grade * grade)
    const key = Math.floor(x / 14) + ',' + Math.floor(z / 14)
    if (!tiles.has(key)) tiles.set(key, [])
    tiles.get(key).push([x, h - 0.035, z, scale, R(0.18, 0.46) * scale, scale, rand() * tau, c])
    if ((f > 1.1 || f < -1.55 || rand() < 0.026) && rand() < 0.52) {
      const color = C(
        f < -1.55
          ? pick(['#8ea1ff', '#a19aff', '#726bff', '#e4cfff'])
          : pick(['#fffef1', '#fffef1', '#ffe153', '#fffef1'])
      )
      for (let j = 0; j < 3; j++) {
        const u = x + R(-0.26, 0.26),
          v = z + R(-0.26, 0.26),
          k = R(0.65, 1.28)
        if (!flowers.has(key)) flowers.set(key, [])
        flowers
          .get(key)
          .push([u, height(u, v), v, k * 0.72, R(0.82, 1.41), k * 0.72, rand() * tau, color])
      }
    }
  }
  const blades = bladeGeometry(),
    grassMat = leafy(
      new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true, emissive: 0x102509 }),
      'max(0.,position.y)*(.074*wave+.049)',
      'grass'
    )
  const nearby = []
  for (const tile of tiles.values()) nearby.push(instanced(scene, blades, grassMat, tile))
  const flowerMat = leafy(
    new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true, emissive: 0x141319 }),
    'position.y*(.088*wave+.084)',
    'flower'
  )
  for (const tile of flowers.values()) nearby.push(instanced(scene, blossom, flowerMat, tile))
  for (let i = 0; i < 1150; i++) {
    const x = R(-56, 55),
      z = R(-62, 58),
      y = height(x, z),
      k = R(0.12, 1.45)
    if (y < -0.6 || trail(x, z) < 2 + k || bells.some(([a, b]) => Math.hypot(a - x, b - z) < 3)) continue
    if (y > 1 && rand() < 0.6) continue
    const stone = rock(
      stones,
      pick(['#778792', '#938e96', '#69888a', '#8d929e']),
      x,
      y - 0.12,
      z,
      k,
      k * 0.62,
      k * 0.86
    )
    stone.rotation.set(R(-0.3, 0.3), R(0, 6), R(-0.4, 0.4))
    if (k > 0.55) block(x, z, k * 0.68, k * 0.53)
  }
  districts(stones)
  function tree(x, z, k, pink) {
    if (pathDistance(x, z) < 3.2 || (x < -97 && z > 73)) return
    for (const h of keepers)
      if (Math.hypot(x - h.x, z - h.z - 0.81) < 2.55) x = h.x + Math.sign(h.x - x || 1) * 3.75
    const y = height(x, z)
    if (
      y < 0.7 ||
      Math.hypot(x + 23.65, z + 20.18) < 3 ||
      (Math.abs(x + 23.3) < 1.9 && z < -10 && z > -21)
    )
      return
    block(x, z, k * 0.32, k * 3.6, y, 'tree')
    forest.push({ x, z, k, pink })
    const t = group(trees, x, y, z)
    t.scale.setScalar(k)
    const bark = '#684550'
    pole(t, bark, [0, -0.5, 0], [0.13, 1.65, 0], 0.35, 0.22)
    pole(t, bark, [0.13, 1.6, 0], [-0.22, 3.5, 0.16], 0.23, 0.11)
    const hue = pink
      ? ['#f989aa', '#ffb6c4', '#ffccda', '#e875a0']
      : ['#88bf36', '#acd949', '#68ae42', '#429956']
    for (let j = 0; j < 8; j++) {
      const a = j * 2.4,
        r = R(1, 2.25),
        u = cos(a) * r,
        v = sin(a) * r,
        h = R(2.9, 4.25)
      pole(t, bark, [0, 1.25 + j * 0.23, 0], [u * 0.63, h - 0.66, v * 0.66], 0.14, 0.09)
      pole(t, bark, [u * 0.63, h - 0.66, v * 0.66], [u, h, v], 0.1, 0.047)
      pole(t, bark, [u * 0.3, -0.15, v * 0.3], [0, 0.82, 0], 0.11, 0.15)
      for (let b = 0; b < 7; b++) {
        const w = R(0.52, 1.12),
          sy = h + R(-0.12, 0.76)
        leaves.push([
          x + k * (u + R(-0.75, 0.75)),
          y + k * sy,
          z + k * (v + R(-0.75, 0.75)),
          k * w * 1.45,
          k * w * 0.84,
          k * w * 1.35,
          rand() * tau,
          C(pick(hue)).multiplyScalar(0.62 + (sy - 2.8) * 0.28),
        ])
      }
    }
    for (let b = 0; b < 12; b++)
      leaves.push([
        x + k * R(-1, 1),
        y + k * R(4.6, 5.36),
        z + k * R(-1, 1),
        k * 1.54,
        k * 0.93,
        k * 1.45,
        rand() * tau,
        C(pick(hue)),
      ])
  }
  for (let i = 0; i < 155; i++) {
    const x = R(-51, 49),
      z = R(-59, 54)
    if (
      trail(x, z) < 4 ||
      Math.hypot(x, z - 28) < 12 ||
      bells.some(([a, b]) => Math.hypot(a - x, b - z) < 6) ||
      (x > -10 && x < 19 && z > 2)
    )
      continue
    tree(x, z, R(0.86, 1.89), rand() < 0.23)
  }
  for (const args of [
    [-7.1, 24, 1.36, true],
    [10.8, 21, 0.85, false],
    [-30, -14, 1.48, true],
    [-21, -17, 1.25, true],
    [16, 6, 1.1, true],
    [-12, 11, 0.91, false],
  ])
    tree(...args)
  for (let j = 0; j < 96; j++) {
    const x = R(50, 145),
      z = R(-48, 80)
    if (
      Math.abs(x - 90) < 14 ||
      trail(x, z) < 5 ||
      height(x, z) < 1.8 ||
      forest.some((o) => Math.hypot(o.x - x, o.z - z) < 7)
    )
      continue
    tree(x, z, R(0.86, 2.03), j % 9 === 0)
  }
  for (const t of [
    [79, 48, 1.82, false],
    [101, 38, 1.39, false],
    [71, 19, 2.1, true],
    [97, -30, 1.58, false],
    [82, -34, 1.22, true],
  ])
    tree(...t)
  for (let i = 0; i < 93; i++) {
    const x = R(-112, 47),
      z = R(-72, 82)
    if (
      (x > -52 && z > -60 && z < 55) ||
      trail(x, z) < 4.7 ||
      height(x, z) < 1.85 ||
      (x < -70 && z > -34 && z < -9) ||
      forest.some((o) => Math.hypot(o.x - x, o.z - z) < 7)
    )
      continue
    tree(x, z, R(0.92, 2.08), i % 11 === 0)
  }
  for (const [x, z, k, pink] of [
    [-107, 56, 1.44],
    [-116, 45, 1.6],
    [-108, 29, 1.5, true],
    [-118, 18, 1.96],
    [-105, 1, 1.17],
    [-91, -11, 1.44, true],
  ])
    tree(x, z, k, !!pink)
  // Broken bands of pale stone and low foliage along the valley escarpment.
  // Use a private seed so that editing the verge leaves western routes intact.
  let localSeed = 8149
  const scatter = () => (localSeed = (Math.imul(localSeed, 1664525) + 1013904223) >>> 0) / 4294967296
  const ridge = group(scene)
  for (const side of [-1, 1]) {
    for (let row = 0; row < 41; row++) {
      const z = -32 + row * 2.41 + scatter()
      let x = 90 + side * 18
      for (let step = 0; step < 35; step++) {
        if (height(x + side, z) - height(x, z) > 1.09) break
        x += side * 0.4
      }
      const base = height(x, z),
        rise = height(x + side * 3, z) - base
      if (base < 0.92 || rise < 2.22 || trail(x, z) < 3) continue
      const w = 1.08 + scatter() * 0.84
      const h = rise * (0.72 + 0.36 * scatter())
      const edge = rock(
        ridge,
        scatter() < 0.53 ? '#adb3bf' : '#99a4b8',
        x + side * w * 0.66,
        base + h * 0.22,
        z,
        w,
        h * 0.83,
        1.12 + scatter() * 1.14
      )
      edge.rotation.set(0.16 * scatter(), scatter() * 0.5, side * (0.24 * scatter() - 0.12))
      block(x + side * w * 0.66, z, w * 0.79, h, base - 0.31)
      for (let j = 0; j < 4; j++) {
        const u = x - side * (1 + scatter() * 2.6),
          v = z + scatter() * 2.6 - 1.3,
          y = height(u, v)
        if (y < 0.73 || trail(u, v) < 2.45) continue
        const k = 0.25 + 0.58 * scatter()
        rock(ridge, j % 2 ? '#abb0b6' : '#9ca5ad', u, y - 0.06, v, k, k * 0.65, k * 0.93).rotation.y =
          j * 1.91
        for (let a = 0; a < 3; a++) {
          const q = u + scatter() - 0.5,
            r = v + scatter() - 0.5
          leaves.push([
            q,
            height(q, r) + k * 0.36,
            r,
            k * 0.7,
            k * 0.52,
            k * 0.68,
            scatter() * tau,
            C(['#438659', '#77ab38', '#88b938'][a]),
          ])
        }
      }
    }
  }
  if (ridge.children.length) districts(ridge)
  const timber = districts(trees)
  const bark = timber[0].material.clone()
  bark.onBeforeCompile = timber[0].material.onBeforeCompile
  cloudShade(bark, true)
  for (const batch of timber) batch.material = bark
  const puff = new T.IcosahedronGeometry(1, 0)
  const att = puff.attributes.position
  for (let i = 0; i < att.count; i++) {
    const v = V().fromBufferAttribute(att, i)
    v.multiplyScalar(1 + 0.09 * sin(v.x * 17 + v.y * 31 + v.z * 47))
    att.setXYZ(i, ...v.toArray())
  }
  const canopy = leafy(
    new T.MeshLambertMaterial({ side: T.DoubleSide, emissive: 0x211720 }),
    '.046*wave',
    'tree'
  )
  canopy.colorWrite = false
  canopy.depthWrite = false
  if (!tablet)
    instanced(
      scene,
      puff,
      canopy,
      leaves.map(([x, y, z, w, h, d, a, c]) => [x, y, z, w * 0.54, h * 0.6, d * 0.54, a, c]),
      true
    )
  // Each tuft has its own lit edge, interrupted by individual leaves.
  // Preserve the deterministic sequence used by the independent scenery layers.
  for (let i = 0; i < 1240; i++) rand()
  function crown(cherry) {
    const sprig = foliageTexture(cherry)
    const planes = new T.PlaneGeometry(cherry ? 2.65 : 2.56, cherry ? 2.41 : 2.31)
    const spray = new T.MeshBasicMaterial({ map: sprig, alphaTest: 0.48, side: T.DoubleSide })
    spray.onBeforeCompile = (s) => {
      s.uniforms.dusk = dusk
      s.uniforms.amber = amber
      s.fragmentShader = 'uniform float dusk,amber;\n' + s.fragmentShader
      s.uniforms.windTime = clock
      s.vertexShader =
        'uniform float windTime;\n' +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `
 vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 mvPosition.xy+=smoothstep(1.,3.2,-mvPosition.z)*position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
 mvPosition.x+=sin(windTime*1.6+instanceMatrix[3].x*2.+position.y)*.089;
 gl_Position=projectionMatrix*mvPosition;`
        )
      s.fragmentShader = s.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
 diffuseColor.rgb*=vec3(.83,.89,.98)*(.37+vMapUv.y*.94)+vec3(.31,.27,.11)*smoothstep(.56,.85,vMapUv.y);
 diffuseColor.rgb+=vec3(.015,.028,.042)*(1.-vMapUv.y);
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,.603,.529),smoothstep(0.,1.,amber));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.3,.63),smoothstep(0.,1.,dusk));`
      )
    }
    instanced(
      scene,
      planes,
      cloudShade(spray, true),
      leaves.filter((row) => row[7].r > row[7].g === cherry)
    )
  }
  crown(true)
  crown(false)

  return (cam, pos) => {
    visitor.value.copy(pos)
    for (const tile of nearby) {
      if (!tile) continue
      const a = tile.boundingSphere
      if (a) {
        const d = a.center.distanceTo(cam.position)
        tile.visible = d < (tablet ? [19, 26, 34] : [26, 39, 46])[quality.level]
        const coverage =
          (tablet ? [0.45, 0.64, 0.85] : [0.66, 1, 1])[quality.level] *
          Math.min(1, Math.pow((tablet ? [8, 10, 12] : [10, 13, 18])[quality.level] / d, 2))
        tile.count = Math.ceil(tile.instanceMatrix.count * coverage)
      }
    }
  }
}
