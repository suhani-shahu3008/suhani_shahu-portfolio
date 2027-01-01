import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { DIGITS, LENS } from './speedlineHeroData'

/* The dashboard assembles on the monitor: the screen comes on, each part travels along one axis only, like a parcel on a belt, and stops in its place. Once it stands its data runs in: figures count up once, lines and route draw, rings close, bars rise. Last the tablet comes on.
   The moving parts lie on a flat copy of the screen, put into the perspective of the picture. At the end that copy goes and the picture itself is left; without motion (reduced motion, no script) there is only the picture. */
gsap.registerPlugin(CustomEase)
const START = { nav: 0.35, mode: 0.48, hello: 0.4, bell: 0.58, profile: 0.64, k1: 0.5, k2: 0.59, k3: 0.68, k4: 0.77, trends: 0.84, fleet: 0.95, map: 0.98, delay: 1.14, zones: 1.25, deliveries: 1.26 }
const TRAVEL = 1.15, STANDS = 0.78 // after this much of the way a part has all but stopped
const VALUE = { k1: [1247, 0, ''], k2: [94.2, 1, '%'], k3: [73, 0, ''], k4: [68, 0, '%'] }

/* a figure in the digits of the dashboard's own type; the flat screen is a little wider than the design */
function write(g, text) {
  let x = 0
  g.replaceChildren(...[...text].map((c) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    p.setAttribute('d', DIGITS[c][1]); p.setAttribute('transform', `scale(1.11 1) translate(${x.toFixed(2)} 0)`)
    x += DIGITS[c][0]
    return p
  }))
}

export function assemble(el) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ease = CustomEase.create('suhani', '.2,.7,.1,1'), q = gsap.utils.selector(el), cover = q('.sl-cover')[0], flat = q('.sl-flat')[0]
  let alive = true

  /* the flat screen in its place in the picture, at any size of it */
  const lay = () => {
    const s = cover.offsetWidth / 3000, [a, b, c, d, e, f, g, h] = LENS
    flat.style.transform = `matrix3d(${[a * s, d * s, 0, g, b * s, e * s, 0, h, 0, 0, 1, 0, c * s, f * s, 0, 1].join()})`
  }
  const size = new ResizeObserver(lay)
  const end = () => { size.disconnect(); cover.classList.remove('is-on') }
  cover.classList.add('is-on'); lay(); size.observe(cover)

  let tl
  const ctx = gsap.context(() => {
    /* the words come in as on the other case studies */
    gsap.timeline()
      .from(q('h1 span'), { yPercent: 42, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09 }, 0)
      .from(q('.sl-hero__what, .sl-hero__line, .sl-hero__facts > div'), { autoAlpha: 0, y: 10, duration: 0.65, ease: 'power2.out', stagger: 0.05 }, 0.2)

    tl = gsap.timeline({ paused: true, onComplete: end })
      .from(q('.sl-flat__empty'), { opacity: 0, duration: 0.5, ease: 'power2.out' }, 0)
      .fromTo(q('.sl-cover__dusk'), { opacity: 0.55 }, { opacity: 0, duration: 1.5, ease: 'power2.inOut' }, 0)
      .fromTo(q('.sl-cover__off'), { opacity: 1 }, { opacity: 0, duration: 0.7, ease: 'power2.out' }, 2)
    for (const part of q('.sl-card')) {
      const id = part.dataset.part, mine = gsap.utils.selector(part), { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = part
      const from = START[id], data = from + TRAVEL * STANDS
      tl.from(part, { ...{ left: { x: -x - w - 20 }, top: { y: -y - h - 20 }, right: { x: 1940 - x }, bottom: { y: 1100 - y } }[part.dataset.from], duration: TRAVEL, ease }, from)

      if (VALUE[id]) {
        const g = mine('.sl-value g')[0], [to, places, unit] = VALUE[id], n = { v: 0 }, show = () => write(g, n.v.toFixed(places) + unit)
        show(); tl.to(n, { v: to, duration: 1.2, ease: 'power2.out', onUpdate: show }, data)
      }
      if (id === 'trends' || id === 'map') tl.fromTo(mine('.sl-run'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power2.inOut' }, data)
      if (id === 'fleet' || id === 'delay') {
        const ring = mine('.sl-run')[0], n = { v: 0 }, turn = () => { ring.style.maskImage = `conic-gradient(#000 ${n.v}deg, transparent ${n.v}deg)` }
        turn(); tl.to(n, { v: 360, duration: 1.15, ease: 'power2.inOut', onUpdate: turn }, data)
      }
      if (id === 'zones') tl.from(mine('.sl-run i'), { yPercent: 102, duration: 0.8, ease, stagger: 0.07 }, data)
    }
  }, el)

  /* the screen comes on once its pictures are there */
  const load = (src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}) }
  const dir = q('.sl-flat__empty')[0].src.replace(/[^/]+$/, '')
  const ready = Promise.all([...[...cover.querySelectorAll('img')].map((i) => i.decode().catch(() => {})), load(`${dir}screen.webp`), load(`${dir}screen-blank.webp`)])
  Promise.race([ready, new Promise((ok) => setTimeout(ok, 2500))]).then(() => new Promise((ok) => setTimeout(ok, 60))).then(() => { if (alive) tl.timeScale(1.25).play() })
  return () => { alive = false; tl.kill(); ctx.revert(); end() }
}
