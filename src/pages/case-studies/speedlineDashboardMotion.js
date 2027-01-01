import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* the dark screen opens over the light one, or goes back */
export function wipe(el, dark) {
  if (!el) return
  el.dataset.used = 'yes'
  gsap.to(el, { '--cut': dark ? '100%' : '0%', duration: calm() ? 0 : 0.9, ease: 'power2.inOut', overwrite: true })
}

/* Motion for 07 Dashboard design.
     slices      five windows open one after another; the screens behind them move a little slower than the page
     screens     a complete screen opens from its middle to its full size, and is complete before it reaches the middle of the window
     details     a detail starts a little closer and settles into its crop
     dark mode   the light screen turns dark once, from left to right; after that the two words below it do the same
     panel       a line goes out from each part of the delivery panel to its note
     library     the line runs from the library to the finished screens
     frames      the boxes of the Auto Layout appear in their order, then the gaps between them
   It follows the scroll in both directions. Nothing is pinned, no picture is ever fully hidden. Reduced motion shows everything finished. */
export function initSpeedlineDashboard(root) {
  if (!root || calm()) return undefined
  const q = (s, el = root) => el.querySelector(s), all = (s, el = root) => [...el.querySelectorAll(s)], small = innerWidth <= 600
  const ctx = gsap.context(() => {
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.35 })

    const five = q('[data-five]')
    gsap.fromTo(all('div', five), { clipPath: (i) => `inset(${14 + i * 9}% 0% 0% 0% round 6px)` }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'power2.out', stagger: 0.05, scrollTrigger: scrub(five, 'top 100%', 'top 60%') })
    gsap.fromTo(all('img', five), { yPercent: 0 }, { yPercent: -15.25, ease: 'none', scrollTrigger: scrub(five, 'top 100%', 'bottom 0%') })

    all('[data-screen]').forEach((s) => gsap.fromTo(s, { clipPath: 'inset(9% 11% 9% 11% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'power2.out', scrollTrigger: scrub(s, 'top 100%', 'top 56%') }))
    all('[data-crop] img').forEach((p) => gsap.fromTo(p, { scale: 1.1, transformOrigin: '50% 60%' }, { scale: 1, ease: 'power1.out', scrollTrigger: scrub(p, 'top 100%', 'top 56%') }))

    const w = q('[data-wipe]')
    gsap.set(w, { '--cut': '0%' })
    ScrollTrigger.create({ trigger: w, start: 'top 58%', once: true, onEnter: () => !w.dataset.used && gsap.to(w, { '--cut': '100%', duration: 1.1, ease: 'power2.inOut', overwrite: true }) })
    gsap.fromTo('[data-pairs] i:last-child', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.inOut', stagger: 0.06, scrollTrigger: scrub('[data-pairs]', 'top 99%', 'top 70%') })

    if (!small) {
      gsap.timeline({ scrollTrigger: scrub('[data-panel]', 'top 80%', 'bottom 102%') }).fromTo('[data-panel] li', { '--in': 0 }, { '--in': 1, ease: 'none', stagger: 0.45 }, 0).fromTo('[data-panel] li > *', { opacity: 0.25, x: -14 }, { opacity: 1, x: 0, ease: 'power1.out', stagger: 0.225 }, 0.15)
    }
    gsap.fromTo('[data-rows] > div', { y: 26, opacity: 0.35 }, { y: 0, opacity: 1, ease: 'power1.out', stagger: 0.12, scrollTrigger: scrub('[data-rows]', 'top 100%', 'top 72%') })
    gsap.fromTo('[data-way] > li', { '--in': 0 }, { '--in': 1, ease: 'none', stagger: 0.5, scrollTrigger: scrub('[data-way]', 'top 97%', 'top 58%') })
    gsap.timeline({ scrollTrigger: scrub('[data-blue]', 'top 96%', 'top 44%') })
      .fromTo('[data-blue] .sl-bx', { opacity: 0.12, y: 14 }, { opacity: 1, y: 0, ease: 'power1.out', stagger: 0.12 }, 0)
      .fromTo('[data-blue] > i.is-x', { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, ease: 'power1.inOut', stagger: 0.2 }, 0.9)
      .fromTo('[data-blue] > i.is-y', { scaleY: 0, transformOrigin: '50% 0' }, { scaleY: 1, ease: 'power1.inOut', stagger: 0.12 }, 1.2)
    gsap.fromTo('[data-pins] li > div', { '--in': 0 }, { '--in': 1, ease: 'power1.inOut', stagger: 0.3, scrollTrigger: scrub('[data-pins]', 'top 98%', 'top 62%') })
  }, root)
  return () => ctx.revert()
}
