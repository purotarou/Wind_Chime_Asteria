import { V, sin, cos } from './art.js'
import { clamp } from './land.js'
import { chime, rustle } from './sound.js'
export function whalePosition(time) {
  const k = time * 0.127 + 0.21
  return V(39 * sin(k), 31 + 5.4 * sin(k * 2.4), -7 + 35 * cos(k))
}
export function sequence() {
  const hud = document.getElementById('hud')
  const mode = document.createElement('div')
  document.body.append(mode)
  mode.id = 'cinema'
  mode.hidden = true
  mode.innerHTML =
    '<button>スキップ　⟫</button><div><small>✦　Ａ Ｓ Ｔ Ｅ Ｒ Ｉ Ａ　✦</small><strong>星渡りの鯨</strong><p>空が、もう一度歌いはじめた。</p></div>'
  mode.querySelector('button').onclick = stop
  let age = 0,
    active = false,
    end,
    whaleTime = 0,
    previous = 0
  function start(callback) {
    age = 0
    active = true
    end = callback
    hud.hidden = true
    mode.hidden = false
    mode.classList.remove('song')
    rustle(0.2, 500, 3)
    chime([45, 57, 64, 69, 72, 76, 79, 81, 86, 88], 0.32, 0.17)
  }
  function stop() {
    if (!active) return
    active = false
    hud.hidden = false
    mode.hidden = true
    end()
  }
  function tick(dt, cam, paused) {
    if (!active) {
      if (!paused) whaleTime += dt
      return
    }
    age += dt
    whaleTime = age * 0.79 - 0.68
    const at = whalePosition(whaleTime),
      a = whaleTime * 0.127 + 0.21
    const outward = V(sin(a), 0, cos(a)),
      direction = V(cos(a), 0, -sin(a))
    const u = clamp(age / 9),
      k = u * u * (3 - 2 * u)
    const eye = at
      .clone()
      .addScaledVector(outward, 13 + 9 * k)
      .addScaledVector(direction, 10 - 17 * k)
    eye.y += -3.4 + 12 * k
    cam.position.copy(eye)
    at.y -= 0.94 + k * 2.4
    at.addScaledVector(direction, 1.54)
    cam.lookAt(at)
    cam.fov = innerWidth > innerHeight ? 49 : 68
    cam.updateProjectionMatrix()
    if (age > 2.9 && previous <= 2.9) {
      mode.classList.add('song')
      chime([76, 81, 83, 86, 88, 86, 83, 81, 76], 0.49, 0.15)
    }
    if (age > 7.75) mode.classList.remove('song')
    if (age >= 9.25) stop()
    previous = age
  }
  return {
    start,
    tick,
    stop,
    get active() {
      return active
    },
    get time() {
      return whaleTime
    },
  }
}
