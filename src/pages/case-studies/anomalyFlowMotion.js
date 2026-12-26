/* Motion for Section 04 · Experience Flow. The chart is drawn in the order the visitor goes through it, tied to the scroll.
     desktop   each connector runs to its arrowhead, then the shape it reaches opens in the same direction. The five categories and the three ways
               to explore open one after another. The return loop is drawn last, a light travels up it, and the hub lights up again
     narrow    the same steps appear one by one from top to bottom, and the loop on the left is drawn upwards once step 08 is there
   No pin, no sticky. Reduced motion returns before this runs. */
import { gsap } from 'gsap'

const OPEN = 'inset(0% 0% 0% 0%)', FROM = { right: 'inset(0% 100% 0% 0%)', left: 'inset(0% 0% 0% 100%)', down: 'inset(0% 0% 100% 0%)' }

export function initFlowMotion(root) {
  const ef = root.querySelector('.ao-ef')
  if (!ef) return
  const $ = (s, el = ef) => el.querySelector(s)
  const $$ = (s, el = ef) => [...el.querySelectorAll(s)]
  const board = $('[data-flow]')
  gsap.timeline({ scrollTrigger: { trigger: ef, start: 'top 55%', end: 'bottom 45%', toggleClass: { targets: ef, className: 'is-quiet' } } }) /* cursor trail */

  if (matchMedia('(max-width: 1240px)').matches) {
    $$('.ao-ef-n, .ao-ef-d, .ao-ef-ch, .ao-ef-r').forEach((el) => {
      const line = el.matches('.ao-ef-d')
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } })
        .fromTo(el, line ? { scaleY: 0, transformOrigin: '50% 0%' } : { opacity: 0, y: 10 }, { ...(line ? { scaleY: 1 } : { opacity: 1, y: 0 }), duration: 0.45, ease: 'power2.out' })
    })
    return
  }

  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: board, start: 'top 84%', end: 'top 24%', scrub: 0.6, invalidateOnRefresh: true } })
  $$('[data-k]', board).forEach((el) => {
    const k = +el.dataset.k
    if (el.matches('.ln')) tl.fromTo(el, { strokeDasharray: '1 2', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: +el.dataset.t || 0.6 }, k)
    else if (el.matches('.hd') || !el.dataset.dir) tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: el.matches('.hd') ? 0.1 : 0.5 }, k)
    else tl.fromTo(el, { clipPath: FROM[el.dataset.dir] }, { clipPath: OPEN, duration: 0.6 }, k)
  })
  /* the loop closes: the light reaches the hub and the hub answers */
  tl.fromTo($('[data-walk]', board), { opacity: 0, attr: { cx: 100, cy: 486 } }, { opacity: 1, duration: 0.1 }, 13.2).to($('[data-walk]', board), { attr: { cy: 392 }, duration: 0.34 }, 13.2).to($('[data-walk]', board), { attr: { cx: 360 }, duration: 0.92 }, 13.54).to($('[data-walk]', board), { attr: { cy: 290 }, duration: 0.34 }, 14.46).to($('[data-walk]', board), { opacity: 0, duration: 0.3 }, 14.8)
    .fromTo($('.is-hub', board), { boxShadow: 'inset 0 0 0px rgba(243,189,220,0)' }, { boxShadow: 'inset 0 0 26px rgba(243,189,220,.28)', duration: 0.6 }, 14.8)
}
