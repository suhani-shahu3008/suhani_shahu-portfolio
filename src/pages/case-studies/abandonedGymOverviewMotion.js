/* Motion for the overview, built the way the Observatory's overview is: plain scroll, nothing hijacked (only the flood
   has a scene of its own). Every element's css is its finished state; this file sets the "before" state and scrubs it to the finished one.
     A  a tall, colourless doorway opens sideways into the full picture, then the words arrive on it
     B  why: one line runs from the first idea to the second
     C  each picture opens from its own side, its words follow; the light comes up while the sentence is read */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const OPEN = 'inset(0% 0% 0% 0%)'
const FROM = { up: 'inset(38% 0% 0% 0%)', down: 'inset(0% 0% 44% 0%)', left: 'inset(0% 0% 0% 42%)', right: 'inset(0% 34% 0% 0%)', wide: 'inset(10% 16% 10% 16%)' }

export function initOverviewMotion(root) {
  if (!root) return undefined
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 900px)').matches, off = []
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4 } })
  const once = (trigger, start) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger, start, once: true } })

  const ctx = gsap.context(() => {
    $$('[data-rise]').forEach((el) => once(el, 'top 97%').fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }))

    /* A */
    const win = $('[data-win]'), frame = $('.ag-a__frame', win), pic = $('img', frame)
    scrub(win, 'top bottom', small ? 'top 54%' : 'top 46%')
      .fromTo(frame, { clipPath: small ? 'inset(0% 20% 0% 20%)' : 'inset(0% 31% 0% 31%)' }, { clipPath: OPEN }, 0)
      .fromTo(pic, { scale: 1.26, filter: 'grayscale(1) brightness(.62)' }, { scale: 1.03, filter: 'grayscale(0) brightness(1)' }, 0)
      .fromTo($('.ag-a__left', win), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.62)
      .fromTo($$('.ag-a__facts > div', win), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.06 }, 0.68)
    /* the picture follows the pointer a little, as on the Observatory page */
    if (!small && matchMedia('(hover: hover)').matches) {
      const x = gsap.quickTo(pic, 'x', { duration: 1, ease: 'power3' }), y = gsap.quickTo(pic, 'y', { duration: 1, ease: 'power3' })
      const move = (e) => { x((e.clientX / innerWidth - 0.5) * -26); y((e.clientY / innerHeight - 0.5) * -16) }, rest = () => { x(0); y(0) }
      win.addEventListener('pointermove', move); win.addEventListener('pointerleave', rest)
      off.push(() => { win.removeEventListener('pointermove', move); win.removeEventListener('pointerleave', rest) })
    }

    /* C */
    $$('.ag-shot').forEach((f) => {
      const box = $('.ag-shot__in', f), cap = $('figcaption', f)
      scrub(f, 'top bottom', 'top 66%').fromTo(box, { clipPath: FROM[f.dataset.open] }, { clipPath: OPEN }, 0).fromTo($('img', box), { scale: 1.16 }, { scale: 1 }, 0)
      if (cap) once(cap, 'top 98%').fromTo(cap, { clipPath: 'inset(0% 100% -20% 0%)' }, { clipPath: 'inset(0% 0% -20% 0%)', duration: 0.8, ease: 'power2.out' }, 0)
    })
    const light = $('[data-light]')
    gsap.fromTo($('.ag-light__sun img', light), { filter: 'brightness(.42) saturate(.5)' }, { filter: 'brightness(1) saturate(1)', ease: 'none', scrollTrigger: { trigger: light, start: 'top 96%', end: 'top 46%', scrub: 0.4 } })
    scrub($('.ag-light__t'), 'top 95%', small ? 'top 68%' : 'top 58%').fromTo($$('.ag-light__t > span'), { opacity: 0.22 }, { opacity: 1, duration: 0.5, stagger: 0.4 }, 0)

    /* why: the line runs from the mall to the gym, the first idea is struck out and steps back, then the flood is read */
    const why = $('[data-why]'), mall = $('.ag-d__mall', why), gym = $('.ag-d__gym', why)
    if (small) [mall, gym].forEach((el) => scrub(el, 'top 97%', 'top 74%').fromTo(el, { '--on': 0 }, { '--on': 1 }, 0))
    if (small) scrub(mall, 'top 86%', 'top 64%').fromTo($('s', mall), { '--x': 0 }, { '--x': 1 }, 0)
    else scrub(mall, 'top 98%', 'top 72%')
      .fromTo(mall, { '--on': 0 }, { '--on': 1, duration: 0.4 }, 0).fromTo(gym, { '--on': 0 }, { '--on': 1, duration: 0.4 }, 0.4)
      .fromTo($('s', mall), { '--x': 0 }, { '--x': 1, duration: 0.24 }, 0.36)
      .fromTo(mall.children, { opacity: 1 }, { opacity: 0.68, duration: 0.3 }, 0.6).fromTo(gym.children, { opacity: 0.3 }, { opacity: 1, duration: 0.36 }, 0.42)
    scrub($('.ag-d__end', why), 'top 98%', small ? 'top 74%' : 'top 72%').fromTo($('.ag-d__end', why), { '--on': 0 }, { '--on': 1 }, 0)
    scrub($('.ag-d__line', why), 'top 97%', small ? 'top 72%' : 'top 68%').fromTo($$('.ag-d__line > span', why), { opacity: 0.22 }, { opacity: 1, duration: 0.5, stagger: 0.4 }, 0)
  }, root)
  return () => { off.forEach((f) => f()); ctx.revert() }
}
