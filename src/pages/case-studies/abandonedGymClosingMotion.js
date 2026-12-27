/* Motion for 05 to 08, tied to the normal scroll; nothing is pinned.
     film         opens from a door's width to the whole picture, as the film itself opens on a door
     showcase     the picture opens to the edges while the camera pulls back from the rusted rack, then heading, caption and button come in
     reflections  the line is drawn, the findings come in one by one; the credits picture opens from its left side
     next         the picture opens from the margins to the full page, like the end of the Observatory
   Reduced motion and data saver: the finished page, no motion. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const OPEN = 'inset(0% 0% 0% 0%)'
const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })
const scene = (build) => (root) => {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined
  const mm = gsap.matchMedia(root)
  mm.add({ wide: '(min-width: 761px)', phone: '(max-width: 760px)' }, ({ conditions: { phone } }) => {
    build((s) => root.querySelector(s), (s) => [...root.querySelectorAll(s)], phone)
    root.querySelectorAll('[data-rise]').forEach((el) => gsap.from(el, { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 97%', once: true } }))
  })
  return () => mm.revert()
}

export const initWalkthroughMotion = scene(($) => {
  scrub($('.ag-vr__frame'), 'top bottom', 'top 52%').fromTo($('.ag-vr__frame'), { clipPath: 'inset(0% 33% 0% 33%)' }, { clipPath: OPEN, ease: 'sine.inOut' }, 0)
})

export const initShowcaseMotion = scene(($, $$, phone) => {
  const pic = $('.ag-fin__end figure')
  scrub(pic, 'top bottom', 'top 50%').fromTo(pic, { clipPath: 'inset(0% 7% 0% 7%)' }, { clipPath: OPEN, duration: 0.6 }, 0).fromTo(pic.querySelector('img'), { scale: 1.4, transformOrigin: '66% 60%' }, { scale: 1 }, 0)
  /* the words come once the picture is open behind them */
  gsap.from($$('.ag-fin__say > *'), { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14, clearProps: 'all', scrollTrigger: phone ? { trigger: $('.ag-fin__say'), start: 'top 97%', once: true } : { trigger: pic, start: 'top 66%', once: true } })
})

export const initReflectionMotion = scene(($, $$) => {
  const notes = $('.ag-rf__notes')
  gsap.fromTo(notes, { '--on': 0 }, { '--on': 1, duration: 1.1, ease: 'power2.inOut', scrollTrigger: { trigger: notes, start: 'top 97%', once: true } })
  $$('.ag-rf__notes article').forEach((n) => gsap.from(n, { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: n, start: 'top 97%', once: true } }))
  const pic = $('.ag-rf__credits > figure')
  scrub(pic, 'top bottom', 'top 66%').fromTo(pic, { clipPath: 'inset(0% 34% 0% 0%)' }, { clipPath: OPEN }, 0).fromTo($('.ag-rf__credits img'), { scale: 1.16 }, { scale: 1 }, 0)
})

export const initNextMotion = scene(($) => {
  scrub($('.ag-next__pic'), 'top bottom', 'top 62%').fromTo($('.ag-next__pic'), { clipPath: 'inset(6% 2.6% 6% 2.6%)' }, { clipPath: OPEN }, 0)
})
