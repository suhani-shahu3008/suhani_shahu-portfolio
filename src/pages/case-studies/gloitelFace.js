/* 01 · The figure of points. The Bharat Sanskriti page ends on this head from the side; here its dots start a little loose, with the head turned to the side, and turn and settle into the face that looks at the visitor. Neck and shoulders stay still.
   Afterwards the dots move away from the pointer and come back, as they do there. The picture is taken apart and drawn by the same two functions.
   ready: false where the canvas can't be made; then the picture itself is shown. */
import { makePainter, takeApart } from './bharatSanskritiFace'

const W = 1920, H = 1080, TIME = 3000, LOOSE = 5
/* the line of the jaw: above it is the head */
const JAW = [860, 604, 960, 656, 1040, 686, 1130, 672, 1240, 616, 1320, 576, 1372, 504, 1405, 404, 1440, 396]
const inHead = (x, y) => {
  let k = 2; while (k < JAW.length - 2 && JAW[k] < x) k += 2
  const t = Math.min(1, Math.max(0, (x - JAW[k - 2]) / (JAW[k] - JAW[k - 2])))
  return y < JAW[k - 1] + (JAW[k + 1] - JAW[k - 1]) * t
}
/* where eyes, nose, mouth, chin, ear and forehead are in the finished picture, and how far away they are while the head is turned. Everything between them moves along, so the face never tears and can be recognised all the time */
const TURN = [[885, 250, -49, 26], [1180, 230, -144, 4], [945, 420, -155, 0], [1010, 400, -110, 0], [920, 512, -84, -12], [1150, 505, -106, 9], [1040, 665, -80, 5], [1350, 470, -62, 26], [1465, 270, 14, -26], [1430, 375, -8, -5], [795, 100, -26, 0], [1120, 40, -70, 0], [1435, 60, 30, 0]]
function turned(home) {
  const from = Float32Array.from(home)
  for (let i = 0; i < home.length; i += 2) {
    const x = home[i], y = home[i + 1]; if (!inHead(x, y)) continue
    let sum = 0, dx = 0, dy = 0
    for (const [a, b, u, v] of TURN) { const g = Math.exp(-((x - a) ** 2 + (y - b) ** 2) / 28800); sum += g; dx += g * u; dy += g * v }
    const a = Math.random() * 6.2832, r = LOOSE * Math.sqrt(Math.random())
    from[i] += dx / sum + Math.cos(a) * r; from[i + 1] += dy / sum + Math.sin(a) * r
  }
  return from
}

export function initGloitelFace(root, face, img) {
  let alive = true, frame = 0, paint = null, canvas = null, home, from, speed, hole, reach, late, count = 0, last = 0, left = 0, clock = -1, formed = false
  const mouse = { x: 0, y: 0, on: false, force: 0 }

  /* from the side to the front: the turn runs softly from one side of the head to the other */
  const gather = (ms) => {
    clock += ms
    const { off } = paint, span = TIME * 0.86
    for (let n = 0, i = 0; n < count; n++, i += 2) {
      const t = Math.min(1, Math.max(0, (clock - late[n]) / span)), rest = 1 - t * t * t * (t * (6 * t - 15) + 10)
      off[i] = (from[i] - home[i]) * rest; off[i + 1] = (from[i + 1] - home[i + 1]) * rest
    }
    if (clock >= TIME) { formed = true; off.fill(0) }
  }
  const step = () => {
    const box = img.getBoundingClientRect(), s = box.width / W || 1, mx = (mouse.x - box.left) / s, my = (mouse.y - box.top) / s
    const R = Math.min(170, Math.max(84, innerWidth * 0.098)) / s, { off } = paint
    mouse.force += ((mouse.on ? 1 : 0) - mouse.force) * (mouse.on ? 0.14 : 0.08); if (!mouse.on && mouse.force < 0.004) mouse.force = 0
    let most = mouse.on ? 1 : mouse.force
    for (let n = 0, i = 0; n < count; n++, i += 2) {
      const dx = home[i] - mx, dy = home[i + 1] - my, dd = dx * dx + dy * dy, r = R * reach[n], RR = r * r
      let tx = 0, ty = 0, k = 0.045, keep = 0.84
      if (dd < RR && mouse.force) {
        const d = Math.sqrt(dd) || 0.01, q = hole[n] * mouse.force, push = Math.sqrt(dd * (1 - q * q) + q * q * RR) - d
        tx = (dx / d) * push; ty = (dy / d) * push; k = 0.085; keep = 0.76
      } else if (!off[i] && !off[i + 1] && !speed[i] && !speed[i + 1]) continue
      const vx = speed[i] = (speed[i] + (tx - off[i]) * k) * keep, vy = speed[i + 1] = (speed[i + 1] + (ty - off[i + 1]) * k) * keep
      off[i] += vx; off[i + 1] += vy
      const m = Math.abs(vx) + Math.abs(vy) + Math.abs(off[i]) + Math.abs(off[i + 1])
      if (!tx && !ty && m < 0.03) off[i] = off[i + 1] = speed[i] = speed[i + 1] = 0; else if (m > most) most = m
    }
    return most > 0
  }
  const tick = (now) => {
    const ms = Math.min(50, now - last); last = now
    let more = true
    if (!formed) { gather(ms); left = 0 } else { left += ms; while (left >= 16) { more = step(); left -= 16.67 } }
    paint.draw()
    frame = more ? requestAnimationFrame(tick) : 0
  }
  const wake = () => { if (paint && !frame && clock >= 0) { last = performance.now(); frame = requestAnimationFrame(tick) } }
  const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; wake() }
  const leave = () => { mouse.on = false }
  const lost = () => { cancelAnimationFrame(frame); frame = 0; paint = null; canvas?.remove(); img.style.opacity = '' }

  const ready = (async () => {
    const b = await takeApart(img, () => alive); if (!b || !alive) return false
    canvas = Object.assign(document.createElement('canvas'), { width: W, height: H }); canvas.setAttribute('aria-hidden', 'true')
    const made = makePainter(canvas, b); if (!made) return false
    home = b.home; count = home.length / 2; from = turned(home); speed = new Float32Array(count * 2)
    hole = Float32Array.from({ length: count }, () => 0.34 + Math.random() * 0.4); reach = Float32Array.from({ length: count }, () => 0.62 + Math.random() ** 1.6 * 0.95)
    late = Float32Array.from({ length: count }, (_, n) => TIME * 0.14 * Math.min(1, Math.max(0, (home[n * 2] - W * 0.4) / (W * 0.4))))
    canvas.addEventListener('webglcontextlost', lost)
    paint = made; clock = 0; gather(0); paint.draw(); clock = -1; face.append(canvas); img.style.opacity = '0'
    return true
  })().catch(() => false)
  root.addEventListener('pointermove', move, { passive: true })
  for (const t of ['pointerleave', 'pointercancel']) root.addEventListener(t, leave)
  return {
    ready,
    form: () => { if (paint && alive) { clock = 0; wake() } },
    end: () => {
      alive = false; cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', move); for (const t of ['pointerleave', 'pointercancel']) root.removeEventListener(t, leave)
      canvas?.removeEventListener('webglcontextlost', lost); paint?.end(); canvas?.remove(); img.style.opacity = ''
    },
  }
}
