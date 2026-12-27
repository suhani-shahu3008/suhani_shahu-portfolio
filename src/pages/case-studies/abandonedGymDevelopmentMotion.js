/* Motion for 3D & environmental development. Everything is tied to the normal scroll; nothing is pinned.
     data-floor    the 32 machines come forward and turn to face the reader, row by row (see turnIn)
     data-wide     wide: opens to the edges | hands: a slow push towards the handprints
     data-open     a picture opens from its side
     data-steps    the line under a row of modelling stages runs from the first stage to the last
     data-axo      the building opens into its layers, each name lights up with its layer
     data-compare  the second state runs in to the middle as the picture arrives; from there the visitor drags it (first drag ends the scroll motion)
     data-light    the four layers of light come on in turn */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const OPEN = 'inset(0% 0% 0% 0%)'
const FROM = { up: 'inset(34% 0% 0% 0%)', left: 'inset(0% 0% 0% 34%)', right: 'inset(0% 34% 0% 0%)' }

/* Row by row the machines come forward out of the dark and turn to face the reader, one after another from left to right.
   It runs at its own calm pace: the scroll only says when a row begins, so it is never too fast and never stops half way. Below the screen a row is made ready to play again. */
function turnIn(group, phone) {
  const foot = (el) => el.offsetTop + el.offsetHeight, rows = []
  ;[...group.children].sort((a, b) => foot(a) - foot(b)).forEach((el, i, list) => { if (!i || foot(el) - foot(list[i - 1]) > group.offsetWidth * 0.03) rows.push([]); rows.at(-1).push(el) })
  rows.forEach((row) => {
    row.sort((a, b) => a.offsetLeft - b.offsetLeft)
    const one = 1.5, gap = phone ? 0.12 : 0.085, all = one + gap * (row.length - 1), run = { s: 0 }, top = () => Math.min(...row.map((el) => el.offsetTop))
    const show = () => row.forEach((el, i) => {
      const s = (run.s - i * gap) / one, t = s > 0.999 ? 1 : Math.max(0, s), left = (1 - t) ** 3
      el.style.transform = t === 1 ? '' : `perspective(1000px) translate3d(0, ${left * 26}px, ${left * -240}px) rotateY(${left * -62}deg)`
      el.style.opacity = t === 1 ? '' : Math.min(1, t * 2.4)
    })
    show()
    const play = gsap.to(run, { s: all, duration: all, ease: 'none', onUpdate: show, paused: true })
    ScrollTrigger.create({ trigger: group, start: () => `top+=${top()} 97%`, onEnter: () => play.play() })
    ScrollTrigger.create({ trigger: group, start: () => `top+=${top()} 103%`, onLeaveBack: () => { play.pause(0); show() } })
  })
  return () => [...group.children].forEach((el) => { el.style.transform = ''; el.style.opacity = '' })
}

