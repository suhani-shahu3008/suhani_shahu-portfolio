/* Motion for Section 05 · Spatial Navigation Flow. The scroll walks the visitor along the route, one stop at a time:
     the waypoint lights up, the light crosses its room from the side the visitor comes from, the arrows on the floor light up one by one,
     and the line under the pictures runs on to the next waypoint. At the end of a row it turns the corner and arrives over the next one.
   Every picture can be seen from the start; a row is fully lit before its last line of text has come into view.
   No pin, no sticky. Reduced motion returns before this runs. */
import { gsap } from 'gsap'

export function initSpatialMotion(root) {
  const sn = root.querySelector('.ao-sn')
  if (!sn) return
  const $ = (s, el = sn) => el.querySelector(s)
  const $$ = (s, el = sn) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 767px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })
  gsap.timeline({ scrollTrigger: { trigger: sn, start: 'top 55%', end: 'bottom 45%', toggleClass: { targets: sn, className: 'is-quiet' } } }) /* cursor trail */

  const stop = (tl, li, at) => {
    const pic = $('.ao-sn-p', li), cap = $('[data-stop]', li), arrows = $$('.ao-sn-go path', li), end = $('[data-end]', li)
    tl.fromTo(pic, { '--lit': 0 }, { '--lit': 1, duration: 0.5 }, at)
      .fromTo($$('img, svg', pic), { scale: 1.07 }, { scale: 1, duration: 1.2 }, at)
      .fromTo($('b', cap), { backgroundColor: 'rgba(243,189,220,0)', color: '#9da7c4', borderColor: '#9da7c4' }, { backgroundColor: '#f3bddc', color: '#08080d', borderColor: '#f3bddc', duration: 0.12 }, at)
      .fromTo($$('h4, p', cap), { opacity: 0.35 }, { opacity: 1, duration: 0.3 }, at)
      .fromTo(arrows, { opacity: 0.15 }, { opacity: 1, duration: 0.12, stagger: 0.5 / arrows.length }, at + 0.25)
      .fromTo($('u', cap), { scaleX: 0 }, { scaleX: 1, duration: 0.75 }, at + 0.25)
    if (end) tl.fromTo(end, { opacity: 0 }, { opacity: 1, duration: 0.2 }, at + 0.75)
  }
  $$('[data-row5]').forEach((row) => {
    if (small) { $$('li', row).forEach((li) => stop(scrub(li, 'top 100%', 'top 60%'), li, 0)); return }
    const tl = scrub(row, 'top 100%', () => `top ${Math.max(30, Math.round(100 - (row.offsetHeight / innerHeight) * 80))}%`)
    const stops = $$('li', row), turn = row.nextElementSibling
    stops.forEach((li, i) => stop(tl, li, i))
    if (!turn?.matches('.ao-sn-turn')) return
    tl.fromTo(row, { '--go': 0 }, { '--go': 1, duration: 0.3 }, stops.length)
      .fromTo($('i', turn), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5 }, stops.length + 0.3)
      .fromTo($('u', turn), { clipPath: 'inset(-10% 0% 100% -80%)' }, { clipPath: 'inset(-10% 0% -20% -80%)', duration: 0.15 }, stops.length + 0.8)
  })
}
