// Angles in radians, lengths in metres. The origin is the shoulder axis.
const TAU = 2 * Math.PI
const limit = (n, low, high) => Math.max(low, Math.min(high, n))

export const pickup = Object.freeze({ x: 5, y: 2.5 })
export const bay = Object.freeze({ x: -5, y: -2.5 })

export function forward(a, b, shoulder, elbow) {
  const jointX = a * Math.cos(shoulder)
  const jointY = a * Math.sin(shoulder)
  return {
    jointX, jointY,
    x: jointX + b * Math.cos(shoulder + elbow),
    y: jointY + b * Math.sin(shoulder + elbow)
  }
}

// For an invalid target the returned pose is the nearest feasible one.
// Never use the projected gripper position as evidence the target is reachable.
export function solve(a, b, x, y, bend = -1) {
  if (![a, b, x, y].every(Number.isFinite) || a <= 0 || b <= 0 || ![1, -1].includes(bend)) {
    throw new RangeError('Enter two positive lengths, finite coordinates and a bend sign of ±1.')
  }
  const radius = Math.hypot(x, y)
  const inner = Math.abs(a - b)
  const outer = a + b
  const tolerance = 1e-12 * outer
  const status = radius < inner - tolerance ? 'inside' : radius > outer + tolerance ? 'outside' : 'ready'
  const distance = limit(radius, inner, outer)
  const cosine = (distance ** 2 - a ** 2 - b ** 2) / (2 * a * b)
  const elbow = bend * Math.acos(limit(cosine, -1, 1))
  // Equal links fold directly over the base. Every shoulder angle works there.
  const raw = distance === 0 ? 0 : Math.atan2(y, x) - Math.atan2(b * Math.sin(elbow), a + b * Math.cos(elbow))
  const shoulder = Math.atan2(Math.sin(raw), Math.cos(raw))
  return {
    radius, inner, outer, shoulder, elbow, status,
    reachable: status === 'ready',
    ...forward(a, b, shoulder, elbow)
  }
}

// A straight move across the ring can pass through the blind spot. Interpolate
// radius and bearing instead, keeping every intermediate radius feasible.
export function transit(from, to, time) {
  const t = limit(time, 0, 1)
  const u = t * t * (3 - 2 * t)
  const start = Math.atan2(from.y, from.x)
  const angle = (Math.atan2(to.y, to.x) - start + TAU * 1.5) % TAU - Math.PI
  const radius = (1 - u) * Math.hypot(from.x, from.y) + u * Math.hypot(to.x, to.y)
  return { x: radius * Math.cos(start + u * angle), y: radius * Math.sin(start + u * angle) }
}

export function overBay(point) {
  return Math.hypot(point.x - bay.x, point.y - bay.y) <= 0.35
}
