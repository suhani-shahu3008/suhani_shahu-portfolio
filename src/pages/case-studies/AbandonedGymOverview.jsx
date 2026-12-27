import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { flood } from './abandonedGymFlood'
import { initOverviewMotion } from './abandonedGymOverviewMotion'
import './abandonedGymOverview.css'

gsap.registerPlugin(ScrollTrigger)

/* 02 · Project overview & concept
     A  project overview: a doorway in the page opens onto the flooded gym
     B  why the abandoned gym: from the mall to the gym, and what the flood does to it
     C  concept & storyline: one sentence, finished by the pictures; then the light and the plants
     D  original gym / after the flood (approved, keep as it is): the same room, the water comes up. It closes the section, and 03 starts from "this scene"
   Wording from the project PDF and Figma page. All pictures are her own still renders. */
const img = (n) => `/case-studies/the-abandoned-gym/img/${n}.webp`
/* project type, experience and software are already in the hero */
const FACTS = [
  ['Reference location', 'PB Fitness Studio, Wardhaman Nagar, Nagpur'],
  ['Equipment', '32 machines, modelled individually in Blender'],
  ['Academic project', 'B.Des UI/UX, semester 7, 2026'],
]
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData

/* a picture that opens from a mask; `open` is the side it opens from */
const Shot = ({ name, alt, open, className = '', children }) => (
  <figure className={`ag-shot ${className}`} data-open={open}>
    <div className="ag-shot__in"><img src={img(name)} alt={alt} loading="lazy" decoding="async" /></div>
    {children && <figcaption className="ag-ov__m">{children}</figcaption>}
  </figure>
)

