import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import AbandonedGymHero from './AbandonedGymHero'
import AbandonedGymOverview from './AbandonedGymOverview'
import AbandonedGymResearch from './AbandonedGymResearch'
import AbandonedGymDevelopment from './AbandonedGymDevelopment'
import AbandonedGymWalkthrough from './AbandonedGymWalkthrough'
import AbandonedGymShowcase from './AbandonedGymShowcase'
import AbandonedGymReflection from './AbandonedGymReflection'
import AbandonedGymNext from './AbandonedGymNext'
import './abandonedGym.css'

/* The Abandoned Gym: After the Flood case study, built one section at a time. Avenir only.
   Only approved sections are rendered. So far: 01 Hero, 02 Project overview & concept,
   03 Research & spatial planning, 04 3D & environmental development,
   05 VR walkthrough, 06 Final visual showcase, 07 Reflections & credits, 08 Next project. */
export default function AbandonedGym() {
  const line = useRef(null)
  useLayoutEffect(() => {
    document.documentElement.classList.add('ag-on')
    return () => document.documentElement.classList.remove('ag-on')
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [])
  /* the thin line at the very top: how far the page has been read, as on the Observatory page */
  useEffect(() => {
    const el = line.current, duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.3
    const read = () => { const max = document.documentElement.scrollHeight - innerHeight; gsap.to(el, { scaleX: max > 0 ? Math.min(1, scrollY / max) : 0, duration, ease: 'power2.out', overwrite: true }) }
    read(); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read)
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read); gsap.killTweensOf(el) }
  }, [])

  return (
    <>
      <SiteNav />
      <div className="ag-progress" aria-hidden="true"><span ref={line} /></div>
      <div className="ag">
        <AbandonedGymHero />
        <AbandonedGymOverview />
        <AbandonedGymResearch />
        <AbandonedGymDevelopment />
        <AbandonedGymWalkthrough />
        <AbandonedGymShowcase />
        <AbandonedGymReflection />
        <AbandonedGymNext />
      </div>
      <SiteFooter />
    </>
  )
}
