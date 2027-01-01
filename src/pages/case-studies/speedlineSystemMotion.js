import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* 05 Design system. Every movement shows what a variable does: a line reaches the component that reads it, a main shade takes its room, the steps of a scale rise.
   All of it follows the scroll in both directions and ends well before the element reaches the middle of the screen. Nothing is pinned and no text or picture waits to be revealed; without motion the page is the finished state. */
export function initSpeedlineSystem(root) {
  if (!root) return undefined
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(root)
    // --in runs from 0 to 1 while the trigger crosses the lower half of the screen
    const open = (els, trigger, { start = 'top 98%', end = 'top 60%', each = 0, from = 0 } = {}) => {
      if (!els.length || !trigger) return
      gsap.fromTo(els, { '--in': from }, { '--in': 1, ease: 'power1.out', duration: 1, stagger: each, scrollTrigger: { trigger, start, end, scrub: 0.35 } })
    }

    // the architecture: from the raw values to the names, then to the components
    const arch = q('[data-arch]')[0]
    if (arch) {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: arch, start: 'top 88%', end: 'bottom 100%', scrub: 0.35 } })
      const go = (s, at, d = 1) => { const e = q(s); if (e.length) tl.fromTo(e, { '--in': 0 }, { '--in': 1, duration: d }, at) }
      go('.sl-ar__line.is-s1', 0, 0.6); go('.sl-ar__line.is-s2', 0.3, 0.6); go('.sl-ar__modes p:last-child', 0.8, 0.9); go('.sl-ar__base', 1.2, 0.3); go('.sl-ar__line.is-colour', 1.5, 1.1); go('.sl-ar__line.is-size', 1.9, 1); go('.sl-ar__line.is-t1', 2.2, 0.4); go('.sl-ar__line.is-t2', 2.6, 0.4)
    }

    // the main shades take the room that their work deserves
    open(q('[data-blue]'), q('[data-blue]')[0], { end: 'top 62%' })
    open(q('[data-status] .sl-sc'), q('[data-status]')[0], { start: 'top 96%', end: 'top 50%', each: 0.25 })
    open(q('[data-neutral] .sl-sc'), q('[data-neutral]')[0], { start: 'top 98%', end: 'top 60%', each: 0.16, from: 0.25 })
    q('[data-more] .sl-mo__in').forEach((t) => open([...t.querySelectorAll('p:not(.sl-mo__steps)')], t, { end: 'top 68%', each: 0.14 }))

    // light turns into dark, one role after the other
    q('[data-roles] .sl-ro__row').forEach((t) => open([t.querySelector('.is-dark')], t, { start: 'top 98%', end: 'top 64%' }))

    // the samples grow from their size in the file to the size on this page
    q('[data-type] svg').forEach((t) => open([t], t, { start: 'top 100%', end: 'top 78%' }))

    // the foundations
    q('[data-bars]').forEach((f) => gsap.fromTo(f.querySelectorAll('li i'), { scaleY: 0 }, { scaleY: 1, duration: 0.65, ease: 'power3.out', stagger: 0.025, scrollTrigger: { trigger: f.querySelector('ul'), start: 'bottom 98%', once: true } }))
    gsap.fromTo(q('.sl-fo__rad li i'), { x: -26, y: -26, opacity: 0.2 }, { x: 0, y: 0, opacity: 1, ease: 'power2.out', stagger: 0.05, scrollTrigger: { trigger: q('.sl-fo__rad')[0], start: 'top 100%', end: 'top 74%', scrub: 0.4 } })
    open(q('[data-anatomy] i, [data-anatomy] li'), q('[data-anatomy]')[0], { start: 'top 92%', end: 'top 54%', each: 0.08 })
    open(q('.sl-dv li'), q('.sl-dv')[0], { start: 'top 100%', end: 'top 74%', each: 0.1, from: 0.35 })

    // the component sheets: the delivery moves on step by step, the cards settle into their rows
    const steps = q('[data-steps]')[0]
    if (steps) gsap.fromTo(q('[data-steps] .sl-v'), { opacity: 0.28 }, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: steps, start: 'top 94%', end: 'top 52%', scrub: 0.35 } })
    q('[data-sheet] .sl-act__big figure').forEach((t, i) => gsap.fromTo(t, { x: i % 2 ? 34 : -34 }, { x: 0, ease: 'power1.out', scrollTrigger: { trigger: t, start: 'top 98%', end: 'top 68%', scrub: 0.35 } }))
    q('[data-sheet] .sl-mx:not(.is-tags)').forEach((t) => gsap.fromTo(t.querySelectorAll(':scope > .sl-v, :scope > span'), { x: (i) => (i % 5) * -16 }, { x: 0, ease: 'power1.out', scrollTrigger: { trigger: t, start: 'top 98%', end: 'top 66%', scrub: 0.35 } }))
    q('[data-wall] > div').forEach((t) => gsap.fromTo(t.children, { y: (i) => 26 + i * 26 }, { y: 0, ease: 'power1.out', scrollTrigger: { trigger: t, start: 'top 100%', end: 'top 62%', scrub: 0.35 } }))
  })
  return () => mm.revert()
}
