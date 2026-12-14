import { T, V, pi, sin, cos, mesh, group, rock, bake, ring, glow } from './art.js'
import { clamp } from './land.js'
import * as audio from './sound.js'

// The wind carries the player along the curve. Lateral control is entirely manual.
const route = [
  [4, 31, -40],
  [6, 24, -27],
  [13, 17, -15],
  [25, 15, -2],
  [30, 17, 13],
  [22, 26, 29],
  [4, 28, 36],
  [-14, 22, 31],
  [-27, 17, 20],
  [-32, 13, 5],
  [-22, 21, -10],
  [-9, 15, -15],
  [4, 11, -12],
  [14, 10, -18],
  [15, 20, -32],
  [7, 31, -44],
  [4, 34, -54],
  [0, 31, -66],
]
const lane = [
  0, 1.8, 3.3, 1.7, -1.1, -3.1, -2.1, 0.6, 3.2, 0.7, -2.4, -3.2, -1, 2.7, 1.5, -1.4, -3.2, -0.4, 2.8, 0,
]
export function flight(scene, fx, hud, save) {
  const spline = new T.CatmullRomCurve3(
    route.map((a) => V(...a)),
    false,
    'catmullrom',
    0.46
  )
  spline.arcLengthDivisions = 900
  const length = spline.getLength(),
    up = V(0, 1, 0)
  const root = group(scene)
  root.visible = false
  const gateMat = new T.MeshBasicMaterial({ color: 0xffe8a3, vertexColors: true, side: T.DoubleSide })
  const model = group(root)
  for (const [r, w, c] of [
    [2.19, 0.06, '#ffd568'],
    [2.04, 0.022, '#ffffe6'],
    [2.33, 0.025, '#fffad7'],
  ])
    ring(model, c, 0, 0, 0, r, w, 52)
  for (let i = 0; i < 12; i++) {
    const q = group(model)
    q.rotation.z = (i * pi) / 6
    rock(q, i % 3 ? '#ffde78' : '#fff9e1', 0, 2.19, 0, 0.12, i % 3 ? 0.18 : 0.52, 0.09)
  }
  const geo = bake(model).geometry
  root.remove(model)
  const gates = lane.map((x, i) => {
    const u = 0.053 + (0.889 * i) / (lane.length - 1)
    const p = spline.getPointAt(u),
      t = spline.getTangentAt(u),
      right = V().crossVectors(t, up).normalize()
    const g = group(root)
    g.position.copy(p).addScaledVector(right, x)
    g.position.y += 1.12
    g.lookAt(g.position.clone().add(t))
    const m = mesh(g, geo, gateMat)
    m.castShadow = false
    const shine = glow(g, 0xffcc47, 0, 0, 0, 4.34)
    shine.material.opacity = 0.46
    return { g, x, u, m, shine }
  })
  const ui = document.createElement('div')
  ui.id = 'race'
  ui.innerHTML =
    '<b>星渡りの航路</b><span></span><div><i></i></div><small>A・D または左右入力で光の環をくぐる</small><button>中断</button>'
  ui.hidden = true
  document.getElementById('hud').append(ui)
  let active = false,
    u = 0,
    x = 0,
    vel = 0,
    count = 0,
    index = 0,
    combo = 0,
    maxCombo = 0,
    perfect = 0,
    age = 0,
    roll = 0
  let onFinish
  ui.querySelector('button').onclick = () => {
    stop()
    onFinish(false)
  }
  function start(end) {
    onFinish = end
    active = true
    u = x = vel = count = index = combo = maxCombo = perfect = age = roll = 0
    root.visible = true
    document.getElementById('hud').classList.add('flying')
    ui.hidden = false
    gates.forEach(({ g }) => (g.visible = true))
    audio.chime([62, 69, 74, 78, 81], 0.11)
  }
  function stop() {
    active = false
    root.visible = false
    ui.hidden = true
    document.getElementById('hud').classList.remove('flying')
  }
  function tick(dt, input, pos, view, velocity, state) {
    age += dt
    const speed = 11.4 + Math.min(combo, 5) * 0.38
    u = Math.min(0.99, u + (dt * speed) / length)
    vel += (clamp(input, -1, 1) * 6.66 - vel) * (1 - Math.exp(-dt * 9))
    x = clamp(x + vel * dt, -5.2, 5.2)
    const forward = spline.getTangentAt(u),
      right = V().crossVectors(forward, up).normalize()
    pos.copy(spline.getPointAt(u)).addScaledVector(right, x)
    velocity
      .copy(forward)
      .multiplyScalar(speed)
      .addScaledVector(right, vel * 0.46)
    const next = spline
      .getPointAt(Math.min(u + 0.048, 1))
      .sub(pos)
      .addScaledVector(right, x)
      .normalize()
    const a = Math.atan2(-next.x, -next.z)
    view.yaw += Math.atan2(sin(a - view.yaw), cos(a - view.yaw))
    view.pitch = clamp(0.14 - next.y * 0.74, -0.42, 0.64)
    view.zoom = 6.7
    roll += (vel * 0.052 - roll) * (1 - Math.exp(-dt * 6))
    gates.forEach(({ g, m, shine }, i) => {
      g.visible = i >= index && i < index + 4
      if (!g.visible) return
      m.rotation.z = age * 0.48 + i
      shine.material.opacity = i === index ? 0.48 : 0.17
    })
    if (index < gates.length && u >= gates[index].u) {
      const gate = gates[index++],
        dx = Math.abs(x - gate.x)
      if (dx <= 2.09) {
        count++
        combo++
        maxCombo = Math.max(combo, maxCombo)
        if (dx < 0.7) perfect++
        fx.burst(gate.g.position, dx < 0.7 ? 0xffe89f : 0x79ffe7, 52)
        audio.chime(
          [69, 76, 81].map((q) => q + [0, 2, 5, 7, 9][(combo - 1) % 5]),
          0.06,
          0.11
        )
        ui.querySelector('small').textContent = (dx < 0.7 ? '中心通過　✦　' : '共鳴　') + combo + ' 連続'
      } else {
        combo = 0
        audio.rustle(0.15, 470, 0.32)
        ui.querySelector('small').textContent = '次の光へ'
      }
    }
    ui.querySelector('span').textContent = count + ' / ' + gates.length
    ui.querySelector('i').style.transform = 'scaleX(' + u + ')'
    if (u >= 0.983) {
      stop()
      const score = count * 100 + perfect * 25 + maxCombo * 10
      const record = score > state.best
      state.best = Math.max(state.best, score)
      save()
      audio.chime([62, 69, 74, 76, 78, 81, 86], 0.17, 0.18)
      onFinish(true)
      hud.area(count === 20 ? '天環の奏者' : count >= 15 ? '風を継ぐ者' : '星渡りの旅人')
      hud.toast(
        (record ? '新記録　' : '') +
          score +
          ' pt　・　通過 ' +
          count +
          ' / 20　・　最長 ' +
          maxCombo +
          ' 連続',
        5400
      )
    }
  }
  return {
    start,
    tick,
    stop,
    get active() {
      return active
    },
    get roll() {
      return roll
    },
    get progress() {
      return u
    },
    get offset() {
      return x
    },
  }
}
