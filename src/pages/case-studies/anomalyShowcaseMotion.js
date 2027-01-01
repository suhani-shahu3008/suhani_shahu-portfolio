/* Motion for Sections 08 to 12. Pictures stand still; only what carries the story moves.
     every section opens the same way    its first large picture settles into, or grows to, the full width of the page (hall, Home page, first gallery picture)
     interactions                        one pink line runs down through the three. When it reaches a picture, that interaction happens in it:
                                         the ray selects the exhibit, a line finds the button to press
     five exhibits                       a pink line is drawn under each of the five, one after another
     comparison                          the scroll wipes the grey model halfway, until someone drags it
     film                                plays while it is on screen (AnomalyVR.jsx)
     gallery                             the first picture grows to the edges whole, without a crop; every other picture stands still
     reflections                         the line above each finding is drawn as it arrives; the last picture opens from its doorway, light spreading to both sides until the whole hall shows; the text stands still
     next project                        the picture opens from the margins to the full page
   No pin, no sticky. Reduced motion returns before this runs. */
import { gsap } from 'gsap'

const small = () => matchMedia('(max-width: 767px)').matches
const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })
const once = (trigger, start = 'top 98%') => gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.6 }, scrollTrigger: { trigger, start } })
/* turns the cursor trail down while a section is on screen (an empty timeline, so it is measured in order with the others) */
const quiet = (s) => gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 55%', end: 'bottom 45%', toggleClass: { targets: s, className: 'is-quiet' } } })
/* from the page's margins to the edges of the screen */
const widen = (box) => scrub(box, 'top 100%', 'top 48%').fromTo(box, { clipPath: 'inset(0% 3.4% 0% 3.4%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)

export function initVRMotion(root) {
  const vx = root.querySelector('.ao-vx')
  if (!vx) return
  const $ = (s, el = vx) => el.querySelector(s), $$ = (s, el = vx) => [...el.querySelectorAll(s)], sm = small()
  quiet(vx)
  scrub($('[data-open]'), 'top bottom', 'top top').fromTo($('[data-open] img'), { scale: 1.14 }, { scale: 1 }, 0)

  /* the end of the line stays at 76% of the screen, so each picture's cue starts as the line passes its upper half */
  scrub($('[data-path]'), 'top 76%', 'bottom 76%').fromTo($('[data-line]'), { scaleY: 0 }, { scaleY: 1 }, 0)
  $$('[data-cue]').forEach((p) => {
    const tl = once(p, sm ? 'top 82%' : 'top 76%'), on = $('[data-on]', p), tip = $('[data-tip]', p)
    tl.fromTo($('.ln', p), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: on ? 0.45 : 0.8, ease: on ? 'power2.in' : 'power2.inOut' }, 0)
    if (on) tl.fromTo(tip, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' }, 0.35)
      .fromTo(on, { clipPath: 'circle(0% at 46.4% 57.8%)' }, { clipPath: 'circle(95% at 46.4% 57.8%)', duration: 0.9 }, 0.4)
  })

  if (!sm) once($('[data-five]'), 'top 88%')
    .fromTo($$('[data-five] li'), { '--on': 0 }, { '--on': 1, stagger: 0.08 }, 0)

  const cmp = $('[data-cmp]'), range = $('input', cmp)
  const wipe = scrub(cmp, 'top 80%', 'top 26%').fromTo(cmp, { '--x': 92 }, { '--x': 50, onUpdate: () => { range.value = parseFloat(cmp.style.getPropertyValue('--x')) } }, 0)
  range.addEventListener('input', () => { wipe.scrollTrigger?.kill(); wipe.kill() }, { once: true })
}

export function initWebsiteMotion(root) {
  const ws = root.querySelector('.ao-ws')
  if (!ws) return
  quiet(ws)
  widen(ws.querySelector('[data-open]'))
}

export function initGalleryMotion(root) {
  const fg = root.querySelector('.ao-fg')
  if (!fg) return
  quiet(fg)
  const first = fg.querySelector('[data-open]')
  scrub(first, 'top 100%', 'top 48%').fromTo(first, { scale: 0.932, transformOrigin: '50% 0%' }, { scale: 1 }, 0)
}

export function initReflectionMotion(root) {
  const rc = root.querySelector('.ao-rc')
  if (!rc) return
  quiet(rc)
  const back = rc.querySelector('[data-back]')
  scrub(back, 'top 82%', 'top 28%').fromTo(back, { '--w': '25%' }, { '--w': '66%' }, 0).fromTo(back.querySelector('img'), { scale: 1.14, transformOrigin: '50% 52%' }, { scale: 1 }, 0)
  rc.querySelectorAll('.ao-rc-notes > div').forEach((n) => once(n).fromTo(n, { '--on': 0 }, { '--on': 1, duration: 0.7, ease: 'power2.out' }, 0))
}

export function initNextMotion(root) {
  const next = root.querySelector('.ao-next')
  if (!next) return
  quiet(next)
  const card = next.querySelector('.ao-next__card')
  scrub(card, 'top bottom', 'top 58%').fromTo(card, { clipPath: 'inset(6% 4% 6% 4%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
}
