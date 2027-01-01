import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGloitelFace } from './gloitelFace'

/* 01 · Hero. Set like the other case studies: the name at the top left, what it is under it, the details along the bottom. 
   Blue light and figure are the Gloitel website's own first screen, in its own framing: forehead, face, jaw, neck and shoulders, on the right. The neck has more dots than there, and the nose is closed: its nostrils were solid white lumps.
   The dots turn from the side to the visitor (gloitelFace.js) and afterwards give way to the pointer. Every fact is from the site's own text on this project. */
gsap.registerPlugin(ScrollTrigger)
const DIR = '/case-studies/gloitel-consulting/'
const FACTS = [
  ['Disciplines', 'UI/UX, product and interaction design'],
  ['Scope', 'The whole website, redesigned on a bigger scale'],
  ['Design system', 'Reusable components and their variants'],
  ['Website', <a key="site" href="https://www.gloitel.com/" target="_blank" rel="noreferrer">gloitel.com</a>],
]

export default function GloitelHero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = root.current, q = gsap.utils.selector(el), face = q('.gc-hero__face')[0], light = q('.gc-hero__light')
    let alive = true, words = null
    const wait = (ms) => new Promise((ok) => setTimeout(ok, ms))
    const ctx = gsap.context(() => {
      gsap.set(face, { opacity: 0 })
      gsap.from(light, { opacity: 0, scale: 1.08, transformOrigin: '78% 0%', duration: 1.8, ease: 'sine.out' })
      words = gsap.timeline({ paused: true })
        .from(q('.gc-hero__title span'), { yPercent: 42, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09 }, 0)
        .from(q('.gc-hero__what, .gc-hero__line, .gc-hero__facts > div'), { autoAlpha: 0, y: 10, duration: 0.65, ease: 'power2.out', stagger: 0.05 }, 0.2)
      /* leaving: the light lags, light and face go dark (the face never slides over the details), the name sinks a little and fades, as on the other pages */
      const scroll = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true }
      gsap.to(q('.gc-hero__scene'), { y: () => el.offsetHeight * 0.1, ease: 'none', scrollTrigger: { ...scroll } })
      gsap.to(q('.gc-hero__title'), { y: () => el.offsetHeight * 0.14, ease: 'none', scrollTrigger: { ...scroll } })
      gsap.fromTo(q('.gc-hero__title'), { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: '10% top', end: '32% top', scrub: 0.5 } })
      gsap.fromTo(q('.gc-hero__scene, .gc-hero__figure'), { opacity: 1 }, { opacity: 0.1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: '34% top', end: '92% top', scrub: 0.5 } })
    }, el)
    /* the head is already turning while it comes up. Without a canvas the finished picture comes up on its own */
    const dots = initGloitelFace(el, face, face.querySelector('img'))
    const up = Promise.race([dots.ready, wait(4000).then(() => false)]).then((ok) => {
      if (alive) ctx.add(() => { gsap.to(face, { opacity: 1, duration: 1.2, ease: 'sine.inOut' }); if (ok) dots.form() })
    })
    Promise.race([up, wait(700)]).then(() => wait(120)).then(() => { if (alive) words.play() })
    return () => { alive = false; dots.end(); ctx.revert() }
  }, [])

  return (
    <section className="gc-hero" id="gc-hero" ref={root}>
      <div className="gc-hero__scene">
        <img className="gc-hero__light" src={`${DIR}img/hero-light.webp`} srcSet={`${DIR}img/hero-light-1440.webp 1440w, ${DIR}img/hero-light.webp 2880w`} sizes="(orientation: portrait) 178vh, max(150vw, 267vh)" width="2880" height="1620" alt="" />
      </div>
      <div className="gc-hero__shade" />
      <h1 className="gc-hero__title"><span>Gloitel</span> <span>Consulting</span></h1>
      <div className="gc-hero__figure">
        <div className="gc-hero__face">
          <img src={`${DIR}img/hero-face.webp`} width="1920" height="1080" fetchPriority="high" alt="A head and shoulders made of thousands of blue points of light, from the first screen of the Gloitel website" />
        </div>
      </div>
      <div className="gc-hero__intro">
        <p className="gc-hero__what">Website Redesign</p>
        <p className="gc-hero__line">The same brand, now with consistent layouts, a clear hierarchy and one grid on every page.</p>
      </div>
      <dl className="gc-hero__facts">
        {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
