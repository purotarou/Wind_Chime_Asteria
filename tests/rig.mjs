import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createDrift } from '../src/drift.js'

const A = { x: 0, y: 0, z: 0 }
const B = { x: 2, y: 0, z: 0 }
const step = (d, n, dt, t, yaw) => {
  let p
  for (let i = 0; i < n; i++) p = d(dt, t, yaw, false)
  return { ...p }
}
const warm = (yaw = 0) => {
  const d = createDrift()
  step(d, 60, 1 / 60, A, yaw)
  return d
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))

test('zero or invalid dt freezes the pose', () => {
  const d = warm()
  const a = step(d, 1, 1 / 60, B, 1)
  for (const dt of [0, -1, NaN, Infinity]) {
    assert.deepEqual({ ...d(dt, { x: 99, y: 0, z: 0 }, 3, true) }, a)
  }
})

test('teleport snaps instead of gliding', () => {
  const p = step(warm(), 1, 1 / 60, { x: 50, y: 0, z: 0 }, 0)
  assert.ok(Math.abs(p.x - 50) < 1e-9)
  assert.ok(Math.abs(p.y) < 0.07)
  assert.ok(p.scale > 0.99)
})

test('yaw turns the short way across the PI seam', () => {
  const d = warm(Math.PI - 0.05)
  const goal = -Math.PI + 0.05
  const p = step(d, 1, 1 / 60, A, goal)
  assert.ok(Math.abs(p.yaw - (Math.PI - 0.05)) < 0.1)
  const q = step(d, 120, 1 / 60, A, goal)
  assert.ok(Math.abs(wrap(q.yaw - goal)) < 1e-3)
  assert.ok(Number.isFinite(q.bank) && Math.abs(q.bank) <= 0.41)
})

test('30hz and 120hz agree after one second', () => {
  const lo = step(warm(), 30, 1 / 30, B, 1)
  const hi = step(warm(), 120, 1 / 120, B, 1)
  for (const k of ['x', 'y', 'z', 'yaw', 'scale']) {
    assert.ok(Math.abs(lo[k] - hi[k]) < 1e-9, `${k}: ${lo[k]} vs ${hi[k]}`)
  }
})

test('target=null decays to hidden with finite values', () => {
  const d = warm()
  step(d, 10, 1 / 60, B, 0)
  const p = step(d, 120, 1 / 60, null, 0)
  assert.equal(p.scale, 0)
  step(d, 600, 1 / 60, null, 0)
  const q = step(d, 1, 1 / 60, null, 0)
  const r = step(d, 1, 1 / 60, null, 0)
  for (const v of Object.values(r)) assert.ok(Number.isFinite(v))
  assert.equal(r.scale, 0)
  assert.ok(Math.abs(q.x - r.x) < 1e-6)
})

test('Ryuka.glb rig integrity', () => {
  const buf = readFileSync('assets/Ryuka.glb')
  const jsonLen = buf.readUInt32LE(12)
  const json = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen))
  const binStart = 20 + jsonLen + 8
  assert.equal(json.asset.version, '2.0')
  assert.equal(json.skins[0].joints.length, 24)
  const mesh = json.meshes.find((m) => m.name === 'Ryuka')
  assert.ok(mesh, 'mesh named Ryuka')
  const prim = mesh.primitives.find((p) => p.attributes.JOINTS_0 !== undefined)
  assert.ok(prim, 'skinned primitive')
  const acc = (i) => json.accessors[i]
  const pos = acc(prim.attributes.POSITION)
  assert.equal(pos.count, 47196)
  assert.equal(acc(prim.indices).count, 74720 * 3)
  const joints = acc(prim.attributes.JOINTS_0)
  const weights = acc(prim.attributes.WEIGHTS_0)
  assert.equal(joints.type, 'VEC4')
  assert.equal(joints.componentType, 5121)
  assert.equal(weights.type, 'VEC4')
  assert.equal(weights.componentType, 5126)
  assert.equal(joints.count, pos.count)
  assert.equal(weights.count, pos.count)
  const base = (a, size) => {
    const bv = json.bufferViews[a.bufferView]
    assert.ok(!bv.byteStride || bv.byteStride === size, 'tightly packed')
    return binStart + (bv.byteOffset || 0) + (a.byteOffset || 0)
  }
  const jo = base(joints, 4)
  const wo = base(weights, 16)
  for (let v = 0; v < pos.count; v++) {
    let sum = 0
    for (let k = 0; k < 4; k++) {
      assert.ok(buf[jo + v * 4 + k] < 24, `vertex ${v} joint ${k}`)
      sum += buf.readFloatLE(wo + v * 16 + k * 4)
    }
    assert.ok(Math.abs(sum - 1) < 1e-3, `vertex ${v} weight sum ${sum}`)
  }
})
