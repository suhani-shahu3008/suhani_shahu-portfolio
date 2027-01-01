/* Motion for The Anomaly Observatory case study.
   Natural vertical scroll only. No pins, no sticky, no inner scrolling, no slideshows.
   Motion for each section is added only when that section is approved.
   initAnomalyMotion(root) returns a cleanup (route change, StrictMode). */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { initOverviewMotion } from './anomalyOverviewMotion'
import { initResearchMotion } from './anomalyResearchMotion'
import { initFlowMotion } from './anomalyFlowMotion'
import { initSpatialMotion } from './anomalySpatialMotion'
import { initIdentityMotion } from './anomalyIdentityMotion'
import { initLanguageMotion } from './anomalyLanguageMotion'
import { initVRMotion, initWebsiteMotion, initGalleryMotion, initReflectionMotion, initNextMotion } from './anomalyShowcaseMotion'

gsap.registerPlugin(ScrollTrigger, CustomEase)
CustomEase.create('aoReveal', '.16,1,.3,1')

export function initAnomalyMotion(root) {
  if (!root) return () => {}
  const $ = (s, el = root) => el.querySelector(s)
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches
  const bar = document.querySelector('.ao-progress span')

  if (REDUCE) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }


  const ctx = gsap.context(() => {
    if (bar) gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

    /* ---------- 01 hero: the lotus turns into place inside its ring, the title rises, the corners settle in;
       on scroll the ring keeps a slow quarter-turn and the text eases away ---------- */
    const heroImg = $('.ao-hero__img')
    gsap.timeline({ defaults: { ease: 'aoReveal' } })
      .fromTo(heroImg, { scale: 1.3, rotation: -8, filter: 'brightness(.3)' }, { scale: 1, rotation: 0, filter: 'brightness(1)', duration: 2.1, clearProps: 'filter' }, 0)
      .from('.ao-hero__line > span', { yPercent: 110, duration: 0.9, stagger: 0.08 }, 0.15)
      .from('[data-hero]', { y: 14, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.4)
    gsap.to(heroImg, { rotation: 3, scale: 1.16, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.ao-hero', start: 'top top', end: 'bottom top', scrub: 0.4 } })
    gsap.to('.ao-hero [data-hero]', { opacity: 0, y: -24, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.ao-hero', start: '20% top', end: '80% top', scrub: 0.4 } })
    /* 02 overview */
    initOverviewMotion(root)
    /* 03 research */
    initResearchMotion(root)
    /* 04 experience flow */
    initFlowMotion(root)
    /* 05 spatial navigation flow */
    initSpatialMotion(root)
    /* 06 brand identity */
    initIdentityMotion(root)
    /* 07 design language */
    initLanguageMotion(root)
    /* 08 VR experience, 09 website, 10 gallery, 11 reflections, 12 next project */
    initVRMotion(root)
    initWebsiteMotion(root)
    initGalleryMotion(root)
    initReflectionMotion(root)
    initNextMotion(root)
  }, root)

  /* every picture has its size in the markup, so a picture that arrives moves nothing; changes of height are measured in scrollReady.js */
  const t = setTimeout(() => ScrollTrigger.refresh(true), 400)

  return () => {
    clearTimeout(t)
    ctx.revert()
  }
}
