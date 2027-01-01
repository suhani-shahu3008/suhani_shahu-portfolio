import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Motion for 06 Coded component library.
     flow        the line runs from the Figma file over the code to the published library, and ends above the library itself
     interface   the three panels of the Storybook come in from both sides and close into the exact screen
     button      all five start as the active button; the other states take hold one after another
     states      the variants move apart from the first one, as if each were the next setting of the same component; in the tables the states light up in their order
     navigation  the collapsed bar opens into the expanded ones
     stepper     the delivery goes down step by step
     themes      light enters over the dark cards from the left and stops in the middle
   It follows the scroll in both directions and ends before the element reaches the middle of the screen. Nothing is pinned, and no picture is ever fully hidden. Reduced motion shows everything finished. */
export function initSpeedlineLibrary(root) {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
  const q = (s, el = root) => el.querySelector(s), all = (s, el = root) => [...el.querySelectorAll(s)], small = innerWidth <= 600
  const ctx = gsap.context(() => {
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.5, invalidateOnRefresh: true })

    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scrub('[data-flow]', 'top 84%', 'top 42%') }).fromTo('.sl-fl li', { '--in': 0 }, { '--in': 1, stagger: 0.5 })

    const ui = q('[data-ui]')
    gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 }, scrollTrigger: scrub(ui, 'top 96%', 'top 30%') })
      .fromTo(q('.is-side', ui), { xPercent: -20 }, { xPercent: 0 }, 0)
      .fromTo(q('.is-view', ui), { xPercent: 52 }, { xPercent: 0 }, 0)
      .fromTo(q('.is-panel', ui), { xPercent: 78 }, { xPercent: 0 }, 0.18)
    all('.sl-ui__phone img').forEach((p, i) => gsap.fromTo(p, { xPercent: i ? 14 : -14 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: scrub(p, 'top 98%', 'top 48%') }))

    gsap.timeline({ scrollTrigger: { trigger: '.sl-bt__show', start: 'top 68%', once: true } }).fromTo('.sl-bt__show li + li', { '--sl-w': 0 }, { '--sl-w': 1, duration: 0.7, ease: 'power2.inOut', stagger: 0.3 }, 0.1)

    /* states: the first one stands still, the others come from its side */
    all('[data-row]').forEach((row) => {
      const cols = getComputedStyle(row).gridTemplateColumns.split(' ').length, items = [...row.children]
      if (cols > 1) gsap.fromTo(items.map((li) => li.firstElementChild), { x: (i) => (i % cols) * (small ? -18 : -64), opacity: (i) => (i % cols ? 0.3 : 1) }, { x: 0, opacity: 1, ease: 'power2.out', scrollTrigger: scrub(row, 'top 96%', 'top 56%') })
      else items.forEach((li) => gsap.fromTo(li.firstElementChild, { opacity: 0.3 }, { opacity: 1, ease: 'none', scrollTrigger: scrub(li, 'top 98%', 'top 78%') }))
    })
    all('[data-matrix] [role="rowgroup"] > [role="row"]').forEach((row) => gsap.fromTo(all('.sl-k', row), { opacity: 0.16, x: -20 }, { opacity: 1, x: 0, ease: 'power1.out', stagger: 0.35, scrollTrigger: scrub(row, 'top 96%', 'top 62%') }))

    if (!small) gsap.fromTo('[data-nav] li + li .sl-k', { clipPath: 'inset(-4% 62% -4% -8%)' }, { clipPath: 'inset(-4% -8% -4% -8%)', ease: 'power2.inOut', stagger: 0.25, scrollTrigger: scrub('[data-nav]', 'top 78%', 'top 34%') })
    gsap.fromTo('[data-table] > div:nth-child(n + 3) > *', { x: (i) => 40 + i * 14, opacity: 0.3 }, { x: 0, opacity: 1, ease: 'power2.out', stagger: 0.06, scrollTrigger: scrub('[data-table]', 'top 82%', 'top 40%') })
    gsap.fromTo('[data-steps] .sl-k', { clipPath: 'inset(-2% -6% 79% -6%)' }, { clipPath: 'inset(-2% -6% -2% -6%)', ease: 'none', stagger: 0.25, scrollTrigger: scrub('[data-steps]', 'top 84%', 'top 36%') })

    all('[data-theme]').forEach((t) => gsap.fromTo(t, { '--cut': '0%' }, { '--cut': '50%', ease: 'power1.inOut', scrollTrigger: scrub(t, 'top 82%', 'top 30%') }))
    gsap.fromTo('[data-lines] .sl-k', { scaleX: 0.25, transformOrigin: '0 50%' }, { scaleX: 1, ease: 'power2.out', stagger: 0.1, scrollTrigger: scrub('[data-lines]', 'top 92%', 'top 62%') })
    gsap.fromTo('[data-icons] i', { y: 16, opacity: 0.2 }, { y: 0, opacity: 1, ease: 'power1.out', stagger: 0.04, scrollTrigger: scrub('[data-icons]', 'top 92%', 'top 52%') })
  }, root)
  return () => ctx.revert()
}