export function initDevelopmentMotion(root) {
  if (!root) return undefined
  const all = (s, el = root) => [...el.querySelectorAll(s)]
  const mm = gsap.matchMedia(root)
  mm.add({ wide: '(min-width: 701px)', phone: '(max-width: 700px)' }, ({ conditions: { phone } }) => {
    let off
    const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true } })
    all('[data-rise]').forEach((el) => gsap.from(el, { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 97%', once: true } }))
    all('.is-now').forEach((el) => gsap.fromTo(el, { '--on': 0 }, { '--on': 1, duration: 1.1, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 97%', once: true } }))
    all('figure:not(.ag-dv__light) figcaption').forEach((c) => gsap.fromTo(c, { clipPath: 'inset(0% 100% -20% 0%)' }, { clipPath: 'inset(0% 0% -20% 0%)', duration: 0.8, ease: 'power2.out', clearProps: 'clipPath', scrollTrigger: { trigger: c, start: 'top 98%', once: true } }))

    all('[data-floor] .ag-dv__all').forEach((g) => { off = turnIn(g, phone) })

    all('[data-wide]').forEach((f) => {
      const pic = f.querySelector('.ag-dv__pic'), img = f.querySelector('img'), kind = f.dataset.wide
      scrub(pic, 'top bottom', 'top 58%').fromTo(pic, { clipPath: phone ? 'inset(0% 5% 0% 5%)' : 'inset(0% 13% 0% 13%)' }, { clipPath: OPEN }, 0)
      if (kind === 'hands') scrub(pic, 'top bottom', 'bottom top').fromTo(img, { scale: 1, transformOrigin: '56% 40%' }, { scale: 1.34 }, 0)
      else scrub(pic, 'top bottom', 'top 38%').fromTo(img, { scale: 1.14 }, { scale: 1 }, 0)
    })

    all('[data-open]').forEach((f) => {
      const pic = f.querySelector('.ag-dv__pic')
      scrub(f, 'top bottom', 'top 66%').fromTo(pic, { clipPath: FROM[f.dataset.open] }, { clipPath: OPEN }, 0).fromTo(pic.querySelector('img'), { scale: 1.16 }, { scale: 1 }, 0)
    })

    /* one line under a row of stages, drawn from the first to the last */
    all('[data-steps]').forEach((g) => { const c = all('figcaption', g); if (phone && !g.classList.contains('is-joined')) c.forEach((e) => scrub(e, 'top 96%', 'top 78%').fromTo(e, { '--on': 0 }, { '--on': 1 }, 0)); else { const run = { p: 0 }, show = () => c.forEach((e, i) => e.style.setProperty('--on', Math.min(1, Math.max(0, run.p * c.length - i)).toFixed(3))); show(); scrub(c[0], 'top 96%', 'top 64%').to(run, { p: 1, onUpdate: show }, 0) } })

    all('[data-compare]').forEach((p) => {
      const range = p.querySelector('input')
      const run = scrub(p, phone ? 'top 97%' : 'top 94%', phone ? 'top 66%' : 'top 48%').fromTo(p, { '--x': '92%' }, { '--x': '50%', onUpdate: () => { range.value = parseFloat(p.style.getPropertyValue('--x')) } }, 0)
      range.addEventListener('input', () => { run.scrollTrigger?.kill(); run.kill() }, { once: true })
    })

    all('[data-axo]').forEach((a) => {
      const house = a.querySelector('.ag-dv__house'), tl = scrub(a, 'top 94%', phone ? 'top 38%' : 'top 28%')
      tl.fromTo(house, { yPercent: -24 }, { yPercent: 0, ease: 'sine.inOut' }, 0) /* closed, the building stands higher; it opens upwards and downwards */
      all('img', house).forEach((i) => tl.fromTo(i, { yPercent: +i.dataset.to }, { yPercent: 0, ease: 'sine.inOut' }, 0))
      if (!phone) all('[data-part]', a).forEach((p, i) => tl.fromTo(p, { opacity: 0.42 }, { opacity: 1, duration: 0.24 }, 0.16 + i * 0.13))
    })

    all('[data-light]').forEach((l) => {
      const [, ...on] = all('img', l), [one, ...rest] = all('li', l), tl = scrub(l.querySelector('.ag-dv__pic'), 'top 90%', phone ? 'top 46%' : 'top 36%')
      gsap.set(one, { '--on': 1 })
      on.forEach((i, k) => tl.fromTo(i, { opacity: 0 }, { opacity: 1, duration: 0.22 }, 0.12 + k * 0.29).fromTo(rest[k], { '--on': 0, color: 'rgba(243,236,224,.62)' }, { '--on': 1, color: 'rgba(243,236,224,1)', duration: 0.22 }, 0.12 + k * 0.29))
    })
    return () => off?.()
  })

  /* the clip: fetched when it is near, plays without sound while it is on screen, dips to dark before it starts again */
  const v = root.querySelector('[data-clip]')
  const time = () => v.classList.toggle('is-out', v.duration - v.currentTime < 0.65), again = () => { v.currentTime = 0; v.play().catch(() => {}) }
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.25 })
  v.addEventListener('timeupdate', time); v.addEventListener('ended', again); seen.observe(v)
  return () => { seen.disconnect(); v.pause(); v.removeEventListener('timeupdate', time); v.removeEventListener('ended', again); mm.revert() }
}
