/* Motion for Section 06 · Brand Identity.
     opening    the render opens from a mask around the Observatory; the logo then opens outwards from its own vertical axis
     guidelines each part opens in reading order; the clear-space lines, then the size measurements, are drawn on after it
     palette    the six swatches open left to right; then the render, and a line runs from its edge to each colour
     type       Avenir, then Michroma; each level of the hierarchy is ruled and then set on its line; the website is set line by line beside the VR console
     in use     the website first, then the sign and the console
   The logo is only masked and faded. It is never scaled, bent or redrawn.
   No pin, no sticky. Reduced motion returns before this runs. */
import { gsap } from 'gsap'

const OPEN = 'inset(0% 0% 0% 0%)', UP = 'inset(100% 0% 0% 0%)', DOWN = 'inset(0% 0% 100% 0%)', RIGHT = 'inset(0% 100% 0% 0%)'

export function initIdentityMotion(root) {
  const id = root.querySelector('.ao-id')
  if (!id) return
  const $ = (s, el = id) => el.querySelector(s)
  const $$ = (s, el = id) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 767px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.6, invalidateOnRefresh: true } })
  const once = (trigger, start = 'top 80%') => gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 0.8 }, scrollTrigger: { trigger, start } }) /* plays once by default */

  /* ---------- opening ---------- */
  const open = $('[data-id-open]'), pic = $('[data-id-pic]'), logo = $('[data-id-logo]')
  scrub(open, 'top 96%', 'top 14%')
    .fromTo(pic, { clipPath: small ? 'inset(10% 8% 10% 8%)' : 'inset(20% 6% 22% 42%)' }, { clipPath: OPEN }, 0)
    .fromTo($('img', pic), { scale: 1.24, transformOrigin: '72% 46%' }, { scale: 1 }, 0)
  scrub(open, 'top top', 'bottom top').to($('img', pic), { scale: 1.07, yPercent: 3, immediateRender: false }, 0)
  once(logo, small ? 'top 80%' : 'top 62%')
    .fromTo(logo, { clipPath: 'inset(-4% 50% -4% 50%)' }, { clipPath: 'inset(-4% -4% -4% -4%)', duration: 1.7, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
    .fromTo('#pv-wordmark, #pv-wordglow', { opacity: 0 }, { opacity: (i, e) => (e.id === 'pv-wordglow' ? 0.38 : 1), duration: 0.9 }, 0.8)
    .fromTo('#pv-divider', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.25)
    .fromTo('#pv-tagline, .ao-id-open__tag', { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.45)
    .fromTo('.ao-id-open__tx', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 1.6)

  /* ---------- logo guidelines ---------- */
  $$('[data-cell]').forEach((c) => {
    const at = !small && c.offsetLeft > id.clientWidth * 0.4 ? 0.18 : 0
    const tl = once(c, 'top 84%').fromTo(c, { clipPath: DOWN }, { clipPath: OPEN, duration: 0.95 }, at)
    const lines = $$('[data-line]', c)
    if (lines.length) tl.fromTo(lines, { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.07 }, at + 0.8)
  })

  /* ---------- palette ---------- */
  const pal = $('[data-pal]'), app = $('[data-app]'), cols = $$('li', pal)
  const swatch = (tl, li, at) => tl
    .fromTo(li, { clipPath: small ? RIGHT : DOWN }, { clipPath: OPEN, duration: 0.8 }, at)
    .fromTo($$('h4, code, p', li), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.06 }, at + 0.5)
  if (small) cols.forEach((li) => swatch(once(li, 'top 90%'), li, 0))
  else { const tl = once(pal, 'top 78%'); cols.forEach((li, i) => swatch(tl, li, i * 0.12)) }
  once(app, 'top 82%')
    .fromTo(app, { clipPath: DOWN }, { clipPath: OPEN, duration: 1.1 }, 0)
    .fromTo($('img', app), { scale: 1.08 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0)
    .fromTo($$('li', app), { clipPath: (i, e) => (e.matches('.is-l') ? 'inset(-40px 100% -20px -20px)' : 'inset(-40px -20px -20px 100%)') }, { clipPath: 'inset(-40px -20px -20px -20px)', duration: 0.7, stagger: 0.12 }, 0.9)

  /* ---------- type ---------- */
  const rise = { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
  const ruled = (el, start, at = 0) => once(el, start).fromTo(el, { '--rule-x': 0 }, { '--rule-x': 1, duration: 0.8, ease: 'power3.inOut' }, at)
  $$('[data-faces] > div').forEach((f, k) => { /* Avenir first, Michroma after it */
    const at = small ? 0 : k * 0.35
    ruled(f, 'top 88%', at)
      .fromTo($$('h4, .ao-ty-f__n', f), { opacity: 0, y: 14 }, { ...rise, stagger: 0.1 }, at + 0.2)
      .fromTo($$('dl > div', f), { opacity: 0, y: 10 }, { ...rise, stagger: 0.12 }, at + 0.45)
  })
  $$('[data-scale] [data-row]').forEach((d) => ruled(d, 'top 92%') /* the line is ruled, then the text is set on it */
    .fromTo($('.ao-ty-s__t', d), { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: 0.7, clearProps: 'clipPath' }, 0.2)
    .fromTo($$('dt, .ao-ty-s__m', d), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.45))
  $$('[data-type-use] figure').forEach((f, k) => {
    const at = small ? 0 : k * 0.2, box = $(':scope > div', f)
    const tl = once(f, 'top 84%').fromTo(box, { clipPath: DOWN }, { clipPath: OPEN, duration: 0.9 }, at).fromTo($('img', box), { scale: 1.06 }, { scale: 1, duration: 1.3, ease: 'power2.out' }, at)
    const lines = $$('[data-line]', box)
    if (lines.length) tl.fromTo(lines, { opacity: 0, y: 12 }, { ...rise, stagger: 0.12 }, at + 0.55)
  })

  /* ---------- in use ---------- */
  $$('[data-use] figure').forEach((f, i) => {
    const tl = once(f, 'top 80%')
    $$(':scope > div', f).forEach((d, k) => tl
      .fromTo(d, { clipPath: UP }, { clipPath: OPEN, duration: 1 }, (small ? 0 : i * 0.22) + k * 0.18)
      .fromTo($('img', d), { scale: i ? 1.14 : 1.05 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, (small ? 0 : i * 0.22) + k * 0.18))
  })
}
