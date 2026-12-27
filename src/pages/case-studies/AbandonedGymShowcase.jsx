import { useLayoutEffect, useRef } from 'react'
import Button from '../../components/Button'
import { initShowcaseMotion } from './abandonedGymClosingMotion'
import './abandonedGymClosing.css'

/* 06 · Final visual showcase: one original render (Final_Render_21_Wide_Low_Water) across the whole page, closed the way the Observatory's showcase closes:
   heading, caption and button in the dark left third, the rusted rack on the right third line. */
const pic = '/case-studies/the-abandoned-gym/img/end/final'
const BEHANCE = 'https://www.behance.net/gallery/259164855/The-Abandoned-Gym-After-the-floods'
export const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" width="12" height="12" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

export default function AbandonedGymShowcase() {
  const root = useRef(null)
  useLayoutEffect(() => initShowcaseMotion(root.current), [])
  return (
    <section className="ag-cl ag-fin" id="ag-showcase" aria-labelledby="ag-fin-h" ref={root}>
      <header className="ag-cl__head ag-row">
        <h2 className="ag-ov__k ag-cl__k" id="ag-fin-h"><span>06</span>Final visual showcase</h2>
      </header>
      <div className="ag-fin__end">
        <figure><img src={`${pic}-1600.webp`} srcSet={`${pic}-1000.webp 1000w, ${pic}-1600.webp 1600w, ${pic}.webp 2560w`} sizes="(max-width: 760px) 178vw, 100vw" width="2560" height="1440" loading="lazy" decoding="async" alt="The flooded gym from the water line: rusted machines on the right under the glass sunroof, creepers hanging down, and the tall windows in shadow on the left" /></figure>
        <div className="ag-fin__say">
          <h3>Explore the <span>Full Project</span></h3>
          <p className="ag-ov__p">View the full case study on Behance</p>
          <div><Button as="a" href={BEHANCE} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg" iconTrailing={<Arrow />}>View on Behance</Button></div>
        </div>
      </div>
    </section>
  )
}
