import {terrace,radius,deck} from './passage.js'
import { cliffRadius, garden, deckHeight } from './harbor.js'
import { V, cos, sin } from './art.js'
import { height, bells, clamp } from './land.js'

export const obstacles = [],
  forest = []
export function block(x, z, r, h = 1.2, y = height(x, z), kind = 'stone') {
  obstacles.push({ x, z, r, y, h, top: y + h, kind })
}
export function footprint(x, z, w, d, a, h) {
  const y = height(x, z)
  obstacles.push({
    x,
    z,
    w,
    d,
    r: Math.hypot(w, d),
    cos: cos(a),
    sin: sin(a),
    h,
    y,
    top: y + h,
    kind: 'house',
  })
}
function toLocal(b, dx, dz) {
  const x = dx * b.cos - dz * b.sin,
    z = dz * b.cos + dx * b.sin
  return [x, z]
}
export function ground(x, z, altitude = -Infinity) {
  let y = Math.max(-1.365, height(x, z))
  if((x-terrace[0])**2+(z-terrace[1])**2<=radius**2)y=deck
  if(onStone(x,z)&&(altitude>=3.45||altitude===-Infinity))return 4
  for (const [u, v] of bells) {
    const d = Math.hypot(x - u, z - v)
    if (d < 1.52) y = Math.max(y, height(u, v) + 0.37 * clamp((1.52 - d) * 3.3))
  }
  return deckHeight(x, z, altitude, y)
}
function onStone(x,z){
 return Math.abs(x-90)<=3.7&&z<=-38&&z>=-87||Math.abs(x-90)<=22&&z<=-86&&z>=-138
}
export function collide(pos,sealed=false) {
  if(Math.abs(pos.x-90)<11.1&&pos.z< -112.23&&pos.z> -135.25&&pos.y>=3.45){
    if(sealed||pos.y>13.1)pos.z=-112.23
  }
  // The low rear rail stops a backwards step off the overlook, but can be jumped.
  if(pos.y>=deck-.2&&pos.y<deck+.36){
    const dx=pos.x-terrace[0],dz=pos.z-terrace[1],d=Math.hypot(dx,dz)
    if(d>radius-.32&&d<radius+.48&&Math.abs(Math.atan2(dx,dz)+.75)<1.2){
      pos.x=terrace[0]+dx*(radius-.32)/d
      pos.z=terrace[1]+dz*(radius-.32)/d
    }
  }
  const pad = 0.21
  if(pos.y<3.45&&pos.z< -85.9&&pos.z> -138.1&&Math.abs(pos.x-90)<22.1){
   const x=pos.x-90,z=pos.z+112
   if(Math.abs(x)-22>Math.abs(z)-26)pos.x=90+22.15*Math.sign(x)
   else pos.z=-112+26.15*Math.sign(z)
  }
  const cliff = cliffRadius(pos.y)
  if (cliff > 0) {
    const dx = pos.x - garden.x,
      dz = pos.z - garden.z
    const d = Math.hypot(dx, dz)
    if (d < cliff) {
      pos.x = garden.x + (d === 0 ? 1 : dx / d) * cliff
      pos.z = garden.z + (d === 0 ? 0 : dz / d) * cliff
    }
  }
  for (const b of obstacles) {
    const dx = pos.x - b.x,
      dz = pos.z - b.z,
      r = b.r + pad
    if (Math.abs(dx) > r || Math.abs(dz) > r || pos.y >= b.top || pos.y + 1.74 < b.y - 2.1) continue
    if (b.kind === 'house') {
      const [x, z] = toLocal(b, dx, dz),
        d = b.d + pad - Math.abs(z),
        w = b.w + pad - Math.abs(x)
      if (d <= 0 || w <= 0) continue
      const u = w < d ? Math.sign(x || 1) * w : 0,
        v = w < d ? 0 : Math.sign(z || 1) * d
      pos.x += u * b.cos + v * b.sin
      pos.z += v * b.cos - u * b.sin
    } else {
      const d = Math.hypot(dx, dz)
      if (d >= r) continue
      const nx = d > 0.0001 ? dx / d : 1,
        nz = d > 0.0001 ? dz / d : 0
      pos.x = b.x + r * nx
      pos.z = b.z + r * nz
    }
  }
}
export function cameraCollision(start, dir, range) {
  let reach = range
  for (const [x, z] of bells) {
    const vec = V(x, height(x, z) + 1.72, z).sub(start)
    const t = dir.dot(vec)
    if (t > 1.14 && t < range + 1.21 && vec.lengthSq() - t * t < 1.3)
      reach = Math.min(reach, Math.max(1.07, t - 0.89))
  }
  for (const b of obstacles) {
    const x = b.x - start.x,
      z = b.z - start.z
    if ((b.kind === 'stone' && b.r < 0.52) || Math.abs(x) > reach + b.r || Math.abs(z) > reach + b.r)
      continue
    const rr = b.r + 0.2
    const dot = x * dir.x + z * dir.z,
      den = dir.x ** 2 + dir.z ** 2
    if ((dot <= 0 && b.kind!== "house") || den < 0.0001) continue
    const disc = dot * dot - den * (x * x + z * z - rr * rr)
    if (disc < 0) continue
    let t = (dot - Math.sqrt(disc)) / den
    if (t > reach) continue
    if (b.kind === 'house') {
      const [ax, az] = toLocal(b, -x, -z),
        [vx, vz] = toLocal(b, dir.x, dir.z)
      const nearX = (-Math.sign(vx || 1) * (b.w + 0.23) - ax) / (vx || 0.00001)
      const nearZ = (-Math.sign(vz || 1) * (b.d + 0.23) - az) / (vz || 0.00001)
      t = Math.max(nearX, nearZ)
      if (t > reach || Math.abs(ax + t * vx) > b.w + 0.24 || Math.abs(az + t * vz) > b.d + 0.24) continue
    }
    const y = start.y + dir.y * t
    if (t > 0.08 && y < b.top + 0.22 && y > b.y - 2) {
      reach = Math.min(reach, t)
    }
  }
  return reach
}
export function followCamera(target, yaw, pitch, wanted, last, dt) {
  // Prefer lifting the camera along a hillside to snapping into the avatar's back.
  const dx = sin(yaw),
    dz = cos(yaw)
  let angle = pitch
  for (let r = 0.53; r <= wanted + 0.12; r += 0.22) {
    const d = r * cos(angle),
      x = target.x + dx * d,
      z = target.z + dz * d
    const base = Math.max(0.17, ground(x,z,target.y) + 0.28)
    if (base > target.y + r * sin(angle))
      angle = Math.min(1.37, Math.asin(clamp((base - target.y) / r, -1, 1)))
  }
  const dir = V(dx * cos(angle), sin(angle), dz * cos(angle))
  let reach = cameraCollision(target, dir, wanted)
  if (reach < wanted && reach < 1.75) {
    for (let a = angle + 0.125; a < 1.35; a += 0.14) {
      const test = V(dx * cos(a), sin(a), dz * cos(a))
      const d = cameraCollision(target, test, wanted)
      if (d > reach + 0.5) {
        reach = d
        dir.copy(test)
        break
      }
    }
  }
  const range = Math.max(0.6, Math.min(reach, last + (reach - last) * (1 - Math.exp(-dt * 6))))
  const position = target.clone().addScaledVector(dir, range)
  position.y = Math.max(
    position.y,
    ground(position.x,position.z,target.y)+0.19,
    0.15
  )
  return { position, range }
}
