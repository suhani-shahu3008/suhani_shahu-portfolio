import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/* 01 · Hero. The project's own render of the avenue that leads to the temple, at sunset. The temple and the tallest tower are a
   second, cut-out copy of the same picture and the sky is a third, so the clouds can drift behind them. Project details: her own wording. */
gsap.registerPlugin(ScrollTrigger)
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const FONT = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&display=swap'
const UPRIGHT = '(orientation: portrait)'
const FACTS = [
  ['Project', 'Marketing Website Concept'],
  ['Role', 'UI/UX & Website Design'],
  ['Deliverables', 'Brand Identity, UI/UX Design & Website Development'],
  ['Website', <a key="site" href="https://bharatsanskrit.com/" target="_blank" rel="noreferrer">bharatsanskrit.com</a>],
]

export default function BharatSanskritiHero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (!document.getElementById('bs-fonts')) {
      const l = document.createElement('link')
      l.id = 'bs-fonts'; l.rel = 'stylesheet'; l.href = FONT
      document.head.appendChild(l)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = root.current, q = gsap.utils.selector(el)
    let alive = true, picture = null, words = null
    const ctx = gsap.context(() => {
      /* the picture comes up softly from the ground, like light rising, and settles; then the name rises into the open sky */
      const rise = { v: 0 }, scene = q('.bs-hero__scene')[0]
      const light = () => { scene.style.setProperty('--rise', rise.v + '%') }
      scene.classList.add('is-rising'); light()
      picture = gsap.timeline({ paused: true })
        .to(rise, { v: 145, duration: 1.7, ease: 'sine.inOut', onUpdate: light, onComplete: () => scene.classList.remove('is-rising') }, 0)
        .from(q('.bs-hero__pic'), { scale: 1.03, duration: 2.6, ease: 'power2.out' }, 0)
      words = gsap.timeline({ paused: true })
        .from(q('.bs-hero__title span'), { yPercent: 42, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09 }, 0)
        .from(q('.bs-hero__what, .bs-hero__line, .bs-hero__facts > div'), { autoAlpha: 0, y: 10, duration: 0.65, ease: 'power2.out', stagger: 0.05 }, 0.2)
      /* the clouds drift very slowly behind the temple, only while the hero is on screen */
      const clouds = gsap.fromTo(q('.bs-hero__sky'), { xPercent: -1.4 }, { xPercent: 1.4, duration: 44, ease: 'sine.inOut', yoyo: true, repeat: -1 }).time(22) /* from the middle, where the sky sits as in the picture */
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (t) => (t.isActive ? clouds.play() : clouds.pause()) })
      /* leaving: the picture lags a little, the name sinks a little and fades, and the picture dims into the page where the overview begins */
      const scroll = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true }
      gsap.to(q('.bs-hero__drift'), { y: () => el.offsetHeight * 0.1, ease: 'none', scrollTrigger: { ...scroll } })
      gsap.to(q('.bs-hero__title'), { y: () => el.offsetHeight * 0.14, ease: 'none', scrollTrigger: { ...scroll } })
      gsap.fromTo(q('.bs-hero__title'), { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: '10% top', end: '32% top', scrub: 0.5 } })
      gsap.fromTo(q('.bs-hero__drift'), { opacity: 1 }, { opacity: 0.12, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: '34% top', end: '92% top', scrub: 0.5 } })
    }, el)
    /* the picture opens as soon as it is loaded; the name follows once its font is there too. Neither waits longer than two seconds */
    const late = new Promise((ok) => setTimeout(ok, 2000))
    const seen = Promise.race([Promise.all([...el.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))), late]).then(() => { if (alive) picture.play() })
    const font = Promise.race([new Promise((ok) => { const l = document.getElementById('bs-fonts'), go = () => document.fonts.load('400 80px "Cormorant Garamond"').then(ok, ok); if (l.sheet) go(); else { l.addEventListener('load', go, { once: true }); l.addEventListener('error', ok, { once: true }) } }), late])
    Promise.all([seen.then(() => new Promise((ok) => setTimeout(ok, 350))), font]).then(() => { if (alive) words.play() })
    return () => { alive = false; ctx.revert(); el.querySelector('.bs-hero__scene').classList.remove('is-rising') }
  }, [])

  return (
    <section className="bs-hero" id="bs-hero" ref={root}>
      <div className="bs-hero__scene">
        <div className="bs-hero__drift">
          <div className="bs-hero__pic">
            <picture>
              <source media={UPRIGHT} srcSet={`${IMG}hero-tall.webp`} width="1500" height="1999" />
              <img src={`${IMG}hero.webp`} srcSet={`${IMG}hero-1536.webp 1536w, ${IMG}hero.webp 3072w`} sizes="max(100vw, 149vh)" width="3072" height="2072" fetchPriority="high" alt="The Bharat Sanskriti temple at the end of a long avenue of fountains and gardens, with the Dubai skyline and the setting sun behind it" />
            </picture>
            <picture>
              <source media={UPRIGHT} srcSet={`${IMG}hero-tall-sky.webp`} width="1595" height="807" />
              <img className="bs-hero__sky" src={`${IMG}hero-sky.webp`} srcSet={`${IMG}hero-sky-1536.webp 1631w, ${IMG}hero-sky.webp 3263w`} sizes="max(107vw, 158vh)" width="3263" height="683" alt="" />
            </picture>
            <picture>
              <source media={UPRIGHT} srcSet={`${IMG}hero-tall-front.webp`} width="1500" height="487" />
              <img className="bs-hero__front" src={`${IMG}hero-front.webp`} srcSet={`${IMG}hero-front-1536.webp 1536w, ${IMG}hero-front.webp 3072w`} sizes="max(100vw, 149vh)" width="3072" height="567" alt="" />
            </picture>
            <h1 className="bs-hero__title"><span>Bharat</span> <span>Sanskriti</span></h1>
          </div>
        </div>
      </div>
      <div className="bs-hero__shade" />
      <div className="bs-hero__base">
        <p className="bs-hero__what">Brand Identity &amp; Website Design</p>
        <p className="bs-hero__line"><span>An introductory website concept for a future civilization</span> <span>in Dubai, rooted in Indian culture and heritage.</span></p>
        <dl className="bs-hero__facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}
