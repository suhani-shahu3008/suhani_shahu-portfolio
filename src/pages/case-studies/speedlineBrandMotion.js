import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const OPEN = 'inset(0% 0% 0% 0%)', SHUT = { r: 'inset(0% 100% 0% 0%)', l: 'inset(0% 0% 0% 100%)', u: 'inset(100% 0% 0% 0%)', d: 'inset(0% 0% 100% 0%)' }

/* Motion for 04 Brand & visual identity.
     wireframes  the light comes up over the board as it settles to its full size
     moodboard   the light reaches its three columns one after another
     colour      the brand blue stands first; the other colours open one after another, each in its own place in the comb
     type        the two lines are written, the weights grow from light to bold, each level is ruled and then set
     grid        the columns come down over both screens, one after another
     logo        the six construction lines are drawn, the outline follows them, and the two strokes fill and lock together
     surfaces    the sheet stands there from the start and the logo is set on each surface
     in use      light comes up over the full-width pictures and passes across the others from the side they stand on
   The logo is never scaled or bent, and no picture is ever fully hidden: before its light arrives it is dark, not missing. Reduced motion shows everything finished. */
export function initSpeedlineBrand(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const q = (s, el = root) => el.querySelector(s), all = (s, el = root) => [...el.querySelectorAll(s)], small = innerWidth < 768
  const ctx = gsap.context(() => {
    const scrub = (trigger, start, end, more) => ({ trigger, start, end, scrub: 0.4, invalidateOnRefresh: true, ...more })
    const once = (trigger, start = 'top 98%') => gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.6 }, scrollTrigger: { trigger, start } })
    const light = (box, img) => { gsap.fromTo(img, { opacity: 0.2 }, { opacity: 1, ease: 'none', scrollTrigger: scrub(box, 'top 100%', 'top 62%') }); gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: scrub(box, 'top 100%', 'top 30%') }) }

    light(q('[data-wf]'), q('[data-wf] img'))

    once('[data-board]', 'top 94%').fromTo('[data-board] i', { scaleY: 1 }, { scaleY: 0, duration: 0.7, stagger: 0.08 })

    /* colour: the blue stands first; the others open in their own place, one after another from the blue outwards, so that no two ever cover each other */
    const pal = q('[data-pal]'), lead = q('.is-lead', pal)
    gsap.timeline({ scrollTrigger: scrub(pal, small ? 'top 88%' : 'top 96%', small ? 'bottom 96%' : 'top 34%') })
      .fromTo(lead, { scale: 0.8 }, { scale: 1, ease: 'power2.out', duration: 0.5 }, 0)
      .fromTo(all('li', pal), { scale: 0 }, { scale: 1, ease: 'power3.out', duration: 0.4, stagger: 0.06 }, 0.2)

    /* type */
    const line = once('.sl-ty__line', 'top 98%'); all('.sl-ty__line svg').forEach((s, i) => line.fromTo(s, { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: 0.7 }, i * 0.1))
    once('.sl-ty__w', 'top 99%').fromTo('.sl-ty__w svg', { clipPath: SHUT.u }, { clipPath: OPEN, duration: 0.55, stagger: 0.05 }, 0).fromTo('.sl-ty__w p', { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, 0.08)
    all('[data-row]').forEach((r) => once(r, 'top 100%').fromTo(r, { '--rule': 0 }, { '--rule': 1, duration: 0.55 }, 0).fromTo(q('svg', r), { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: 0.55 }, 0.04))

    /* grid */
    gsap.timeline({ scrollTrigger: scrub('.sl-gd__two', 'top 88%', 'top 34%') }).fromTo('.sl-gd .is-inbox li', { '--fall': 0 }, { '--fall': 1, ease: 'power2.inOut', duration: 0.5, stagger: 0.07 }, 0).fromTo('.sl-gd .is-inbox-m li', { '--fall': 0 }, { '--fall': 1, ease: 'power2.inOut', duration: 0.5, stagger: 0.14 }, 0.1)

    /* logo: lines, outline, fill; then the lines step back */
    const logo = once('.sl-lg__m', small ? 'top 92%' : 'top 90%')
    all('[data-rule]').forEach((l, i) => logo.fromTo(l, { attr: { x2: l.getAttribute('x1'), y2: l.getAttribute('y1') } }, { attr: { x2: l.getAttribute('x2'), y2: l.getAttribute('y2') }, duration: 0.55 }, i * 0.05))
    logo.fromTo('[data-dot]', { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.05 }, 0.25)
    logo.fromTo('[data-edge]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75, stagger: 0.06 }, 0.35)
    all('[data-half]').forEach((r, i) => { const x = +r.getAttribute('x'), w = +r.getAttribute('width'); logo.fromTo(r, { attr: { x: i ? x + w : x, width: 0 } }, { attr: { x, width: w }, duration: 0.6 }, 0.85) })
    logo.fromTo('.sl-lg__m .is-rule', { opacity: 1 }, { opacity: 0.6, duration: 0.4 }, 1.35)

    /* sketches */
    const sk = once('.sl-sk__in', 'top 88%').fromTo('[data-ring]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.65, stagger: 0.1 }, 0.05).fromTo('[data-tag]', { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.1 }, 0.05)
    all('[data-idea]').forEach((li, i) => sk.fromTo(li.lastElementChild, { clipPath: SHUT.r }, { clipPath: OPEN, duration: 0.55 }, 0.08 + i * 0.1))

    /* the sheet: surfaces first, then the logo on each */
    all('[data-cell]').forEach((c) => {
      const t = once(c, 'top 98%'), marks = c.matches('.is-sz') ? all('li', c) : [q('.sl-stack, :scope > img', c)], lines = all('[data-line]', c)
      t.fromTo(marks, { clipPath: 'inset(-2% 102% -2% -2%)' }, { clipPath: 'inset(-2% -2% -2% -2%)', duration: 0.65, stagger: 0.07 }, !small && c.offsetLeft > root.clientWidth * 0.35 ? 0.07 : 0)
      if (lines.length) t.fromTo(lines, { scaleX: (i, e) => (e.offsetWidth > 2 ? 0 : 1), scaleY: (i, e) => (e.offsetWidth > 2 ? 1 : 0) }, { scaleX: 1, scaleY: 1, duration: 0.5, stagger: 0.04 }, 0.25)
    })

    /* in use */
    all('[data-light]').forEach((f) => light(f, q('img', f)))
    all('[data-open]').forEach((f) => { const box = f.firstElementChild; once(f, 'top 98%').fromTo(box, { '--veil': 1 }, { '--veil': 0, duration: 0.7 }, 0).fromTo(q('img', box), { scale: 1.07 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, 0) })
    if (!small) gsap.fromTo('[data-drift] img', { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: scrub('[data-drift]', 'top bottom', 'bottom top') })
  }, root)
  return () => ctx.revert()
}
