/* Motion for Research & spatial planning.
     A  the small map moves in on its pin; the gym front comes a little closer while its lights go on, row by row
     B  photographs open from their own side with the scroll
     C  each drawing holds the screen, alone, while a camera walks over it (abandonedGymScenes.js) and the drawing fills itself in:
        lines draw, machines and zones land, people walk to their place, the flood runs in. Two zooms, then her whole drawing, exactly
   One scene is on screen at a time and always leaves before the next comes; no layer ever covers another. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const OPEN = 'inset(0% 0% 0% 0%)'
const FROM = { up: 'inset(34% 0% 0% 0%)', down: 'inset(0% 0% 34% 0%)', left: 'inset(0% 0% 0% 34%)', right: 'inset(0% 34% 0% 0%)' }

export function playScene(frame, { box, start, come: first, steps, small }) {
  const scene = frame.parentElement, cam = frame.querySelector('.ag-cam'), svg = cam.querySelector('svg')
  if (!svg) return undefined
  const els = [...svg.querySelectorAll('[data-b]')], full = (e) => +(e.getAttribute('opacity') ?? 1)
  let rest
  const mm = gsap.matchMedia()
  mm.add({ wide: '(min-width: 901px) and (min-height: 480px)', phone: '(max-width: 900px) and (min-height: 480px)' }, ({ conditions: { phone } }) => {
    const view = {}, size = {}, of = (b) => els.filter((e) => e.dataset.b === String(b))
    const rect = ([x, y, w, h]) => ({ x: x + w / 2 - box[0], y: y + h / 2 - box[1], w, h })
    Object.assign(view, rect(phone ? small[0] : start))
    const look = () => {
      const s = Math.min((size.w * 0.955) / view.w, (size.h * 0.94) / view.h)
      cam.style.transform = `translate(${(size.w / 2 - view.x * s).toFixed(2)}px, ${(size.h / 2 - view.y * s).toFixed(2)}px) scale(${s.toFixed(5)})`
    }
    const resize = () => { size.w = frame.clientWidth; size.h = frame.clientHeight; look() }
    /* while it moves the drawing is one layer; as soon as it rests the browser draws it sharp again */
    const move = () => { look(); frame.classList.add('is-moving'); clearTimeout(rest); rest = setTimeout(() => frame.classList.remove('is-moving'), 160) }
    resize(); addEventListener('resize', resize)

    const enter = (tl, list, t, span) => list.forEach((e, i) => {
      const k = e.dataset.k, p = t + (span * i) / list.length
      if (k === 'd') {
        const l = e.getTotalLength() + 1, tip = e.getAttribute('marker-end')
        tl.fromTo(e, { strokeDasharray: `${l} ${l}`, strokeDashoffset: l }, { strokeDashoffset: 0, duration: tip ? 0.5 : 0.2 }, p).set(e, { strokeDasharray: 'none' }, p + (tip ? 0.5 : 0.2)) /* once drawn it is her own line again */
        if (tip) { gsap.set(e, { markerEnd: 'none' }); tl.set(e, { markerEnd: tip }, p + 0.46) }
      } else if (k === 's') tl.fromTo(e, { opacity: 0, scale: 0.55, transformOrigin: '50% 50%' }, { opacity: full(e), scale: 1, duration: 0.16, ease: 'back.out(1.6)' }, p)
      else if (k[0] === 'w') tl.fromTo(e, { opacity: 0, x: -46 }, { opacity: full(e), x: 0, duration: 0.34, ease: 'power1.out' }, t + (span * (+k.slice(1) % 6)) / 7)
      else {
        tl.fromTo(e, { opacity: 0 }, { opacity: full(e), duration: 0.12 }, p)
        if (e.dataset.k === 'f' && e.querySelector('path')) tl.fromTo(e.querySelector('path'), { clipPath: 'circle(4% at 34% 46%)' }, { clipPath: 'circle(110% at 34% 46%)', duration: 0.6, ease: 'power1.in' }, t) /* the flood spreads over the floor */
      }
    })

    /* where the drawing stops on its way up, and where it is let go again */
    const top = () => parseFloat(getComputedStyle(frame).top) || 0

    /* the menu steps aside while a drawing has the screen, so it never covers a label (see .is-held in the css) */
    ScrollTrigger.create({ trigger: scene, start: 'top 96px', end: 'bottom top', toggleClass: { targets: frame, className: 'is-held' } })

    /* on its way up: the field grows to its full width, first lines draw */
    const come = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scene, start: 'top 98%', end: () => `top ${top()}px`, scrub: 0.3, invalidateOnRefresh: true } })
    come.fromTo(frame, { scale: 0.88, transformOrigin: '50% 0%' }, { scale: 1, duration: 1 }, 0)
    first.forEach((b, i) => enter(come, of(b), 0.12 + i * 0.18, 0.45))

    /* while it holds the screen */
    const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: move, scrollTrigger: { trigger: scene, start: () => `top ${top()}px`, end: () => `bottom ${top() + frame.offsetHeight}px`, scrub: 0.4, invalidateOnRefresh: true, onRefresh: resize } })
    let at = 0
    steps.forEach(([place, groups, length], i) => {
      tl.to(view, { ...rect(phone ? small[i + 1] : place), duration: 0.55, ease: 'sine.inOut' }, at)
      groups.forEach((b, k) => enter(tl, of(b), at + 0.14 + (k * 0.56) / groups.length, 0.56 / groups.length))
      at += length
    })
    tl.to({}, { duration: 0.35 }, at)
    return () => { removeEventListener('resize', resize); clearTimeout(rest); frame.classList.remove('is-moving'); cam.style.transform = '' }
  })
  return () => mm.revert()
}

