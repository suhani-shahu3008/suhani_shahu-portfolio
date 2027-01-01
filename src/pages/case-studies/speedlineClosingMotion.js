import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.35 })

/* Motion for 08 Reflection & credits.
     hairlines   every line is drawn from the left as its text arrives
     phones      the picture opens from the margins to the edges of the page and travels slowly through its window
     takeaways   the words of a takeaway light up one after another
     road        after the last words the line runs to the right, turns, and goes down to the next project
   It follows the scroll in both directions. Nothing is pinned or hidden. Reduced motion shows everything finished. */
export function initSpeedlineReflection(root) {
  if (!root || calm()) return undefined
  const q = (s) => root.querySelector(s), all = (s, el = root) => [...el.querySelectorAll(s)], small = innerWidth <= 900
  const ctx = gsap.context(() => {
    all('[data-rule]').forEach((r) => gsap.fromTo(r, { '--on': 0 }, { '--on': 1, ease: 'power2.out', scrollTrigger: scrub(r, 'top 100%', 'top 72%') }))

    const pic = q('.sl-ph > div')
    gsap.fromTo(pic, { clipPath: small ? 'inset(4% 5% 4% 5%)' : 'inset(7% 9% 7% 9%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out', scrollTrigger: scrub(pic, 'top 100%', 'top 54%') })
    gsap.fromTo('.sl-ph img', { yPercent: small ? -1 : -3, y: 0 }, { yPercent: small ? -13 : -22, y: 0, ease: 'none', scrollTrigger: scrub(pic, 'top 100%', 'bottom 0%') })

    all('.sl-ky li').forEach((li) => gsap.fromTo(all('h4 span', li), { opacity: 0.22 }, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: scrub(li, 'top 97%', 'top 68%') }))

    gsap.timeline({ scrollTrigger: scrub('.sl-rt', 'top 98%', 'bottom 74%') })
      .fromTo('.sl-rt', { '--ra': '100%' }, { '--ra': '0%', duration: 3, ease: 'none' }, 0)
      .fromTo('.sl-rt', { '--rb': '72%' }, { '--rb': '0%', duration: 1, ease: 'none' }, 3)
  }, root)
  return () => ctx.revert()
}

/* Motion for 09 Next project: the movement of the hero of the Observatory page, the other way round. There the building turns and comes closer as you leave; here it arrives close and turned, and settles into the picture that page opens with. It turns only while you scroll down to it: before the section is fully in view it stands still, and it stays still.
   The line of 08 ends before the picture begins; then the name rises. */
export function initSpeedlineNext(root) {
  if (!root || calm()) return undefined
  const q = (s) => root.querySelector(s), small = innerWidth <= 900
  const ctx = gsap.context(() => {
    const sky = q('[data-sky]')
    gsap.fromTo(sky, { scale: 1.2, rotation: -4 }, { scale: 1, rotation: 0, ease: 'power1.out', scrollTrigger: { trigger: root, start: 'top 100%', end: small ? 'top 30%' : 'top 22%', scrub: true, once: true } })
    const say = q('.sl-nx__say')
    gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.65 }, scrollTrigger: { trigger: small ? say : root, start: small ? 'top 98%' : 'top 72%', toggleActions: 'play none none reverse' } })
      .from('.sl-nx h2 > span > span', { yPercent: 108, stagger: 0.07 }, 0)
      .from([q('.sl-nx__k'), q('.sl-nx__what'), q('.sl-nx__p')], { opacity: 0, y: 14, stagger: 0.05 }, 0.08)
  }, root)
  return () => ctx.revert()
}
