/* Motion for 03 and 06, tied to the normal scroll; nothing is pinned. Every element's css is its finished state, this file sets the "before". 04 and 05 use the same helpers in bharatSanskritiWebsiteMotion.js.
     logo      opens out of its own pointed arch, then a light passes once over the gold
     palette   the page opens towards the list, the six colours come in, an arrow runs from each to its place on the page
     type      the line of each row is drawn, its words come up from it
     pictures  each opens from its own side while it enters
     arrows    drawn from each name to its part of the screen
     next      a band of light opens to the whole picture while the face of points comes in from the right
   Pictures are fully open by the middle of the screen. Reduced motion and data saver: the finished page. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const OPEN = 'inset(0% 0% 0% 0%)'
const FROM = { up: 'inset(26% 0% 0% 0%)', down: 'inset(0% 0% 34% 0%)', left: 'inset(0% 0% 0% 30%)', right: 'inset(0% 30% 0% 0%)', sides: 'inset(0% 16% 0% 16%)' }
export const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })
export const scene = (build) => (root) => {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined
  const mm = gsap.matchMedia(root)
  mm.add({ wide: '(min-width: 721px)', phone: '(max-width: 720px)' }, ({ conditions: { phone } }) => {
    const undo = build((s) => root.querySelector(s), (s) => [...root.querySelectorAll(s)], phone)
    root.querySelectorAll('[data-rise]').forEach((el) => gsap.from(el, { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 97%', once: true } }))
    root.querySelectorAll('[data-open]').forEach((f) => scrub(f, 'top bottom', 'top 56%').fromTo(f, { clipPath: FROM[f.dataset.open] }, { clipPath: OPEN }, 0))
    return undo
  })
  return () => mm.revert()
}

export const initIdentityMotion = scene(($, $$, phone) => {
  /* the arch of the emblem as a clip path: v 0 is the arch around the letters, 1 is the whole logo and more */
  const logo = $('[data-logo]'), arch = { v: 0 }, sheen = { v: -30 }
  const open = () => {
    const w = 12 + arch.v * 72, top = 36 - arch.v * 74, foot = 60 + arch.v * 60, mid = top + (foot - top) * 0.58, l = 50 - w, r = 50 + w, pts = []
    for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([50 + w * Math.sin((t * Math.PI) / 2), top + (mid - top) * (1 - Math.cos((t * Math.PI) / 2)) ** 0.8]) }
    logo.style.clipPath = arch.v > 0.995 ? 'none' : `polygon(${[...pts, [r, foot], [l, foot], ...pts.slice().reverse().map(([x, y]) => [100 - x, y])].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`
  }
  open()
  const shine = () => { const m = sheen.v > 129 ? '' : `linear-gradient(105deg, rgba(0,0,0,.62) ${sheen.v - 26}%, #000 ${sheen.v}%, rgba(0,0,0,.62) ${sheen.v + 26}%)`; logo.style.maskImage = m; logo.style.webkitMaskImage = m }
  scrub(logo, 'top 92%', phone ? 'top 40%' : 'top 34%').fromTo(arch, { v: 0 }, { v: 1, ease: 'sine.inOut', onUpdate: open }, 0).fromTo($('[data-logo] img'), { scale: 1.12 }, { scale: 1, ease: 'sine.out' }, 0)
  gsap.to(sheen, { v: 130, duration: 2.2, ease: 'sine.inOut', delay: 0.3, onUpdate: shine, scrollTrigger: { trigger: logo, start: 'top 44%', once: true } })

  /* the page opens towards the list; then each colour comes in and its arrow runs to its place on the page */
  const pic = $('.bi-pal__pic'), rows = $$('.bi-pal__list li'), lines = $$('.bi-pal .bm-lines g')
  scrub(pic, 'top bottom', 'top 42%').fromTo(pic, { clipPath: phone ? FROM.up : 'inset(0% 0% 0% 34%)' }, { clipPath: OPEN }, 0)
  gsap.timeline({ scrollTrigger: { trigger: $('.bi-pal__list'), start: phone ? 'top 90%' : 'top 58%', once: true } })
    .from(rows, { opacity: 0, x: phone ? 0 : -16, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'all' }, 0)
    .fromTo(lines, { '--on': 0 }, { '--on': 1, duration: 1.1, ease: 'power2.inOut', stagger: 0.1 }, 0.4)

  $$('[data-line]').forEach((row) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: row, start: 'top 96%', once: true } })
    .fromTo(row, { '--on': 0 }, { '--on': 1, duration: 1.1, ease: 'power2.inOut' }, 0)
    .from(row.children, { y: 26, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity' }, 0.1))
  scrub($('.bi-glass'), 'top bottom', 'top 30%').fromTo($('.bi-glass img'), { scale: 1.12 }, { scale: 1 }, 0)
  /* on the screen: the name comes in, then its arrow is drawn to the part it names */
  $$('[data-tag]').forEach((tag, i) => {
    gsap.timeline({ scrollTrigger: { trigger: tag, start: 'top 74%', once: true } }).from(tag, { opacity: 0, duration: 0.6 }, 0).fromTo($$(`[data-arrow="${tag.dataset.tag}"]`), { '--on': 0 }, { '--on': 1, duration: 1, ease: 'power2.inOut' }, 0.25)
    const note = $$('.bi-notes > div')[i]
    gsap.from(note, { y: 14, opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: note, start: () => (getComputedStyle(note).position === 'absolute' ? 'top 74%' : 'top 97%'), once: true } })
  })
})

export const initNextSceneMotion = scene(($, $$, phone) => {
  const pic = $('[data-reveal]'), tl = scrub(pic, 'top bottom', phone ? 'top 44%' : 'top 30%')
  tl.fromTo(pic, { clipPath: 'inset(0% 0% 62% 0%)' }, { clipPath: OPEN, ease: 'sine.inOut' }, 0).fromTo($('.bx-pic .is-face'), { xPercent: phone ? 0 : 9, opacity: 0.1 }, { xPercent: 0, opacity: 1, ease: 'sine.out' }, 0)
  gsap.from([...$('.bx-say').children, $('.bx-go')], { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, clearProps: 'all', scrollTrigger: phone ? { trigger: $('.bx-say'), start: 'top 96%', once: true } : { trigger: pic, start: 'top 48%', once: true } })
})
