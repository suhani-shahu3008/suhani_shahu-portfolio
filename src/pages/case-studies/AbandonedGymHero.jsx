import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { room } from './abandonedGymRoom'

/* 01 · Hero, "On the water" (approved 02 A). Every fact is from her case study file and the site's own text on this project. */
const PIC = '/case-studies/the-abandoned-gym/img/hero.webp'
const MASK = '/case-studies/the-abandoned-gym/img/hero-mask.webp'
const FACTS = [
  ['Project', '3D spatial scene'],
  ['Disciplines', 'Environment design, 3D modelling, spatial design'],
  ['Tools', 'Blender, Kiri Engine, Figma'],
  ['Experience', 'VR walkthrough for Meta Quest'],
]

/* a tired tube: a few short dips, never more than three in a second, then steady again */
const dip = (s, k, low = 0.25) => gsap.timeline()
  .to(s, { [k]: low, duration: 0.05 }).to(s, { [k]: 0.86, duration: 0.07 }).to(s, { [k]: low + 0.12, duration: 0.06 }, '+=.30').to(s, { [k]: 0.94, duration: 0.09 })
/* a lamp that gives out for a moment and warms up again */
const fade = (s, k, low = 0.12) => gsap.timeline()
  .to(s, { [k]: 0.55, duration: 0.06 }).to(s, { [k]: 0.9, duration: 0.10 }).to(s, { [k]: low, duration: 0.10 }, '+=.34').to(s, { [k]: low + 0.06, duration: 0.7 }).to(s, { [k]: 1, duration: 1.1, ease: 'power2.out' })

export default function AbandonedGymHero() {
  const root = useRef(null), canvas = useRef(null), image = useRef(null)

  useLayoutEffect(() => {
    const el = root.current, quiet = matchMedia('(prefers-reduced-motion: reduce)').matches
    const s = { uA: 1, uB: 1, uUp: quiet ? 1 : 0, uDay: 0.35, uSway: 0, uWet: 1.15 }
    let alive = true, stop = null, opening = null
    const ctx = gsap.context(() => {
      if (quiet) return
      /* the room starts in the dark, the amber lamp catches, then the light and the words come up */
      el.classList.add('is-dark')
      opening = gsap.timeline({ paused: true })
        .set(s, { uA: 0 }, 0).to(s, { uA: 0.75, duration: 0.07 }, 0.35).to(s, { uA: 0.2, duration: 0.09 }, 0.47).to(s, { uA: 1, duration: 0.5 }, 0.95)
        .to(s, { uUp: 1, duration: 2.0, ease: 'power2.inOut' }, 0.7)
        .from('.ag-hero__title, .ag-hero__sub, .ag-hero__line', { autoAlpha: 0, y: 14, duration: 1.0, ease: 'power3.out', stagger: 0.16 }, 1.15)
        .from('.ag-hero__facts > div', { autoAlpha: 0, duration: 0.9, ease: 'power2.out', stagger: 0.09 }, 1.75)
        .add(gsap.timeline({ repeat: -1, repeatDelay: 8 }).add(dip(s, 'uA')), 4.5)
        .add(gsap.timeline({ repeat: -1, repeatDelay: 11 }).add(fade(s, 'uB')), 8)
    }, el)
    const begin = () => { if (alive) { el.classList.remove('is-dark'); opening?.play() } }
    room(canvas.current, image.current, PIC, MASK, s, !quiet, () => alive)
      .then((off) => { if (alive) { stop = off; begin() } else off?.() })
      .catch(begin) /* no WebGL: the still picture brightens on its own and the words follow */
    return () => { alive = false; ctx.revert(); stop?.(); el.classList.remove('is-dark') }
  }, [])

  return (
    <section className="ag-hero" id="ag-hero" ref={root}>
      <div className="ag-hero__pic">
        <img ref={image} src={PIC} width="3200" height="1800" fetchPriority="high" alt="The flooded gym floor from low down, with light and vines reflected in the water" />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="ag-hero__shade" />
      <div className="ag-hero__name">
        <h1 className="ag-hero__title"><span>The Abandoned</span> <span>Gym</span></h1>
        <p className="ag-hero__sub">After the Flood</p>
      </div>
      <p className="ag-hero__line"><span>A once-active gym,</span> <span>abandoned after a devastating flood.</span></p>
      <dl className="ag-hero__facts">
        {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
