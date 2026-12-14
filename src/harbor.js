// The cliff can be flown under. Select the elevated surface only when the
// player approaches it from above or steps on from the landing stage.
export const garden = { x: -31, z: -48, y: 25.2, r: 8.79, name: '雲の音庭' }
export const docks = [
  { x: -23.65, z: -20.18, y: 8.23, dir: -1, name: '桜の船着場' },
  { x: garden.x, z: garden.z + 9.23, y: garden.y, dir: 1, name: '音庭の船着場' },
]
export const harp = { x: garden.x, z: garden.z - 1.5, y: garden.y }
export function deckHeight(x, z, y, ground) {
  const low = docks[0]
  if (Math.abs(x - low.x) < 1.58 && Math.abs(z - low.z) < 2.11) ground = Math.max(ground, low.y)
  if (y < garden.y - 0.52) return ground
  const high = docks[1]
  if (Math.abs(x - high.x) < 1.58 && Math.abs(z - high.z) < 2.11) return high.y
  const r = Math.hypot(x - garden.x, z - garden.z)
  if (r < garden.r + 0.05) return garden.y + (r < 4.66 ? 0.04 : 0)
  return ground
}
export function cliffRadius(y) {
  if (y < garden.y - 13.2 || y > garden.y - 0.52) return 0
  const dy = garden.y - y
  return dy < 3.1 ? 8.66 - dy * 0.18 : Math.max(0.55, 8.1 - (dy - 3.1) * 0.75)
}
export function shore(x, z) {
  return Math.hypot(x - garden.x, z - garden.z) < garden.r + 4
}
