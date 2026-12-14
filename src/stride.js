import { T, V, sin, cos } from './art.js'
import { clamp } from './land.js'
import { ground as sampleGround } from './space.js'
// Distances match the centres of the hip, knee, ankle and boot sole.
const thigh = 0.423,
  shin = 0.373,
  shoe = 0.098
const smooth = T.MathUtils.smoothstep
export function footsteps(root, body, legs, blob) {
  const ground = (x, z) => sampleGround(x, z, root.position.y)
  const point = V(),
    local = V()
  const mat = new T.Matrix4()
  let shift = 0,
    lastX = Infinity,
    lastZ = Infinity
  const vertices = blob.geometry.attributes.position
  vertices.setUsage(T.DynamicDrawUsage)
  for (const leg of legs) {
    leg.pitch = leg.roll = 0
    leg.planted = false
  }
  function plant(point, hip, knee, weight) {
    local.copy(point).applyMatrix4(mat).sub(hip.position)
    const len = Math.max(0.44, Math.hypot(local.z, local.y))
    const bend = Math.acos(
      clamp((len * len - thigh * thigh - shin * shin) / (2 * thigh * shin), -0.76, 0.999)
    )
    const angle = Math.atan2(-local.z, -local.y) - Math.atan2(shin * sin(bend), thigh + shin * cos(bend))
    hip.rotation.x += (clamp(angle, -1.39, 0.91) - hip.rotation.x) * weight
    knee.rotation.x += (bend - knee.rotation.x) * weight
  }
  return (dt, phase, move, air, swim, speed, floor) => {
    const groundWeight = (1 - air) * (1 - swim)
    const origin = root.position,
      a = root.rotation.y,
      dx = sin(a),
      dz = cos(a)
    let step = false
    if (groundWeight > 0.04) {
      const side =
        (ground(origin.x + dz * 0.11, origin.z - dx * 0.11) -
          ground(origin.x - dz * 0.11, origin.z + dx * 0.11)) *
        0.5
      // Shift the pelvis down so the foot on the low side can still reach.
      shift += (Math.min(0.113, Math.abs(side)) * (1 - move * 0.63) - shift) * (1 - Math.exp(-dt * 18))
      body.position.y -= groundWeight * (0.015 + shift + move * (0.043 + 0.032 * Math.abs(cos(phase))))
    }
    body.updateWorldMatrix(true, false)
    mat.copy(body.matrixWorld).invert()
    for (const leg of legs) {
      const { s, hip, knee, ankle } = leg
      const contact = Math.atan2(-s * sin(phase), -s * cos(phase))
      const lift = smooth(Math.abs(contact), 0.54, 1.48)
      const weight = groundWeight * (1 - lift * move)
      const touching = move > 0.52 && groundWeight > 0.67 && contact > -0.87 && contact < 0.85
      if (touching && !leg.planted) step = true
      leg.planted = touching
      if (weight > 0.012) {
        const stride = clamp(speed / (5.5 + speed * 1.2), 0.28, 0.52)
        const reach = -clamp(contact, -1.06, 1.09) * stride * move + 0.029 * s * (1 - move)
        const x = origin.x + dx * reach + dz * 0.102 * s,
          z = origin.z + dz * reach - dx * 0.102 * s
        const toe = ground(x + dx * 0.168, z + dz * 0.168),
          heel = ground(x - dx * 0.071, z - dz * 0.071)
        const left = ground(x - dz * 0.052, z + dx * 0.052),
          right = ground(x + dz * 0.052, z - dx * 0.052)
        const adjusted = clamp(toe * 0.29 + heel * 0.71 - floor, -0.226, 0.214)
        point.set(x, floor + shoe + adjusted, z)
        plant(point, hip, knee, weight)
        const adapt = 1 - Math.exp(-dt * 28)
        leg.pitch += (clamp(-Math.atan((toe - heel) / 0.239), -0.59, 0.62) - leg.pitch) * adapt
        leg.roll += (clamp(Math.atan((right - left) / 0.104), -0.38, 0.38) - leg.roll) * adapt
      }
      const anklePitch = leg.pitch - hip.rotation.x - knee.rotation.x - body.rotation.x
      ankle.rotation.x =
        clamp(anklePitch, -0.96, 0.91) * weight + (1 - weight) * (0.09 * air - 0.19 * move)
      ankle.rotation.z = (leg.roll - body.rotation.z) * weight
      // On steep downslopes a boot can meet the ground during the swing.
      // Raise that ankle while preserving the orientation of the shoe.
      if (groundWeight > 0.5) {
        ankle.localToWorld(point.set(0, -shoe, 0.051))
        const contactY = ground(point.x, point.z)
        if (contactY > point.y + 0.004) {
          const shiftY = Math.min(0.29, contactY - point.y)
          ankle.getWorldPosition(point)
          point.y += shiftY
          const prev = hip.rotation.x + knee.rotation.x
          plant(point, hip, knee, groundWeight)
          ankle.rotation.x += prev - hip.rotation.x - knee.rotation.x
        }
      }
    }
    // Conform the contact shadow to the hillside. It only needs new heights
    // after moving, and never has to be redrawn while standing still.
    if (Math.abs(lastX - origin.x) + Math.abs(lastZ - origin.z) > 0.012) {
      for (let i = 0; i < vertices.count; i++) {
        const x = vertices.getX(i),
          z = -vertices.getY(i)
        vertices.setZ(i, ground(origin.x + x, origin.z + z) - floor)
      }
      vertices.needsUpdate = true
      lastX = origin.x
      lastZ = origin.z
    }
    return step
  }
}
