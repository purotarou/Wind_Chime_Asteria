import { tablet, renderRatio } from './device.js'
import { clamp } from './land.js'
const pref = tablet ? 'asteria:quality:touch' : 'asteria:quality'
const fine = matchMedia('(pointer:fine)').matches
function readQuality() {
  try {
    const q = localStorage.getItem(pref)
    if (q !== null && ['0', '1', '2'].includes(q)) return Number(q)
  } catch {}
  return fine && !tablet ? 1 : 0
}
export const quality = { level: readQuality(), scale: 1 }
export function rendererSettings(renderer, cam, light) {
  let elapsed = 0,
    frames = 0,
    bad = 0,
    good = 0
  function resize() {
    const pixels = innerWidth * innerHeight
    renderer.setPixelRatio(renderRatio(tablet, quality.level, pixels, devicePixelRatio, quality.scale))
    renderer.setSize(innerWidth, innerHeight)
    cam.aspect = innerWidth / innerHeight
    cam.updateProjectionMatrix()
  }
  function apply(level) {
    quality.level = clamp(level, 0, 2)
    quality.scale = 1
    renderer.shadowMap.enabled = !tablet || quality.level > 0
    const shadow = (tablet ? [512, 768, 1024] : [1024, 2048, 3072])[quality.level]
    if (light.shadow.mapSize.width !== shadow) {
      light.shadow.mapSize.set(shadow, shadow)
      light.shadow.map?.dispose()
      light.shadow.map = null
      light.shadow.needsUpdate = true
    }
    elapsed = frames = bad = good = 0
    resize()
  }
  window.addEventListener('resize', resize)
  window.addEventListener('asteria-quality', (e) => {
    const level = e.detail
    try {
      localStorage.setItem(pref, String(level))
    } catch {}
    apply(level)
  })
  apply(quality.level)
  return (dt, moving, airborne) => {
    // Keep frame times stable on mobile and Retina displays. Do not switch the selected profile.
    if (document.hidden) return
    renderer.shadowMap.autoUpdate = !tablet && quality.level !== 0
    if (!renderer.shadowMap.autoUpdate)
      renderer.shadowMap.needsUpdate =
        renderer.shadowMap.enabled &&
        (airborne || (tablet ? frames % (moving ? 2 : 5) === 0 : moving || frames % 3 === 0))
    if (!tablet && quality.level === 2) return
    elapsed += dt
    frames++
    if (elapsed < (tablet ? 1.15 : 2.25)) return
    const rate = frames / elapsed
    frames = 0
    elapsed = 0
    bad = rate < (tablet ? 38 : 32) ? bad + 1 : 0
    good = rate > 53 ? good + 1 : 0
    const scale = quality.scale
    if (bad >= 2) {
      quality.scale = Math.max(tablet ? 0.7 : 0.68, scale - 0.12)
      bad = 0
    }
    if (good >= 4) {
      quality.scale = Math.min(1, scale + 0.06)
      good = 0
    }
    if (scale !== quality.scale) resize()
  }
}
