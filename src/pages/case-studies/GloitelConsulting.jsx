import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import GloitelHero from './GloitelHero'
import GloitelOverview from './GloitelOverview'
import GloitelDesign from './GloitelDesign'
import GloitelInteractions from './GloitelInteractions'
import { GloitelLive, GloitelNext } from './GloitelClosing'
import './gloitel.css'

/* The Gloitel Consulting case study. 01 Hero, 02 Project overview, 03 UI/UX design, 04 Micro interactions and animations, 05 Live website, 06 Next project.
   Black with the blue light of the brand's own website, all type in Avenir. */
export default function GloitelConsulting() {
  const line = useRef(null)
  useLayoutEffect(() => {
    document.documentElement.classList.add('gc-on')
    return () => document.documentElement.classList.remove('gc-on')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [])
  /* the thin line at the very top: how far the page has been read, as on the other case studies */
  useEffect(() => {
    const el = line.current, duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.3
    const read = () => { const max = document.documentElement.scrollHeight - innerHeight; gsap.to(el, { scaleX: max > 0 ? Math.min(1, scrollY / max) : 0, duration, ease: 'power2.out', overwrite: true }) }
    read(); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read)
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read); gsap.killTweensOf(el) }
  }, [])

  return (
    <>
      <SiteNav />
      <div className="gc-progress" aria-hidden="true"><span ref={line} /></div>
      <div className="gc">
        <GloitelHero />
        <GloitelOverview />
        <GloitelDesign />
        <GloitelInteractions />
        <GloitelLive />
        <GloitelNext />
      </div>
      <SiteFooter />
    </>
  )
}
