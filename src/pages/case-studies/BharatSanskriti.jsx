import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import BharatSanskritiHero from './BharatSanskritiHero'
import BharatSanskritiOverview from './BharatSanskritiOverview'
import BharatSanskritiIdentity from './BharatSanskritiIdentity'
import BharatSanskritiWebsite from './BharatSanskritiWebsite'
import { BharatSanskritiLive, BharatSanskritiNext } from './BharatSanskritiClosing'
import './bharatSanskriti.css'

/* The Bharat Sanskriti case study, in six sections: 01 Hero, 02 Project overview, 03 Brand identity, 04 Website, 05 Live website, 06 Next project.
   Dark from the hero to the end, near-black and the brand's dark brown, with ivory text and gold; only typography and mockups in 03 stand on the brand's ivory and beige.
   Project name and main headings in Cormorant Garamond, the heading font of the brand's website; everything else in Avenir. */
export default function BharatSanskriti() {
  const line = useRef(null)
  useLayoutEffect(() => {
    document.documentElement.classList.add('bs-on')
    return () => document.documentElement.classList.remove('bs-on')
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
      <div className="bs-progress" aria-hidden="true"><span ref={line} /></div>
      <div className="bs">
        <BharatSanskritiHero />
        <BharatSanskritiOverview />
        <BharatSanskritiIdentity />
        <BharatSanskritiWebsite />
        <BharatSanskritiLive />
        <BharatSanskritiNext />
      </div>
      <SiteFooter />
    </>
  )
}
