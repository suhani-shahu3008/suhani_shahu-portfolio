import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import AnomalyObservatory from './case-studies/AnomalyObservatory'
import AbandonedGym from './case-studies/AbandonedGym'
import BharatSanskriti from './case-studies/BharatSanskriti'
import GloitelConsulting from './case-studies/GloitelConsulting'
import SpeedlineCouriers from './case-studies/SpeedlineCouriers'
import { fetchAhead, keepMeasured } from './case-studies/scrollReady'

// Case studies that have their own page. The rest show the stub until they are built.
const PAGES = {
  'the-anomaly-observatory': AnomalyObservatory,
  'the-abandoned-gym-after-the-flood': AbandonedGym,
  'bharat-sanskriti-website': BharatSanskriti,
  'gloitel-consulting-website-redesign': GloitelConsulting,
  'speedline-couriers-logistics-dashboard': SpeedlineCouriers,
}

export default function CaseStudy() {
  const { slug } = useParams()
  const Page = PAGES[slug]

  useEffect(() => {
    const undo = [keepMeasured(), fetchAhead()]
    return () => undo.forEach((stop) => stop())
  }, [slug])

  if (Page) return <Page key={slug} />

  return (
    <>
      <SiteNav />
      <div className="page-footer-anchor">
        <section className="page-stub">
          <p className="page-stub__eyebrow">CASE STUDY</p>
          <h1 className="page-stub__title">Coming Soon</h1>
        </section>
      </div>
      <SiteFooter />
    </>
  )
}
