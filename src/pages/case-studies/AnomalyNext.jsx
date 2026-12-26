import Button from '../../components/Button'
import { NEXT, img } from './anomalyData'
import { ArrowIcon } from './anomalyParts'
import './anomalySystem.css'
import './anomalyNext.css'

/* SECTION 12 · Next Project, the end of the case study: the section from this page's earlier version (labs/anomaly-backup-2026-12-21), brought back at Suhani's request.
   One picture across the page with the words on it, the whole picture a link that lights up under the pointer. The button stands at the right margin, level with the last line of text.
   Picture: the same render as on that project's card, exported from its 5K original (Hero_Angle2_Skylight_Axis). */

const TO = `/case-studies/${NEXT.slug}`

export default function AnomalyNext() {
  return (
    <section className="ao-sx ao-next" id="ao-next" aria-labelledby="ao-next-h">
      <a className="ao-next__card" href={TO}>
        <img className="ao-next__img" src={img('nx-gym-1920')} srcSet={[960, 1920, 3840].map((w) => `${img(`nx-gym-${w}`)} ${w}w`).join(', ')} sizes="(max-width: 767px) 160vw, 100vw" alt="" width="1920" height="1080" loading="lazy" decoding="async" />
        <div className="ao-next__copy">
          <p className="ao-label">Next Project</p>
          <h2 className="ao-next__t" id="ao-next-h">{NEXT.title}</h2>
          <p className="ao-body">{NEXT.desc}</p>
        </div>
      </a>
      <div className="ao-next__actions">
        <Button as="a" href={TO} variant="primary" size="lg" iconTrailing={<ArrowIcon />}>Explore Project</Button>
      </div>
    </section>
  )
}
