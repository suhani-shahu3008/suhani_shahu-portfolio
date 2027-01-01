import { useEffect, useRef } from 'react'
import Button from '../../components/Button'
import { initSpeedlineNext, initSpeedlineReflection } from './speedlineClosingMotion'
import './speedlineClosing.css'

/* 08 Reflection & credits and 09 Next project.
   Reflection: her own "Key learning & reflections" (research file 500:22038), put next to what Sections 05 to 07 show.
   Credits: her own work from research to Storybook, by her word; planned as a team project (500:22038). No other names on the page.
   Pictures: the phone mockup of the same file (500:21164); the render that is the hero of the Observatory page, from its 8K original (labs/speedline-work/closecut.py). */
const IMG = '/case-studies/speedline-couriers/img/closing/'
const NEXT = '/case-studies/the-anomaly-observatory'
const Arrow = () => <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /></svg>

const LESSONS = [
  ['Designing for complex information', <>First the planner’s decisions, then the <em>layout.</em></>, 'I had never worked with master modules such as vehicles, routes, users and shipments. Once I understood why a large system depends on them, the structure became clear: the dashboard gives the overview, and each module holds the full record.'],
  ['Building a consistent design system', <>A decision is reusable once it has <em>a name.</em></>, 'Colours, type, spacing and radius live in the file as variables, and components with their variants are built on top of them. Working this way taught me to answer a question once, in the library, instead of again on every screen.'],
  ['From Figma to implementation', <>The screens became a test of <em>the library.</em></>, 'All 67 library instances on the five screens come from the published file. Auto Layout keeps their spacing and constraints keep their place, so a part behaves the same way wherever it is used. I then built the components in code and published them as a Storybook.'],
  ['Designing across screens and themes', <>Five screens had to read as <em>one product.</em></>, 'Login, Dashboard, Shipments and Vehicle Master each do a different job with the same parts. Dark mode keeps the layout of the light dashboard and changes only its colours. I also designed mobile screens for the key flows.'],
]
/* *word* is the word in blue */
const TAKEAWAYS = [
  ['Learn the *work* before the screen.', 'Warehouse operations, truck loading and the final delivery all shape what a route planner needs to see.'],
  ['Think in *systems* before visuals.', 'Workflows, data structure and real use cases decide what belongs on a screen.'],
  ['Let one *library* hold it together.', 'The same published parts build every dashboard screen, in light and dark.'],
  ['Take *ownership* of the whole.', 'Following one project from research to the final screens gave me confidence in my own decisions.'],
]
const MINE = ['Research, persona and user flow', 'SpeedLine logo and visual identity', 'Sitemap, wireframes and dashboard screens', 'Mobile screens for the key flows', 'Design system in Figma', 'Coded component library in Storybook']
const words = (line) => line.split(' ').map((w, i) => { const t = w.replace(/\*/g, ''); return <span key={i}>{w === t ? t : <em>{t}</em>} </span> })

export function SpeedlineReflection() {
  const root = useRef(null)
  useEffect(() => initSpeedlineReflection(root.current), [])

  return (
    <section className="sl-rf" id="sl-reflection" aria-labelledby="sl-rf-h" ref={root}>
      <p className="sl-label sl-rf__label"><span>08</span> Reflection &amp; credits</p>
      <div className="sl-rf__top">
        <h2 id="sl-rf-h">What I learned <em>along the&nbsp;way.</em></h2>
        <p>Before SpeedLine I knew perhaps 10 to 20% of how logistics works. Almost four months later I understood how a shipment moves from the warehouse to the customer, and what a route planner has to decide on the way. That shaped the dashboard, and the system behind&nbsp;it.</p>
      </div>

      <div className="sl-lr">
        {LESSONS.map(([k, t, x]) => <div key={k} data-rule=""><div><p className="sl-rf__k">{k}</p><h3>{t}</h3></div><p>{x}</p></div>)}
      </div>

      <figure className="sl-ph">
        <div><img src={`${IMG}phones-1600.webp`} srcSet={[900, 1600, 2880, 4096].map((w) => `${IMG}phones-${w}.webp ${w}w`).join(', ')} sizes="(max-width: 900px) 140vw, 100vw" width="4096" height="2731" loading="lazy" decoding="async" alt="Phones side by side with the SpeedLine mobile screens: login, code verification, dashboard, shipment tracking, inbox and a conversation" /></div>
        <figcaption>Mobile screens for the key flows, from login and verification to the dashboard, tracking and inbox.</figcaption>
      </figure>

      <div className="sl-ky">
        <h3>Key takeaways</h3>
        <ul>{TAKEAWAYS.map(([t, x]) => <li key={t} data-rule=""><h4>{words(t)}</h4><p>{x}</p></li>)}</ul>
      </div>

      <div className="sl-cr">
        <h3>Credits</h3>
        <p className="sl-cr__how">SpeedLine was planned as a team project. I designed and completed it on my own, from the research to the coded component&nbsp;library.</p>
        <dl>
          <div data-rule=""><dt>Designed and built by</dt>
            <dd className="is-me"><h4>Suhani Shahu</h4><ul>{MINE.map((m) => <li key={m}>{m}</li>)}</ul></dd></div>
          <div data-rule=""><dt>Tools</dt>
            <dd className="is-wide"><p>Figma, Illustrator, Photoshop and Storybook.</p></dd></div>
          <div data-rule=""><dt>With thanks to</dt>
            <dd className="is-wide"><p>The two logistics professionals who explained how their companies work.</p></dd></div>
        </dl>
      </div>

      <div className="sl-end">
        <p>I started with a subject I barely knew, and finished with a system I can explain <em>part by&nbsp;part.</em></p>
        <i className="sl-rt" aria-hidden="true" />
      </div>
    </section>
  )
}

export function SpeedlineNext() {
  const root = useRef(null)
  useEffect(() => initSpeedlineNext(root.current), [])

  return (
    <section className="sl-nx" id="sl-next" aria-labelledby="sl-nx-h" ref={root}>
      <a className="sl-nx__pic" href={NEXT} tabIndex={-1} aria-label="The Anomaly Observatory">
        <span data-sky=""><img src={`${IMG}observatory-wide-1400.webp`} srcSet={`${IMG}observatory-wide-900.webp 1825w, ${IMG}observatory-wide-1400.webp 2838w, ${IMG}observatory-wide-2200.webp 4460w`} sizes="(max-width: 900px) 211vw, 114vw" width="4460" height="2200" loading="lazy" decoding="async" alt="The lotus-shaped Observatory seen from above, inside its orbital ring" /></span>
      </a>
      <div className="sl-nx__say">
        <p className="sl-nx__k">Project next</p>
        <h2 id="sl-nx-h" aria-label="The Anomaly Observatory"><span><span>The Anomaly</span></span> <span><span>Observatory</span></span></h2>
        <p className="sl-nx__what">An immersive VR observatory exploring unexplained phenomena.</p>
        <p className="sl-nx__p">A three-dimensional exploration experience where visitors discover mysterious anomalies and decide for themselves what is fiction and what is&nbsp;not.</p>
        <Button as="a" href={NEXT} variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Next Project</Button>
      </div>
    </section>
  )
}
