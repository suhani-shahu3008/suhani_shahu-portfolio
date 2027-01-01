/* Motion for 03: plain scroll, nothing pinned. The css holds the finished state; this file sets the "before" and brings it to the finished one.
   Components move as they do in Figma ("gentle" spring, 1.02 s); pages open in their window and their real layers arrive one by one.
     A  the menu drops open; its seven states light up in turn; cards turn to their hover state one after another; a question opens; the tabs change as they pass
     B  circle: the cards come out from the centre · comparison: the two sides meet · path: the line is drawn step by step
        steps: the page moves on in its window · teams: the columns rise */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Figma's "gentle": mass 1, stiffness 100, damping 15 */
const W = Math.sqrt(100 - 7.5 ** 2)
const gentle = (p) => { if (p >= 1) return 1; const t = p * 1.0221; return 1 - Math.exp(-7.5 * t) * (Math.cos(W * t) + (7.5 / W) * Math.sin(W * t)) }
const G = { duration: 1.0221, ease: gentle }

/* ask: opens the first question; turn: shows a tab */
export function initDesignMotion(root, { ask, turn }) {
  if (!root) return undefined
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 1000px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4 } })
  const once = (trigger, start) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger, start, once: true } })

  const ctx = gsap.context(() => {
    $$('[data-say]').forEach((el) => once(el, 'top 94%').fromTo($$('span', el), { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.055 }))
    $$('[data-rise]').forEach((el) => once(el, 'top 97%').fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }))
    const drawn = $$('[data-line]'); gsap.set(drawn, { '--on': 0, opacity: 0 })
    ScrollTrigger.batch(drawn, { start: 'top 95%', once: true, onEnter: (now) => gsap.timeline().to(now, { '--on': 1, duration: 1, ease: 'power2.out', stagger: 0.09 }, 0).to(now, { opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.09 }, 0) })

    /* A */
    const nav = $('[data-nav]')
    scrub(nav, 'top 96%', small ? 'top 48%' : 'top 40%').fromTo(nav, { clipPath: 'inset(0% 0% 81% 0% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'sine.inOut' }, 0).fromTo($('.gd-nav__menus', nav), { yPercent: -16, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'sine.out', duration: 0.6 }, 0.4)
    const states = $$('[data-states] li')
    scrub($('[data-states]'), 'top 94%', small ? 'top 58%' : 'top 60%').fromTo(states, { '--on': 0 }, { '--on': 1, stagger: 0.3 }, 0).fromTo($$('img', $('[data-states]')), { opacity: 0.12, x: 18 }, { opacity: 1, x: 0, ease: 'sine.out', stagger: 0.3 }, 0)
    once($('[data-buttons]'), 'top 90%').fromTo($$('[data-buttons] li'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.08 })
    ScrollTrigger.create({ trigger: $('[data-label]'), start: 'top bottom', end: 'bottom top', toggleClass: 'is-on' })

    /* one card after another shows its hover state; the first data-wave cards keep it */
    $$('[data-wave]').forEach((row) => {
      const cards = $$('.gd-flip', row).filter((c) => c.offsetParent), keep = +row.dataset.wave, all = keep > 1, t = once(row, 'top 80%')
      t.fromTo(cards, { y: 34, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.1 }, 0)
      cards.forEach((c, i) => { t.call(() => c.classList.add('is-lit'), null, 0.75 + i * 0.42); if (!all || i >= keep) t.call(() => c.classList.remove('is-lit'), null, 1.5 + i * 0.42) })
      if (keep === 1) t.call(() => cards[0].classList.add('is-lit'), null, 1.3 + cards.length * 0.42)
    })

    ScrollTrigger.create({ trigger: $('[data-faq]'), start: 'top 74%', once: true, onEnter: ask })

    const stack = $('[data-stack]'), tabs = 5; let now = 0
    ScrollTrigger.create({ trigger: stack, start: 'top 70%', end: small ? 'top 20%' : 'top 14%', onUpdate: ({ progress }) => { const i = Math.min(tabs - 1, Math.floor(progress * tabs)); if (i !== now) { now = i; turn(i) } } })
    scrub(stack, 'top 100%', 'top 68%').fromTo(stack, { scale: 0.94, opacity: 0.2 }, { scale: 1, opacity: 1, ease: 'sine.out' })

    /* B: the windows */
    $$('[data-win]').forEach((win) => {
      if (win.dataset.win === 'grow') scrub(win, 'top 100%', small ? 'top 56%' : 'top 34%').fromTo(win, { scale: small ? 0.88 : 0.72, transformOrigin: '50% 0%' }, { scale: 1, ease: 'sine.inOut' })
      else scrub(win, 'top 100%', small ? 'top 60%' : 'top 46%').fromTo(win, { clipPath: 'inset(0% 0% 0% 34% round 10px)' }, { clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'sine.out' })
    })
    /* and what is in them */
    const orbit = $('[data-orbit]'), around = $$('.gd-flip', orbit), u = () => orbit.offsetWidth / 1440
    const ring = once(orbit, 'top 70%').fromTo(around, { x: (i, el) => el.dataset.x * -150 * u(), y: (i, el) => el.dataset.y * -120 * u(), scale: 0.86, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, ...G, stagger: 0.16 }, 0)
    around.forEach((c, i) => ring.call(() => c.classList.add('is-lit'), null, 1.5 + i * 0.36).call(() => c.classList.remove('is-lit'), null, 2.3 + i * 0.36))

    const vs = $('[data-versus]'), [, left, right, mark, note] = $$('img', vs)
    once(vs, small ? 'top 82%' : 'top 52%').fromTo(left, { xPercent: -18, opacity: 0 }, { xPercent: 0, opacity: 1, ...G }, 0).fromTo(right, { xPercent: 18, opacity: 0 }, { xPercent: 0, opacity: 1, ...G }, 0).fromTo(mark, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ...G }, 0.35).fromTo(note, { y: 24, opacity: 0 }, { y: 0, opacity: 1, ...G }, 0.6)

    const way = $('[data-path]'), [, line, ...steps] = $$('img', way)
    scrub(way, 'top 88%', small ? 'top 14%' : 'bottom 102%').fromTo(line, { scaleY: 0 }, { scaleY: 1, duration: 5 }, 0).fromTo(steps, { opacity: 0, x: 44 }, { opacity: 1, x: 0, ease: 'sine.out', duration: 0.8, stagger: 0.84 }, 0)

    const page = $('[data-steps]'), win = page.closest('.gd-win')
    gsap.fromTo(page, { y: 0 }, { y: () => win.clientHeight - page.offsetHeight, ease: 'none', scrollTrigger: { trigger: win, start: small ? 'top 50%' : 'top 24%', end: small ? 'bottom 34%' : 'bottom 44%', scrub: 0.5, invalidateOnRefresh: true } })

    const teams = $('[data-teams]')
    once(teams, 'top 74%').fromTo($$('img', teams).slice(1), { yPercent: 14, opacity: 0 }, { yPercent: 0, opacity: 1, ...G, stagger: 0.18 })
  }, root)
  return () => ctx.revert()
}
