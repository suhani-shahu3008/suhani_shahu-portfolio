/* Motion for the overview, built the way the Observatory's and the Gym's overviews are: plain scroll, nothing pinned. Every element's css is
   its finished state; this file sets the "before" and scrubs it to the finished one.
     A  the waterfront lies in the dark, wide as the screen; the light starts at the lanterns and spreads over the whole evening while the picture settles, then the words arrive on it
     B  the brief rises in, the picture beside it opens softly, the gold hairline is drawn and the direction follows
     C  each picture opens from its own side, its words follow
     D  a line runs down from the visitors to the first shape; the chart is drawn in the order the visitor goes through it; the way back is drawn last and a light runs along it */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const OPEN = 'inset(0% 0% 0% 0%)'
const FROM = { up: 'inset(38% 0% 0% 0%)', down: 'inset(0% 0% 42% 0%)', left: 'inset(0% 0% 0% 40%)', right: 'inset(0% 36% 0% 0%)' }
const SIDE = { right: 'inset(0% 100% 0% 0%)', left: 'inset(0% 0% 0% 100%)', down: 'inset(0% 0% 100% 0%)' }

export function initOverviewMotion(root) {
  if (!root) return undefined
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 900px)').matches, off = []
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4 } })
  const once = (trigger, start) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger, start, once: true } })

  const ctx = gsap.context(() => {
    $$('[data-rise]').forEach((el) => once(el, 'top 97%').fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }))

    /* A · --l is how far the light has spread (css: .bo-win__frame::before) */
    const win = $('[data-win]'), frame = $('.bo-win__frame', win), pic = $('img', frame)
    scrub(win, 'top 98%', small ? 'top 46%' : 'top 40%')
      .fromTo(frame, { '--l': 0 }, { '--l': 1, ease: 'sine.inOut' }, 0)
      .fromTo(pic, { scale: 1.14, yPercent: 3 }, { scale: 1.03, yPercent: 0, ease: 'sine.out' }, 0)
      .fromTo($('.bo-win__cap .bo-m', win), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.62)
      .fromTo($$('.bo-win__cap dl > div', win), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.06 }, 0.68)
    if (!small && matchMedia('(hover: hover)').matches) {
      const x = gsap.quickTo(pic, 'x', { duration: 1, ease: 'power3' }), y = gsap.quickTo(pic, 'y', { duration: 1, ease: 'power3' })
      const move = (e) => { x((e.clientX / innerWidth - 0.5) * -26); y((e.clientY / innerHeight - 0.5) * -16) }, rest = () => { x(0); y(0) }
      win.addEventListener('pointermove', move); win.addEventListener('pointerleave', rest)
      off.push(() => { win.removeEventListener('pointermove', move); win.removeEventListener('pointerleave', rest) })
    }

    /* B · the picture opens softly from its foot upwards; the hairline is drawn, then the direction follows */
    const pic2 = $('[data-brief]'), mine = $('.bo-brief__mine')
    scrub(pic2, 'top 98%', 'top 50%').fromTo(pic2, { clipPath: 'inset(16% 0% 0% 0%)' }, { clipPath: OPEN, ease: 'sine.out' }, 0).fromTo($('img', pic2), { scale: 1.08 }, { scale: 1, ease: 'sine.out' }, 0)
    once(mine, 'top 92%').fromTo(mine, { '--on': 0 }, { '--on': 1, duration: 1.1 }, 0).fromTo(mine.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.2)

    /* C */
    $$('.bo-tile').forEach((f) => {
      const box = $('.bo-tile__in', f)
      scrub(f, 'top bottom', 'top 60%').fromTo(box, { clipPath: FROM[f.dataset.open] }, { clipPath: OPEN }, 0).fromTo($('img', box), { scale: 1.16 }, { scale: 1 }, 0)
      once($('figcaption', f), 'top 96%').fromTo($('figcaption', f).children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0)
    })

    /* D · up to 1240px the shapes appear one by one; on the board each line runs to its arrowhead, then the shape it reaches opens in the same direction */
    const board = $('[data-flow]'), inlet = $('[data-in]')
    scrub(inlet, 'top 92%', 'bottom 84%').fromTo(inlet, { '--go': 0 }, { '--go': 1 }, 0)
    if (matchMedia('(max-width: 1240px)').matches) $$('.bo-n, .bo-dn, .bo-loop', board).forEach((el) => {
      const line = el.matches('.bo-dn')
      once(el, 'top 90%').fromTo(el, line ? { scaleY: 0, transformOrigin: '50% 0%' } : { opacity: 0, y: 10 }, { ...(line ? { scaleY: 1 } : { opacity: 1, y: 0 }), duration: 0.45, ease: 'power2.out' })
    })
    else {
      const tl = scrub(board, 'top 84%', 'top 24%'), walk = $('[data-walk]', board)
      $$('[data-k]', board).forEach((el) => {
        const k = +el.dataset.k
        if (el.matches('.ln')) tl.fromTo(el, { strokeDasharray: '1 2', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: +el.dataset.t || 0.6 }, k)
        else if (el.matches('.hd') || !el.dataset.dir) tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: el.matches('.hd') ? 0.1 : 0.5 }, k)
        else tl.fromTo(el, { clipPath: SIDE[el.dataset.dir] }, { clipPath: OPEN, duration: 0.6 }, k)
      })
      /* a light goes back up the loop to the choice */
      tl.fromTo(walk, { opacity: 0, attr: { cx: 928, cy: 456 } }, { opacity: 1, duration: 0.1 }, 11.6).to(walk, { attr: { cy: 396 }, duration: 0.15 }, 11.6).to(walk, { attr: { cx: 390 }, duration: 1.29 }, 11.75).to(walk, { attr: { cy: 332 }, duration: 0.16 }, 13.04).to(walk, { opacity: 0, duration: 0.3 }, 13.2)
    }
  }, root)
  return () => { off.forEach((f) => f()); ctx.revert() }
}
