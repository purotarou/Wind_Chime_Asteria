// iPadOS may request desktop sites and report a Mac, including when a trackpad is attached.
export function appleTouch(device) {
  return (
    /iPad|iPhone|iPod/.test(device.userAgent) ||
    (device.maxTouchPoints > 1 && /Mac/.test(device.platform + ' ' + device.userAgent))
  )
}
export function renderRatio(apple, level, pixels, ratio, scale) {
  const limit = (apple ? [620000, 940000, 1460000] : [1200000, 3100000, 6000000])[level]
  const density = (apple ? [0.85, 1.1, 1.45] : [1.05, 1.6, 2.15])[level]
  const native = level === 2 ? Math.max(1.3, ratio) : ratio
  return Math.min(Math.sqrt(limit / Math.max(1, pixels)), density, native) * scale
}
export const tablet = typeof navigator !== 'undefined' && appleTouch(navigator)

// Replace decoded images before the first WebGL upload. GLTF clones share the Source.
export function fitTexture(map, limit = 768) {
  if (!map) return map
  map.anisotropy = tablet ? 1 : 4
  const img = map.image
  if (!tablet || !img || Math.max(img.width, img.height) <= limit) return map
  const scale = limit / Math.max(img.width, img.height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.width * scale))
  canvas.height = Math.max(1, Math.round(img.height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) return map
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  map.image = canvas
  map.needsUpdate = true
  img.close?.()
  return map
}
