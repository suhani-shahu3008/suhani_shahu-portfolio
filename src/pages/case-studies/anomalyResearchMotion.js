/* Motion for Section 03 · Research & Discovery. Nothing leaves its column while it animates: things open, fill or draw in place.
     the opening     the night sea opens from a mask and comes forward; the survey console rises onto the grid
     graphs          play once; one value drives a graphic and its number together, and always lands on the exact figure
     the wall        three official pictures open one after another, then their logos
     affinity map    nothing moves: each group's name opens and its colour runs through its four glass notes, group by group
     the corridor    photo and card open left to right, then one pink line leaves the photo, passes the empathy map and draws the journey
     outside again   the Observatory opens from its centre beside the problem; the five questions open in reading order
   Section changes follow the scroll; anything that would look half-finished if you stop scrolling plays once instead.
   No pin, no sticky, no hijack. Reduced motion returns before this runs. */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function initResearchMotion(root) {
  const rs = root.querySelector('.ao-rs')
  if (!rs) return
  const $ = (s, el = rs) => el.querySelector(s)
  const $$ = (s, el = rs) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 767px)').matches, wide = matchMedia('(min-width: 1101px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })

  /* plays once when the trigger arrives, so it can never rest half-way */
  const once = (trigger, start = 'top 98%') => gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger, start } })
  const OPEN = 'inset(0% 0% 0% 0%)'

  /* ---------- the hall ---------- */
  const hall = $('[data-hall]'), pic = $('[data-hall-pic]')
  scrub(hall, 'top 100%', 'top 40%')
    .fromTo(pic, { clipPath: small ? 'inset(6% 5% 0% 5%)' : 'inset(16% 20% 6% 20%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
    .fromTo($('img', pic), { scale: 1.3 }, { scale: 1 }, 0)
  scrub(hall, 'top top', 'bottom top').to(pic, { scale: 1.16, transformOrigin: '50% 46%', immediateRender: false }, 0)
  scrub($('[data-desk]'), 'top 104%', 'top 64%').fromTo($('[data-console]'), { rotateX: small ? 0 : 8, y: small ? 40 : 90, transformOrigin: '50% 0%' }, { rotateX: 0, y: 0 }, 0)

  /* ---------- graphs ---------- */
  $$('[data-chart]').forEach((el) => {
    const nums = $$('[data-n]', el), bars = $$('[data-g]', el)
    const arcs = $$('[data-arc]', el).map((c) => { const [on, off] = c.getAttribute('stroke-dasharray').split(' '); return { c, on: +on, off, no: c.dataset.arc === '20' } })
    const set = (p) => {
      nums.forEach((e) => { e.textContent = Math.round(+e.dataset.n * p); e.parentNode.style.setProperty('--on', p > 0.04 ? 1 : 0) })
      bars.forEach((e, i) => { const q = Math.min(1, Math.max(0, p * 1.5 - (i % 5) * 0.125)); e.style.transform = e.dataset.g === 'x' ? `scaleX(${q})` : `scaleY(${q})` })
      arcs.forEach((a) => { const q = a.no ? Math.max(0, p * 2 - 1) : p; a.c.setAttribute('stroke-dasharray', `${Math.max(0.01, a.on * q)} ${a.off}`) })
    }
    const o = { p: 0 }
    set(0)
    const tw = gsap.to(o, { p: 1, duration: 1, ease: 'power2.out', paused: true, onUpdate: () => set(o.p), onComplete: () => set(1) })
    ScrollTrigger.create({ trigger: $('ul', el), start: 'top 94%', once: true, onEnter: () => tw.play() })
  })

  /* ---------- key phrases ---------- */
  $$('mark').filter((m) => !m.closest('[data-hmw]')).forEach((m) => gsap.fromTo(m, { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: m, start: 'top 94%', end: 'top 70%', scrub: 0.4 } }))

  /* ---------- the wall ---------- */
  const wall = $('[data-wall]'), figs = $$('figure', wall)
  const openFig = (tl, f, at) => tl
    .fromTo($('.ao-rs-wall__p', f), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: OPEN, duration: 0.7, ease: 'power3.out' }, at)
    .fromTo($('.ao-rs-wall__p img', f), { scale: 1.18 }, { scale: 1, duration: 0.9, ease: 'power2.out' }, at)
    .fromTo($('.ao-rs-wall__l', f), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: OPEN, duration: 0.45, ease: 'power2.out' }, at + 0.15)
  /* each picture waits for its own place on the screen; those side by side still open from left to right */
  figs.forEach((f) => openFig(once(f), f, small ? 0 : (f.getBoundingClientRect().left / innerWidth) * 0.24))

  /* ---------- affinity map ---------- */
  scrub($('[data-aff-room]'), 'top bottom', 'bottom top').fromTo($('[data-aff-bg]'), { scale: 1.3, yPercent: -4 }, { scale: 1.04, yPercent: 4 }, 0)
  $$('[data-cl]').forEach((el, c) => {
    const row = wide ? [0, 1, 0, 1, 2][c] : small ? 0 : [0, 0, 1, 0, 1][c]
    const tl = once(el, 'top 98%').fromTo($('h4 span', el), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: OPEN, duration: 0.5, ease: 'power2.out' }, row * 0.06)
    $$('[data-note]', el).forEach((n, i) => tl.fromTo(n, { '--f': '0%' }, { '--f': '100%', duration: 0.45 }, row * 0.06 + 0.1 + (i % 2) * 0.1))
  })

  /* ---------- the corridor ---------- */
  const user = $('[data-user]'), per = $('[data-per]'), photo = $('[data-photo]')
  scrub(user, 'top bottom', 'bottom top').fromTo($('[data-user-bg]'), { scale: 1, transformOrigin: '50% 100%' }, { scale: 1.16, transformOrigin: '50% 100%' }, 0)
  once(per, 'top 98%')
    .fromTo(photo, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: OPEN, duration: 0.75, ease: 'power3.out' }, 0)
    .fromTo($('img', photo), { scale: 1.14 }, { scale: 1, duration: 1, ease: 'power2.out' }, 0)
    .fromTo($('[data-card]'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: OPEN, duration: 0.65, ease: 'power3.out' }, wide ? 0.16 : 0.1)
  const et = scrub($('[data-emp]'), 'top 100%', 'top 76%')
  ;[$('.ao-rs-emp__t'), ...$$('[data-emp] > div')].forEach((e, i) => et.fromTo(e, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, i * 0.14))

  /* the line grows at reading pace, then hands over to the curve */
  const thread = $('[data-thread]'), curve = $('.ao-rs-jr__c'), steps = $$('.ao-rs-jr ol li')
  scrub(thread, 'top 92%', 'bottom 74%').fromTo(thread, { scaleY: 0 }, { scaleY: 1 }, 0)
  if (!wide) steps.forEach((s) => scrub(s, 'top 100%', 'top 84%').fromTo(s, { clipPath: 'inset(0% 0% 100% -12px)' }, { clipPath: 'inset(0% 0% 0% -12px)' }, 0))
  else {
    const jt = scrub(curve, 'top 96%', 'top 62%').fromTo($('svg', curve), { clipPath: 'inset(-20% 100% -60% 0%)' }, { clipPath: 'inset(-20% 0% -60% 0%)' }, 0)
    $$('span', curve).forEach((s, i) => {
      const low = $('b', s).classList.contains('is-low'), at = i / 6 + 0.01
      jt.fromTo($('i', s), { scale: 0 }, { scale: 1, duration: 0.07 }, at)
        .fromTo($('b', s), { opacity: 0, xPercent: 0, yPercent: low ? 0 : -100, x: -12, y: 0 }, { opacity: 1, x: 0, duration: 0.1 }, at)
        .fromTo(steps[i], { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: OPEN, duration: 0.14 }, at)
    })
  }

  /* ---------- outside again ---------- */
  const portal = $('[data-portal]')
  scrub(portal, 'top 100%', 'top 50%')
    .fromTo(portal, { clipPath: 'circle(12% at 50% 48%)' }, { clipPath: 'circle(72% at 50% 48%)' }, 0)
    .fromTo($('img', portal), { scale: 1.22 }, { scale: 1 }, 0)
  const hmw = $('[data-hmw]'), qs = $$('li', hmw)
  const ask = (tl, q, at) => tl.fromTo(q, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: OPEN, duration: 0.55, ease: 'power2.out' }, at).fromTo($('mark', q), { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', duration: 0.5 }, at + 0.25)
  if (small) qs.forEach((q) => ask(once(q, 'top 98%'), q, 0))
  else { const tl = once($('ul', hmw), 'top 98%'); qs.forEach((q, i) => ask(tl, q, i * 0.06)) }
}
