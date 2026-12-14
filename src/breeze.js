import { T, V, C, tau, sin, cos, paint, R, pick } from './art.js'
import { height, clock, clamp } from './land.js'
import { dusk } from './skytime.js'
const candidateCenters = [
  [-3, 29],
  [1, 22],
  [6, 15],
  [11, 9],
  [-23, -9],
  [-18, -16],
  [-10, -25],
  [4, -42],
  [-40, 24],
  [22, 44],
  [19, 14],
  [37, -19],
]
export function breeze(scene) {
  const seeds = []
  for (const [cx, cz] of candidateCenters) {
    for (let i = 0; i < 6; i++) {
      const x = cx + R(-2.7, 2.7),
        z = cz + R(-2, 2)
      seeds.push({
        x,
        z,
        phase: R(0, tau),
        y: height(x, z) + 0.9,
        f: R(1.3, 2.6),
        size: R(0.046, 0.103),
        color: pick(['#48d8ff', '#ffab2f', '#fff2b4', '#fff7e5', '#60e2ea']),
      })
    }
  }
  const wingTex = paint(128, (ctx) => {
    ctx.fillStyle = 'white'
    ctx.beginPath()
    ctx.moveTo(0, 56)
    ctx.bezierCurveTo(32, 19, 119, -21, 118, 24)
    ctx.bezierCurveTo(119, 58, 75, 74, 56, 72)
    ctx.bezierCurveTo(94, 114, 45, 144, 25, 112)
    ctx.quadraticCurveTo(6, 87, 0, 56)
    ctx.fill()
    ctx.lineWidth = 8
    ctx.strokeStyle = '#525581'
    ctx.stroke()
    ctx.fillStyle = '#eddac6'
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.arc(96 + i * 3, 21 + 7 * i, 3, 0, tau)
      ctx.fill()
    }
  })
  const geo = new T.PlaneGeometry(1.25, 1.35)
  geo.translate(0.61, 0, 0)
  const wings = new T.InstancedMesh(
    geo,
    new T.MeshBasicMaterial({ map: wingTex, side: T.DoubleSide, alphaTest: 0.31 }),
    seeds.length * 2
  )
  wings.frustumCulled = false
  scene.add(wings)
  const temp = new T.Object3D()
  seeds.forEach(({ color }, i) => {
    wings.setColorAt(i * 2, C(color))
    wings.setColorAt(i * 2 + 1, C(color))
  })
  // Transparent wind ribbons with a travelling crest. Faint at rest, brightest during flight.
  const streamGeo = new T.PlaneGeometry(1, 1, 60, 1)
  const gusts = new T.InstancedMesh(
    streamGeo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { time: clock, dusk },
      vertexShader: `
 uniform float time;
 varying vec2 coord;
 varying float fade;
 void main(){
 float n=float(gl_InstanceID);
 float stage=fract(time*.21+n*.347);
 float t=stage*8.+n;
 float phase=position.x+stage;
 vec3 p=vec3(position.x*8.+stage*11.,sin(phase*4.+t)*.27+position.y*.057,cos(phase*6.+t)*.43);
 p.y+=sin(position.x*8.+n+time)*.18;
 coord=uv;
 fade=sin(stage*3.14159);
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,
      fragmentShader: `
 uniform float dusk;
 varying vec2 coord;varying float fade;
 void main(){
 float a=pow(sin(coord.x*3.14159),2.)*(1.-abs(coord.y*2.-1.));
 gl_FragColor=vec4(mix(vec3(.92,1.,.85),vec3(.31,.78,1.),dusk),a*fade*.47);
 }`,
    }),
    50
  )
  for (let i = 0; i < 50; i++) {
    const x = R(-52, 35),
      z = R(-54, 50)
    temp.position.set(x, Math.max(0.6, height(x, z)) + R(1.3, 7.4), z)
    temp.rotation.y = R(-0.33, 0.33)
    temp.updateMatrix()
    gusts.setMatrixAt(i, temp.matrix)
  }
  gusts.frustumCulled = false
  scene.add(gusts)
  const flareTex = paint(256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    for (const [k, a] of [
      [0, 1],
      [0.08, 0.46],
      [0.27, 0.145],
      [1, 0],
    ])
      g.addColorStop(k, 'rgba(255,242,172,' + a + ')')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 24; i++) {
      ctx.save()
      ctx.translate(128, 128)
      ctx.rotate((tau * i) / 24 + 0.15)
      ctx.fillStyle = 'rgba(255,245,200,' + (i % 6 === 0 ? 0.74 : 0.16) + ')'
      ctx.beginPath()
      ctx.moveTo(0, -3)
      ctx.lineTo(i % 6 === 0 ? 121 : 46, 0)
      ctx.lineTo(0, 3)
      ctx.fill()
      ctx.restore()
    }
  })
  const flare = new T.Sprite(
    new T.SpriteMaterial({
      map: flareTex,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      fog: false,
    })
  )
  flare.scale.setScalar(89)
  scene.add(flare)
  const direction = V(-0.736, 0.445, -0.795).normalize()
  return (t, dt, pos, cam) => {
    flare.position.copy(cam.position).addScaledVector(direction, 106)
    flare.material.opacity = (1 - dusk.value) * 0.94
    seeds.forEach((p, i) => {
      const q = t * p.f + p.phase
      const x = p.x + cos(q * 0.61) * 1.38 + 0.2 * sin(q * 1.16),
        z = p.z + sin(q * 0.74) * 0.87
      const nearby = clamp(1 - Math.hypot(x - pos.x, z - pos.z) / 2.32)
      const y = Math.max(0.4, height(x, z)) + 0.77 + 0.24 * sin(q) + 0.09 * sin(q * 3.4) + nearby * 1.2
      const size = p.size * clamp((19 - Math.hypot(x - cam.position.x, z - cam.position.z)) * 0.18)
      temp.position.set(x, y, z)
      for (let j = 0; j < 2; j++) {
        const s = j === 0 ? 1 : -1
        temp.scale.set(size * s, size, size)
        temp.rotation.set(
          0.62 + sin(q) * 0.24,
          -q * 0.53,
          s * (0.53 + 0.79 * sin(t * 19 + p.phase)),
          'YXZ'
        )
        temp.updateMatrix()
        wings.setMatrixAt(i * 2 + j, temp.matrix)
      }
    })
    wings.instanceMatrix.needsUpdate = true
  }
}
