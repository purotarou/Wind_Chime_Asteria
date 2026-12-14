import {
  T,
  V,
  pi,
  tau,
  sin,
  cos,
  paint,
  mesh,
  group,
  rock,
  ball,
  ring,
  sweep,
  bake,
  glow,
} from './art.js'
import { clock } from './land.js'
import { dusk } from './skytime.js'

function markings() {
  return paint(1024, (ctx, size) => {
    ctx.translate(size / 2, 0)
    const g = ctx.createLinearGradient(0, 0, 0, size)
    g.addColorStop(0, '#fffbd9')
    g.addColorStop(0.042, '#70fff4')
    g.addColorStop(0.22, '#1ea8b7')
    g.addColorStop(0.41, '#207fa8')
    g.addColorStop(0.69, '#294789')
    g.addColorStop(0.87, '#3871b5')
    g.addColorStop(0.966, '#5ee3e5')
    g.addColorStop(1, '#fffecb')
    ctx.fillStyle = g
    ctx.fillRect(-512, 0, size, size)
    function curve(path, color, weight = 0) {
      if (weight) {
        ctx.lineCap = 'round'
        ctx.strokeStyle = color
        ctx.lineWidth = weight
        ctx.stroke(new Path2D(path))
      } else {
        ctx.fillStyle = color
        ctx.fill(new Path2D(path))
      }
    }
    function star(x, y, w, h, col) {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(w, h)
      curve('M0 -1 Q.13 -.11 1 0 Q.13 .11 0 1 Q-.13 .11 -1 0 Q-.13 -.11 0 -1', col)
      ctx.restore()
    }
    for (const s of [-1, 1]) {
      ctx.save()
      ctx.scale(s, 1)
      curve('M0 0 H512 V160 Q309 75 147 210 Q60 294 0 172Z', '#b7f1ed78')
      curve('M0 52 Q64 233 145 161 T510 53', '#f9db86', 12)
      curve('M0 102 C103 551 214 -24 512 183', '#d9ffea', 6)
      curve(
        'M0 960 Q56 866 87 705 C179 317 274 766 411 212 Q419 421 369 541 C290 726 177 536 143 705 Q73 947 0 960',
        '#37bfc1'
      )
      curve(
        'M0 985 Q136 873 154 689 C238 455 371 843 469 222 C421 831 294 737 187 701 Q127 908 0 985',
        '#ffe5a1'
      )
      curve('M131 895 C196 595 307 971 427 560 Q354 873 214 788 Q179 781 131 895', '#b1f9ef')
      curve('M0 563 Q73 499 62 323 Q30 367 0 348Z', '#166b83')
      curve('M16 819 Q117 547 72 284', '#f7cc79', 6)
      curve('M16 831 Q131 549 100 328 C179 186 228 138 353 203', '#faf5cf', 4)
      star(211, 374, 49, 129, '#aff9f9')
      star(211, 374, 18, 44, '#327eae')
      star(138, 444, 17, 61, '#fff8c1')
      star(277, 329, 23, 81, '#ffe8a6')
      star(349, 224, 11, 37, '#ddffef')
      star(92, 749, 10, 35, '#fcf8b4')
      for (let i = 0; i < 86; i++) {
        const x = 76 + ((i * 57.33) % 396),
          y = 142 + ((i * 173.8) % 724)
        ctx.fillStyle = i % 4 ? '#b8fffdbc' : '#ffea9b'
        ctx.beginPath()
        ctx.ellipse(x, y, 1.24 + (i % 4) * 0.87, 2.28 + (i % 5) * 1.4, -0.26, 0, tau)
        ctx.fill()
      }
      ctx.restore()
    }
    star(0, 244, 56, 143, '#ffdfa5')
    star(0, 244, 31, 96, '#f6fff5')
    star(0, 711, 42, 149, '#ffdfa5')
    star(0, 711, 24, 117, '#91fff9')
  })
}

