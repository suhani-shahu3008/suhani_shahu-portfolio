/* The one arrow of this page: a fine straight line, a small open head. Where the words and the thing they name are not level, the line turns at a right angle with a small round corner. */
const n = (v) => Math.round(v * 100) / 100
const toward = (a, b, d) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l] }

/* points: the start, the corners, the tip */
export const route = (points, radius) => points.map((p, i) => {
  if (!i) return `M${n(p[0])} ${n(p[1])}`
  const next = points[i + 1]
  if (!next) return `L${n(p[0])} ${n(p[1])}`
  const far = (q) => Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, r = Math.min(radius, far(points[i - 1]), far(next)), a = toward(p, points[i - 1], r), b = toward(p, next, r)
  return `L${n(a[0])} ${n(a[1])}Q${n(p[0])} ${n(p[1])} ${n(b[0])} ${n(b[1])}`
}).join('')

export const head = (points, size) => {
  const [from, tip] = points.slice(-2), turn = Math.atan2(tip[1] - from[1], tip[0] - from[0]), side = (d) => `${n(tip[0] - size * Math.cos(turn + d))} ${n(tip[1] - size * Math.sin(turn + d))}`
  return `M${side(0.46)}L${n(tip[0])} ${n(tip[1])}L${side(-0.46)}`
}
