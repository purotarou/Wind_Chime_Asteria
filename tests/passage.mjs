import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cape,
  terrace,
  radius,
  throne,
  route,
  passes,
  nextTurn,
  headland,
  resumeAt,
} from '../src/passage.js'

const dist = ([x, z], [u, v]) => Math.hypot(u - x, v - z)

test('spawn sits against the outer rail on the far side of the lookout', () => {
  const safeRadius = radius - 0.32
  assert.ok(Math.abs(dist(cape, terrace) - safeRadius) < 1e-8)
  assert.ok(Math.abs(dist(cape, throne) - dist(terrace, throne) - safeRadius) < 1e-8)
  assert.deepEqual(resumeAt({ passage: 0 }), cape)
  assert.deepEqual(resumeAt({ passage: 1 }), route[passes[0]])
})

test('the inlet cuts the direct line, while the northern saddle stays dry', () => {
  const x = -101
  const t = (x - cape[0]) / (throne[0] - cape[0])
  assert.ok(headland(x, cape[1] + t * (throne[1] - cape[1]), 12) < 0)
  assert.ok(headland(x, -12, -6) > 0)
  const length = route.slice(1).reduce((sum, p, i) => sum + dist(route[i], p), 0)
  assert.ok(length > 1.65 * dist(cape, throne))
})

test('sequential visits to two passes exceed 1.35x direct distance', () => {
  const [p0, p1] = passes.map((i) => route[i])
  assert.equal(passes.length, 2)
  assert.ok(dist(cape, p0) + dist(p0, p1) + dist(p1, throne) > 1.35 * dist(cape, throne))
})

test('nextTurn does not skip upcoming gate when off-road', () => {
  assert.ok(nextTurn({ x: -63, z: 17 }, 0) <= passes[0])
  assert.equal(nextTurn({ x: -60, z: -20 }, 0), passes[0])
  assert.ok(nextTurn({ x: 90, z: -38 }, 1) <= passes[1])
  assert.equal(nextTurn({ x: 75, z: -20 }, 1), passes[1])
})
