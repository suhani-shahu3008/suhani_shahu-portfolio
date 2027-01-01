/* 06 · The face of points moves away from the pointer.
   The picture is taken apart once, when the section is near: every bright pixel belongs to the dot it is part of, so a dot moves whole and keeps its own shape and colour.
   At rest the canvas gives exactly the same pixels as the picture. Only while something moves is it drawn again.
   No WebGL 2, reduced motion or data saver: the picture stays. */
const W = 1920, H = 1080, FLOOR = 6, TEX = 256
const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 400 }) : setTimeout(r, 30)))

export async function takeApart(img, live) {
  await img.decode()
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d', { willReadFrequently: true })
  await idle(); if (!live()) return null
  g.drawImage(img, 0, 0, W, H)
  const px = g.getImageData(0, 0, W, H).data, lum = new Uint8Array(W * H)
  for (let i = 0; i < lum.length; i++) lum[i] = Math.max(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])
  await idle(); if (!live()) return null
  /* from each bright pixel to its brightest neighbour, up to the middle of the dot */
  const up = new Int32Array(W * H).fill(-1), lit = []
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (lum[i] <= FLOOR) continue
    let best = i
    for (let b = Math.max(0, y - 1); b <= Math.min(H - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(W - 1, x + 1); a++) { const n = b * W + a; if (lum[n] > lum[best] || (lum[n] === lum[best] && n > best)) best = n }
    up[i] = best; lit.push(i)
  }
  await idle(); if (!live()) return null
  const ids = new Map(), at = new Uint16Array(lit.length * 2), dot = new Uint32Array(lit.length), home = [], still = new Uint8Array(px)
  lit.forEach((i, n) => {
    const x = i % W, y = (i / W) | 0
    let r = i; while (up[r] !== r) r = up[r]
    let hx = r % W, hy = (r / W) | 0
    /* the solid light of the lips and the ear has no single dots: it is cut into dots of the same size */
    if (Math.abs(hx - x) > 2 || Math.abs(hy - y) > 2) { hx = x - (x % 3) + 1; hy = y - (y % 3) + 1; r = W * H + hy * W + hx }
    let id = ids.get(r); if (id === undefined) { id = ids.size; ids.set(r, id); home.push(hx, hy) }
    at[n * 2] = x; at[n * 2 + 1] = y; dot[n] = id
    still[i * 4] = still[i * 4 + 1] = still[i * 4 + 2] = 0
  })
  return { px: new Uint8Array(px.buffer), still, at, dot, home: Float32Array.from(home) }
}

const HEAD = '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n'
const BASE = [`${HEAD}void main(){ gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`,
  `${HEAD}uniform sampler2D pic; out vec4 o; void main(){ ivec2 p = ivec2(gl_FragCoord.xy); o = vec4(texelFetch(pic, ivec2(p.x, ${H - 1} - p.y), 0).rgb, 1.); }`]
const DOTS = [`${HEAD}layout(location=0) in uvec2 at; layout(location=1) in uint dot_; uniform sampler2D pic, off; out vec3 c; flat out vec2 mid;
  void main(){ vec2 p = vec2(at) + .5 + texelFetch(off, ivec2(int(dot_) % ${TEX}, int(dot_) / ${TEX}), 0).xy; c = texelFetch(pic, ivec2(at), 0).rgb; mid = vec2(p.x, ${H}. - p.y); gl_PointSize = 3.; gl_Position = vec4(p.x / ${W / 2}. - 1., 1. - p.y / ${H / 2}., 0., 1.); }`,
`${HEAD}in vec3 c; flat in vec2 mid; out vec4 o; void main(){ vec2 d = max(vec2(0.), 1. - abs(gl_FragCoord.xy - mid)); o = vec4(c * d.x * d.y, 1.); }`]

