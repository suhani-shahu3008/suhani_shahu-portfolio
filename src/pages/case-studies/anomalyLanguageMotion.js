/* Motion for Section 07 · Design Language. The page behaves like a visit: walk in, look up, see the plan open, touch the surfaces, light.
     the hall      opens from a mask and settles; then each hairline is drawn from the margin, and its dot lands on the part it names
     the plan      the roof lifts off from the outside in as you scroll, then its three notes
     close-ups     open in order and settle slowly, so they feel deep instead of flat
     materials     the large one first, then the four beside it: each opens in the dark, then light comes up on its surface; the LED is switched on last
     light         the passage starts with its lights down; the scroll runs the light along the floor to the core, then up the vault
   The cursor trail is turned down across Sections 06 and 07. No pin, no sticky. Reduced motion returns before this runs. */
import { gsap } from 'gsap'

const OPEN = 'inset(0% 0% 0% 0%)', UP = 'inset(100% 0% 0% 0%)', DOWN = 'inset(0% 0% 100% 0%)', RIGHT = 'inset(0% 100% 0% 0%)'
/* a hairline with a dot at one end, uncovered from its left or its right, so the dot is never stretched */
const fromLeft = (p, x) => `inset(-10px calc(${p}% + ${x}px) -10px -10px)`, fromRight = (p, x) => `inset(-10px -10px -10px calc(${p}% + ${x}px))`
const draw = (tl, line, side, duration, at) => tl.fromTo(line, { clipPath: side(100, 10) }, { clipPath: side(0, -10), duration }, at)

export function initLanguageMotion(root) {
  const la = root.querySelector('.ao-la')
  if (!la) return
  const $ = (s, el = la) => el.querySelector(s)
  const $$ = (s, el = la) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 767px)').matches, narrow = matchMedia('(max-width: 1100px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.6, invalidateOnRefresh: true } })
  const once = (trigger, start = 'top 80%') => gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.8 }, scrollTrigger: { trigger, start } }) /* plays once by default */

  /* ---------- cursor trail ---------- */
  /* sets a class while its trigger is in view. It hangs on an empty timeline so it is measured after the others: a bare ScrollTrigger.create() measures
     straight away, and on a reload further down the page that broke the set-up of every animation after it */
  const mark = (vars) => gsap.timeline({ scrollTrigger: vars })
  mark({ trigger: root.querySelector('.ao-id'), endTrigger: la, start: 'top 60%', end: 'bottom 40%', toggleClass: { targets: la, className: 'is-quiet' } })

  /* ---------- annotated hall ---------- */
  $$('.ao-la-scene').forEach((s) => {
    const pic = $('[data-scene-pic]', s), im = $('img', pic), list = $('[data-notes]', s)
    scrub(s, 'top 96%', 'top 24%')
      .fromTo(pic, { clipPath: small ? 'inset(8% 6% 0% 6%)' : 'inset(14% 18% 0% 18%)' }, { clipPath: OPEN }, 0)
      .fromTo(im, { scale: 1.2 }, { scale: 1 }, 0)
    if (narrow) {
      once(pic, 'top 34%').fromTo($$('.ao-la-dot', pic), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }, 0)
      once(list, 'top 90%').fromTo($$('li', list), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, 0)
      return
    }
    const tl = once(s, 'top 26%')
    $$('li', list).forEach((li, i) => draw(tl, $('i', li), li.matches('.is-l') ? fromLeft : fromRight, 1, i * 0.28)
      .fromTo($('div', li), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, i * 0.28 + 0.4))
  })

  /* ---------- plan ---------- */
  const plan = $('[data-plan]'), disc = $('.ao-la-plan__p', plan)
  scrub(disc, small ? 'top 60%' : 'top 46%', small ? 'top 6%' : 'top 0%').fromTo($('[data-roof]', plan), { clipPath: 'circle(72% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }, 0)
  const notes = $$('.ao-la-plan__n li', plan)
  if (narrow && small) once($('.ao-la-plan__n', plan), 'top 88%').fromTo(notes, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, 0)
  else {
    const tl = once(plan, 'top 20%')
    notes.forEach((li, i) => draw(tl, $('i', li), fromLeft, 1.1, i * 0.35)
      .fromTo($$('h4, p', li), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, i * 0.35 + 0.65))
  }

  /* ---------- close-ups ---------- */
  $$('[data-forms] figure').forEach((f, i) => {
    once(f, 'top 82%').fromTo($('div', f), { clipPath: DOWN }, { clipPath: OPEN, duration: 1 }, small ? 0 : i * 0.16)
    scrub(f, 'top bottom', 'bottom top').fromTo($('img', f), { scale: 1.18 }, { scale: 1 }, 0)
  })

  /* ---------- materials ---------- */
  const mat = $('[data-mat]'), tiles = $$('figure', mat)
  const sample = (tl, f, at, mask) => {
    const pic = $('img', f)
    tl.fromTo($('div', f), { clipPath: mask }, { clipPath: OPEN, duration: 0.9 }, at)
      .fromTo($('figcaption', f), { clipPath: RIGHT }, { clipPath: OPEN, duration: 0.7, ease: 'power2.out' }, at + 0.55)
    if (f.matches('.is-led')) tl.fromTo(pic, { filter: 'brightness(.14)' }, { filter: 'brightness(1.4)', duration: 0.45, ease: 'power2.in' }, at + 0.8).to(pic, { filter: 'brightness(1)', duration: 0.9, ease: 'power2.out' }, at + 1.25)
    else tl.fromTo(pic, { filter: 'brightness(.22)' }, { filter: 'brightness(1)', duration: 1.2, ease: 'power1.inOut' }, at + 0.35)
  }
  if (small) tiles.forEach((f, i) => sample(once(f, 'top 86%'), f, i && !(i % 2) ? 0.18 : 0, DOWN))
  else { const tl = once(mat, 'top 72%'); tiles.forEach((f, i) => sample(tl, f, i ? 0.3 + i * 0.24 : 0, i ? RIGHT : UP)) }
  scrub(mat, 'top bottom', 'bottom 30%').fromTo(tiles.map((f) => $('img', f)), { scale: (i) => (i ? 1.12 : 1.2) }, { scale: 1 }, 0)

  /* ---------- light ---------- */
  const light = $('[data-light]'), views = $$('.ao-la-light__p img', light)
  scrub(light, small ? 'top 66%' : 'top 58%', small ? 'top 24%' : 'top 12%').fromTo($('[data-lit]', light), { '--lit': 0 }, { '--lit': 1 }, 0)
  scrub(light, 'top 90%', 'top 4%').fromTo(views, { scale: 1.1, transformOrigin: '50% 42%' }, { scale: 1 }, 0)
  once($('dl', light), small ? 'top 86%' : 'top 62%').fromTo($$('dl > div', light), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.16, ease: 'power2.out' }, 0)
}
