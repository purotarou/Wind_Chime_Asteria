import {
  T,
  pi,
  tau,
  sin,
  cos,
  group,
  tube,
  ball,
  ring,
  rock,
  box,
  pole,
  glow,
  paint,
  mesh,
} from './art.js'
import { finishVillage } from './glaze.js'
import { clock } from './land.js'
const gold = '#ffd170',
  brass = '#c99245',
  blue = '#264769',
  bone = '#fff1d6'
const enamel = ['#229c9c', '#da5671', '#426bb1']
let dial
function stars() {
  return (dial ??= paint(1024, (ctx, size) => {
    ctx.translate(size / 2, size / 2)
    ctx.strokeStyle = ctx.fillStyle = '#fff'
    ctx.lineCap = 'round'
    const circle = (r, w, a = 0, b = tau) => {
      ctx.lineWidth = w
      ctx.beginPath()
      ctx.arc(0, 0, r, a, b)
      ctx.stroke()
    }
    circle(326, 3)
    circle(339, 4)
    circle(425, 2)
    circle(432, 2)
    for (let i = 0; i < 12; i++) {
      ctx.save()
      ctx.rotate((i * tau) / 12)
      circle(449, 5, -0.189, 0.189)
      const major = i % 3 === 0
      ctx.lineWidth = major ? 6 : 4
      ctx.beginPath()
      ctx.moveTo(major ? 241 : 293, 0)
      ctx.quadraticCurveTo(337, 5, 361, 42)
      ctx.lineTo(major ? 505 : 462, 0)
      ctx.lineTo(361, -42)
      ctx.quadraticCurveTo(337, -5, major ? 241 : 293, 0)
      ctx.stroke()
      ctx.fill(new Path2D('M344 0l26 -21 53 21 -53 21Z'))
      ctx.rotate(pi / 12)
      ctx.fill(new Path2D('M344 0Q394 -2 396 -45Q398 -2 430 0Q398 2 396 45Q395 2 344 0'))
      circle(293, 4, -0.146, 0.146)
      for (const sign of [-1, 1]) {
        ctx.save()
        ctx.rotate(sign * 0.131)
        ctx.beginPath()
        ctx.arc(408, 0, 6, 0, tau)
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
    }
  }))
}

// One working pendulum with a separate clapper. The three bells share a
// brass casting, and each region inlays it with its own enamel.
export function chimeStone(g, region, moving) {
  const jewel = enamel[region]
  tube(g, '#b49b86', 0, 0.06, 0, 1.29, 1.42, 0.36, 32)
  tube(g, brass, 0, 0.24, 0, 1.18, 1.28, 0.088, 32)
  tube(g, bone, 0, 0.316, 0, 1.16, 1.18, 0.1, 32)
  for (const [r, w, c] of [
    [1.12, 0.023, gold],
    [0.934, 0.013, blue],
    [0.769, 0.019, brass],
    [0.71, 0.013, jewel],
  ])
    ring(g, c, 0, 0.37, 0, r, w).rotation.x = pi / 2
  for (let i = 0; i < 16; i++) {
    const q = group(g)
    q.rotation.y = (tau * i) / 16
    rock(q, i % 2 ? gold : jewel, 0, 0.372, 0.826, 0.041, 0.012, i % 2 ? 0.084 : 0.172)
  }
  for (const s of [-1, 1]) {
    const q = group(g, s * 0.743, 0.36, 0)
    tube(q, bone, 0, 0.205, 0, 0.172, 0.229, 0.41, 8)
    tube(q, blue, 0, 0.55, 0, 0.079, 0.177, 0.582, 8)
    tube(q, brass, 0, 0.373, 0, 0.19, 0.199, 0.107, 8)
    tube(q, gold, 0, 0.78, 0, 0.137, 0.132, 0.066, 8)
    pole(q, blue, [0, 0.68, 0], [s * 0.163, 1.468, 0], 0.092, 0.041)
    rock(q, gold, 0, 0.91, 0, 0.112, 0.21, 0.124)
    rock(q, jewel, 0, 0.92, 0.074, 0.084, 0.149, 0.064)
    for (let i = 0; i < 3; i++) {
      const f = group(q, s * (0.128 + i * 0.061), 0.931 - i * 0.036, -0.026)
      f.rotation.z = -s * (0.42 + i * 0.197)
      rock(f, i === 1 ? jewel : bone, 0, 0.218, 0, 0.086, 0.352 - i * 0.042, 0.061)
      rock(f, brass, 0, 0.394 - i * 0.06, 0.026, 0.051, 0.162, 0.039)
    }
  }
  const y = 1.999
  ring(g, blue, 0, y, 0, 0.956, 0.067, 72)
  ring(g, gold, 0, y, 0.047, 0.974, 0.023, 72)
  ring(g, brass, 0, y, -0.047, 0.975, 0.028, 72)
  ring(g, gold, 0, y, 0, 0.836, 0.015, 72)
  for (let i = 0; i < 32; i++) {
    const q = group(g, 0, y, 0)
    q.rotation.z = (i * tau) / 32
    box(q, gold, 0, 0.886, 0.038, 0.022, i % 4 ? 0.085 : 0.204, 0.042)
    if (i % 4 === 0) {
      rock(q, gold, 0, 0.988, 0, 0.089, 0.161, 0.084)
      rock(q, jewel, 0, 0.989, 0.049, 0.05, 0.107, 0.048)
    }
  }
  rock(g, gold, 0, 3.058, 0, 0.152, 0.306, 0.117)
  rock(g, jewel, 0, 3.065, 0.066, 0.099, 0.19, 0.071)
  pole(g, brass, [0, 2.51, 0], [0, 2.867, 0], 0.019)
  ring(g, brass, 0, 2.689, 0, 0.066, 0.021)
  finishVillage(g)
  const bell = group(g, 0, 2.53, 0)
  ring(bell, gold, 0, -0.078, 0, 0.078, 0.023)
  ball(bell, gold, 0, -0.313, 0, 0.206, 0.181, 0.206, 24)
  tube(bell, brass, 0, -0.398, 0, 0.181, 0.221, 0.231, 32)
  tube(bell, gold, 0, -0.558, 0, 0.207, 0.258, 0.268, 32)
  tube(bell, brass, 0, -0.714, 0, 0.241, 0.36, 0.17, 32)
  tube(bell, blue, 0, -0.791, 0, 0.326, 0.373, 0.082, 32)
  tube(bell, gold, 0, -0.832, 0, 0.376, 0.389, 0.047, 32)
  tube(bell, blue, 0, -0.855, 0, 0.302, 0.339, 0.024, 32)
  for (const [r, h, w, c] of [
    [0.192, -0.272, 0.029, jewel],
    [0.208, -0.329, 0.018, gold],
    [0.211, -0.471, 0.013, bone],
    [0.273, -0.661, 0.014, gold],
    [0.311, -0.732, 0.018, bone],
    [0.373, -0.85, 0.028, gold],
  ]) {
    ring(bell, c, 0, h, 0, r, w, 32).rotation.x = pi / 2
  }
  for (let i = 0; i < 10; i++) {
    const q = group(bell)
    q.rotation.y = (i * tau) / 10
    rock(q, jewel, 0, -0.573, 0.238, 0.049, 0.109, 0.025).rotation.x = -0.21
    rock(q, bone, 0, -0.573, 0.259, 0.028, 0.069, 0.011).rotation.x = -0.21
    ball(q, gold, 0, -0.787, 0.362, 0.015, 0.017, 0.015, 7)
  }
  finishVillage(bell)
  const tassel = group(bell, 0, -0.783, 0)
  tube(tassel, brass, 0, -0.088, 0, 0.022, 0.016, 0.19, 8)
  ball(tassel, gold, 0, -0.18, 0, 0.093, 0.095, 0.093, 16)
  rock(tassel, jewel, 0, -0.317, 0, 0.052, 0.097, 0.052)
  finishVillage(tassel)
  const light = glow(g, 0xffbd38, 0, 2, -0.135, 3.36)
  const glyph = new T.Sprite(
    new T.SpriteMaterial({
      map: stars(),
      color: 0xfff2a3,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  g.add(glyph)
  glyph.position.set(0, 2, 0.046)
  const disc = mesh(
    g,
    new T.PlaneGeometry(2, 2),
    new T.MeshBasicMaterial({
      map: stars(),
      transparent: true,
      color: 0x9ffffb,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    0,
    0.397,
    0
  )
  disc.rotation.x = -pi / 2
  disc.castShadow = disc.receiveShadow = false
  let struck = -25
  moving.push((t) => {
    const since = t - struck
    const flash = Math.exp(-Math.max(0, since) * 1.98)
    const active = bell.scale.x > 1.01
    bell.rotation.z = sin(t * 2) * 0.095 + 0.57 * Math.exp(-since * 1.13) * sin(9 * since)
    tassel.rotation.z =
      0.156 * sin(t * 2 - 0.93) + 0.43 * Math.exp(-since * 0.88) * sin(9 * since - 1.03)
    light.scale.setScalar(2.97 + 0.39 * sin(t * 3) + flash * 4.88)
    light.material.opacity = 0.787 + 0.18 * sin(t * 3) * 0.52 + 0.15 * flash
    glyph.visible = since < 2.18
    if (glyph.visible) {
      glyph.scale.setScalar(1.55 + 4.3 * (1 - Math.exp(-since * 1.53)))
      glyph.material.rotation = 0.73 * since
      glyph.material.opacity = 1 - T.MathUtils.smoothstep(since, 0.59, 2.15)
    }
    disc.visible = active
    disc.scale.setScalar(1.15 + 1.39 * flash)
    disc.rotation.z = -t * 0.47
    disc.material.opacity = 0.36 + flash * 0.51
  })
  return { g, light, bell, resonate: (t) => (struck = t) }
}

export function breezeColumn(scene, x, y, z) {
  const pos = [],
    uv = [],
    indices = []
  for (let n = 0; n < 5; n++) {
    const length = 137
    for (let j = 0; j <= length; j++) {
      const u = j / length
      const a = u * 12.34 + (n * tau) / 5
      const d = 1.17 + 0.57 * sin(u * 5.5 + 1) + 0.29 * sin(u * 9.7 + 0.9 * n) + u * 0.9
      const q = pos.length / 3
      for (const s of [-1, 1]) {
        pos.push(sin(a) * d, u * 10.78 + s * (n % 2 ? 0.021 : 0.056), cos(a) * d)
        uv.push(s * 0.5 + 0.5, u + n * 1.378)
      }
      if (j) indices.push(q - 2, q - 1, q, q, q - 1, q + 1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  const bands = mesh(
    scene,
    geo,
    new T.ShaderMaterial({
      uniforms: { time: clock },
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      vertexShader: `varying vec2 v;varying float h;
      void main(){v=uv;h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;varying float h;uniform float time;
      void main(){
        float edge=1.-abs(2.*v.x-1.);
        float a=.5+.5*sin(v.y*17.1-time*2.31);
        float w=smoothstep(.04,.62,edge*a)*smoothstep(.01,.93,h)*(1.-smoothstep(5.,10.73,h));
        vec3 c=mix(vec3(.09,.91,1.),vec3(.92,1.,.94),a*edge);
        gl_FragColor=vec4(c,w*(.452+.31*edge));
        #include <colorspace_fragment>
      }`,
    }),
    x,
    y + 0.35,
    z
  )
  bands.castShadow = bands.receiveShadow = false
  return bands
}