export function initResearchMotion(root) {
  if (!root) return undefined
  const mm = gsap.matchMedia(root)
  mm.add('(min-width: 1px)', () => {
    gsap.utils.toArray('.is-now').forEach((el) => gsap.fromTo(el, { '--on': 0 }, { '--on': 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 100%', once: true } }))
    gsap.utils.toArray('[data-rise]').forEach((el) => gsap.from(el, { y: 22, opacity: 0, duration: 0.55, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 102%', once: true } }))

    /* A: the pin is the middle of the map */
    const map = root.querySelector('[data-map]'), front = root.querySelector('[data-front]')
    gsap.fromTo(map.querySelector('img'), { scale: 1 }, { scale: 1.24, ease: 'none', scrollTrigger: { trigger: map, start: 'top 90%', end: 'bottom 10%', scrub: 0.4 } })
    const lights = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: front, start: 'top bottom', end: 'top 54%', scrub: 0.4 } }).fromTo(front.querySelector('img'), { scale: 1.1, transformOrigin: '50% 0%' }, { scale: 1, duration: 1 }, 0)
    gsap.utils.toArray('[data-shade]').forEach((s, i) => { /* on, a short dip, on */
      const at = [0.2, 0.42, 0.62, 0.78][i]
      lights.fromTo(s, { opacity: 0.76 }, { opacity: 0.12, duration: 0.05 }, at).to(s, { opacity: 0.5, duration: 0.035 }, at + 0.05).to(s, { opacity: 0, duration: 0.09 }, at + 0.085)
    })

    /* B */
    gsap.utils.toArray('[data-open]').forEach((f) => {
      const box = f.querySelector('.ag-pic'), cap = f.querySelector('figcaption')
      gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger: f, start: 'top bottom', end: 'top 72%', scrub: 0.3 } })
        .fromTo(box, { clipPath: FROM[f.dataset.open] }, { clipPath: OPEN }, 0).fromTo(box.querySelector('img'), { scale: 1.16 }, { scale: 1 }, 0)
      gsap.fromTo(cap, { clipPath: 'inset(0% 100% -20% 0%)' }, { clipPath: 'inset(0% 0% -20% 0%)', duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: cap, start: 'top 102%', once: true } })
    })
  })
  return () => mm.revert()
}
