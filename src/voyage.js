import { T, V, pi, sin, cos } from './art.js'
import { docks, garden } from './harbor.js'
import { airship } from './airship.js'
import { clamp } from './land.js'
import { chime, rustle } from './sound.js'
import './voyage.css'
const position = (i) => {
  const { x, y, z, dir } = docks[i]
  return V(x, y + 0.119, z + dir * 5.36)
}
const anchor = [position(0), position(1)]
const path = new T.CatmullRomCurve3([
  anchor[0],
  V(-24.61, 11.24, -28.36),
  V(-30.93, 15.76, -28.91),
  V(-38.2, 20.6, -26.64),
  V(-44.1, 25.61, -27.61),
  V(-44.88, 28.46, -32.44),
  V(-40.32, 28.91, -35.6),
  V(-34.7, 26.64, -33.59),
  anchor[1],
])
path.arcLengthDivisions = 360
const duration = 14.2
const up = V(0, 1, 0)
const smooth = T.MathUtils.smoothstep

export function voyage(scene, player, cam) {
  const ship = airship(scene)
  const boat = ship.root
  const pos = player.root.position
  const hud = document.getElementById('hud')
  const overlay = document.createElement('div')
  document.body.append(overlay)
  overlay.id = 'voyage'
  overlay.hidden = true
  overlay.innerHTML = `<button>到着までスキップ　⟫</button><div><small>雲 雀 号</small><strong></strong><span><i></i></span></div>`
  const label = overlay.querySelector('strong')
  const bar = overlay.querySelector('i')
  const look = V(),
    out = V(),
    along = V()
  let active = false,
    home = 0,
    elapsed = 0,
    done,
    drawAngle = 0
  overlay.querySelector('button').onclick = finish
  function moor(t) {
    if (active) return
    const i = 1 - home,
      d = docks[i]
    if (Math.hypot(pos.x - d.x, pos.z - d.z) < 8 && Math.abs(pos.y - d.y) < 2) {
      home = i
    }
    boat.position.copy(anchor[home])
    boat.position.y += sin(t * 1.53) * 0.084
    boat.rotation.set(0.012 * sin(t * 1.45), home === 0 ? 0 : pi, 0.018 * sin(t * 1.24))
    ship.animate(t, false)
  }
  function start(from, arrive) {
    done = arrive
    home = from
    active = true
    elapsed = 0
    drawAngle = home ? pi : 0
    label.textContent = home ? '桜守の丘へ' : garden.name + 'へ'
    hud.hidden = true
    overlay.hidden = false
    overlay.classList.remove('fade')
    bar.style.transform = 'scaleX(0)'
    chime(home ? [88, 81, 74, 69] : [69, 74, 78, 81, 86], 0.147, 0.12)
    rustle(0.27, 740, 2.58)
  }
  function finish() {
    if (!active) return
    active = false
    home = 1 - home
    hud.hidden = false
    overlay.hidden = true
    player.root.rotation.z = player.root.rotation.x = 0
    done(home)
    moor(elapsed)
    chime([74, 78, 81, 88], 0.12, 0.095)
  }
  function tick(t, dt) {
    elapsed += dt
    const u = clamp(elapsed / duration)
    const ease = 0.5 - 0.5 * cos(pi * u)
    const v = home ? 1 - ease : ease
    const travel = sin(pi * u)
    const here = path.getPointAt(v)
    const dir = path.getTangentAt(v)
    if (home) dir.negate()
    dir.y = 0
    dir.normalize()
    const desired = Math.atan2(-dir.x, -dir.z)
    const delta = Math.atan2(sin(desired - drawAngle), cos(desired - drawAngle))
    drawAngle += delta * (1 - Math.exp(-dt * 4.7))
    boat.position.copy(here)
    boat.position.y += sin(t * 1.71) * 0.081
    boat.rotation.order = 'YXZ'
    boat.rotation.set(
      0.043 * travel + 0.01 * sin(t * 1.45),
      drawAngle,
      clamp(delta * 0.36, -0.11, 0.11) + 0.018 * sin(t * 1.27)
    )
    ship.animate(t, true)
    pos.copy(boat.position)
    player.root.rotation.y = drawAngle + pi + 0.138 * sin(t * 0.98)
    player.root.rotation.x = boat.rotation.x
    player.root.rotation.z = boat.rotation.z
    player.pose(t, dt, 0, true, false, boat.position.y, 0)
    player.floatShadow(false)
    // Use the outside of the curve to keep the sails clear of the view.
    const angle = (home ? -1 : 1) * (0.62 + smooth(u, 0.106, 0.63) * 0.75 + 0.31 * sin(u * pi))
    const radius = 8.83 + travel * 3.17
    along.set(sin(drawAngle), 0, cos(drawAngle))
    out.crossVectors(up, along)
    const eye = here
      .clone()
      .addScaledVector(along, cos(angle) * radius)
      .addScaledVector(out, sin(angle) * radius)
    eye.y += 1.86 + 4.13 * travel
    const fromGarden = Math.hypot(eye.x - garden.x, eye.z - garden.z)
    if (fromGarden < 13) {
      const a = Math.atan2(eye.x - garden.x, eye.z - garden.z)
      eye.x = garden.x + sin(a) * 13
      eye.z = garden.z + cos(a) * 13
    }
    look.copy(here)
    look.y += 2.04 + 1.03 * travel
    if (elapsed < dt * 1.05) cam.position.copy(eye)
    else cam.position.lerp(eye, 1 - Math.exp(-dt * 6.2))
    cam.lookAt(look)
    cam.fov = innerWidth > innerHeight ? 56 : 72
    cam.updateProjectionMatrix()
    bar.style.transform = 'scaleX(' + u + ')'
    if (u > 0.97) overlay.classList.add('fade')
    if (u >= 1) finish()
  }
  moor(0)
  return {
    moor,
    tick,
    start,
    finish,
    get active() {
      return active
    },
    get ship() {
      return boat
    },
  }
}
