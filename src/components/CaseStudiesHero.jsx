import { useEffect, useRef } from 'react'

// Case Studies hero — "Rings → Helix Warp" (lab concept 32).
// On load the heading is set solid, ringed by faint level orbits with small
// balls. As soon as scrolling starts the letters melt into pink and
// off-white particles that are already on the move: the rings clear and the
// dots unspool into a short double helix that the camera flies down, handing
// off to the featured reel. One continuous, scroll-linked move, so scrolling
// back reverses it all the way to the solid heading.
// Everything is drawn on one canvas; the copy below stays real DOM text.

// scroll progress over which the solid letters hand over to the particles
const MELT = 0.09

const PINK = '#f6b8d1'
const BONE = '#ece6d6'
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const sstep = (a, b, v) => { const x = clamp01((v - a) / (b - a)); return x * x * (3 - 2 * x) }
const eOut = (x) => 1 - Math.pow(1 - x, 3)
const eIO = (x) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x))
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }

export default function CaseStudiesHero() {
  const outerRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const outer = outerRef.current, stage = stageRef.current, cv = canvasRef.current
    if (!outer || !stage || !cv) return
    const ctx = cv.getContext('2d')
    const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    const eye = stage.querySelector('.cs-hero__eye')
    const low = stage.querySelector('.cs-hero__low')

    const st = { ready: false, t0: 0, pts: [], orb: 0 }
    let mx = 0, my = 0, ptrX = -1e4, ptrY = -1e4, ptrMoved = false
    let lastY = window.scrollY, vel = 0, raf = 0, alive = true

    const onPointer = (e) => {
      ptrX = e.clientX; ptrY = e.clientY; ptrMoved = true
      mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2
    }

    function heading(o, W, cy, fs, narrow) {
      const sans = `600 ${fs}px Manrope`, serif = `italic 400 ${fs * 1.08}px "Instrument Serif"`
      o.textBaseline = 'middle'
      if (narrow) {
        o.textAlign = 'center'
        o.font = sans; o.fillStyle = BONE; o.fillText('Case', W / 2, cy - fs * 0.47)
        o.font = serif; o.fillStyle = PINK; o.fillText('Studies', W / 2, cy + fs * 0.47)
        return { top: cy - fs, bot: cy + fs, x0: W / 2 - fs * 1.75, x1: W / 2 + fs * 1.75 }
      }
      o.font = sans; const w1 = o.measureText('Case ').width
      o.font = serif; const w2 = o.measureText('Studies').width
      const x0 = (W - w1 - w2) / 2; o.textAlign = 'left'
      o.font = sans; o.fillStyle = BONE; o.fillText('Case ', x0, cy)
      o.font = serif; o.fillStyle = PINK; o.fillText('Studies', x0 + w1, cy)
      return { top: cy - fs * 0.56, bot: cy + fs * 0.52, x0, x1: x0 + w1 + w2 }
    }

    function sample(o, c, W, H, dpr, target, R, cx, cy) {
      const iw = c.width | 0, data = o.getImageData(0, 0, iw, c.height | 0).data
      const at = (x, y) => ((((y * dpr) | 0) * iw) + ((x * dpr) | 0)) * 4
      let ink = 0
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[at(x, y) + 3] > 128) ink++
      const step = Math.max(2.2, Math.sqrt((ink * 4) / target)), out = []
      for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
        const jx = x + (R() - 0.5) * step * 0.6, jy = y + (R() - 0.5) * step * 0.6
        if (jx < 0 || jy < 0 || jx >= W || jy >= H) continue
        const i = at(jx, jy); if (data[i + 3] < 128) continue
        out.push({ tx: jx, ty: jy, pink: data[i + 1] < 212, r: step * 0.36, z: R() * 2 - 1, ph: R() * 6.283,
          spin: 1 + R() * 0.6, ox: 0, oy: 0 })
      }
      return out
    }

    async function build(keepTime) {
      try {
        await document.fonts.load('600 160px Manrope')
        await document.fonts.load('italic 160px "Instrument Serif"')
      } catch (e) { /* fall back to whatever is loaded */ }
      if (!alive) return
      const W = stage.clientWidth, H = stage.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2), R = rng(32 * 977)
      const narrow = W < 760, cx = W / 2, cy = H * (narrow ? 0.44 : 0.45)
      Object.assign(st, { W, H, dpr, narrow, cx, cy, maxD: Math.hypot(W, H) * 0.62 })
      cv.width = W * dpr; cv.height = H * dpr
      const fs = narrow ? Math.min(W * 0.25, 140) : Math.min(W * 0.14, H * 0.21, 220)
      const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr
      const o = c.getContext('2d', { willReadFrequently: true }); o.scale(dpr, dpr)
      const b = heading(o, W, cy, fs, narrow)
      st.src = c; st.fs = fs; st.box = b
      st.pts = sample(o, c, W, H, dpr, Math.min(3000, Math.max(1100, (W * H) / 380)), R, cx, cy)
      const chipW = narrow ? 70 : Math.max(88, Math.min(138, W * 0.085)), chipH = chipW * 0.625
      st.rx = narrow ? W * 0.4 : (b.x1 - b.x0) * 0.55 + chipW * 0.3
      const ry = narrow ? fs * 1.35 : fs * 0.82
      stage.style.setProperty('--hTop', `${cy - ry - chipH * 0.6}px`)
      stage.style.setProperty('--hBot', `${cy + ry + chipH * 0.7}px`)
      if (!keepTime) st.t0 = performance.now()
      st.ready = true
      stage.classList.add('is-in')
      if (REDUCE) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.drawImage(st.src, 0, 0, W, H) }
    }

    // --- drawing helpers ---
    const dot = (x, y, r, col, a) => { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill() }
    const streak = (x0, y0, x1, y1, w, col, a) => { ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke() }
    const glowAt = (x, y, R, a) => {
      if (a <= 0.01) return
      const g = ctx.createRadialGradient(x, y, 0, x, y, R)
      g.addColorStop(0, `rgba(246,184,209,${Math.min(1, a).toFixed(3)})`); g.addColorStop(1, 'rgba(246,184,209,0)')
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(x - R, y - R, R * 2, R * 2)
    }
    const loadGlow = (t) => 1 - sstep(0.1, 1.8, t)
    const proj = (X, Y, D, z) => { const rel = D - z; if (rel <= 0.03) return null; const sc = 1 / rel; return [st.cx + X * sc - mx * 26 * sc, st.cy + Y * sc - my * 16 * sc, sc, rel] }

    function home(q, t, lx, ly, rep) {
      const bx = q.tx, by = q.ty
      let px = 0, py = 0
      if (rep && ptrMoved) { const dx = bx - lx, dy = by - ly, d = Math.hypot(dx, dy) || 1; if (d < 120) { const f = (1 - d / 120) ** 2 * 38; px = (dx / d) * f; py = (dy / d) * f } }
      q.ox += (px - q.ox) * 0.16; q.oy += (py - q.oy) * 0.16
      q.hx = bx + q.ox + Math.sin(t * 1.3 + q.ph) * 0.5 + mx * q.z * 6
      q.hy = by + q.oy + Math.cos(t * 1.1 + q.ph) * 0.5 + my * q.z * 4
    }

    // the solid heading, fading evenly as the particles take over
    function solid(s, t) {
      const a = sstep(0.05, 0.9, t) * (1 - s), rise = (1 - eOut(clamp01(t / 1.1))) * 14
      if (a <= 0.01) return
      ctx.globalAlpha = a; ctx.drawImage(st.src, -mx * 26, -my * 16 + rise, st.W, st.H)
    }

    function draw(now, p) {
      const { W, H, cx: CX, cy: CY } = st, RX = st.rx, t = (now - st.t0) / 1000
      // 0 = solid letters, 1 = all particles; overlaps the start of the helix
      const s = sstep(0, MELT, p)
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineCap = 'round'
      const r0 = stage.getBoundingClientRect(), lx = ptrX - r0.left, ly = ptrY - r0.top

      const ringA = 1 - sstep(0, 0.1, p), tilt = 0.3
      const g = eIO(sstep(0.02, 0.22, p))
      const cz = Math.pow(sstep(0.12, 0.84, p), 1.2) * 5.6, cz2 = Math.pow(sstep(0.12, 0.84, Math.max(0, p - 0.02)), 1.2) * 5.6
      const Rw = st.narrow ? W * 0.46 : Math.min(W * 0.4, H * 0.6), tw = t * 0.25 + p * 3.5, end = 1 - sstep(0.88, 0.97, p)
      const RR = [0.66, 0.77, 0.88, 0.99, 1.1], SPAN = 4.2, TURNS = 2.5
      st.orb += 0.0028 + Math.min(0.03, Math.abs(vel) * 0.0009)
      glowAt(CX, CY, st.fs * 2, Math.max(0.3 * loadGlow(t), 0.16 * sstep(0.6, 1.6, t) * ringA))

      // faint level rings + balls (rest only)
      const oa = sstep(0.6, 1.8, t) * ringA, balls = []
      if (oa > 0.01) {
        for (let k = 4; k >= 0; k--) {
          const lp = eOut(clamp01((t - 0.7 - k * 0.12) / 1.2)); if (lp <= 0) continue
          const rx = RR[k] * RX
          ctx.globalAlpha = oa * (0.06 - k * 0.006); ctx.strokeStyle = PINK; ctx.lineWidth = 1; ctx.setLineDash(k % 2 ? [2, 7] : [])
          ctx.beginPath(); ctx.ellipse(CX - mx * 26, CY - my * 16, rx, rx * tilt, 0, Math.PI * 0.5, Math.PI * 0.5 + 6.283 * lp); ctx.stroke()
          const an = 1.1 + k * 2.4 + (st.orb * 3) / (1 + k * 0.55), depth = Math.sin(an)
          balls.push({ x: CX - mx * 26 + Math.cos(an) * rx, y: CY - my * 16 + depth * rx * tilt, al: sstep(0.2, 0.7, lp) * (0.45 + (0.55 * (depth + 1)) / 2) * oa })
        }
        ctx.setLineDash([])
      }
      balls.forEach((o) => { if (o.al <= 0.01) return; glowAt(o.x, o.y, 10, 0.1 * o.al); dot(o.x, o.y, 1.8, PINK, o.al * 0.3) })

      // heading → double helix (Case = bone strand, Studies = pink strand) → fly down it
      const rep = FINE && p < 0.2
      for (const q of st.pts) {
        // where this dot is in the dissolve: 0 = still part of the solid letter, 1 = settled dot
        if (s <= 0) break
        home(q, t, lx, ly, rep)
        // dots start fat enough to read as the solid letter, then thin out as they travel
        const lift = Math.min(1, s * 3), grow = 1.75 - 0.75 * s
        const u = q.ph / 6.283, Dh = 1.05 + u * SPAN, an = u * 6.283 * TURNS + (q.pink ? Math.PI : 0) + tw, jr = 1 + q.z * 0.06
        const X = (q.hx - CX) + (Math.cos(an) * Rw * jr - (q.hx - CX)) * g
        const Y = (q.hy - CY) + (Math.sin(an) * Rw * 0.85 * jr - (q.hy - CY)) * g
        const D = 1 + (Dh - 1) * g
        const P = proj(X, Y, D, cz); if (!P) continue
        const thin = q.z > 0.1 ? 1 - g : 1
        const a = lift * sstep(0.04, 0.3, P[3]) * end * thin; if (a <= 0.01) continue
        const col = q.pink ? PINK : BONE, r = Math.min(4, Math.max(0.4, q.r * grow * P[2]))
        if (cz > 0.002) {
          const Q = proj(X, Y, D, cz2)
          if (Q && Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 1.5) { streak(Q[0], Q[1], P[0], P[1], Math.min(r, 1.4), col, a * 0.5); continue }
        }
        dot(P[0], P[1], r, col, a)
      }

      if (s < 1) solid(s, t)
    }

    // Manual pin (position:sticky doesn't engage in this app — see CaseStudiesFeatured.jsx).
    function pin() {
      const rect = outer.getBoundingClientRect(), vh = window.innerHeight
      if (rect.top > 0) { stage.style.position = 'absolute'; stage.style.top = '0px' }
      else if (rect.bottom - vh > 0) { stage.style.position = 'fixed'; stage.style.top = '0px' }
      else { stage.style.position = 'absolute'; stage.style.top = `${rect.height - vh}px` }
      return { rect, vh, p: clamp01(-rect.top / Math.max(1, rect.height - vh)) }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      vel += (window.scrollY - lastY - vel) * 0.25; lastY = window.scrollY
      const { rect, vh, p } = pin()
      if (rect.bottom < 0 || rect.top > vh) return // off-screen: skip drawing
      stage.style.setProperty('--p', p.toFixed(4))
      if (eye) eye.style.opacity = Math.max(0, 1 - p * 4).toFixed(3)
      if (low) { low.style.opacity = Math.max(0, 1 - p * 3.2).toFixed(3); low.style.transform = `translateY(${(p * 60).toFixed(1)}px)` }
      if (st.ready) draw(now, p)
    }

    let resizeTimer = 0
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => build(true), 150) }

    build(false)
    window.addEventListener('resize', onResize, { passive: true })
    if (!REDUCE) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      raf = requestAnimationFrame(frame)
    }
    return () => {
      alive = false
      cancelAnimationFrame(raf); clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <header id="cs-header" className="cs-hero" ref={outerRef}>
      <div className="cs-hero__stage" ref={stageRef}>
        <canvas className="cs-hero__canvas" ref={canvasRef} aria-hidden="true" />
        <h1 className="cs-hero__sr">Case Studies</h1>
        <div className="cs-hero__eye">
          <span className="cs-hero__eyebrow"><i /><em>05</em> – Featured Work</span>
        </div>
        <div className="cs-hero__low">
          <p className="cs-hero__desc">
            <span className="ln"><span>Five projects. Five outcomes.</span></span>
            <span className="ln"><span>Explore the thinking, design process, and experiences behind each project.</span></span>
          </p>
          <div className="cs-hero__cue" aria-hidden="true">
            <span className="k">↓ Scroll to Explore</span>
            <span className="cs-hero__cue-rule"><span className="cs-hero__cue-dot" /></span>
          </div>
        </div>
      </div>
    </header>
  )
}