export function makePainter(canvas, { px, still, at, dot, home }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false })
  if (!gl) return null
  const program = (src) => {
    const p = gl.createProgram()
    src.forEach((s, i) => { const sh = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(p, sh) })
    gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
  }
  const base = program(BASE), dots = program(DOTS); if (!base || !dots) return null
  const texture = (unit, w, h, inner, format, type, data) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST)
    gl.texImage2D(gl.TEXTURE_2D, 0, inner, w, h, 0, format, type, data)
  }
  const rows = Math.ceil(home.length / 2 / TEX), off = new Float32Array(TEX * rows * 2)
  texture(0, W, H, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, px); texture(1, W, H, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, still); texture(2, TEX, rows, gl.RG32F, gl.RG, gl.FLOAT, off)
  gl.bindVertexArray(gl.createVertexArray())
  const buffer = (loc, data, size, type) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribIPointer(loc, size, type, 0, 0) }
  buffer(0, at, 2, gl.UNSIGNED_SHORT); buffer(1, dot, 1, gl.UNSIGNED_INT)
  gl.useProgram(base); gl.uniform1i(gl.getUniformLocation(base, 'pic'), 1)
  gl.useProgram(dots); gl.uniform1i(gl.getUniformLocation(dots, 'pic'), 0); gl.uniform1i(gl.getUniformLocation(dots, 'off'), 2)
  gl.viewport(0, 0, W, H); gl.blendFunc(gl.ONE, gl.ONE)
  const draw = () => {
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, TEX, rows, gl.RG, gl.FLOAT, off)
    gl.disable(gl.BLEND); gl.useProgram(base); gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.enable(gl.BLEND); gl.useProgram(dots); gl.drawArrays(gl.POINTS, 0, dot.length)
  }
  return { off, draw, end: () => gl.getExtension('WEBGL_lose_context')?.loseContext() }
}

export function initFaceDots(root) {
  const face = root?.querySelector('.is-face'), img = face?.querySelector('img')
  if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined
  let alive = true, frame = 0, paint = null, canvas = null, home, speed, hole, reach, count = 0, last = 0, left = 0
  const mouse = { x: 0, y: 0, on: false, force: 0 }

  const step = () => {
    /* the pointer in the picture's own pixels; the picture may be moving under it while the page scrolls */
    const box = img.getBoundingClientRect(), s = Math.max(box.width / W, box.height / H) || 1
    const mx = (mouse.x - box.left - (box.width - W * s) / 2) / s, my = (mouse.y - box.top) / s
    const R = Math.min(170, Math.max(84, innerWidth * 0.098)) / s, { off } = paint
    mouse.force += ((mouse.on ? 1 : 0) - mouse.force) * (mouse.on ? 0.14 : 0.08); if (!mouse.on && mouse.force < 0.004) mouse.force = 0
    let most = mouse.on ? 1 : mouse.force
    for (let n = 0, i = 0; n < count; n++, i += 2) {
      const dx = home[i] - mx, dy = home[i + 1] - my, dd = dx * dx + dy * dy, r = R * reach[n], RR = r * r
      let tx = 0, ty = 0, k = 0.045, keep = 0.84
      if (dd < RR && mouse.force) {
        /* the nearer to the pointer, the further out; nothing at the edge. Every dot has its own reach, so they scatter and draw no ring */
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
  /* the same speed on every screen: always 60 steps a second */
  const tick = (now) => {
    left = Math.min(50, left + (now - last)); last = now
    let more = true; while (left >= 16) { more = step(); left -= 16.67 }
    paint.draw()
    frame = more ? requestAnimationFrame(tick) : 0
  }
  const wake = () => { if (paint && !frame) { last = performance.now(); left = 17; frame = requestAnimationFrame(tick) } }
  const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; wake() }
  const leave = () => { mouse.on = false }

  const lost = () => { cancelAnimationFrame(frame); frame = 0; paint = null; canvas?.remove(); img.style.opacity = '' }
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return
    near.disconnect()
    const parts = await takeApart(img, () => alive).catch(() => null); if (!alive || !parts) return
    await idle(); if (!alive) return
    canvas = Object.assign(document.createElement('canvas'), { width: W, height: H }); canvas.setAttribute('aria-hidden', 'true')
    const made = makePainter(canvas, parts); if (!made) return
    home = parts.home; count = home.length / 2; speed = new Float32Array(count * 2)
    hole = Float32Array.from({ length: count }, () => 0.34 + Math.random() * 0.4)
    reach = Float32Array.from({ length: count }, () => 0.62 + Math.random() ** 1.6 * 0.95)
    canvas.addEventListener('webglcontextlost', lost)
    made.draw(); face.append(canvas); img.style.opacity = '0'; paint = made
    if (mouse.on) wake()
  }, { rootMargin: '900px 0px' })
  near.observe(root)
  root.addEventListener('pointermove', move, { passive: true })
  for (const t of ['pointerleave', 'pointercancel']) root.addEventListener(t, leave)
  return () => {
    alive = false; near.disconnect(); cancelAnimationFrame(frame)
    root.removeEventListener('pointermove', move); for (const t of ['pointerleave', 'pointercancel']) root.removeEventListener(t, leave)
    canvas?.removeEventListener('webglcontextlost', lost); paint?.end(); canvas?.remove(); img.style.opacity = ''
  }
}
