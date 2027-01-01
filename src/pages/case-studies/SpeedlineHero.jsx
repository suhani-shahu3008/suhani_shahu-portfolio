import { useLayoutEffect, useRef } from 'react'
import { assemble } from './speedlineHeroMotion'

/* 01 · Hero. The cover picture of the case study: the dashboard on the monitor, its dark mode on the tablet. The room is taken down to the dark of the page; both screens keep their own colours.
   Set like the other case studies: the name at the top left, what it is and the introduction at the bottom left, the details in a row along the bottom.
   When the page opens the screens are off. The monitor comes on and the dashboard assembles on it from its own parts, laid into the perspective of the picture (speedlineHeroMotion.js). What is left at the end is the picture itself. */
const DIR = '/case-studies/speedline-couriers/img/hero/'
const FACTS = [
  ['Project', 'Academic team project'],
  ['Designed for', 'Route planners'],
  ['Disciplines', 'UI/UX, branding, design system'],
  ['Tools', 'Figma, Illustrator, Photoshop'],
  ['Timeline', 'Almost four months'],
]

/* the parts on the flat screen of the monitor, 1920 × 1080: x, y, width, height, corner, the edge it comes from */
const CARDS = [
  ['nav', 28, 132, 132, 652, 66, 'left'],
  ['mode', 28, 858, 132, 196, 66, 'left'],
  ['hello', 45, 18, 341, 88, 0, 'top'],
  ['bell', 1380, 37, 67, 59, 34, 'top'],
  ['profile', 1483, 23, 410, 87, 24, 'top'],
  ['k1', 185, 131, 411, 143, 26, 'right'],
  ['k2', 617, 131, 411, 143, 26, 'right'],
  ['k3', 1050, 131, 411, 143, 26, 'right'],
  ['k4', 1484, 131, 410, 143, 26, 'right'],
  ['trends', 185, 297, 449, 344, 26, 'bottom'],
  ['fleet', 659, 297, 369, 344, 26, 'bottom'],
  ['map', 1050, 297, 844, 344, 26, 'right'],
  ['delay', 185, 667, 446, 387, 26, 'bottom'],
  ['zones', 656, 667, 562, 387, 26, 'bottom'],
  ['deliveries', 1244, 667, 650, 387, 26, 'right'],
]
/* what runs in once its card stands: figure on its baseline, or the piece of the chart */
const VALUES = { k1: [209, 224], k2: [644.5, 224], k3: [1077, 224], k4: [1510, 224] }
const CHARTS = { trends: [[262, 436, 308, 100]], fleet: [[722, 383, 243, 212]], delay: [[271, 778, 275, 240]], map: [[1124, 515, 734, 84]], zones: [[808, 828, 42, 176], [878, 890, 42, 114], [949, 768, 42, 236], [1019, 915, 42, 89], [1088, 856, 42, 148]] }
const at = (x, y, w, h, X = 0, Y = 0) => ({ left: x - X, top: y - Y, width: w, height: h, backgroundPosition: `${-x}px ${-y}px` })

export default function SpeedlineHero() {
  const root = useRef(null)
  useLayoutEffect(() => assemble(root.current), [])

  return (
    <section className="sl-hero" id="sl-hero" ref={root}>
      <div className="sl-cover">
        <img className="sl-cover__picture" src={`${DIR}cover-3000.webp`} srcSet={`${DIR}cover-1800.webp 1800w, ${DIR}cover-3000.webp 3000w`} sizes="(max-width: 1099px) 110vw, 73vw" width="3000" height="2000" fetchPriority="high" alt="The SpeedLine dashboard on a desktop monitor, with its dark mode on a tablet beside it" />
        <div className="sl-flat" aria-hidden="true">
          <img className="sl-flat__empty" src={`${DIR}screen-empty.webp`} alt="" />
          {CARDS.map(([id, x, y, w, h, r, from]) => (
            <div className={`sl-card sl-card--${id}`} key={id} data-part={id} data-from={from} style={{ ...at(x, y, w, h), borderRadius: r }}>
              {CHARTS[id]?.map((c) => <div className={`sl-run${id === 'zones' ? ' sl-run--bar' : ''}`} key={c[0]} style={{ ...at(...c, x, y), ...(id === 'zones' && { backgroundImage: 'none' }) }}>{id === 'zones' && <i style={{ backgroundPosition: `${-c[0]}px ${-c[1]}px` }} />}</div>)}
              {VALUES[id] && <svg className="sl-value" viewBox={`${x} ${y} ${w} ${h}`}><g transform={`translate(${VALUES[id].join(' ')})`} /></svg>}
            </div>
          ))}
        </div>
        <img className="sl-cover__tablet" src={`${DIR}tablet.webp`} width="220" height="270" aria-hidden="true" alt="" />
        <i className="sl-cover__off" /><i className="sl-cover__dusk" />
      </div>
      <h1><span>SpeedLine</span> <span>Couriers</span></h1>
      <div className="sl-hero__intro">
        <p className="sl-hero__what">Logistics Dashboard</p>
        <p className="sl-hero__line">A fleet monitoring and delivery performance dashboard for route planners, with its own brand identity, a&nbsp;Figma design system and a&nbsp;coded component library.</p>
      </div>
      <dl className="sl-hero__facts">
        {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
