import test from 'node:test'
import assert from 'node:assert/strict'
import { appleTouch, renderRatio } from '../src/device.js'

test('appleTouch detects iPadOS desktop UA and iPhone, excluding Mac and Windows touch', () => {
  assert.equal(
    appleTouch({
      platform: 'MacIntel',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      maxTouchPoints: 5,
    }),
    true
  )
  assert.equal(
    appleTouch({
      platform: 'iPhone',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
      maxTouchPoints: 5,
    }),
    true
  )
  assert.equal(
    appleTouch({
      platform: 'MacIntel',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      maxTouchPoints: 0,
    }),
    false
  )
  assert.equal(
    appleTouch({
      platform: 'Win32',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      maxTouchPoints: 10,
    }),
    false
  )
})

test('renderRatio enforces pixel budgets for three iPad orientations and high-DPI desktop', () => {
  const ipadOrientations = [1194 * 834, 1366 * 1024, 820 * 1180, 500 * 1100] // landscape, portrait, split-view
  for (const pixels of ipadOrientations) {
    ;[620000, 940000, 1460000].forEach((budget, level) => {
      const r = renderRatio(true, level, pixels, 2, 1)
      assert.ok(r > 0 && pixels * r * r <= budget + 1)
    })
  }
  const hiDpi = 2560 * 1440
  ;[1200000, 3100000, 6000000].forEach((budget, level) => {
    const r = renderRatio(false, level, hiDpi, 2, 1)
    assert.ok(r > 0 && hiDpi * r * r <= budget + 1)
  })
  assert.equal(renderRatio(true, 1, 500 * 1100, 2, 1), 1.1)
  assert.equal(renderRatio(false, 2, 1280 * 720, 2.5, 1), 2.15)
})
