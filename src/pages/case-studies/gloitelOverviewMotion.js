/* Motion for the overview, built like the overviews of the other case studies: plain scroll, nothing pinned. Every element's css is its
   finished state; this file sets the "before" and brings it to the finished one.
     headings  the words arrive one after another
     B  the old homepage opens from its right side and moves on in its window as it passes; the three other pages open downwards
     C  the new page grows from the size of the old window to the full width while the blue light comes up behind it
     D  the four parts of the role light up one by one */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initOverviewMotion(root) {
  if (!root) return undefined
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 1000px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4 } })
  const once = (trigger, start) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger, start, once: true } })

  const ctx = gsap.context(() => {
    $$('[data-say]').forEach((el) => once(el, 'top 94%').fromTo($$('span', el), { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.055 }))
    $$('[data-rise]').forEach((el) => once(el, 'top 97%').fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }))

    /* B */
    const old = $('[data-old]'), page = $('img', old)
    scrub(old, 'top bottom', small ? 'top 62%' : 'top 48%').fromTo(old, { clipPath: 'inset(0% 0% 0% 38% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'sine.out' }, 0)
    gsap.fromTo(page, { y: 0 }, { y: () => old.clientHeight - page.offsetHeight, ease: 'none', scrollTrigger: { trigger: old, start: 'top 30%', end: 'bottom 20%', scrub: 0.5, invalidateOnRefresh: true } })
    $$('.go-same .go-win').forEach((w, i) => scrub(w, `top ${98 - (small ? 0 : i * 5)}%`, `top ${small ? 66 : 74 - i * 5}%`).fromTo(w, { clipPath: 'inset(0% 0% 62% 0% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'sine.out' }, 0).fromTo($('img', w), { scale: 1.12 }, { scale: 1, ease: 'sine.out' }, 0))

    /* the lines are drawn, their words follow; those in one row one after another */
    const lines = (els, start) => ScrollTrigger.batch(els, { start, once: true, onEnter: (now) => gsap.timeline().to(now, { '--on': 1, duration: 1, ease: 'power2.out', stagger: 0.09 }, 0).to(now, { opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.09 }, 0) })
    const drawn = $$('[data-line]'); gsap.set(drawn, { '--on': 0, opacity: 0 }); lines(drawn, 'top 96%')

    /* C */
    const now = $('[data-new]'), light = $('[data-light]')
    scrub(now, 'top 100%', small ? 'top 50%' : 'top 26%').fromTo(now, { scale: small ? 0.84 : 0.57, transformOrigin: small ? '50% 0%' : '100% 0%' }, { scale: 1, ease: 'sine.inOut' }, 0).fromTo(light, { opacity: 0.1 }, { opacity: 0.8 }, 0)

    /* D */
    const role = $('[data-role]')
    scrub(role, 'top 92%', small ? 'top 58%' : 'top 56%').fromTo($$('li', role), { '--on': 0 }, { '--on': 1, stagger: 0.55 }, 0).fromTo($$('li span', role), { opacity: 0.2, x: 26 }, { opacity: 1, x: 0, ease: 'sine.out', stagger: 0.55 }, 0)
  }, root)
  return () => ctx.revert()
}
