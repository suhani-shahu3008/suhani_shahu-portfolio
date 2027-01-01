/* Motion for 04: plain scroll, nothing pinned. The css holds the finished state; this file sets the "before" and brings it to the finished one.
   Each block opens and shows its own interaction once, with the timing it has in Figma. After that it waits for the visitor. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Figma's "gentle": mass 1, stiffness 100, damping 15 */
const W = Math.sqrt(100 - 7.5 ** 2)
const gentle = (p) => { if (p >= 1) return 1; const t = p * 1.0221; return 1 - Math.exp(-7.5 * t) * (Math.cos(W * t) + (7.5 / W) * Math.sin(W * t)) }
const G = { duration: 1.0221, ease: gentle }

/* used: the blocks a visitor has already touched; press: switches one of the three buttons; open: the menu; ask: the first question */
export function initInteractionsMotion(root, { used, press, open, ask }) {
  if (!root) return undefined
  const $ = (s, el = root) => el.querySelector(s), $$ = (s, el = root) => [...el.querySelectorAll(s)]
  const small = matchMedia('(max-width: 1000px)').matches
  const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4 } })
  const once = (trigger, start) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger, start, once: true } })
  /* one after another shows its other state for a moment */
  const wave = (t, els, { at, gap, hold, key }) => els.forEach((el, i) => t.call(() => { if (!used[key]) el.classList.add('is-lit') }, null, at + i * gap).call(() => el.classList.remove('is-lit'), null, at + i * gap + hold))

  const ctx = gsap.context(() => {
    $$('[data-say]').forEach((el) => once(el, 'top 94%').fromTo($$('span', el), { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.055 }))
    $$('[data-rise]').forEach((el) => once(el, 'top 97%').fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }))

    /* the label: its window grows to the full width; the light and its four steps run together while they are in view */
    const light = $('[data-light]'), steps = $('[data-steps]')
    scrub(light, 'top 100%', small ? 'top 52%' : 'top 30%').fromTo(light, { scale: small ? 0.84 : 0.64, transformOrigin: '50% 0%' }, { scale: 1, ease: 'sine.inOut' }).fromTo($('.gi-tag', light), { scale: 0.62 }, { scale: 1, ease: 'sine.out' }, 0)
    ScrollTrigger.create({ trigger: light, start: 'top bottom', endTrigger: steps, end: 'bottom top', onToggle: ({ isActive }) => root.classList.toggle('is-light', isActive) })
    once(steps, 'top 94%').fromTo($$('.gi-tag', steps), { scale: 0.7 }, { scale: 1, ...G, stagger: 0.12 })

    /* the buttons: each is switched on and off once */
    const tries = $('[data-tries]'), show = once(tries, 'top 74%').fromTo($$('.gi-try', tries), { y: 26, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.12 }, 0)
    $$('[data-try]', tries).forEach((_, i) => show.call(() => { if (!used.tries) press(i, true) }, null, 0.9 + i * 0.7).call(() => { if (!used.tries) press(i, false) }, null, 2.2 + i * 0.7))
    const filters = $$('[data-filters] button'), run = once($('[data-filters]'), 'top 84%').fromTo(filters, { y: 18, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.05 }, 0)
    wave(run, filters.slice(1), { at: 0.9, gap: 0.16, hold: 0.62, key: 'filters' })

    /* the menu opens, and its headings and links turn blue in turn */
    const menu = $('[data-menu]'), drop = once(menu, small ? 'top 78%' : 'top 66%')
    gsap.set(menu, { clipPath: 'inset(0% 0% 78% 0% round 10px)' })
    drop.to(menu, { clipPath: 'inset(0% 0% 0% 0% round 10px)', duration: 1.1, ease: 'power3.inOut' }, 0).call(open, null, 0.45)
    wave(drop, $$('.gi-menu:first-child i', menu), { at: 1.5, gap: 0.14, hold: 0.7, key: 'menu' })

    /* cards: the tall one from the left, the others from the right; then their hover state passes through them */
    const cards = $('[data-cards]'), all = $$('.gi-card', cards).filter((c) => c.offsetParent), come = once(cards, 'top 76%')
    come.fromTo(all[0], { x: small ? 0 : -60, y: small ? 40 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, ...G }, 0).fromTo(all.slice(1), { x: small ? 0 : 70, y: small ? 40 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, ...G, stagger: 0.12 }, 0.1)
    wave(come, all, { at: 1.1, gap: 0.34, hold: 0.95, key: 'cards' })

    const faq = $('[data-ask]')
    once(faq, 'top 78%').fromTo($$('li', faq), { y: 44, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.1 }, 0).call(ask, null, 0.75)

    const alerts = $('[data-alerts]'), warn = once(alerts, 'top 80%').fromTo($$('.gi-card', alerts), { y: 46, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.14 }, 0)
    wave(warn, $$('.gi-card', alerts), { at: 1, gap: 0.55, hold: 1.15, key: 'alerts' })

    /* the tools: the panel opens to its height and the logos grow one after another */
    const stack = $('[data-stack]'), room = $('.gi-room', stack), first = $$('.gi-tools:first-child .gi-tool', stack), fill = once(room, 'top 78%')
    fill.fromTo(first, { y: 30, opacity: 0 }, { y: 0, opacity: 1, ...G, stagger: 0.07 }, 0)
    wave(fill, first, { at: 0.9, gap: 0.2, hold: 1.1, key: 'tab' })
  }, root)
  return () => { ctx.revert(); root.classList.remove('is-light'); root.querySelectorAll('.is-lit').forEach((el) => el.classList.remove('is-lit')) }
}
