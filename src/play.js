import { cape, route, passes, openingView, resumeAt, entering, passageOpen } from './passage.js'
import { skyChest } from './skyward.js'
import { storm } from './storm.js'
import { skate } from './skate.js'
import { lyre as createLyre, readTune } from './lyre.js'
import { voyage } from './voyage.js'
import { garden, docks, harp } from './harbor.js'
import { melody } from './melody.js'
import { sequence } from './sequence.js'
import { flight } from './flight.js'
import { V, sin, cos, pi } from './art.js'
import { bells, motes, height, clamp, limit } from './land.js'
import { ground, collide, followCamera } from './space.js'
import * as audio from './sound.js'
import { ui } from './ui.js'
import { effects } from './effects.js'

const SAVE = 'asteria:journey:1'
const defaultView = { yaw: 0.085, pitch: 0.089, zoom: 4.45 }
function read() {
  let s
  try {
    s = JSON.parse(localStorage.getItem(SAVE))
  } catch {}
  const valid = (a, n) =>
    Array.isArray(a) ? [...new Set(a.filter((i) => Number.isInteger(i) && i >= 0 && i < n))] : []
  return {
    chapter: Number.isInteger(s?.chapter) && s.chapter >= 0 && s.chapter <= 5 ? s.chapter : 0,
    court: !!s?.court,
    // A save from before the coast road already started at the eastern field.
    passage: s?.chapter >= 2 ? 2 : s?.chapter === 1 ? ([0, 1].includes(s.passage) ? s.passage : 2) : 0,
    songs: valid(s?.songs, 3),
    garden: !!s?.garden,
    wings: s?.wings === true,
    harmony: !!s?.harmony,
    tune: readTune(s?.tune),
    azure: !!s?.azure,
    classic: s?.classic === true,
    best: Number.isFinite(s?.best) ? s.best : 0,
    lit: valid(s?.lit, 3),
    got: valid(s?.got, 18),
  }
}
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt))
export function play({ scene, cam, render, world, player }) {
  const state = read(),
    pos = player.root.position,
    fx = effects(scene),
    manta = skate(scene),
    hud = ui(action, player.available),
    keys = new Set()
  const canvas = render.domElement,
    view = { ...defaultView },
    targetView = { ...view },
    velocity = V(),
    stick = { x: 0, z: 0 },
    touches = new Map()
  const start =
    state.chapter >= 4
      ? [90, -126]
      : state.chapter === 3
        ? state.court
          ? [90, -90]
          : [90, -36]
        : state.chapter === 2
          ? [90, 4]
          : passageOpen(state)
            ? [90, 53]
            : resumeAt(state)
  pos.set(start[0], ground(...start), start[1])
  Object.assign(view, { yaw: 0, zoom: 5.2, pitch: state.chapter >= 4 ? 0.19 : 0.105 })
  if (start === cape) Object.assign(view, openingView)
  if (entering(state) && state.passage === 1) view.yaw = -2.25
  player.root.rotation.y = pi + view.yaw
  Object.assign(targetView, view)
  let energy = 1,
    vy = 0,
    air = false,
    riding = false,
    glide = false,
    exhausted = false,
    near = -1,
    dist = Infinity,
    nearest = 0,
    modal = '',
    sprint = false,
    boost = 0
  let night = state.lit.length === 3,
    sunset = false,
    time = 0,
    guideTime = 0,
    guide = null,
    lastArea = '',
    lastRipple = 0,
    outside = false,
    lastSave = 0,
    saved = true
  let jumpQueue = 0,
    coyote = 0.1,
    turn = player.root.rotation.y,
    camRange = view.zoom,
    camY = pos.y,
    touchId = null,
    drag = null,
    pinch = 0,
    surfOffset = 0
  const race = flight(scene, fx, hud, save),
    film = sequence()
  const song = melody(scene, cam, state, save, resetInput, hud, fx)
  const chest = skyChest(scene, state)
  const ferry = voyage(scene, player, cam)
  const lyre = createLyre(cam, player, world, state, save, resetInput, fx, (finished) => {
    if (finished) {
      state.harmony = true
      save()
      sunset = true
      night = false
    }
  })
  function atHarp() {
    return onGarden() && Math.hypot(pos.x - harp.x, pos.z - harp.z) < 3.49
  }
  function atDock() {
    return docks.findIndex(
      (d) => Math.hypot(pos.x - d.x, pos.z - d.z) < 2.11 && Math.abs(pos.y - d.y) < 1.12
    )
  }
  function onGarden() {
    return (
      !air &&
      Math.abs(pos.y - garden.y) < 0.41 &&
      Math.hypot(pos.x - garden.x, pos.z - garden.z) < garden.r + 0.4
    )
  }
  const completed = () => state.lit.length === bells.length
  const floorAt = (x, z) => ground(x, z, pos.y)
  const unlock = () => {
    if (document.pointerLockElement === canvas) document.exitPointerLock()
  }
  const story = storm({
    scene,
    cam,
    pos,
    player,
    fx,
    state,
    save,
    hud,
    resetInput,
    warp,
    lookAhead([x, z]) {
      const a = Math.atan2(pos.x - x, pos.z - z) - targetView.yaw
      targetView.yaw += Math.atan2(sin(a), cos(a))
      targetView.pitch = 0.24
    },
    face(a) {
      turn = a
      player.root.rotation.y = a
    },
    act: action,
  })
  function sync() {
    player.select(state.classic)
    player.dress(state.azure && state.got.length >= 12)
    world.notes.forEach((g, i) => (g.visible = !state.got.includes(i)))
    world.shrines.forEach(({ light, bell }, i) => {
      const lit = state.lit.includes(i)
      light.material.color.set(lit ? 0x52ffff : 0xffb936)
      bell.scale.setScalar(lit ? 1.17 : 1)
    })
  }
  function save() {
    try {
      localStorage.setItem(SAVE, JSON.stringify({ ...state, pin: undefined, destination: undefined }))
      saved = true
    } catch {
      saved = false
    }
    sync()
  }
  function nearestObjective() {
    if (
      state.pin &&
      Math.hypot(pos.x - state.pin[0], pos.z - state.pin[1]) < 2.5 &&
      Math.abs(pos.y - ground(...state.pin)) < 3.2
    ) {
      state.pin = null
      guideTime = 0
      audio.chime([74, 81], 0.135, 0.088)
    }
    dist = Infinity
    near = -1
    nearest = -1
    const points = state.pin ? [state.pin] : completed() ? motes : bells,
      have = state.pin ? [] : completed() ? state.got : state.lit
    points.forEach(([x, z], i) => {
      if (have.includes(i)) return
      const d = Math.hypot(pos.x - x, pos.z - z, pos.y - ground(x, z))
      if (d < dist) {
        dist = d
        nearest = i
      }
    })
    bells.forEach(([x, z], i) => {
      if (Math.hypot(pos.x - x, pos.z - z) < 2.5 && Math.abs(pos.y - ground(x, z)) < 3.2) near = i
    })
  }
  function premiere() {
    riding = false
    resetInput()
    night = true
    sunset = false
    film.start(() => {
      resetInput()
      hud.toast('星渡りの航路が開いた　・　地図から挑戦', 5000)
    })
  }
  const belowWaves = () => !air && pos.y < -0.68
  const deck = () => 0.366 + 0.043 * sin(time * 3.61)
  function tide(leap = false) {
    riding = !riding
    jumpQueue = boost = 0
    energy = 1
    exhausted = false
    const foam = V(pos.x, 0.02, pos.z)
    fx.pulse(foam, 0x9ffeff, 2.04)
    fx.burst(foam, 0x93f5ff, 44)
    audio.rustle(0.17, 1320, 0.56)
    if (riding) {
      pos.y = deck()
      vy = 0
      audio.chime([62, 69, 76, 81, 86], 0.093, 0.12)
      hud.hideHint()
      hud.toast('星波のエイ　・　ジャンプで空へ', 2700)
    } else {
      air = true
      vy = leap ? 10.9 : 0
      coyote = 0
      boost = leap ? 0.386 : 0
      audio.chime(leap ? [74, 81, 86, 90] : [74, 69], 0.108, 0.105)
    }
  }
  function power() {
    if (riding || belowWaves()) {
      tide()
      return
    }
    if (!air && story.talk()) return
    if (!air && chest.near(pos)) {
      state.wings = true
      save()
      fx.pulse(chest.point.clone().add(V(0, 0.8, 0)), 0xffde7b, 3.1)
      fx.burst(chest.point, 0x91fdff, 62)
      audio.chime([69, 76, 81, 83, 88, 93], 0.125, 0.135)
      hud.toast('天青の翼を手に入れた　・　空中でもう一度ジャンプで滑空', 5200)
      return
    }
    if (atHarp()) {
      lyre.open()
      return
    }
    const port = atDock()
    if (!air && port >= 0) {
      resetInput()
      state.pin = null
      velocity.set(0, 0, 0)
      guide = null
      guideTime = 0
      player.root.visible = true
      ferry.start(port, landAt)
      return
    }
    if (state.got.length === 18 && glide) {
      if (pos.y >= 36) {
        hud.toast('風の届く高さまで上がった')
        return
      }
      vy = 8.2
      boost = 0.58
      energy = 1
      fx.burst(pos, 0x9cffff, 33)
      fx.pulse(pos, 0x95fdff)
      audio.chime([74, 81, 86], 0.062)
      return
    }
    if (near !== -1) {
      const i = near,
        g = world.shrines[i].g
      if (!state.lit.includes(i)) {
        player.invoke(time, true)
        world.shrines[i].resonate(time)
        state.lit.push(i)
        save()
        guideTime = 0
        fx.burst(g.position.clone().add(V(0, 2, 0)), 0xffec79, 88)
        fx.pulse(g.position.clone().add(V(0, 0.49, 0)))
        audio.chime(
          [
            [57, 64, 69, 76],
            [60, 67, 72, 79],
            [62, 69, 74, 81],
          ][i],
          0.21,
          0.23
        )
        if (completed()) {
          premiere()
        } else
          hud.toast(
            i === 1
              ? '桜の石門の先に、雲の音庭へ渡る飛行船が見える'
              : '鐘が響き、風が生まれた　・　ジャンプで上昇',
            4150
          )
        nearestObjective()
      } else launch()
    } else {
      if (nearest === -1 && !state.destination) {
        hud.toast('群島の星をすべて見つけた')
        audio.chime([81, 86, 88])
        return
      }
      player.invoke(time)
      guideTime = 11
      audio.chime([76, 83, 88])
      fx.pulse(pos.clone().add(V(0, 0.29, 0)), 0x83ffff)
      const [x, z, name] = state.pin || state.destination || (completed() ? motes : bells)[nearest]
      const a = Math.atan2(pos.x - x, pos.z - z)
      targetView.yaw += Math.atan2(sin(a - targetView.yaw), cos(a - targetView.yaw))
      targetView.pitch = 0.26
      hud.toast((name || '星のかけら') + '　・　' + Math.round(Math.hypot(x - pos.x, z - pos.z)) + ' m')
    }
  }
  function launch() {
    vy = 13.6
    boost = 1.16
    air = true
    glide = false
    energy = 1
    exhausted = false
    coyote = 0
    jumpQueue = 0
    audio.rustle(0.31, 1220, 1.4)
    audio.chime([69, 76, 83], 0.07)
    fx.burst(pos, 0x83ffff, 40)
    hud.toast(
      state.wings ? 'もう一度ジャンプで滑空' : '桜の船着場から雲の音庭へ。宝箱に翼が眠っています',
      2700
    )
  }
  function jump() {
    if (air && coyote <= 0) {
      if (glide) {
        glide = false
        boost = 0
        audio.rustle(0.11, 650, 0.35)
      } else if (!state.wings) {
        hud.toast('翼は雲の音庭の宝箱にあります　・　地図から船着場へ', 2800)
      } else if (energy > 0.03) {
        glide = true
        audio.rustle(0.23, 1280, 0.66)
        audio.chime([83, 88], 0.06, 0.055)
      }
    } else jumpQueue = 0.16
  }
  function landAt(i) {
    riding = false
    resetInput()
    const d = docks[i]
    pos.set(d.x, d.y, d.z + (i ? -2.33 : 1.05))
    pos.y = floorAt(pos.x, pos.z)
    story.objective()
    velocity.set(0, 0, 0)
    vy = boost = guideTime = jumpQueue = 0
    air = glide = false
    energy = 1
    camY = pos.y
    camRange = 4.5
    turn = i ? pi : 0
    player.root.rotation.y = turn
    Object.assign(view, { yaw: i ? 0 : pi, pitch: 0.107, zoom: 4.45 })
    Object.assign(targetView, view)
    const name = i ? garden.name : '桜の船着場'
    lastArea = name
    hud.area(name)
    if (i) {
      if (!state.garden) {
        state.garden = true
        save()
      }
      hud.toast(
        state.wings ? '竪琴の前で E を押すと、空に音が届く' : '金色の光を目印に、翼の宝箱を開けよう',
        3600
      )
    }
    nearestObjective()
    fx.burst(pos, 0x9ceeff, 18)
  }
  function warp(i) {
    if (!passageOpen(state) && i === -1) i = state.passage ? 8 : 7
    if (i === 8 && !state.passage) return
    if (!passageOpen(state) && i !== 7 && i !== 8) return
    riding = false
    if (i === 6) {
      action('close')
      landAt(0)
      turn = player.root.rotation.y = pi
      view.yaw = targetView.yaw = 0
      return
    }
    if (i === 3 && state.garden) {
      action('close')
      landAt(1)
      return
    }
    const [x, z, name] =
      i === 8
        ? [...route[passes[0]], '潮風の峠']
        : i === 7
          ? [...cape, '暁の岬']
          : i === 4
            ? [90, 53, '春風の原']
            : i === 5 && state.chapter >= 3
              ? [90, -90, '潮冠城']
              : bells[i] || [0, 28, '風待ちの原']
    const a = i === -1 || i >= 4 ? z : z + 1.86
    state.pin = null
    pos.set(x, ground(x, a), a)
    story.objective()
    velocity.set(0, 0, 0)
    vy = boost = guideTime = jumpQueue = 0
    air = glide = false
    camY = pos.y
    energy = 1
    Object.assign(
      view,
      i === 8
        ? { yaw: -2.16, pitch: 0.18, zoom: 5.2 }
        : i === 7
          ? openingView
          : i >= 4
            ? { yaw: 0, pitch: 0.105, zoom: 5.2 }
            : defaultView
    )
    turn = player.root.rotation.y = pi + view.yaw
    Object.assign(targetView, view)
    action('close')
    hud.area(name)
    audio.chime([64, 71, 76])
    fx.burst(pos, 0xffffff, 36)
    nearestObjective()
  }
  function resetInput() {
    unlock()
    keys.clear()
    sprint = false
    stick.x = stick.z = 0
    touchId = null
    touches.clear()
    drag = null
    pinch = 0
    document.querySelector('#stick div').style.transform = ''
    document.getElementById('stick').removeAttribute('style')
    document.getElementById('sprint').classList.remove('active')
  }
  function action(id, i) {
    if (id !== 'sound') audio.start()
    if (story.fallen) return
    if (story.talking) {
      if (id === 'power') story.talk()
      return
    }
    if (id === 'pin') {
      state.pin = i
      action('close')
      nearestObjective()
      if (state.pin) {
        const [x, z, name] = state.pin
        guideTime = 12
        const diff = Math.atan2(pos.x - x, pos.z - z) - targetView.yaw
        targetView.yaw += Math.atan2(sin(diff), cos(diff))
        targetView.pitch = 0.23
        audio.chime([76, 81, 86])
        hud.toast(name + '　・　' + Math.round(dist) + ' m')
      }
      return
    }
    if (id === 'model' && player.available) {
      state.classic = i
      save()
      audio.chime([69, 76], 0.07, 0.044)
      return
    }
    if (id === 'dress' && state.got.length >= 12) {
      state.azure = !state.azure
      save()
      action('close')
      fx.burst(pos.clone().add(V(0, 1, 0)), 0x90eeff, 48)
      audio.chime([76, 83, 88])
      return
    }
    if (id === 'replay' && completed()) {
      action('close')
      premiere()
      return
    }
    if (id === 'course' && completed() && state.wings) {
      riding = false
      action('close')
      resetInput()
      air = glide = true
      guide = null
      guideTime = 0
      energy = 1
      vy = boost = 0
      race.start(() => {
        player.root.rotation.z = 0
        warp(-1)
      })
      race.tick(0, 0, pos, targetView, velocity, state)
      camY = pos.y
      Object.assign(view, targetView)
      return
    }
    if (race.active) return
    if (id === 'time') {
      if (state.harmony && night) {
        sunset = true
        night = false
      } else if (sunset) {
        sunset = false
        night = false
      } else night = !night
      action('close')
      audio.chime(sunset ? [64, 67, 71, 74] : night ? [74, 81, 86] : [86, 81, 74])
      hud.toast(sunset ? '琥珀の夕映え' : night ? '星降る宵' : '光の朝')
      return
    }
    if (id === 'sound') {
      audio.toggle()
      return
    }
    if (id === 'close' || id === 'map' || id === 'help') {
      modal = id === 'close' || modal === id ? '' : id
      resetInput()
      hud.open(modal, pos, view.yaw, state)
      audio.chime([modal ? 79 : 74], 0.1, 0.055)
      return
    }
    if (id === 'warp') {
      warp(i)
      return
    }
    if (modal) return
    if ((id === 'slash' || id === 'wave' || id === 'frost') && !riding && !glide && !belowWaves())
      story.cast(id)
    if (id === 'jump') jump()
    if (id === 'power' || id === 'context' || id === 'quest') power()
  }
  const mapped = {
    Space: 'jump',
    KeyE: 'power',
    KeyJ: 'slash',
    KeyQ: 'wave',
    KeyX: 'frost',
    KeyT: 'time',
    KeyM: 'map',
    KeyH: 'help',
    Escape: 'close',
  }
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (e.target?.type === 'range' && e.code.startsWith('Arrow')) return
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()
    if (e.repeat || story.fallen) return
    if (story.talking) {
      e.preventDefault()
      if (e.code === 'Escape') story.close()
      else if (['KeyE', 'Enter', 'Space'].includes(e.code)) story.talk()
      return
    }
    if (e.code === 'Escape' && document.pointerLockElement === canvas) {
      unlock()
      return
    }
    if (lyre.active) {
      e.preventDefault()
      lyre.key(e.code)
      return
    }
    if (song.active) {
      e.preventDefault()
      song.key(e.code)
      return
    }
    if (ferry.active) {
      if (['Escape', 'Space', 'Enter'].includes(e.code)) ferry.finish()
      return
    }
    if (e.code === 'KeyF' && !modal && !film.active && !race.active) {
      audio.start()
      song.open()
      return
    }
    if (film.active) {
      if (['Escape', 'Space', 'Enter'].includes(e.code)) film.stop()
      return
    }
    audio.start()
    if (race.active) {
      if (e.code === 'Escape') {
        race.stop()
        player.root.rotation.z = 0
        warp(-1)
      } else keys.add(e.code)
      return
    }
    if (e.code === 'Escape') {
      if (modal) action('close')
      else if (performance.now() - lastUnlock > 200) action('help')
      return
    }
    if (modal) {
      if (mapped[e.code] === modal) action('close')
      return
    }
    keys.add(e.code)
    if (mapped[e.code]) action(mapped[e.code])
    if (e.code === 'KeyR') warp(-1)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('focus', audio.resumeAudio)
  window.addEventListener('blur', () => {
    resetInput()
    audio.suspendAudio()
  })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) audio.resumeAudio()
    if (document.hidden) {
      resetInput()
      audio.suspendAudio()
    }
  })
  const dash = document.getElementById('sprint')
  dash.onpointerdown = (e) => {
    audio.start()
    sprint = true
    dash.setPointerCapture(e.pointerId)
    dash.classList.add('active')
  }
  dash.onpointerup = dash.onpointercancel = () => {
    sprint = false
    dash.classList.remove('active')
  }
  const locked = () => document.pointerLockElement === canvas
  const mouseGame = () =>
    !modal &&
    !film.active &&
    !race.active &&
    !song.active &&
    !lyre.active &&
    !story.talking &&
    !ferry.active
  let fallback = false,
    lastUnlock = -1000
  document.addEventListener('pointerlockchange', () => {
    touches.clear()
    drag = null
    if (!locked()) lastUnlock = performance.now()
  })
  document.addEventListener('pointerlockerror', () => {
    fallback = true
    hud.toast('視点をドラッグで操作　・　J で攻撃')
  })
  document.addEventListener('mousemove', (e) => {
    if (!locked() || !mouseGame()) return
    targetView.yaw -= e.movementX * 0.0032
    targetView.pitch = clamp(targetView.pitch + e.movementY * 0.003, -0.49, 1.21)
  })
  canvas.onpointerdown = (e) => {
    audio.start()
    if (e.pointerType === 'mouse' && mouseGame()) {
      if (locked()) {
        if (e.button === 0 || e.button === 2) action(e.button === 0 ? 'slash' : 'wave')
        return
      }
      if (
        e.button === 0 &&
        canvas.requestPointerLock &&
        !fallback &&
        performance.now() - lastUnlock > 1000
      ) {
        try {
          canvas.requestPointerLock()?.catch(() => {
            fallback = true
          })
        } catch {
          fallback = true
        }
        if (!fallback) return
      }
    }
    canvas.setPointerCapture(e.pointerId)
    if (
      e.pointerType !== 'mouse' &&
      (race.active || e.clientX < innerWidth * 0.42) &&
      touchId === null
    ) {
      touchId = e.pointerId
      const el = document.getElementById('stick')
      el.style.left = e.clientX - 53 + 'px'
      el.style.top = e.clientY - 53 + 'px'
      el.style.transform = 'none'
    } else {
      touches.set(e.pointerId, [e.clientX, e.clientY])
      drag = e.pointerId
      pinch = 0
    }
  }
  canvas.onpointermove = (e) => {
    if (touchId === e.pointerId) {
      const rect = document.getElementById('stick').getBoundingClientRect(),
        dx = e.clientX - rect.left - 53,
        dy = e.clientY - rect.top - 53,
        k = Math.max(38, Math.hypot(dx, dy))
      stick.x = dx / k
      stick.z = dy / k
      document.querySelector('#stick div').style.transform =
        'translate(' + stick.x * 34 + 'px,' + stick.z * 34 + 'px)'
      return
    }
    if (!touches.has(e.pointerId)) return
    const [x, y] = touches.get(e.pointerId)
    touches.set(e.pointerId, [e.clientX, e.clientY])
    if (touches.size === 2) {
      const [a, b] = touches.values(),
        d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (pinch) targetView.zoom = clamp(targetView.zoom + (pinch - d) * 0.022, 1.45, 10)
      pinch = d
    } else if (drag === e.pointerId && !race.active) {
      targetView.yaw -= (e.clientX - x) * 0.005
      targetView.pitch = clamp(targetView.pitch + (e.clientY - y) * 0.0045, -0.49, 1.21)
    }
  }
  canvas.onpointerup = canvas.onpointercancel = (e) => {
    if (touchId === e.pointerId) {
      touchId = null
      stick.x = stick.z = 0
      document.querySelector('#stick div').style.transform = ''
      document.getElementById('stick').removeAttribute('style')
    } else {
      touches.delete(e.pointerId)
      pinch = 0
      drag = [...touches.keys()][0]
    }
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    targetView.zoom = clamp(targetView.zoom + e.deltaY * 0.006, 1.45, 10)
  }
  canvas.oncontextmenu = (e) => e.preventDefault()
  const key = (k) => Number(keys.has(k))
  function tick(dt) {
    time += dt
    const x = key('KeyD') - key('KeyA') + stick.x,
      z = key('KeyS') - key('KeyW') + stick.z
    if (story.fallen) {
      velocity.set(0, 0, 0)
      return
    }
    if (race.active) {
      race.tick(dt, x, pos, targetView, velocity, state)
      if (race.active) {
        player.root.rotation.y = Math.atan2(velocity.x, velocity.z)
        player.root.rotation.z = race.roll
      }
      return
    }
    if (Math.hypot(x, z) > 0.1) hud.hideHint()
    const ground = height(pos.x, pos.z),
      water = ground < -0.45 && !air && pos.y < 0.1
    const fast = (sprint || key('ShiftLeft') || key('ShiftRight')) && !exhausted && energy > 0
    const speed = riding ? (fast ? 13.8 : 10.42) : glide ? 8.4 : water ? 3.1 : fast ? 8.45 : 4.12
    const input = V(x, 0, z)
    if (input.length() > 1) input.normalize()
    if (glide && input.length() < 0.1) input.z = -1
    input.applyAxisAngle(V(0, 1, 0), view.yaw)
    velocity.lerp(
      input.multiplyScalar(speed),
      1 - Math.exp(-dt * (riding ? 5.1 : air ? 5.6 : fast ? 8.4 : 14))
    )
    if (velocity.length() > 0.15) {
      const a = Math.atan2(velocity.x, velocity.z)
      turn += Math.atan2(sin(a - turn), cos(a - turn)) * (1 - Math.exp(-dt * 14))
      player.root.rotation.y = turn
    }
    if (air) coyote = Math.max(0, coyote - dt)
    else coyote = 0.105
    if (jumpQueue > 0 && coyote > 0) {
      if (riding) tide(true)
      else if (near >= 0 && state.lit.includes(near)) launch()
      else {
        vy = 7.4
        air = true
        coyote = jumpQueue = 0
        audio.rustle(0.13, 890, 0.29)
      }
    }
    jumpQueue = Math.max(0, jumpQueue - dt)
    pos.addScaledVector(velocity, dt)
    collide(pos, state.chapter < 3)
    const bound = Math.hypot(pos.x - limit.x, pos.z - limit.z)
    if (bound > limit.r - 5 && !outside) {
      outside = true
      hud.toast('外海への風が強い　・　島へ戻ろう')
    }
    if (bound < limit.r - 10) outside = false
    if (bound > limit.r) {
      pos.x = limit.x + ((pos.x - limit.x) * limit.r) / bound
      pos.z = limit.z + ((pos.z - limit.z) * limit.r) / bound
    }
    const beach = floorAt(pos.x, pos.z)
    // A short hop carries the rider over the last wave and onto dry ground.
    if (riding && beach > -0.163) {
      tide()
      vy = velocity.length() > 5 ? 3.23 : 1.12
      velocity.clampLength(0, 7.7)
    }
    const floor = riding ? deck() : beach
    boost = Math.max(0, boost - dt)
    if (air) {
      vy -= dt * (boost > 0 ? 3.9 : glide ? 8 : 20)
      if (glide) vy = Math.max(vy, -1.37)
      pos.y += vy * dt
      if (pos.y <= floor) {
        if (vy < -4) {
          audio.rustle(0.22, floor < 0 ? 1800 : 480, 0.24)
          fx.burst(pos, 0xffe7ae, 9)
        }
        pos.y = floor
        air = glide = false
        vy = boost = 0
      }
    } else if (pos.y - floor > 0.23) {
      air = true
      vy = 0
    } else pos.y = floor
    if (glide || (fast && input.length() > 1 && !air && !water))
      energy -= dt * (glide ? (state.got.length === 18 ? 0 : 0.052) : 0.124)
    else if (!air) energy += dt * 0.21
    energy = clamp(energy)
    if (!energy) {
      exhausted = true
      glide = false
    }
    if (energy > 0.29) exhausted = false
    if (riding && velocity.length() > 2 && time - lastRipple > 0.22) {
      const foam = pos.clone().addScaledVector(velocity, -0.069)
      foam.y = 0.054
      fx.burst(foam, 0xabf9fd, 7)
      lastRipple = time
    }
    if (water && time - lastRipple > (velocity.length() > 1 ? 0.29 : 1.21)) {
      fx.pulse(V(pos.x, 0.025, pos.z), 0x9aefff, 1.28)
      if (velocity.length() > 1) fx.burst(V(pos.x, 0.02, pos.z), 0x9efafa, 6)
      lastRipple = time
    }
    nearestObjective()
    world.notes.forEach((g, i) => {
      if (!g.visible || g.position.distanceToSquared(pos.clone().add(V(0, 0.91, 0))) > 1.63) return
      state.got.push(i)
      if (state.got.length === 12) state.azure = true
      save()
      fx.burst(g.position)
      energy = 1
      audio.chime([76, 81, 88].map((n) => n + [0, 2, 5, 7][i % 4]))
      const reward = {
        6: '風の精スズが仲間になった',
        12: '新しい装い「夜凪」　・　手帳で着替え',
        18: '星渡りの加護　・　滑空中に E で上昇',
      }[state.got.length]
      if (reward) {
        audio.chime([69, 74, 76, 81, 86], 0.16)
        fx.pulse(pos)
        fx.burst(g.position, 0x7ffaff, 63)
      }
      hud.toast(reward || '星のかけら　' + state.got.length + ' / 18', reward ? 4800 : 1900)
    })
    if (time > 6) hud.hideHint()
    if (onGarden() && lastArea !== garden.name) {
      lastArea = garden.name
      hud.area(lastArea)
      if (!state.garden) {
        state.garden = true
        save()
        hud.toast('雲の音庭　・　転移地点を発見', 4300)
      }
    }
    if (near !== -1 && lastArea !== bells[near][2]) {
      lastArea = bells[near][2]
      hud.area(lastArea)
    }
    guideTime -= dt
    if ((guideTime > 0 || state.pin) && (nearest !== -1 || state.destination)) {
      const [x, z] = state.pin || state.destination || (completed() ? motes : bells)[nearest]
      guide = V(x - pos.x, 0, z - pos.z)
        .clampLength(0, 3.35)
        .add(pos)
      // Keep the guide on the outside of the traveller's silhouette on straight paths.
      guide.x += 0.78 * cos(view.yaw)
      guide.z -= 0.78 * sin(view.yaw)
      guide.y = Math.max(pos.y, height(guide.x, guide.z)) + 1.65 + 0.11 * sin(time * 4)
    } else if (state.got.length >= 6 && !glide) {
      const side = V(
        0.85 + 0.17 * sin(time * 1.6),
        1.75 + 0.16 * sin(time * 2.3),
        0.25 + 0.12 * cos(time * 1.26)
      ).applyAxisAngle(V(0, 1, 0), view.yaw)
      guide = pos.clone().add(side)
    } else guide = null
    if (!saved && time - lastSave > 5) {
      hud.toast('このブラウザでは進行を保存できません')
      lastSave = time
      saved = true
    }
  }
  function update(dt) {
    chest.tick(time, dt, pos)
    if (story.talking) {
      time += dt
      jumpQueue = guideTime = 0
      velocity.set(0, 0, 0)
      player.root.visible = true
      player.pose(time, dt, 0, true, false, floorAt(pos.x, pos.z), 0, false)
      fx.update(time, dt, pos, state.lit, null)
      story.converse(time, dt)
      return time
    }
    audio.sceneMusic(night, sunset)
    world.device.tick(time, dt)
    if (ferry.active) {
      time += dt
      ferry.tick(time, dt)
      fx.update(time, dt, pos, state.lit, null)
      audio.audioTick(4, true, false, false, false, state.lit.length)
      return time
    }
    ferry.moor(time)
    if (lyre.active) {
      time += dt
      lyre.tick(dt)
      fx.update(time, dt, pos, state.lit, null)
      audio.audioTick(0, false, false, false, true, state.lit.length)
      return time
    }
    if (song.active) {
      time += dt
      player.root.visible = false
      player.floatShadow(false)
      fx.update(time, dt, pos, state.lit, null)
      song.tick(time, dt, pos, true)
      audio.audioTick(0, false, false, false, true, state.lit.length)
      return time
    }
    song.tick(time, dt, pos, !modal && !film.active && !race.active && !air && !riding)
    let step = false
    if (!modal && !film.active) {
      targetView.yaw += (key('ArrowLeft') - key('ArrowRight')) * dt * 1.96
      targetView.pitch = clamp(
        targetView.pitch + (key('ArrowDown') - key('ArrowUp')) * dt * 1.36,
        -0.49,
        1.21
      )
      const steps = Math.ceil(dt / 0.012)
      for (let i = 0; i < steps; i++) tick(dt / steps)
      if (!race.active) story.tick(time, dt, !riding && !glide && !belowWaves())
      step = player.pose(time, dt, velocity.length(), !air, glide, floorAt(pos.x, pos.z), vy, riding)
      if (step && velocity.length() > 6 && !air && !riding && pos.y > 0) {
        fx.burst(pos.clone().addScaledVector(velocity, -0.038), 0xffedb0, 4)
      }
      fx.update(time, dt, pos, state.lit, guide, view.yaw, Boolean(state.pin || guideTime > 0))
      if (!race.active) {
        const port = air ? -1 : atDock()
        const cue = riding
          ? 'エイから降りる'
          : belowWaves()
            ? '星波のエイに乗る'
            : !air && chest.near(pos)
              ? '翼の宝箱を開ける'
              : atHarp()
                ? '天風の竪琴を弾く'
                : port === 0
                  ? '雲の音庭へ飛ぶ'
                  : port === 1
                    ? '桜守の丘に戻る'
                    : ''
        hud.update(
          pos,
          view.yaw,
          state,
          near,
          energy,
          air,
          glide,
          dist,
          cue || (!air ? story.cue : ''),
          riding
        )
      }
    }
    audio.audioTick(
      velocity.length(),
      glide,
      !air && !modal && !film.active,
      pos.y < 0 || riding,
      !!modal || film.active,
      state.lit.length,
      step
    )
    if (film.active) {
      time += dt
      fx.update(time, dt, pos, state.lit, null)
    }
    film.tick(dt, cam, modal)
    if (film.active) {
      manta.update(dt, false, pos, turn, 0, false)
      return time
    }
    for (const k in view) view[k] = damp(view[k], targetView[k], 15, dt)
    camY = damp(camY, Math.max(-0.75, pos.y), air ? 16 : 13, dt)
    const { yaw, pitch, zoom } = view
    const target = V(pos.x, camY + Math.min(1.57, 1.04 + zoom * 0.105), pos.z)
    const fighting = story.battle
    const boss = fighting && story.boss
    surfOffset = damp(surfOffset, riding ? 1 : 0, 8, dt)
    const tracked = followCamera(
      target,
      yaw,
      pitch + 0.121 * surfOffset + (fighting ? 0.194 : 0),
      zoom + (glide ? 0.93 : 1.938 * surfOffset) + (boss ? 2.88 : fighting ? 1.84 : 0),
      camRange,
      dt
    )
    camRange = tracked.range
    cam.position.copy(tracked.position)
    cam.lookAt(target)
    player.root.visible = camRange > 0.78
    fx.suzu.setVisible(true)
    manta.update(modal ? 0 : dt, riding, pos, player.root.rotation.y, velocity.length(), true)
    if (riding) player.floatShadow(false)
    cam.fov = damp(
      cam.fov,
      (innerWidth < innerHeight ? 66 : 53) + (velocity.length() > 6 ? 4 : 0),
      4,
      dt
    )
    cam.updateProjectionMatrix()
    story.landmark()
    return time
  }
  sync()
  nearestObjective()
  return {
    update,
    story,
    draw: () => render.render(scene, cam),
    state,
    race,
    ferry,
    lyre,
    get sunset() {
      return sunset
    },
    film,
    song,
    get night() {
      return night
    },
    view,
    targetView,
    action,
    warp,
    get stats() {
      return { energy, glide, riding, air, near, vy, dist, speed: velocity.length(), modal, time }
    },
  }
}