function membrane(p) {
  const verts = [],
    uv = [],
    indices = []
  const columns = 76,
    rows = 25
  // A swept leading edge, thick shoulder and thin trailing tip. The second
  // surface wraps underneath from the same boundary so no open edge shows.
  for (let side = 0; side < 2; side++)
    for (let i = 0; i <= columns; i++) {
      const u = (2 * i) / columns - 1,
        w = Math.abs(u)
      const span = 1.79 * u
      const top = 1.16 - 1.58 * w ** 1.25 - 0.131 * Math.exp(-w * w * 80)
      const back = -1.12 + 0.67 * w - 0.198 * sin(pi * w * 1.4) - 0.176 * w ** 4
      for (let j = 0; j <= rows; j++) {
        const t = j / rows
        const z = top + (back - top) * t
        const skin = Math.sin(pi * t) ** 0.61 * (0.188 * Math.exp(-27 * w * w) + 0.068 * (1 - w) ** 0.57)
        const y = -0.201 + 0.107 * w ** 1.91 + 0.042 * sin(t * pi + w * 6) + (side ? -0.81 : 0.67) * skin
        verts.push(span, y, z)
        uv.push((u + 1) * 0.5, 1 - t)
        const k = verts.length / 3 - 1
        if (i && j) {
          const a = k - rows - 2,
            b = k - 1,
            c = k,
            d = k - rows - 1
          if (side) indices.push(a, c, b, a, d, c)
          else indices.push(a, b, c, a, c, d)
        }
      }
    }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mat = new T.MeshStandardMaterial({
    map: markings(),
    roughness: 0.57,
    metalness: 0.06,
    side: T.DoubleSide,
  })
  const sail = mesh(p, geometry, mat)
  sail.castShadow = false
  return sail
}
function bend(material, velocity, phase, lit) {
  material.onBeforeCompile = (s) => {
    s.uniforms.waveTime = clock
    s.uniforms.effort = velocity
    s.uniforms.beat = phase
    s.uniforms.dusk = dusk
    s.vertexShader =
      'uniform float waveTime,effort,beat;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float wing=pow(smoothstep(.16,1.91,abs(position.x)),1.47);
      float phase=beat+position.z*1.54-abs(position.x)*1.58;
      float aft=smoothstep(.56,2.44,-position.z);
      transformed.y+=wing*(.206+.32*sin(phase)+.071*sin(phase*1.72));
      transformed.x+=.246*aft*sin(beat+position.z*2.37);
      transformed.y+=aft*(.125+sin(waveTime*3.44+position.z*2.93)*.098);
      transformed.z+=wing*.063*cos(phase);
    `
      )
    if (lit)
      s.fragmentShader =
        'uniform float dusk;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float moonlight=smoothstep(.19,.76,diffuseColor.g);
        outgoingLight+=diffuseColor.rgb*(.179+moonlight*(.321+.66*dusk));
        #include <opaque_fragment>`
        )
  }
  material.customProgramCacheKey = () => (lit ? 'tidewing' : 'tidecrest')
}

