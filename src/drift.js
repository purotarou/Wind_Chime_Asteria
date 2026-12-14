// Analytic critically damped spring. Hold the last velocity when the guide
// vanishes, so it floats forward as the spell fades.
function spring(state, target, rate, dt) {
  const decay = Math.exp(-rate * dt)
  if (target == null) {
    state.p += (state.v * (1 - decay)) / rate
    state.v *= decay
    return
  }
  const distance = state.p - target
  const c = state.v + rate * distance
  state.p = target + (distance + c * dt) * decay
  state.v = (state.v - rate * c * dt) * decay
}
export function createDrift() {
  const axis = () => ({ p: 0, v: 0 })
  const x = axis(),
    y = axis(),
    z = axis(),
    turn = axis(),
    size = axis()
  const pose = { x: 0, y: 0, z: 0, yaw: 0, bank: 0, scale: 0 }
  let phase = 0
  return (dt, target, yaw, leading) => {
    if (!(dt > 0) || !Number.isFinite(dt)) return pose
    if (target && (!pose.scale || Math.hypot(x.p - target.x, y.p - target.y, z.p - target.z) > 6)) {
      x.p = target.x
      y.p = target.y
      z.p = target.z
      turn.p = yaw
      x.v = y.v = z.v = turn.v = pose.bank = 0
    }
    const rate = leading ? 15 : 11
    spring(x, target?.x, rate, dt)
    spring(y, target?.y, rate, dt)
    spring(z, target?.z, rate, dt)
    let angle = yaw - turn.p
    spring(turn, turn.p + Math.atan2(Math.sin(angle), Math.cos(angle)), 9, dt)
    spring(size, target ? 1 : 0, 13, dt)
    const bank = Math.max(-0.41, Math.min(0.41, -turn.v * 0.083))
    pose.bank += (bank - pose.bank) * (1 - Math.exp(-dt * 9))
    phase += dt * 3.7
    pose.x = x.p
    pose.y = y.p + Math.sin(phase) * 0.066
    pose.z = z.p
    pose.yaw = turn.p
    pose.scale = size.p < 0.002 ? 0 : size.p
    return pose
  }
}
