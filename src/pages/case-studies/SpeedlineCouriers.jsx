import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import './speedline.css'
import SpeedlineHero from './SpeedlineHero'
import SpeedlineOverview from './SpeedlineOverview'
import SpeedlineResearch from './SpeedlineResearch'
import SpeedlineBrand from './SpeedlineBrand'
import SpeedlineSystem from './SpeedlineSystem'
import SpeedlineLibrary from './SpeedlineLibrary'
import SpeedlineDashboard from './SpeedlineDashboard'
import { SpeedlineNext, SpeedlineReflection } from './SpeedlineClosing'

/* The SpeedLine Couriers case study. 01 Hero, 02 Project overview & concept, 03 Research & discovery, 04 Brand & visual identity, 05 Design system (Figma only), 06 Coded component library (Storybook only), 07 Dashboard design, 08 Reflection & credits, 09 Next project.
   Dark from the first section to the last, with the blue of the brand; the dashboard keeps its own light and dark designs. All type in Avenir. */
export default function SpeedlineCouriers() {
  const line = useRef(null)
  useLayoutEffect(() => {
    document.documentElement.classList.add('sl-on')
    return () => document.documentElement.classList.remove('sl-on')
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
      <div className="sl-progress" aria-hidden="true"><span ref={line} /></div>
      <div className="sl">
        <SpeedlineHero />
        <SpeedlineOverview />
        <SpeedlineResearch />
        <SpeedlineBrand />
        <SpeedlineSystem />
        <SpeedlineLibrary />
        <SpeedlineDashboard />
        <SpeedlineReflection />
        <SpeedlineNext />
      </div>
      <SiteFooter />
    </>
  )
}