export function skate(scene) {
  const root = group(scene)
  const board = group(root)
  const sail = membrane(board),
    body = group(board)
  const gold = '#ffcd69',
    shell = '#fff6ce',
    aqua = '#33e2df',
    deep = '#185888'
  for (const s of [-1, 1]) {
    const track = [
      [0.197 * s, -0.151, 0.694],
      [0.285 * s, -0.14, 1.046],
      [0.351 * s, -0.081, 1.211],
      [0.449 * s, 0.048, 1.31],
      [0.514 * s, 0.129, 1.286],
    ]
    sweep(body, deep, track, 0.078, 8)
    sweep(
      body,
      gold,
      track.map(([x, y, z]) => [x, y + 0.064, z + 0.022]),
      0.017
    )
    ball(body, shell, s * 0.491, 0.103, 1.296, 0.091, 0.083, 0.097, 12)
    ball(body, aqua, s * 0.504, 0.124, 1.339, 0.069, 0.08, 0.082, 12)
    ball(body, '#247ea0', s * 0.351, -0.133, 0.711, 0.116, 0.119, 0.136, 16)
    ball(body, gold, s * 0.389, -0.108, 0.784, 0.084, 0.086, 0.069, 16)
    ball(body, '#162654', s * 0.405, -0.104, 0.805, 0.066, 0.068, 0.059, 16)
    ball(body, '#fffcf0', s * 0.435, -0.081, 0.851, 0.018, 0.022, 0.024, 10)
    const tail = [
      [s * 0.069, -0.14, -0.81],
      [s * 0.129, -0.161, -1.07],
      [s * 0.232, -0.134, -1.391],
      [s * 0.143, -0.096, -1.91],
      [s * 0.385, -0.063, -2.293],
    ]
    sweep(body, aqua, tail, 0.029)
    sweep(
      body,
      shell,
      tail.map(([x, y, z]) => [x, y + 0.02, z]),
      0.012
    )
    const jewel = rock(body, gold, s * 0.385, -0.058, -2.305, 0.079, 0.034, 0.153)
    jewel.rotation.y = -s * 0.62
    rock(body, aqua, s * 0.394, -0.034, -2.346, 0.052, 0.032, 0.101).rotation.y = -s * 0.62
    for (let i = 0; i < 5; i++) {
      const mark = rock(
        body,
        i === 1 ? shell : gold,
        s * (0.27 + i * 0.029),
        -0.028 - i * 0.009,
        0.463 - i * 0.147,
        0.022,
        0.015,
        0.052
      )
      mark.rotation.y = -s * 0.21
    }
    glow(root, 0x3cfadf, s * 0.478, 0.119, 1.31, 0.633)
  }
  ball(body, deep, 0, -0.183, 0.68, 0.317, 0.138, 0.441, 20)
  ball(body, shell, 0, -0.27, 0.764, 0.304, 0.106, 0.332, 20)
  rock(body, gold, 0, -0.018, 0.79, 0.127, 0.066, 0.23)
  rock(body, aqua, 0, 0.024, 0.78, 0.085, 0.046, 0.165)
  const halo = ring(body, gold, 0, -0.003, 0, 0.331, 0.018, 48)
  halo.rotation.x = pi / 2
  const detail = bake(body)
  detail.castShadow = false
  const phase = { value: 0 },
    velocity = { value: 0 }
  bend(detail.material, velocity, phase, false)
  bend(sail.material, velocity, phase, true)
  let gain = 0,
    bank = 0,
    prev = 0
  root.visible = false
  function update(dt, active, pos, yaw, speed, show) {
    const v = Math.min(1, speed / 11)
    const target = active ? 1 : 0
    gain += Math.sign(target - gain) * Math.min(dt * (active ? 4.3 : 2.41), Math.abs(target - gain))
    if (root.position.distanceTo(pos) > 5 && !active) gain = 0
    root.visible = show && gain > 0.01
    if (!root.visible) return
    phase.value += dt * (3.24 + 1.68 * v)
    velocity.value = v
    if (active) {
      if (gain <= 4.31 * dt) prev = yaw
      root.position.copy(pos)
      root.rotation.y = yaw
      const change = Math.atan2(sin(yaw - prev), cos(yaw - prev))
      const tilt = T.MathUtils.clamp((-change / Math.max(0.007, dt)) * 0.062, -0.264, 0.264)
      bank += (tilt - bank) * (1 - Math.exp(-9 * dt))
      prev = yaw
    }
    const bloom = 1 - (1 - gain) ** 2
    board.rotation.z = bank + 0.034 * sin(phase.value * 0.71)
    board.rotation.x = -0.013 * v + 0.021 * sin(phase.value)
    board.position.y = -0.31 * (1 - bloom)
    root.scale.set(bloom, bloom, bloom)
  }
  return { update }
}
