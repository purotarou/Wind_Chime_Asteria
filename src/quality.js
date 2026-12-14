import { clamp } from './land.js'
const fine = matchMedia('(pointer:fine)').matches
function readQuality() {
  try {
    const q = localStorage.getItem('asteria:quality')
    if (q !== null && ['0', '1', '2'].includes(q)) return Number(q)
  } catch {}
  return fine ? 1 : 0
}
export const quality = { level: readQuality(), scale: 1 }
export function rendererSettings(renderer, cam, light) {
  let elapsed = 0,
    frames = 0,
    bad = 0,
    good = 0
  function resize() {
    const pixels = innerWidth * innerHeight
    const cap = Math.sqrt([1200000, 3100000, 6000000][quality.level] / pixels)
    const native = quality.level === 2 ? Math.max(1.3, devicePixelRatio) : devicePixelRatio
    renderer.setPixelRatio(Math.min(cap, native, [1.05, 1.6, 2.15][quality.level]) * quality.scale)
    renderer.setSize(innerWidth, innerHeight)
    cam.aspect = innerWidth / innerHeight
    cam.updateProjectionMatrix()
  }
  function apply(level) {
    quality.level = clamp(level, 0, 2)
    quality.scale = 1
    const shadow = [1024, 2048, 3072][quality.level]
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
      localStorage.setItem('asteria:quality', String(level))
    } catch {}
    apply(level)
  })
  apply(quality.level)
  return (dt, moving) => {
    // Keep frame times stable on mobile and Retina displays. Do not switch the selected profile.
    if (document.hidden) return
    if (quality.level === 0) renderer.shadowMap.needsUpdate = moving || frames % 3 === 0
    renderer.shadowMap.autoUpdate = quality.level !== 0
    if (quality.level === 2) return
    elapsed += dt
    frames++
    if (elapsed < 2.25) return
    const rate = frames / elapsed
    frames = 0
    elapsed = 0
    bad = rate < 32 ? bad + 1 : 0
    good = rate > 53 ? good + 1 : 0
    const scale = quality.scale
    if (bad >= 2) {
      quality.scale = Math.max(0.68, scale - 0.12)
      bad = 0
    }
    if (good >= 4) {
      quality.scale = Math.min(1, scale + 0.06)
      good = 0
    }
    if (scale !== quality.scale) resize()
  }
}
