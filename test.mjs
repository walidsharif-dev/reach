import test from 'node:test'
import assert from 'node:assert/strict'
import { solve, forward, transit, overBay, pickup, bay } from './engine.mjs'

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' differs from ' + b)

test('Both elbow configurations reach the 3–4–5 target', () => {
  for (const sign of [-1, 1]) {
    const pose = solve(3, 4, 3, 4, sign)
    assert.ok(pose.reachable)
    near(pose.elbow * 180 / Math.PI, sign * 90)
    const point = forward(3, 4, pose.shoulder, pose.elbow)
    near(point.x, 3)
    near(point.y, 4)
  }
})

test('Inside and outside failures project to the appropriate ring', () => {
  assert.equal(solve(3, 4, 0, 0).status, 'inside')
  assert.equal(solve(3, 4, 8, 0).status, 'outside')
  near(solve(3, 4, 0, 0).x, 1)
  near(solve(3, 4, 8, 0).x, 7)
  assert.throws(() => solve(3, 4, NaN, 1), RangeError)
  assert.throws(() => solve(0, 4, 1, 1), RangeError)
})

test('Both ring boundaries work at every sampled bearing, including folded equal links', () => {
  for (const [a, b] of [[3,4], [4,3], [2,2], [3.1,3.2]]) {
    for (const r of [Math.abs(a - b), Math.max(a, b), a + b]) {
      for (let i = 0; i < 24; i++) {
        const x = r * Math.cos(i * Math.PI / 12)
        const y = r * Math.sin(i * Math.PI / 12)
        for (const sign of [-1, 1]) {
          const pose = solve(a, b, x, y, sign)
          assert.equal(pose.status, 'ready')
          near(pose.x, x)
          near(pose.y, y)
        }
      }
    }
  }
})

test('Transfer from quay A to B stays within reach and ends in the bay', () => {
  assert.equal(overBay(pickup), false)
  near(transit(pickup, bay, 0).x, pickup.x)
  for (let i = 0; i <= 100; i++) {
    const p = transit(pickup, bay, i / 100)
    assert.ok(solve(3, 4, p.x, p.y).reachable)
  }
  const end = transit(pickup, bay, 1)
  assert.ok(overBay(end))
  near(end.x, bay.x)
  near(end.y, bay.y)
})

test('Transit takes the short arc across the ±π bearing boundary and clamps playback', () => {
  const from = {x: -4, y: 1}
  const to = {x: -4, y: -1}
  const mid = transit(from, to, 0.5)
  near(mid.x, -Math.sqrt(17))
  near(mid.y, 0)
  for (const [time, expected] of [[-1, from], [2, to]]) {
    const point = transit(from, to, time)
    near(point.x, expected.x)
    near(point.y, expected.y)
  }
})
