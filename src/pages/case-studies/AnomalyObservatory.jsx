import { useEffect, useRef } from 'react'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { initAnomalyMotion } from './anomalyMotion'
import { img } from './anomalyData'
import './anomaly.css'
import AnomalyOverview from './AnomalyOverview' /* after anomaly.css so Section 02 rules sit later in the cascade */
import AnomalyResearch from './AnomalyResearch'
import AnomalyFlow from './AnomalyFlow'
import AnomalySpatial from './AnomalySpatial'
import AnomalyIdentity from './AnomalyIdentity'
import AnomalyLanguage from './AnomalyLanguage'
import AnomalyVR from './AnomalyVR'
import AnomalyWebsite from './AnomalyWebsite'
import AnomalyGallery from './AnomalyGallery'
import AnomalyReflection from './AnomalyReflection'
import AnomalyNext from './AnomalyNext'

/* The Anomaly Observatory case study, rebuilt one section at a time.
   Order: 01 Hero · 02 Overview & Concept · 03 Research & Discovery · 04 Experience Flow · 05 Spatial Navigation Flow ·
   06 Brand Identity · 07 Design Language · 08 VR Experience · 09 Website · 10 Final Showcase · 11 Reflections & Credits · 12 Next Project.
   Only approved sections are rendered. Content lives in anomalyData.js, reusable parts in anomalyParts.jsx. */

export default function AnomalyObservatory() {
  const rootRef = useRef(null)
  useEffect(() => {
    if (!document.getElementById('ao-fonts')) {
      const l = document.createElement('link')
      l.id = 'ao-fonts'; l.rel = 'stylesheet'
      l.href = 'https://fonts.googleapis.com/css2?family=Michroma&display=swap'
      document.head.appendChild(l)
    }
    const html = document.documentElement
    html.classList.add('ao-on')
    let cleanup = () => {}, alive = true
    ;(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { if (alive) cleanup = initAnomalyMotion(rootRef.current) })
    return () => { alive = false; cleanup(); html.classList.remove('ao-on') }
  }, [])

  return (
    <>
      <SiteNav />
      <div className="ao-progress" aria-hidden="true"><span /></div>
      <div className="ao" ref={rootRef}>
        {/* ================= 01 · CINEMATIC HERO · "Four corners" (approved direction 12) ================= */}
        <section className="ao-hero" id="ao-hero">
          <div className="ao-hero__stage">
            <img className="ao-hero__img" src={img('render-aerial-wide-3960')} srcSet={[2640, 3960, 5280].map((w) => `${img(`render-aerial-wide-${w}`)} ${w}w`).join(', ')} sizes="(max-width: 900px) 330vw, 277vh" width="5280" height="1600" alt="The lotus-shaped Observatory seen from above, inside its orbital ring" fetchPriority="high" />
          </div>

          <div className="ao-hero__tl" data-hero="">
            <p className="ao-label">Case study · VR experience + website</p>
            <h1 className="ao-hero__title" aria-label="The Anomaly Observatory">
              <span className="ao-hero__line"><span>The Anomaly</span></span>
              <span className="ao-hero__line"><span>Observatory</span></span>
            </h1>
          </div>

          <p className="ao-hero__tag" data-hero=""><span>Uncovering Mysteries</span> <span>Beyond the Surface.</span></p>

          <div className="ao-hero__base" data-hero="">
            <dl className="ao-hero__facts">
              <div><dt className="ao-label">Project</dt><dd>UEDP-5 · User experience design project</dd></div>
              <div><dt className="ao-label">Role</dt><dd>Research, UX, spatial &amp; 3D design</dd></div>
              <div><dt className="ao-label">Tools</dt><dd>Blender · Figma · Oculus Quest</dd></div>
              <div><dt className="ao-label">Outcome</dt><dd>VR experience + supporting website</dd></div>
            </dl>
          </div>
        </section>

        {/* ================= 02 · PROJECT OVERVIEW & CONCEPT ================= */}
        <AnomalyOverview />

        {/* ================= 03 · RESEARCH & DISCOVERY ================= */}
        <AnomalyResearch />

        {/* ================= 04 · EXPERIENCE FLOW: what the visitor does ================= */}
        <AnomalyFlow />

        {/* ================= 05 · SPATIAL NAVIGATION FLOW: where the visitor moves ================= */}
        <AnomalySpatial />

        {/* ================= 06 · BRAND IDENTITY ================= */}
        <AnomalyIdentity />

        {/* ================= 07 · DESIGN LANGUAGE ================= */}
        <AnomalyLanguage />

        {/* ================= 08 · VR EXPERIENCE & INTERACTION ================= */}
        <AnomalyVR />

        {/* ================= 09 · WEBSITE DESIGN & SHOWCASE ================= */}
        <AnomalyWebsite />

        {/* ================= 10 · FINAL VISUAL SHOWCASE ================= */}
        <AnomalyGallery />

        {/* ================= 11 · REFLECTIONS & CREDITS ================= */}
        <AnomalyReflection />

        {/* ================= 12 · NEXT PROJECT ================= */}
        <AnomalyNext />
      </div>
      <SiteFooter />
    </>
  )
}