export default function AbandonedGymOverview() {
  const root = useRef(null), scene = useRef(null), canvas = useRef(null), old = useRef(null)
  const [still] = useState(isStill)

  /* D · the flood */
  useLayoutEffect(() => {
    if (still) return undefined /* the two renders stand side by side instead, see the css */
    const s = { uL: 0.1 }
    let alive = true, stop = null
    const ctx = gsap.context(() => {
      const level = () => scene.current?.style.setProperty('--level', s.uL.toFixed(4)) /* the plain version, when there is no WebGL */
      level()
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.ag-flood', start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
        .to(s, { uL: 1, duration: 0.78, ease: 'sine.inOut', onUpdate: level }, 0.06)
        .fromTo('.ag-flood__after', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.42)
        .to({}, { duration: 0.16 }, 0.84)
    }, root.current)
    /* the renders are fetched only when the reader is close to them */
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      flood(canvas.current, old.current, img('gym-before'), img('gym-after'), s, () => alive).then((off) => { if (alive) stop = off; else off?.() }).catch(() => {})
    }, { rootMargin: '120% 0px' })
    near.observe(scene.current)
    return () => { alive = false; near.disconnect(); ctx.revert(); stop?.() }
  }, [still])

  /* A, B and C */
  useLayoutEffect(() => (still ? undefined : initOverviewMotion(root.current)), [still])

  return (
    <section className={`ag-ov${still ? ' is-still' : ''}`} id="ag-overview" aria-labelledby="ag-ov-h" ref={root}>
      {/* ============ A · project overview ============ */}
      <div className="ag-a">
        <header className="ag-a__top ag-row">
          <h2 className="ag-ov__k ag-a__k" id="ag-ov-h"><span>02</span>Project overview &amp; concept</h2>
          <h3 className="ag-ov__h ag-a__h" data-rise="">The project takes a familiar fitness space and transforms it into an <em>abandoned setting.</em></h3>
          <p className="ag-ov__p ag-a__p" data-rise="">The Abandoned Gym: After the Flood is a 3D recreation of an indoor gym, built as a virtual scene that can be explored through a VR walkthrough.</p>
        </header>
        <div className="ag-a__win" data-win="">
          <div className="ag-a__frame"><img src={img('low-angle')} alt="The flooded gym from low on the floor: rusted machines in the foreground, sunlight falling through the glass roof and hanging vines" decoding="async" /></div>
          <div className="ag-a__cap ag-row">
            <p className="ag-ov__m ag-a__left">A devastating flood has left behind standing water, damaged equipment, broken interiors and <em>traces of its former life.</em></p>
            <dl className="ag-a__facts">{FACTS.map(([k, v]) => <div key={k}><dt className="ag-ov__k">{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>

      {/* ============ B · why the abandoned gym ============ */}
      <div className="ag-d ag-row" data-why="">
        <h3 className="ag-ov__h ag-d__h" data-rise="">Why the <em>abandoned gym?</em></h3>
        <div className="ag-d__side ag-d__mall">
          <p className="ag-ov__k">Original concept</p>
          <h4>An abandoned <s>mall</s></h4>
          <p className="ag-ov__p">Cracked tiles, broken ceilings, flickering lights and non-functional escalators. Due to restricted access, it could not be documented as planned.</p>
        </div>
        <div className="ag-d__side ag-d__gym">
          <p className="ag-ov__k">Finalised concept</p>
          <h4>An abandoned <em>gym</em></h4>
          <p className="ag-ov__p">I returned to my initial interest in a gym and, after discussing the direction with my faculty, developed it into an abandoned horror setting.</p>
        </div>
        <div className="ag-d__end">
          <p className="ag-ov__k">Creative direction</p>
          <p className="ag-d__line"><span><em>Flooding</em> became the central element of the story,</span> <span>shaping the final concept</span> <span>into a cinematic horror setting.</span></p>
        </div>
      </div>

      {/* ============ C · concept & storyline ============ */}
      <div className="ag-b ag-row">
        <div className="ag-b__head">
          <p className="ag-ov__k">Concept &amp; storyline</p>
          <p className="ag-ov__p" data-rise="">The story of a once-active gym that was abandoned after a devastating flood.</p>
          <h3 className="ag-ov__h" data-rise="">Years of neglect <em>left behind</em></h3>
        </div>
        <Shot name="rust" open="up" className="ag-b__rust" alt="A Smith machine covered in rust, standing in dark water">rusted equipment</Shot>
        <Shot name="ceiling" open="right" className="ag-b__walls" alt="Broken ceiling panels, cracks and water stains above a concrete pillar covered in creepers">damaged ceiling</Shot>
        <Shot name="water" open="down" className="ag-b__water" alt="Machines and vines reflected in still amber water across the gym floor">standing water</Shot>
        <Shot name="debris" open="left" className="ag-b__debris" alt="The gym from above, its floor covered in broken tiles, paper and fallen equipment">scattered debris</Shot>
      </div>
      <div className="ag-light ag-row" data-light="">
        <Shot name="sunlight" open="right" className="ag-light__sun" alt="Sunlight falling through the roof and hanging vines onto the flooded aisle between the machines" />
        <p className="ag-ov__m ag-light__t"><span>As sunlight filters through broken windows</span> <span>and vegetation slowly spreads through the space,</span> <span>the gym becomes <em>a silent, eerie reminder</em> of what was once a lively fitness environment.</span></p>
        <Shot name="creepers" open="up" className="ag-light__vines" alt="Creepers climbing a concrete pillar in the sunlight" />
      </div>

      {/* ============ D · original gym / after the flood ============ */}
      <div className="ag-flood">
        <div className="ag-flood__stage" ref={scene}>
          <div className="ag-flood__pic">
            <img ref={old} className="ag-flood__old" src={img('gym-before')} width="2560" height="1440" loading="lazy" decoding="async" alt="The original gym: bright, clean and full of equipment under a glass roof" />
            <img className="ag-flood__new" src={img('gym-after')} width="2560" height="1440" loading="lazy" decoding="async" alt="The same gym after the flood: dark, with standing water, rust, debris and hanging vines" />
            <canvas ref={canvas} aria-hidden="true" />
          </div>
          <div className="ag-flood__text">
            <p className="ag-flood__before"><span className="ag-ov__k">Original gym</span> What was once a space filled with movement and energy</p>
            <p className="ag-flood__after"><span className="ag-ov__k">After the flood</span> is now quiet, deteriorating and slowly being reclaimed by nature.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
