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

  // heap: stack the pills on a height map; each keeps the whole of its tilted box to itself, so no name is covered
  function heap(box, pills, tries = 24) {
    const lay = () => {
      const W = box.clientWidth, cols = new Array(Math.ceil(W / 4) + 1).fill(0)
      let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
      let top = 0
      pills.forEach((p) => {
        const w = p.offsetWidth, h = p.offsetHeight
        const r = (rnd() - 0.5) * 8, sin = Math.abs(Math.sin(r * Math.PI / 180))
        const bw = w + h * sin, bh = h + w * sin
        const baseAt = (x) => { let m = 0; for (let i = Math.floor(x / 4), e = Math.min(cols.length - 1, Math.ceil((x + bw) / 4)); i <= e; i++) m = Math.max(m, cols[i]); return m }
        let x = 0, base = Infinity
        for (let t = 0; t < tries; t++) { const cx = Math.round(rnd() * Math.max(0, W - bw)), cb = baseAt(cx); if (cb < base) { base = cb; x = cx } }
        for (let i = Math.floor(x / 4), e = Math.min(cols.length - 1, Math.ceil((x + bw) / 4)); i <= e; i++) cols[i] = base + bh + 6
        p._x = x + (bw - w) / 2; p._y = base + (bh - h) / 2; p._r = r
        top = Math.max(top, base + bh)
      })
      box.style.height = top + 40 + 'px'
      pills.forEach((p) => { p.style.left = p._x + 'px'; p.style.bottom = p._y + 'px'; p.style.setProperty('--r', p._r + 'deg') })
    }
    lay(); on(window, 'resize', lay)
    return lay
  }

  // tool balls: they drop in one after another, settle, and can be picked up and thrown; logos and names stay upright
  function balls(box, els) {
    const R = (a, b) => a + Math.random() * (b - a), clamp = gsap.utils.clamp
    const B = els.map((el) => ({ el, r: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, wait: 0 }))
    const still = () => { box.classList.add('still') }
    if (REDUCE) { still(); return }
    let on_ = false, calm = 0, held = null, grab = null
    const wake = () => { calm = 0 }
    const put = (b) => { b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.a.toFixed(2)}deg)` }
    const reset = () => {
      const W = box.clientWidth
      const order = gsap.utils.shuffle(B.map((_, i) => i))
      const r0 = B[0].el.offsetWidth / 2, cols = Math.max(1, Math.floor(W / (r0 * 2 + 6)))
      order.forEach((i, k) => {
        const b = B[i]; b.r = b.el.offsetWidth / 2
        const cell = W / cols
        b.x = clamp(b.r, W - b.r, cell * ((k * 2 + (k / cols | 0)) % cols + 0.5) + R(-12, 12))
        b.y = -b.r - 4; b.vx = R(-1.2, 1.2); b.vy = 0; b.a = 0; b.wait = k * 5
        put(b)
      })
      held = null; wake()
    }
    const step = () => {
      if (!on_ || calm > 50) return
      const W = box.clientWidth, H = box.clientHeight, N = 3
      let fast = 0
      const live = B.filter((b) => !(b.wait > 0 && b.wait--))
      for (let k = 0; k < N; k++) {
        live.forEach((b) => {
          if (b === held) return
          b.vy += 0.7 / N; b.vx *= 0.996; b.vy *= 0.996
          b.x += b.vx / N; b.y += b.vy / N
          if (b.y > H - b.r) { b.y = H - b.r; b.vy = b.vy > 2 ? -b.vy * 0.36 : 0; b.vx *= 0.94 }
          if (b.x < b.r) { b.x = b.r; b.vx *= -0.5 }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.5 }
        })
        for (let pass = 0; pass < 2; pass++) for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
          const a = live[i], b = live[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r + 2
          if (d > 0 && d < m) {
            const nx = dx / d, ny = dy / d, ov = m - d, wa = a === held ? 0 : b === held ? 1 : 0.5
            a.x -= nx * ov * wa; a.y -= ny * ov * wa; b.x += nx * ov * (1 - wa); b.y += ny * ov * (1 - wa)
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
            if (rv < 0) { const imp = -rv * 1.25; a.vx -= imp * nx * wa; a.vy -= imp * ny * wa; b.vx += imp * nx * (1 - wa); b.vy += imp * ny * (1 - wa) }
          }
        }
      }
      live.forEach((b) => {
        b.x = clamp(b.r, W - b.r, b.x); b.y = Math.min(b.y, H - b.r)
        const move = Math.hypot(b.x - (b.px ?? 0), b.y - (b.py ?? 0)); b.px = b.x; b.py = b.y; fast = Math.max(fast, move)
        b.a += (clamp(-12, 12, b.vx * 2.4) - b.a) * 0.12
        if (move < 0.08) b.a *= 0.9
        put(b)
      })
      calm = !held && live.length === B.length && fast < 0.12 ? calm + 1 : 0
    }
    reset()
    tick(step)
    const at = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const hop = () => { B.forEach((b) => { b.vy -= R(7, 13); b.vx += R(-4, 4) }); wake() }
    on(box, 'pointerdown', (e) => {
      const el = e.target.closest('.tb')
      if (!el || e.pointerType === 'touch') return hop()
      held = B.find((b) => b.el === el); const [x, y] = at(e)
      grab = { x: held.x - x, y: held.y - y }; held.vx = held.vy = 0
      el.classList.add('is-held'); box.setPointerCapture(e.pointerId); wake(); e.preventDefault()
    })
    on(box, 'pointermove', (e) => {
      if (!held) return
      const [x, y] = at(e), nx = clamp(held.r, box.clientWidth - held.r, x + grab.x), ny = clamp(held.r, box.clientHeight - held.r, y + grab.y)
      held.vx = clamp(-22, 22, nx - held.x); held.vy = clamp(-22, 22, ny - held.y); held.x = nx; held.y = ny; wake()
    })
    const drop = () => { if (!held) return; held.el.classList.remove('is-held'); held = null; wake() }
    on(box, 'pointerup', drop); on(box, 'pointercancel', drop)
    on(window, 'resize', wake)
    ScrollTrigger.create({ trigger: box, start: 'top 85%', end: 'bottom top', refreshPriority: -1, onToggle: (s) => { on_ = s.isActive; wake() }, onEnter: reset })
    return () => { box.scrollLeft = 0; reset() }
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
    const again = balls($('.w2-tray'), $$('.w2-tray .tb'))
    on($('[data-replay="tools"]'), 'click', again)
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
    // the hero owns the photo again: drop everything only the hand-off sets (a leftover x showed as a black strip)
    const release = () => { px.style.clipPath = ''; gsap.set(img, { x: 0 }); swap(false) }
    const apply = () => {
      if (!HX) return
      // the hero still owns the photo: re-render it so nothing written here stays behind
      if (HXTL && HXTL.progress() < 1) { release(); HXTL.render(HXTL.totalTime(), true, true); return }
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
    // scrolling back up, the hand-off can stop updating before it reaches zero, so the hero releases it too
    HXTL.eventCallback('onUpdate', () => { if (HXTL.progress() < 1 && gsap.getProperty(img, 'x') !== 0) release() })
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
    const tumble = () => gsap.fromTo(pills, { y: () => -innerHeight * 0.9, rotation: () => R(-90, 90), opacity: 0 }, { y: 0, rotation: (i, p) => p._r, opacity: 1, duration: 1.2, ease: 'bounce.out', stagger: 0.07, overwrite: true })
    ScrollTrigger.create({ trigger: '.d1-heap', start: 'top 75%', once: true, onEnter: tumble })
    on($('[data-replay="skills"]'), 'click', tumble)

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
