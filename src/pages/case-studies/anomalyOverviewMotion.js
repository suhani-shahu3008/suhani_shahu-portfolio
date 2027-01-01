/* Motion for Section 02 · Project Overview & Concept.
   The composition itself changes with the scroll position (scrub), in three different ways:
     1  a small greyscale window grows to full width, gains colour and depth, and the concept appears over it
     2  five slices of one render slide in from staggered heights and assemble into the whole hall
     3  the film opens from a mask
   Nothing is pinned, nothing is sticky, scrolling is never hijacked, no image is swapped.
   The CSS default of every element is its finished state; this file only sets the "before" state when it runs. */
import { gsap } from 'gsap'

export function initOverviewMotion(root) {
  const ov = root.querySelector('.ao-ov')
  if (!ov) return
  const $ = (s, el = ov) => el.querySelector(s)
  const $$ = (s, el = ov) => [...el.querySelectorAll(s)]
  const mobile = matchMedia('(max-width: 900px)').matches
  const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.4 })

  /* 1 · the screen becomes the world */
  const win = $('[data-win]')
  if (win) {
    const frame = $('[data-frame]', win), im = $('img', frame), cap = $('[data-cap]', win)
    gsap.timeline({ scrollTrigger: scrub(win, 'top 100%', 'center 74%') })
      .fromTo(frame, { width: mobile ? '78%' : '46%', height: mobile ? '64%' : '74%', borderRadius: 14 }, { width: '100%', height: '100%', borderRadius: 0, ease: 'none', duration: 1 }, 0)
      .fromTo(im, { scale: 1.28, filter: 'grayscale(1) brightness(.5) contrast(.95)' }, { scale: 1, filter: 'grayscale(0) brightness(1) contrast(1)', ease: 'none', duration: 1 }, 0)
      .fromTo(cap, { opacity: 0, y: 46 }, { opacity: 1, y: 0, ease: 'none', duration: 0.3 }, 0.36)
    /* the statement lags the page, so its last line stays on top of the image as it opens */
    const t = $('[data-drift]')
    if (t && !mobile) gsap.fromTo(t, { y: 0 }, { y: 54, ease: 'none', scrollTrigger: scrub(win, 'top 100%', 'top 30%') })
    /* the image follows the pointer a little: a spatial detail */
    if (!mobile && matchMedia('(hover: hover)').matches) {
      const qx = gsap.quickTo(im, 'x', { duration: 1, ease: 'power3' })
      const qy = gsap.quickTo(im, 'y', { duration: 1, ease: 'power3' })
      win.addEventListener('pointermove', (e) => { qx((e.clientX / innerWidth - 0.5) * -26); qy((e.clientY / innerHeight - 0.5) * -16) })
      win.addEventListener('pointerleave', () => { qx(0); qy(0) })
    }
  }

  /* 2 · five slices, five heights, one render */
  const slatsEl = $('[data-slats]')
  if (slatsEl) {
    const slats = $$('[data-slat]', slatsEl)
    const off = mobile ? [0, 0, 0, 0, 0] : [150, -70, 230, -30, 120]
    const tl = gsap.timeline({ scrollTrigger: scrub(slatsEl, 'top 100%', 'top 60%') })
    slats.forEach((s, i) => {
      tl.fromTo(s, { y: off[i], opacity: mobile ? 0.2 : 0.35 }, { y: 0, opacity: 1, ease: 'none', duration: 1 }, 0)
        .fromTo($('.ao-ov-slat__tx', s), { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', duration: 0.35 }, 0.3 + i * 0.05)
    })
  }

  /* 3 · the film opens from a mask */
  const frame = $('[data-film]')
  if (frame) {
    const v = $('video', frame)
    gsap.fromTo(frame, { clipPath: mobile ? 'inset(6% 5% round 14px)' : 'inset(14% 16% round 22px)' }, { clipPath: 'inset(0% 0% round 6px)', ease: 'none', scrollTrigger: scrub(frame, 'top 100%', 'top 56%') })
    gsap.fromTo(v, { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: scrub(frame, 'top 100%', 'top 56%') })
  }
}
