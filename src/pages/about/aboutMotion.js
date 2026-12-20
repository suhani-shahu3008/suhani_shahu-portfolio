/* Motion for the About Me page, ported from the approved playground (labs/about-final:
   js/sections.js + the helpers in js/app.js). Same timings, eases and triggers.
   initAboutMotion(root) returns a cleanup that undoes everything (route change, StrictMode). */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)
CustomEase.create('suhani', '.2,.7,.1,1') // the site's signature ease
CustomEase.create('csReveal', '.16,1,.3,1') // the Case Studies hero's line reveal

export function initAboutMotion(root) {
  const $ = (s) => root.querySelector(s)
  const $$ = (s) => [...root.querySelectorAll(s)]
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches
  const html = document.documentElement
  const offs = [] // cleanups that gsap.context cannot revert (listeners, tickers, observers)
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)) }
  const tick = (fn) => { gsap.ticker.add(fn); offs.push(() => gsap.ticker.remove(fn)) }
  if (REDUCE) root.classList.add('rm')

  /* ---------- helpers (playground js/app.js) ---------- */
  // reading band: rows near the reading line are lit, the rest fade
  const band = (els, spread = 0.45, floor = 0.15, mid = 0.5) => () => {
    const m = innerHeight * mid
    els.forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return
      const d = Math.min(1, Math.abs(r.top + r.height / 2 - m) / (innerHeight * spread))
      el.style.opacity = (1 - d * (1 - floor)).toFixed(2)
      el.classList.toggle('lit', d < 0.16)
    })
  }

  // heap: drop pills one by one onto a height map so they really stack
  function heap(box, pills, tries = 14) {
    const lay = () => {
      const W = box.clientWidth, cols = new Array(Math.ceil(W / 4) + 1).fill(0)
      let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
      let top = 0
      pills.forEach((p) => {
        const w = p.offsetWidth, h = p.offsetHeight
        const baseAt = (x) => { let m = 0; for (let i = Math.floor(x / 4), e = Math.min(cols.length - 1, Math.ceil((x + w) / 4)); i <= e; i++) m = Math.max(m, cols[i]); return m }
        let x = 0, base = Infinity
        for (let t = 0; t < tries; t++) { const cx = Math.round(rnd() * Math.max(0, W - w)), cb = baseAt(cx); if (cb < base) { base = cb; x = cx } }
        for (let i = Math.floor(x / 4), e = Math.min(cols.length - 1, Math.ceil((x + w) / 4)); i <= e; i++) cols[i] = base + h * 0.92
        p._x = x; p._y = base; p._r = (rnd() - 0.5) * 16
        top = Math.max(top, base + h)
      })
      box.style.height = top + 40 + 'px'
      pills.forEach((p) => { p.style.left = p._x + 'px'; p.style.bottom = p._y + 'px'; p.style.setProperty('--r', p._r + 'deg') })
    }
    lay(); on(window, 'resize', lay)
    return lay
  }

  // tool balls: one small hand-written simulation in a long tray
  function balls(box, els) {
    const R = (a, b) => a + Math.random() * (b - a)
    const sim = { on: false, mx: -999, my: -999, gx: 0, gy: 0.35 }
    const B = els.map((el) => ({ el, r: 0, x: 0, y: 0, vx: 0, vy: 0 }))
    const reset = () => {
      const W = box.clientWidth
      B.forEach((b, i) => { b.r = b.el.offsetWidth / 2; b.x = R(b.r, W - b.r); b.y = -R(60, 900) - i * 40; b.vx = R(-2, 2); b.vy = 0 })
    }
    const still = () => { const W = box.clientWidth; let x = 0, y = 0; B.forEach((b) => { b.r = b.el.offsetWidth / 2; if (x + b.r * 2 > W) { x = 0; y += b.r * 2 + 10 } b.el.style.transform = `translate(${x}px, ${y}px)`; x += b.r * 2 + 10 }) }
    if (REDUCE) { box.classList.add('still'); still(); return }
    reset()
    const step = () => {
      if (!sim.on) return
      const W = box.clientWidth, H = box.clientHeight
      for (let k = 0; k < 2; k++) {
        B.forEach((b) => {
          b.vx += sim.gx; b.vy += sim.gy; b.vx *= 0.995; b.vy *= 0.995
          const dx = b.x - sim.mx, dy = b.y - sim.my, d = Math.hypot(dx, dy)
          if (d < 120 && d > 0) { const f = (120 - d) / 120 * 1.6; b.vx += dx / d * f; b.vy += dy / d * f }
          b.x += b.vx / 2; b.y += b.vy / 2
          if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.45; b.vx *= 0.92 }
          if (b.x < b.r) { b.x = b.r; b.vx *= -0.6 }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.6 }
        })
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r
          if (d > 0 && d < m) {
            const nx = dx / d, ny = dy / d, ov = (m - d) / 2
            a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
            if (rv < 0) { const imp = -rv * 0.85; a.vx -= imp * nx / 2; a.vy -= imp * ny / 2; b.vx += imp * nx / 2; b.vy += imp * ny / 2 }
          }
        }
      }
      B.forEach((b) => { b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px) rotate(${(b.x + b.y) * 1.1}deg)` })
    }
    tick(step)
    on(box, 'pointermove', (e) => { const r = box.getBoundingClientRect(); sim.mx = e.clientX - r.left; sim.my = e.clientY - r.top })
    on(box, 'pointerleave', () => { sim.mx = sim.my = -999 })
    on(box, 'pointerdown', () => B.forEach((b) => { b.vy -= R(6, 11); b.vx += R(-4, 4) }))
    ScrollTrigger.create({ trigger: box, start: 'top 90%', end: 'bottom top', refreshPriority: -1, onToggle: (s) => { sim.on = s.isActive }, onEnter: reset })
  }

  // masked line reveal (base layer)
  const lines = (sel) => $$(sel).forEach((el) => {
    // the Case Studies reveal: each line rises out of its mask (110%, 1.1s, .16,1,.3,1, lines .14s apart)
    const sp = SplitText.create(el, { type: 'lines', mask: 'lines' })
    gsap.from(sp.lines, { yPercent: 110, duration: 1.1, stagger: 0.14, ease: 'csReveal', scrollTrigger: { trigger: el, start: 'top 88%' } })
  })

  // labels fade in when they scroll into view, and out again below the viewport
  const reveal = () => {
    const els = $$('[data-rv]')
    if (REDUCE) { els.forEach((e) => e.classList.add('rv-in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('rv-in')
      else if (e.boundingClientRect.top > 0) e.target.classList.remove('rv-in')
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 })
    els.forEach((e) => io.observe(e))
    offs.push(() => io.disconnect())
  }

  /* ---------- setup (runs once) ---------- */
  const pills = $$('.d1-heap .pill')
  const ctx = gsap.context(() => {
    if (REDUCE) { $('.hx').classList.add('is-in'); balls($('.w2-tray'), $$('.w2-tray .tb')); return }
    heap($('.d1-heap'), pills)
    balls($('.w2-tray'), $$('.w2-tray .tb'))
  }, root)

  // Life: muted videos, loaded only when the file is really there; tap toggles the caption
  const lifeCards = $$('.life-card')
  lifeCards.forEach((c) => {
    const v = c.querySelector('video')
    v.muted = true; v.defaultMuted = true
    on(v, 'loadeddata', () => { c.classList.add('has-video'); c.classList.remove('no-video') })
    fetch(v.dataset.src, { method: 'HEAD' }).then((r) => { if (r.ok && (r.headers.get('content-type') || '').startsWith('video') && root.isConnected) v.src = v.dataset.src }).catch(() => {})
    on(c, 'click', (e) => { if (e.pointerType === 'mouse') return; const was = c.classList.contains('is-on'); lifeCards.forEach((x) => x.classList.remove('is-on')); if (!was) c.classList.add('is-on') })
  })

  /* ---------- motion (per breakpoint) ---------- */
  let HX = null, HXTL = null
  const mm = gsap.matchMedia(root)
  if (!REDUCE) mm.add({ desk: '(min-width: 821px)', mob: '(max-width: 820px)' }, (mctx) => {
    const desk = mctx.conditions.desk
    const local = [] // cleanups for this breakpoint
    const lon = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); local.push(() => t.removeEventListener(ev, fn, o)) }
    const ltick = (fn) => { gsap.ticker.add(fn); local.push(() => gsap.ticker.remove(fn)) }

    /* 1 · HERO: light reveal → zoom → dark → blend → up → into My Story */
    const px = $('.px'), img = px.querySelector('.px-img'), dark = px.querySelector('.px-dark')
    const measure = () => {
      const W = document.documentElement.clientWidth, H = innerHeight, k = Math.max(W / 1100, H / 1800)
      const iw = 1100 * k, ih = 1800 * k, ox = (W - iw) * 0.5, oy = (H - ih) * 0.28
      HX = { W, H, k, ox, oy, Ox: W * 0.5 - ox, Oy: H * 0.4 - oy }
      gsap.set(img, { width: iw, height: ih, left: ox, top: oy, transformOrigin: `${HX.Ox}px ${HX.Oy}px` })
    }
    measure()
    ScrollTrigger.addEventListener('refreshInit', measure)
    local.push(() => ScrollTrigger.removeEventListener('refreshInit', measure))

    const L = { x: innerWidth * 0.5, y: innerHeight * 0.45, r: 170 }
    if (FINE) {
      const qx = gsap.quickTo(L, 'x', { duration: 0.35, ease: 'power3.out' }), qy = gsap.quickTo(L, 'y', { duration: 0.35, ease: 'power3.out' })
      lon(window, 'pointermove', (e) => { qx(e.clientX); qy(e.clientY) }, { passive: true })
    } else {
      gsap.to(L, { x: innerWidth * 0.8, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.fromTo(L, { y: innerHeight * 0.3 }, { y: innerHeight * 0.65, duration: 2.3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    }
    let last = ''
    ltick(() => {
      if (px.style.visibility === 'hidden') return // handed off to My Story: nothing to paint
      const v = L.x.toFixed(1) + '|' + L.y.toFixed(1) + '|' + L.r.toFixed(1)
      if (v === last) return
      last = v
      dark.style.setProperty('--x', L.x.toFixed(1) + 'px'); dark.style.setProperty('--y', L.y.toFixed(1) + 'px'); dark.style.setProperty('--r', L.r.toFixed(1) + 'px')
    })

    gsap.from('.hx-title', { yPercent: 18, opacity: 0, duration: 1.6, ease: 'suhani' })
    const hxEl = $('.hx'); const raf = requestAnimationFrame(() => hxEl.classList.add('is-in')); local.push(() => cancelAnimationFrame(raf))
    HXTL = gsap.timeline({ scrollTrigger: { trigger: '.hx', pin: true, start: 'top top', end: desk ? '+=230%' : '+=180%', scrub: 1.2, invalidateOnRefresh: true,
      onToggle: (s) => html.classList.toggle('ab-hx-on', s.isActive), onUpdate: (s) => hxEl.style.setProperty('--p', s.progress.toFixed(4)) } })
      .fromTo(L, { r: 170 }, { r: () => Math.hypot(innerWidth, innerHeight) * 3, ease: 'power2.in', duration: 0.45 }, 0)
      .to('.hx-cue', { opacity: 0, duration: 0.1 }, 0.04) // the cue leaves as soon as scrolling starts
      .fromTo('.hx-copy > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.12, ease: 'none', immediateRender: true }, 0.3)
      .to('.hx-title', { yPercent: -12, opacity: 0, ease: 'none', duration: 0.22 }, 0.5)
      .to('.hx-copy', { y: () => -innerHeight * 0.12, opacity: 0, ease: 'none', duration: 0.22 }, 0.6)
      .fromTo(img, { scale: 1, y: 0 }, { scale: 1.32, y: () => -innerHeight * 0.1, ease: 'sine.inOut', duration: 0.5, immediateRender: false }, 0.48)
      .fromTo('.px-shade', { opacity: 0 }, { opacity: 0.68, ease: 'sine.inOut', duration: 0.44, immediateRender: false }, 0.54)
      .fromTo('.px-fade', { opacity: 0 }, { opacity: 1, ease: 'sine.inOut', duration: 0.42, immediateRender: false }, 0.58)
    local.push(() => html.classList.remove('ab-hx-on'))

    /* 2 · MY STORY: word fill, line reveals, quote; the hero photo travels into the frame */
    const lead = SplitText.create('[data-fill]', { type: 'words' })
    gsap.fromTo(lead.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '[data-fill]', start: 'top 85%', end: 'bottom 45%', scrub: 1 } })
    lines('.d1-story [data-lines]')
    gsap.from('.d1-quote', { x: desk ? 180 : 50, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.d1-quote', start: 'top 98%', end: 'top 62%', scrub: 1 } })

    const fig = $('.d1-neg-f'), fimg = $('.d1-neg-f .photo')
    const fade = px.querySelector('.px-fade'), shade = px.querySelector('.px-shade')
    const swap = (done) => { px.style.visibility = done ? 'hidden' : 'visible'; fig.style.visibility = done ? 'visible' : 'hidden' }
    local.push(() => { px.style.visibility = ''; fig.style.visibility = ''; px.style.clipPath = '' })
    let T = null
    const target = () => {
      if (!fig || !fimg || !HX) return
      const f = fig.getBoundingClientRect(), r = fimg.getBoundingClientRect(), G = HX
      const kf = Math.max(r.width / 1100, r.height / 1800), k1 = kf / G.k
      const cx = r.left + (r.width - 1100 * kf) * 0.5, cy = r.top + (r.height - 1800 * kf) * 0.2
      T = { l: f.left, t: f.top, r: G.W - f.right, b: G.H - f.bottom, k1, x1: cx - G.ox - G.Ox * (1 - k1), y1: cy - G.oy - G.Oy * (1 - k1) }
    }
    const eio = gsap.parseEase('power2.inOut'), eout = gsap.parseEase('power1.out')
    const P = { p: 0 }
    const apply = () => {
      if (!HX) return
      // the hero still owns the photo: re-render it so nothing written here stays behind
      if (HXTL && HXTL.progress() < 1) { px.style.clipPath = ''; swap(false); HXTL.render(HXTL.totalTime(), true, true); return }
      if (P.p > 0) target()
      if (!T) return
      const p = P.p, e = eio(p), y0 = -HX.H * 0.1
      gsap.set(img, { scale: 1.32 + (T.k1 - 1.32) * e, x: T.x1 * e, y: y0 + (T.y1 - y0) * e })
      px.style.clipPath = p <= 0 ? '' : `inset(${(T.t * e).toFixed(1)}px ${(T.r * e).toFixed(1)}px ${(T.b * e).toFixed(1)}px ${(T.l * e).toFixed(1)}px)`
      shade.style.opacity = (0.68 * (1 - eout(p))).toFixed(3)
      fade.style.opacity = (1 - eout(p)).toFixed(3)
      swap(p > 0.999)
    }
    swap(false)
    // both scrubs can finish in the same frame: once the hero lets go, apply the hand-off again
    HXTL.eventCallback('onComplete', apply)
    gsap.to(P, { p: 1, ease: 'none', onUpdate: apply, scrollTrigger: { trigger: '.d1-story-grid', start: 'top bottom', end: 'top 14%', scrub: 1.2, onRefresh: () => { target(); if (P.p > 0) apply() } } })

    /* 3 · EXPERIENCE: reading band, meter, rows from alternating sides */
    const rows = $$('.d1-row')
    const bandTick = band(rows, 0.45, 0.15)
    let expOn = false
    ScrollTrigger.create({ trigger: '.d1-strip', start: 'top bottom', end: 'bottom top', onToggle: (s) => { expOn = s.isActive } })
    ltick(() => { if (expOn) bandTick() })
    local.push(() => rows.forEach((r) => { r.style.opacity = ''; r.classList.remove('lit') }))
    gsap.fromTo('.d1-meter i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.d1-strip', start: 'top 50%', end: 'bottom 50%', scrub: true } })
    rows.forEach((r, i) => gsap.from(r, { x: i % 2 ? 80 : -80, duration: 1.1, ease: 'suhani', scrollTrigger: { trigger: r, start: 'top 95%' } }))

    /* 4 · AWARDS: cards flip in like coins and tilt toward the cursor */
    $$('.g3-coin').forEach((c, i) => {
      const inn = c.querySelector('.g3-coin-in')
      gsap.from(inn, { rotationY: i % 2 ? -100 : 100, opacity: 0, duration: 1.3, ease: 'suhani', scrollTrigger: { trigger: c, start: 'top 88%' } })
      if (!FINE) return
      lon(c, 'pointermove', (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(inn, { rotationY: x * 22, rotationX: -y * 22, z: 30, duration: 0.5, ease: 'power3.out' }) })
      lon(c, 'pointerleave', () => gsap.to(inn, { rotationY: 0, rotationX: 0, z: 0, duration: 0.9, ease: 'elastic.out(1,.5)' }))
    })

    /* 5 · INTERESTS: four pieces fly in from the corners and lock into one block */
    const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]]
    gsap.timeline({ scrollTrigger: { trigger: '.w2-int', pin: '.w2-int-stage', start: 'top top', end: '+=150%', scrub: 1 } })
      .from('.w2-piece', { x: (i) => corners[i][0] * innerWidth * 0.6, y: (i) => corners[i][1] * innerHeight * 0.7, rotation: (i) => corners[i][0] * corners[i][1] * 20, scale: 0.6, opacity: 0, ease: 'power3.out', duration: 1, stagger: 0.08 })
      .to('.w2-quad', { gap: 0, duration: 0.3 }, '>-0.1')
      .to('.w2-piece', { borderColor: 'rgba(246,184,209,.35)', duration: 0.2 }, '<')

    /* 6 · SKILLS: pills tumble into the heap once */
    const R = gsap.utils.random
    gsap.set(pills, { rotation: (i, p) => p._r, opacity: 0 })
    ScrollTrigger.create({ trigger: '.d1-heap', start: 'top 75%', once: true, onEnter: () => gsap.fromTo(pills, { y: () => -innerHeight * 0.9, rotation: () => R(-90, 90), opacity: 0 }, { y: 0, rotation: (i, p) => p._r, opacity: 1, duration: 1.2, ease: 'bounce.out', stagger: 0.07 }) })

    /* 8 · LIFE: cards come in from the left, below and right; videos play once settled */
    const vids = lifeCards.map((x) => x.querySelector('video'))
    let playing = null
    const play = (yes) => { if (yes === playing) return; playing = yes; vids.forEach((v) => { if (!v.src) return; if (yes) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}) } else v.pause() }) }
    local.push(() => vids.forEach((v) => v.pause()))
    const from = [{ x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }]
    if (desk) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.life', pin: '.life-stage', start: 'top top', end: '+=140%', scrub: 1, invalidateOnRefresh: true,
        onUpdate: (s) => play(s.progress > 0.62), onLeave: () => play(true), onLeaveBack: () => play(false) } })
      lifeCards.forEach((card, i) => tl.fromTo(card, { x: () => from[i].x * innerWidth * 0.7, y: () => from[i].y * innerHeight, opacity: 0 }, { x: 0, y: 0, opacity: 1, ease: 'power3.out', duration: 0.8 }, 0.06 * i))
      tl.to({}, { duration: 0.3 })
    } else {
      lifeCards.forEach((card, i) => gsap.fromTo(card, { x: () => from[i].x * innerWidth, y: () => from[i].y * innerHeight * 0.4, opacity: 0 }, { x: 0, y: 0, opacity: 1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 98%', end: 'top 55%', scrub: 1, invalidateOnRefresh: true } }))
      ScrollTrigger.create({ trigger: '.life-grid', start: 'top 60%', end: 'bottom top', onToggle: (s) => play(s.isActive) })
    }

    return () => { local.forEach((f) => f()); HXTL = null }
  })

  reveal()
  const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
  // after a client-side route change the rest of the page (Let's Connect, footer) can still
  // settle after the first refresh: re-measure whenever the page height changes
  let lastH = 0, rt
  const ro = new ResizeObserver(() => {
    const h = document.body.scrollHeight
    if (Math.abs(h - lastH) < 2) return
    lastH = h; clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 150)
  })
  ro.observe(document.body)
  offs.push(() => { ro.disconnect(); clearTimeout(rt) })

  return () => {
    cancelAnimationFrame(raf)
    mm.revert()
    ctx.revert()
    offs.forEach((f) => f())
    root.classList.remove('rm')
    html.classList.remove('ab-hx-on')
  }
}
