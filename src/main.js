import { tablet } from './device.js'
import { cloudShade, follow, daylightTime, weatherWeight } from './daylight.js'
import { breeze } from './breeze.js'
import { rendererSettings, quality } from './quality.js'
import { details } from './details.js'
import { whale } from './leviathan.js'
import { heavens, amber, dusk } from './skytime.js'
import { T, V, C, pi } from './art.js'
import { landscape, height, clock } from './land.js'
import { meadow } from './grove.js'
import { obstacles, ground, collide } from './space.js'
import { temple } from './temple.js'
import { play } from './play.js'
import { palace } from './palace.js'
import { hero } from './hero.js'
import { loadRyuka } from './ryuka.js'
const veil = document.getElementById('veil')
const boot = window.asteriaBoot
await boot.step(75, '描画環境を確認しています')
const surface = document.createElement('canvas')
if (!surface.getContext('webgl2', { antialias: !tablet, powerPreference: 'high-performance' })) {
  boot.fail('WebGL 2 を利用できません。ブラウザのハードウェアアクセラレーションを確認してください。')
  throw new Error('WebGL 2 unavailable')
}
const render = new T.WebGLRenderer({
  canvas: surface,
  antialias: !tablet,
  powerPreference: 'high-performance',
})
render.shadowMap.enabled = true
render.shadowMap.type = tablet ? T.PCFShadowMap : T.PCFSoftShadowMap
document.body.prepend(render.domElement)
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(53, 1, 0.045, 520)
scene.background = C('#9ce2ff')
scene.fog = new T.FogExp2('#9cd8ff', 0.00915)
const light = new T.DirectionalLight(0xffedc6, 2.83)
light.castShadow = true
light.shadow.mapSize.set(2048, 2048)
Object.assign(light.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 0.5, far: 90 })
light.shadow.normalBias = 0.019
light.shadow.bias = -0.00024
const ambient = new T.HemisphereLight(0xd4e7ff, 0xbab0dd, 1.47)
light.shadow.camera.updateProjectionMatrix()
scene.add(light, light.target, ambient)
const budget = rendererSettings(render, cam, light)
T.DefaultLoadingManager.onError = () => {
  boot.fail('空の画像を読み込めませんでした。')
}
const protagonist = loadRyuka().catch((error) => {
  console.warn('リュカを従来モデルで表示します。', error)
  return null
})
await boot.step(79, '海と大地を描いています')
const { sky, ground: land, reflect } = landscape(scene)
await boot.step(85, '草原と森を育てています')
const world = temple(scene),
  grassUpdate = meadow(scene)
await boot.step(89, 'リュカを迎えています')
const player = hero(scene, await protagonist),
  pos = player.root.position
pos.set(0, height(0, 28), 28)
player.root.rotation.y = pi
await boot.step(92, '潮冠城を築いています')
const garden = details(scene, land),
  palaceTick = palace(scene)
cloudShade(land.material)
const game = play({ scene, cam, render, world, player })
const weather = heavens(scene, light, ambient, world.windows)
const spirit = whale(scene),
  wind = breeze(scene)
await boot.step(97, '光と風を整えています')
let last = performance.now()
let lastFrame = -Infinity
function frame(now) {
  // Throttle the 3D scene behind the map and journal. DOM controls remain live.
  if (document.hidden || (tablet && game.stats.modal && now - lastFrame < 90)) {
    last = now
    requestAnimationFrame(frame)
    return
  }
  lastFrame = now
  const dt = Math.max(0, Math.min(0.075, (now - last) * 0.001))
  last = now
  const t = game.update(dt)
  clock.value = t
  weather(t, dt, game.night, game.state.lit.length === 3, pos, game.sunset)
  garden(t, cam)
  palaceTick(t, cam.position)
  spirit(game.film.time, dt, game.state.lit.length === 3)
  light.position.copy(pos).add(V(-27, 32 - amber.value * 22, -22 - amber.value * 8))
  light.target.position.copy(pos)
  sky.position.copy(cam.position)
  world.update(t)
  grassUpdate(cam, pos)
  wind(t, dt, pos, cam)
  follow.value.copy(pos)
  follow.value.y += 1.218
  if (!player.root.visible || game.film.active || game.ferry.active) follow.value.y = -1000
  daylightTime.value = t
  weatherWeight.value = 1 - dusk.value - 0.46 * amber.value
  budget(dt, game.stats.speed > 1, game.stats.air)
  reflect(
    render,
    scene,
    cam,
    pos,
    tablet && quality.level < 2 ? 0 : quality.level,
    quality.scale,
    player.root.visible && !game.stats.air,
    game.stats.riding && player.root.visible,
    player.root.rotation.y,
    game.stats.speed
  )
  game.draw()
  if (veil.isConnected && sky.material.uniforms.map.value.image) boot.finish()
  requestAnimationFrame(frame)
}
if (import.meta.env.DEV)
  window.test = {
    obstacles,
    ground,
    collide,
    player,
    render,
    cam,
    pos,
    scene,
    game,
    world,
    height,
    set: (yaw, pitch, zoom) => Object.assign(game.targetView, { yaw, pitch, zoom }),
  }
requestAnimationFrame(frame)
