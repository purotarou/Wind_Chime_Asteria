import { footsteps } from './stride.js'
import { cuffs, jacket, overskirt } from './regalia.js'
import { portrait } from './portrait.js'
import { scarf, pony, flexible } from './flow.js'
import { wing, stream } from './ribbons.js'
import {
  T,
  V,
  pi,
  sin,
  cos,
  mesh,
  group,
  rock,
  ball,
  box,
  tube,
  sweep,
  panel,
  loft,
  paint,
} from './art.js'
const skin = '#ffdcc8',
  navy = '#182042',
  blue = '#314274',
  gold = '#ffbd52',
  silk = '#fff9ea',
  teal = '#15979f',
  red = '#de3741',
  scarlet = '#ff5537'
import { finish, embroider, train } from './tailor.js'
function gem(g, x, y, z, k) {
  rock(g, gold, x, y, z, k, k * 1.38, k * 0.5)
  rock(g, '#31e5e4', x, y, z + Math.sign(z) * k * 0.23, k * 0.72, k * 1.06, k * 0.49)
}
export function hero(scene, model) {
  const root = group(scene),
    body = group(root, 0, 0.91, 0),
    coat = group(body),
    head = group(body, 0, 0.745, 0.017),
    skirt = group(body)
  const legs = [],
    arms = [],
    tails = [],
    locks = [],
    wings = [],
    trains = []
  head.scale.set(0.827, 0.85, 0.86)
  const expression = portrait(head)
  let faceMap
  function blink(t, mode) {
    faceMap = expression(t, mode)
  }
  blink(0)
  tube(coat, skin, 0, 0.525, 0, 0.077, 0.09, 0.21)
  loft(coat, navy, [
    [0, -0.03, 0, 0.171, 0.121],
    [0, 0.142, 0, 0.127, 0.104],
    [0, 0.233, 0, 0.137, 0.105],
    [0, 0.355, 0.022, 0.19, 0.142],
    [0, 0.452, 0, 0.209, 0.111],
    [0, 0.492, 0, 0.092, 0.091],
  ])
  for (const s of [-1, 1]) {
    panel(coat, silk, [
      [s * 0.165, 0.459, 0.069],
      [s * 0.023, 0.315, 0.17],
      [s * 0.068, 0.174, 0.098],
      [s * 0.156, 0.274, 0.086],
    ])
    sweep(
      coat,
      gold,
      [
        [s * 0.166, 0.46, 0.076],
        [s * 0.039, 0.314, 0.171],
        [s * 0.09, 0.171, 0.087],
      ],
      0.008
    )
    sweep(
      coat,
      gold,
      [
        [s * 0.163, 0.462, -0.072],
        [s * 0.105, 0.35, -0.111],
        [0, 0.18, -0.111],
      ],
      0.008
    )
  }
  for (const [h, r, d, c] of [
    [0.129, 0.143, 0.116, gold],
    [0.107, 0.15, 0.118, '#623c43'],
    [0.067, 0.155, 0.124, gold],
  ])
    tube(coat, c, 0, h, 0, r, r + 0.008, h === 0.107 ? 0.05 : 0.017, 30).scale.z = d / r
  gem(coat, 0, 0.094, 0.124, 0.047)
  ball(coat, red, 0, 0.485, 0, 0.208, 0.073, 0.157)
  ball(coat, scarlet, 0, 0.519, 0.01, 0.173, 0.051, 0.139)
  gem(coat, 0, 0.456, 0.159, 0.052)
  for (const s of [-1, 1]) {
    const bow = ball(coat, red, 0.085 * s, 0.445, -0.159, 0.118, 0.065, 0.052)
    bow.rotation.z = s * 0.46
    ball(coat, '#a22143', 0.11 * s, 0.446, -0.188, 0.073, 0.033, 0.025).rotation.z = s * 0.46
  }
  gem(coat, 0, 0.442, -0.218, 0.056)

  jacket(coat)
  embroider(coat)
  finish(coat)
  const pleats = overskirt(skirt)
  for (const s of [-1, 1]) {
    trains.push({ piece: train(body, s), s })
    const hip = group(body, s * 0.099, 0, 0),
      thigh = group(hip),
      knee = group(hip, 0, -0.423, 0),
      shin = group(knee)
    loft(thigh, '#303251', [
      [0, -0.452, 0, 0.061, 0.062],
      [0, -0.363, 0, 0.072, 0.075],
      [0, -0.137, 0, 0.096, 0.103],
      [0, 0, 0, 0.086, 0.094],
    ])
    tube(thigh, navy, 0, -0.377, 0, 0.089, 0.069, 0.149, 24)
    tube(thigh, teal, 0, -0.351, 0, 0.087, 0.085, 0.012, 24)
    tube(thigh, gold, 0, -0.332, 0, 0.087, 0.085, 0.006, 24)
    tube(thigh, gold, 0, -0.303, 0, 0.091, 0.09, 0.014)
    finish(thigh)
    ball(shin, navy, 0, 0, 0, 0.066, 0.071, 0.069)
    loft(shin, navy, [
      [0, -0.402, 0, 0.054, 0.068],
      [0, -0.318, 0, 0.049, 0.056],
      [0, -0.13, -0.012, 0.068, 0.081],
      [0, 0, 0, 0.062, 0.065],
    ])
    for (const h of [-0.108, -0.31, -0.36])
      tube(shin, h === -0.36 ? red : gold, 0, h, -0.006, 0.071, 0.07, 0.02)
    const ankle = group(knee, 0, -0.373, 0)
    ball(ankle, '#37243b', 0, -0.025, 0.047, 0.071, 0.067, 0.131)
    ball(ankle, '#171832', 0, -0.068, 0.051, 0.073, 0.03, 0.132)
    box(ankle, gold, 0, -0.063, -0.027, 0.101, 0.052, 0.07)
    gem(shin, 0, -0.096, 0.069, 0.026)
    sweep(
      shin,
      gold,
      [
        [0, -0.108, -0.09],
        [s * 0.035, -0.21, -0.07],
        [0, -0.334, -0.071],
      ],
      0.004
    )
    rock(shin, gold, 0, -0.164, -0.095, 0.023, 0.044, 0.012)
    rock(shin, teal, 0, -0.164, -0.101, 0.014, 0.035, 0.01)
    for (let j = 0; j < 3; j++) box(shin, gold, 0, -0.32 - j * 0.025, 0.066, 0.074, 0.009, 0.011)
    finish(shin)
    sweep(
      ankle,
      gold,
      [
        [s * 0.064, -0.032, 0.013],
        [s * 0.067, -0.04, 0.081],
        [s * 0.043, -0.032, 0.151],
        [0, -0.02, 0.169],
      ],
      0.004
    )
    rock(ankle, teal, 0, 0.014, 0.121, 0.015, 0.011, 0.022)
    finish(ankle)
    legs.push({ hip, knee, ankle, s })
    const arm = group(body, s * 0.195, 0.421, 0),
      upper = group(arm),
      fore = group(arm, 0, -0.276, 0)
    ball(upper, silk, 0, -0.073, 0, 0.088, 0.119, 0.096)
    tube(upper, blue, 0, -0.204, 0, 0.065, 0.046, 0.172)
    for (const h of [-0.131, -0.169]) tube(upper, gold, 0, h, 0, 0.078, 0.073, 0.015)
    rock(upper, teal, s * 0.083, -0.074, 0, 0.02, 0.047, 0.034)
    loft(fore, silk, [
      [0, -0.244, 0, 0.084, 0.08],
      [0, -0.18, 0, 0.089, 0.094],
      [0, -0.08, 0, 0.055, 0.062],
      [0, 0.017, 0, 0.049, 0.05],
    ])
    tube(fore, teal, 0, -0.213, 0, 0.094, 0.09, 0.041)
    tube(fore, gold, 0, -0.239, 0, 0.091, 0.09, 0.014)
    ball(fore, blue, 0, 0.009, 0, 0.049, 0.051, 0.049)
    tube(fore, navy, 0, -0.248, 0, 0.08, 0.076, 0.008, 24)
    tube(fore, gold, 0, -0.253, 0, 0.045, 0.042, 0.009, 20)
    for (let j = 0; j < 6; j++) {
      const q = group(fore)
      q.rotation.y = (j * pi) / 3
      rock(q, gold, 0, -0.176, 0.088, 0.018, 0.036, 0.013)
      rock(q, teal, 0, -0.167, 0.096, 0.011, 0.021, 0.008)
    }

    cuffs(upper, fore, s)
    finish(upper)
    finish(fore)
    const hand = group(fore, 0, -0.249, 0)
    ball(hand, navy, 0, -0.044, 0, 0.028, 0.057, 0.053)
    for (let j = 0; j < 4; j++) {
      const q = group(hand, 0, -0.078, 0.032 - j * 0.022)
      const l = [0.033, 0.038, 0.035, 0.029][j]
      q.rotation.x = (j - 1.28) * 0.147
      q.rotation.z = -s * 0.067
      ball(q, navy, 0, -l * 0.78, 0, 0.012, l, 0.0116, 12)
      ball(q, '#344069', 0, -l * 1.41, 0, 0.011, l * 0.63, 0.011, 12)
    }
    ball(hand, navy, -s * 0.011, -0.062, 0.056, 0.017, 0.042, 0.016).rotation.x = -0.59
    rock(hand, gold, s * 0.026, -0.054, 0, 0.006, 0.026, 0.016)
    rock(hand, teal, s * 0.029, -0.054, 0, 0.005, 0.019, 0.011)
    finish(hand)
    arms.push({ s, arm, fore, hand })
    const tail = group(body, s * 0.043, 0.444, -0.175),
      cloth = group(tail)
    const len = s > 0 ? 0.91 : 0.77
    scarf(cloth, len, s)
    tails.push({ tail, s })
    const lock = group(head, s * 0.169, -0.064, -0.156),
      l = group(lock)
    pony(l, s)
    tube(l, gold, 0, -0.035, -0.009, 0.073, 0.084, 0.056)
    finish(l)
    locks.push({ lock, s })
    wings.push(wing(body, s))
  }
  const silkMotion = [
    ...tails.map(({ tail, s }) => flexible(tail, s, 0.135)),
    ...locks.map(({ lock, s }) => flexible(lock, s, 0.091)),
    ...trains.map(({ piece, s }) => flexible(piece, s, 0.039)),
  ]
  const yoke = group(root)
  yoke.add(...wings)
  const outfit = model?.({ root, body, head, legs, arms })
  const trails = wings.map(() => stream(scene)),
    tip = V()
  const blob = mesh(
    scene,
    new T.PlaneGeometry(1.22, 0.71, 6, 4),
    new T.MeshBasicMaterial({
      map: paint(96, (ctx, n) => {
        const grad = ctx.createRadialGradient(48, 48, 0, 48, 48, 48)
        grad.addColorStop(0, '#212245bb')
        grad.addColorStop(1, '#20234000')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, n, n)
      }),
      transparent: true,
      depthWrite: false,
    })
  )
  blob.rotation.x = -pi / 2
  blob.castShadow = false
  const footing = footsteps(root, body, legs, blob)
  let poseTime = 0
  function fit(mode) {
    yoke.position.copy(body.position)
    yoke.quaternion.copy(body.quaternion)
    if (!body.visible) outfit.update(poseTime, move, fly, swim, lean, phase, mode, faceMap)
  }
  let castTime=-20,castKind=0,ringTime = -20,
    windTime = -20,
    still = 0
  let phase = 0,
    move = 0,run=0, surge=0,
    fly = 0,
    air = 0,
    lean = 0,
    prev = pi,
    impact = 0,
    swim = 0,
    wasGrounded = true
  function pose(t, dt, speed, grounded, glide, floor, vy, riding = false) {
    poseTime = t
    still = speed < 0.18 && grounded && floor > 0 ? still + dt : 0
    const delta = root.rotation.y - prev
    prev = root.rotation.y
    lean +=
      (Math.max(
        -0.31,
        Math.min(0.31, (Math.atan2(sin(delta), cos(delta)) / Math.max(0.005, dt)) * 0.047)
      ) *
        move -
        lean) *
      (1 - Math.exp(-dt * 8))
    if (!wasGrounded && grounded) impact = 1
    wasGrounded = grounded
    impact *= Math.exp(-dt * 10)
    body.rotation.z = -lean * (1 - fly * 0.6) + sin(t * 1.21) * 0.014
    blink(t)
    const damp = 1 - Math.exp(-dt * 12)
    move += (Math.min(1, speed / 4) - move) * damp
    const pace=T.MathUtils.smoothstep(speed,4.2,7.5)*(grounded&&!riding?1:0)
    surge=Math.max(surge*Math.exp(-dt*6),pace-run)
    run+=(pace-run)*(1-Math.exp(-dt*10))
    fly += (Number(glide) - fly) * damp
    air += (Number(!grounded) - air) * damp
    swim += ((grounded && !riding ? T.MathUtils.smoothstep(-floor, 0.51, 1.21) : 0) - swim) * damp
    silkMotion.forEach((f) => f(t, move))
    phase += dt * (5.5 + speed * 1.2) * move
    const stride = riding ? 0 : move * (1 - air) * (1 - swim),
      breathe = sin(t * 2.42)
    body.position.y =
      0.91 - 0.083 * impact + 0.009 * breathe + 0.054 * stride * (0.42 - Math.abs(cos(phase)))
    body.position.y += swim * (.022+.132*move + .034 * sin(t * 4.47))
    body.rotation.x =
      (.07+.28*run+.16*surge) * move + 0.33 * fly + 0.12 * impact + swim * (0.29 + 0.46 * move + 0.064 * sin(t * 4.47))
    body.position.z = -0.32 * swim * move
    body.rotation.y = sin(phase) * 0.022 * stride
    head.rotation.x = -body.rotation.x * 0.78 + 0.033 * breathe
    head.rotation.y = lean * 0.62 - body.rotation.y + 0.078 * sin(t * 0.94) * (1 - move)
    skirt.rotation.x = -0.045 * move
    skirt.rotation.z = 0.049 * stride * sin(phase)
    for (const { hip, knee, s } of legs) {
      const step = sin(phase) * s
      hip.rotation.x =
        (-step*(.51+.38*run) - .085-.27*run) * stride - 0.21 * impact + air * (s * 0.41 - 0.06 + 0.19 * fly)
      knee.rotation.x =
        0.045 +
        0.49 * impact +
        stride * (.18+.13*run + (.47+.66*run) * Math.max(0, s * cos(phase))) +
        air * (0.69 - 0.25 * s)
    }
    const planted = !riding && footing(dt, phase, move, air, swim, speed, floor)
    if (riding) {
      const curl = sin(t * 3.61)
      body.rotation.x = 0.058 + 0.082 * move
      body.rotation.y = 0.194
      body.position.y = 0.846 + 0.009 * curl
      head.rotation.x = -0.07
      for (const { s, hip, knee, ankle } of legs) {
        hip.rotation.x = -0.425 + s * 0.226 + 0.031 * curl
        knee.rotation.x = 0.603 - 0.055 * curl
        ankle.rotation.x = -hip.rotation.x - knee.rotation.x - body.rotation.x
        ankle.rotation.z = -body.rotation.z
      }
    }
    pleats(t, stride, legs, air)
    for (const { arm, fore, s } of arms) {
      arm.rotation.x = 0.1 + sin(phase) * s * (.41+.37*run) * stride + (.16+.33*run) * move
      arm.rotation.z = s * (0.18 + 0.042 * breathe + air * 0.69 + fly * 0.57)
      fore.rotation.x = -0.21 - (.22+.71*run) * stride - 0.24 * air
      const stroke = sin(t * 4.47)
      arm.rotation.z += s * swim * (1.13 + 0.21 * cos(t * 4.47))
      arm.rotation.y = swim * s * (-0.23 + 0.84 * stroke)
      fore.rotation.x += swim * (-0.44 - 0.32 * stroke)
      if (riding) {
        arm.rotation.x = 0.127 + s * 0.197
        arm.rotation.z = s * (0.683 + 0.569 * move + 0.094 * sin(t * 3.51 + s)) + lean * 0.43
        fore.rotation.x = -0.332
      }
    }
    const gesture = (start, duration) => sin(pi * T.MathUtils.clamp((t - start) / duration, 0, 1)) ** 2
    const bell = gesture(ringTime, 1.52) * (1 - air)
    const call = gesture(windTime, 1.23) * (1 - air)
    const pause = sin(pi * T.MathUtils.clamp(((still % 19) - 6.5) / 3.62, 0, 1)) ** 2
    const gaze = sin(pi * T.MathUtils.clamp(((still % 19) - 11.5) / 4.8, 0, 1)) ** 2
    head.rotation.y += 0.46 * pause - 0.47 * gaze + 0.13 * call
    head.rotation.z = 0.11 * pause + 0.054 * call - 0.09 * gaze
    head.rotation.x -= 0.23 * bell + 0.29 * gaze - 0.08 * pause
    body.rotation.y += 0.136 * pause - 0.12 * gaze
    for (const { s, arm, fore } of arms) {
      arm.rotation.x -= 1.46 * bell
      arm.rotation.z += s * 0.52 * bell
      fore.rotation.x -= 0.53 * bell
      if (s === 1) {
        arm.rotation.x -= 1.19 * call + 0.51 * pause
        arm.rotation.z += 0.64 * call + 0.78 * pause
        fore.rotation.x -= 0.47 * call + 0.79 * pause
        fore.rotation.z = 0.23 * call + 0.32 * pause
      }
    }
    const sweep = T.MathUtils.clamp((t-castTime)/(castKind===3?.71:castKind===2?.54:.38),0,1)
    const force=sin(pi*sweep)**.72*(1-swim)*(riding?0:1)
    if(force>.001){
      const side=castKind===1?-1:1, twist=force*(sweep-.42)*side
      body.rotation.y+=twist*1.64
      body.rotation.x+=force*(castKind===3?-.21:.17)
      head.rotation.y-=twist*1.04
      for(const {s,arm,fore} of arms){
        const out=castKind>=2||s===side
        arm.rotation.x+=(out?-1.59:.71)*force
        arm.rotation.z+=s*force*(out?.59:.34)
        arm.rotation.y+=out?twist*2.18:0
        fore.rotation.x-=force*.32
      }
    }
    for (const { piece, s } of trains) {
      piece.rotation.z = lean * 0.46 + s * (0.055 + 0.036 * sin(t * 2.8 + s))
      piece.rotation.x =
        0.047 + 0.64 * move + 0.18 * stride * sin(phase) * s + 0.046 * sin(t * 2.26 + s) + 0.14 * fly
    }
    for (const { tail, s } of tails) {
      tail.rotation.z = lean * 0.8 + s * (0.56 + 0.11 * sin(t * 3 + s)) + 0.155 * sin(t * 2.4) + 0.31
      tail.rotation.x = 0.52 + move * 0.96 - 0.62 * swim + 0.13 * sin(t * 4 + s) + 0.13 * fly
    }
    for (const { lock, s } of locks) {
      lock.rotation.x = 0.17 + 0.55 * move + 0.083 * sin(t * 4 + s)
      lock.rotation.z = lean * 0.64 + s * (0.21 + 0.08 * sin(t * 2.9)) + 0.065 * sin(phase) * stride
    }
    fit()
    wings.forEach((w) => {
      w.position.set(0, 0.42, -0.15)
      w.visible = fly > 0.01
      w.scale.y = w.scale.z = fly
      w.scale.x = Math.sign(w.scale.x) * Math.max(0.001, fly)
      w.rotation.x = -0.32 + sin(t * 3) * 0.04
    })
    wings.forEach((w, i) => {
      if (fly > 0.4) w.userData.anchor.getWorldPosition(tip)
      trails[i](tip, fly > 0.4, dt)
    })
    blob.position.set(root.position.x, floor + 0.024, root.position.z)
    blob.visible = root.visible && floor > -0.33
    blob.material.opacity = Math.max(0.12, 1 - (root.position.y - floor) * 0.31)
    return planted
  }
  // Preserve the original palette even when the transformation is repeated after loading.
  const fabrics = []
  const visited = new Set()
  root.traverse((m) => {
    const colors = m.geometry?.attributes.color
    if (!colors || visited.has(colors)) return
    visited.add(colors)
    const alt = colors.array.slice()
    for (let i = 0; i < alt.length; i += 3) {
      const [r, g, b] = [alt[i], alt[i + 1], alt[i + 2]]
      if (r > 0.34 && r > g * 3.8 && g < 0.16 && b < 0.18) {
        alt[i] = 0.09 * r
        alt[i + 1] = 0.37 * r
        alt[i + 2] = 0.9 * r
      } else if (b > r * 1.55 && b > g * 1.45 && r < 0.12) {
        alt[i] = b * 0.65
        alt[i + 1] = g * 0.74
        alt[i + 2] = b * 1.34
      }
    }
    fabrics.push({ colors, alt, normal: colors.array.slice() })
  })
  function dress(on) {
    outfit?.dress(on)
    for (const { colors, alt, normal } of fabrics) {
      colors.array.set(on ? alt : normal)
      colors.needsUpdate = true
    }
  }
  let snapshot = null
  function photo(mode, t) {
    if (!snapshot && mode !== 'exit') {
      snapshot = {
        time: t,
        rotations: [body, head, ...arms.flatMap(({ arm, fore, hand }) => [arm, fore, hand])].map(
          (bone) => [bone, bone.rotation.clone()]
        ),
      }
    }
    if (!snapshot) return
    for (const [bone, original] of snapshot.rotations) bone.rotation.copy(original)
    blink(snapshot.time)
    blob.visible = mode !== 'scenery' && root.position.y > -0.33
    if (mode === 'exit') {
      snapshot = null
      return
    }
    if (mode === 'natural' || mode === 'scenery') return
    blink(0, mode)
    head.rotation.y = -0.24
    head.rotation.z = mode === 'wave' ? 0.12 : -0.076
    head.rotation.x = 0.027
    body.rotation.y = 0.038
    for (const { s, arm, fore, hand } of arms) {
      arm.rotation.set(0.02, 0, s * 0.195)
      fore.rotation.set(-0.19, 0, 0)
      if (s === -1 && mode === 'wave') {
        arm.rotation.set(-0.5, 0, -1.36)
        fore.rotation.set(-0.17, 0.23, -1.51)
        hand.rotation.set(0.22, -1.36, 0.095)
      }
      if (s === 1 && mode === 'smile') {
        arm.rotation.set(-0.19, -0.31, 0.21)
        fore.rotation.set(-2.23, 0.49, -0.4)
        hand.rotation.set(-0.69, 0.084, -0.13)
      }
    }
  }
  return {
    root,
    pose,
    dress,
    floatShadow(show) {
      blob.visible = show
    },
    photo(mode, t) {
      photo(mode, t)
      fit(mode)
    },
    available: Boolean(outfit),
    select(classic) {
      body.visible = classic || !outfit
      if (outfit) outfit.group.visible = !body.visible
      fit()
    },
    cast(t,kind){castTime=t;castKind=kind;still=0},
    invoke(t, bell = false) {
      if (bell) ringTime = t
      else windTime = t
    },
  }
}
