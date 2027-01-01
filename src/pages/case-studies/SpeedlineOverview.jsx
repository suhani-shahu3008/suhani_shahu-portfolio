import { useEffect, useRef } from 'react'
import { initSpeedlineOverview } from './speedlineOverviewMotion'
import './speedlineOverview.css'

/* 02 Project overview & concept, built on the logic of the Anomaly Observatory's overview: one statement, one wide picture that carries the idea, then the concept with its own pictures.
   What ties it together is a route. It starts under the statement, stops at the three problems written in the project's problem statement, goes behind the laptop and comes out on the Live Fleet Overview of the dashboard, where it runs along the route drawn there to its red pin.
   Pictures, all from her Figma file: the laptop of its Project overview (500:17035), the SpeedLine truck (348:7, also 500:17070) and the photograph of its Problem statement (500:11646).
   Wording: R 500:17022 (overview, brief), 500:11641 (problem statement), 500:16578 (empathy map), 500:17753 (screens), 500:22038 (the route planner). */
const IMG = '/case-studies/speedline-couriers/img/overview'
const set = (name, widths) => widths.map((w) => `${IMG}/${name}-${w}.webp ${w}w`).join(', ')

const STOPS = [
  ['track vehicles', 'Their location was not visible in real time.'],
  ['check shipment status', 'Updates and data entry were largely manual.'],
  ['explain late deliveries', 'The reasons for delays were hard to identify quickly.'],
]
const DETAILS = [
  ['For', 'Route planners and managers.'],
  ['Why it was needed', 'Without real-time visibility, decisions came late and customer satisfaction dropped.'],
  ['Scope', 'A team project of almost four months, from research and brand identity to the design system and dashboard.'],
]
const CONCEPT = [
  ['Built on the three problems', 'The fleet map shows vehicles, the shipments screen shows status, and two charts show why and where delays happen.'],
  ['Led by the brand', 'The hexagon mark and SpeedLine blue guide the navigation, links and main actions.'],
  ['One layout, light and dark', 'Dark mode keeps the same structure and is meant for long hours and low light.'],
]

export default function SpeedlineOverview() {
  const root = useRef(null)
  useEffect(() => initSpeedlineOverview(root.current), [])

  return (
    <section className="sl-ov" id="sl-overview" aria-labelledby="sl-ov-h" ref={root}>
      <p className="sl-label sl-ov__label"><span>02</span> Project overview &amp; concept</p>
      <div className="sl-ov__top">
        <h2 id="sl-ov-h">SpeedLine Couriers delivers across 250+&nbsp;cities, with <em>no one place</em> to see it&nbsp;all.</h2>
        <p>SpeedLine Couriers is the logistics company in our project brief. Our team set out to design one dashboard to monitor its fleet, track shipments in real time and analyse delivery performance.</p>
      </div>

      <div className="sl-way">
        <div className="sl-way__stops">
          <p className="sl-key" id="sl-way-k">Delivery managers struggled to</p>
          <ol aria-labelledby="sl-way-k">
            {STOPS.map(([title, text]) => (
              <li key={title} className="sl-stop"><i aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>

        <figure className="sl-scene">
          <img src={`${IMG}/dashboard-1800.webp`} srcSet={set('dashboard', [1000, 1800, 2880, 4096])} sizes="(max-width: 900px) 165vw, 100vw" width="4096" height="2731" loading="lazy" decoding="async" alt="The SpeedLine dashboard on a laptop in a dark room, with key numbers, charts, upcoming deliveries and a live fleet map whose blue route ends at a red pin" />
          <div className="sl-scene__dusk" aria-hidden="true" />
          <div className="sl-scene__shade" aria-hidden="true" />
        </figure>

        <svg className="sl-way__line" aria-hidden="true" focusable="false"><path className="is-plan" /><path className="is-road" /><path className="is-map" /><g><circle r="9" /><circle r="4" /></g></svg>

        <div className="sl-way__idea">
          <div>
            <p className="sl-key">Fleet monitoring and delivery performance dashboard</p>
            <h3>One dashboard that brings vehicles, shipments and routes together <em>in real time</em>.</h3>
          </div>
          <dl>{DETAILS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>

      <div className="sl-concept">
        <div className="sl-concept__title">
          <p className="sl-key">Design concept</p>
          <h3>Everything was designed around the <em>route planner</em>.</h3>
        </div>
        <figure className="sl-concept__truck">
          <img src={`${IMG}/truck-1800.webp`} srcSet={set('truck', [1000, 1800, 2600])} sizes="(max-width: 600px) 110vw, 62vw" width="4000" height="3200" loading="lazy" decoding="async" alt="A SpeedLine Couriers delivery truck in the brand blue, with the hexagon mark and the line Smart Logistics. Faster Deliveries. on its side" />
        </figure>
        <figure className="sl-concept__world">
          <img src={`${IMG}/network-1200.webp`} srcSet={set('network', [700, 1200])} sizes="(max-width: 600px) 110vw, 46vw" width="1200" height="1500" loading="lazy" decoding="async" alt="A cargo plane, a container ship and a truck on a coastal road at sunset" />
        </figure>
        <ol className="sl-concept__list">
          {CONCEPT.map(([title, text]) => <li key={title}><i aria-hidden="true" /><h4>{title}</h4><p>{text}</p></li>)}
        </ol>
      </div>
    </section>
  )
}
