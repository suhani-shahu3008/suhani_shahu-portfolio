import { useLayoutEffect, useRef, useState } from 'react'
import BharatSanskritiFlow from './BharatSanskritiFlow'
import { initOverviewMotion } from './bharatSanskritiOverviewMotion'
import './bharatSanskritiOverview.css'

/* 02 · Project overview and creative direction, composed like the overviews of the Observatory and the Gym:
     A  an arched doorway opens onto the waterfront in the evening, and what the project is stands on the picture
     B  the original brief and, below a gold hairline, the direction taken from it; beside them the homes on the waterfront at sunset
     C  the audience: each picture is what one group comes for, with the words on it
     D  the user flow through the website, a chart like the Observatory's Experience Flow: see BharatSanskritiFlow.jsx
   Everything comes from the project's own files: brief, audience and insights from the Figma page "Presentation",
   the page of the website, its page names, sections, buttons and form fields from "Final Website". No other page of that file is used. */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const PLACE = [
  ['At the centre', 'Shri Venkateshwara Swami Temple'],
  ['Around it', 'Indian Global Village, healing centres and residences'],
  ['Supported by', 'Solar power, water recycling and green mobility'],
]
const AUDIENCE = [
  ['people', 'up', 'Spiritual visitors and devotees', 'An authentic story of the temple and the culture around it', 'Families and visitors walking towards the temple at sunset'],
  ['street', 'right', 'Luxury and cultural travellers', 'What there is to see and experience', 'A couple walking through the Indian Global Village at dusk, past lantern-lit shops, a café and a canal'],
  ['wellness', 'down', 'Wellness seekers', 'Ayurveda, healing and wellness in one place', 'A person meditating on a deck at sunset, facing the Dubai skyline'],
  ['homes', 'left', 'Investors and home buyers', 'The residences, the value of the project and a way to enquire', 'A villa with a terrace and pool in the evening'],
]
export default function BharatSanskritiOverview() {
  const root = useRef(null)
  const [still] = useState(isStill)
  useLayoutEffect(() => (still ? undefined : initOverviewMotion(root.current)), [still])

  return (
    <section className="bs-ov" id="bs-overview" ref={root} aria-labelledby="bs-overview-title">
      {/* ============ A · what the project is ============ */}
      <header className="bo-row bo-top">
        <p className="bo-k bo-top__k"><b>02</b> / Project overview</p>
        <h2 className="bo-h" id="bs-overview-title" data-rise="">Building a Vision for <em>Bharat Sanskriti</em></h2>
        <p className="bo-p" data-rise="">Bharat Sanskriti is a concept for a future civilization in Dubai, rooted in Indian culture and heritage. The marketing website introduces that vision to a global audience.</p>
      </header>
      <div className="bo-win" data-win="">
        <div className="bo-win__frame"><img src={IMG + 'ov-evening.webp'} srcSet={`${IMG}ov-evening-1536.webp 1536w, ${IMG}ov-evening.webp 2560w`} sizes="max(100vw, 126vh)" width="2560" height="1800" alt="A waterfront walk after sunset: people stroll past lanterns towards arches and domes, with the Dubai skyline across the water" decoding="async" /></div>
        <div className="bo-win__cap bo-row">
          <p className="bo-m">One place where spirituality, culture, wellness and luxury living <em>come together.</em></p>
          <dl>{PLACE.map(([k, v]) => <div key={k}><dt className="bo-k">{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>

      {/* ============ B · the original brief, and the direction taken from it ============ */}
      <div className="bo-row bo-brief">
        <div className="bo-brief__from">
          <p className="bo-k" data-rise="">The original brief</p>
          <h3 className="bo-h" data-rise="">A Light Theme, <em>Warm Colours</em></h3>
          <p className="bo-p" data-rise="">The project began as an assignment: a marketing website that introduces Bharat Sanskriti. The brief called for a light theme and a warm colour direction.</p>
        </div>
        <figure className="bo-brief__pic" data-brief=""><img src={IMG + 'ov-living.webp'} width="1200" height="1800" alt="Homes with planted terraces beside a quiet waterfront, the Dubai skyline in the setting sun behind them" loading="lazy" decoding="async" /></figure>
        <div className="bo-brief__mine">
          <h4 className="bo-k">My direction</h4>
          <p className="bo-p">I researched the concept and its audience, then developed the colour palette and visual direction to translate the brief into a cohesive website experience.</p>
        </div>
      </div>

      {/* ============ C · the audience ============ */}
      <div className="bo-row bo-turn bo-who">
        <h3 className="bo-h" data-rise="">One website, <em>four kinds of visitors</em></h3>
        <p className="bo-p" data-rise="">They come for different reasons and expect the same things: a premium, visual website, clear navigation and a story they can trust.</p>
      </div>
      <div className="bo-row bo-tiles">
        {AUDIENCE.map(([id, open, who, need, alt]) => (
          <figure key={id} className={`bo-tile is-${id}`} data-open={open}>
            <div className="bo-tile__in"><img src={`${IMG}ov-${id}.webp`} alt={alt} loading="lazy" decoding="async" /></div>
            <figcaption><b>{who}</b><span>{need}</span></figcaption>
          </figure>
        ))}
      </div>

      {/* ============ D · the user flow through the website ============ */}
      <div className="bo-row bo-turn bo-way">
        <h3 className="bo-h" data-rise="">User flow and <em>site structure</em></h3>
        <i className="bo-way__in" data-in="" aria-hidden="true" />
        <p className="bo-p" data-rise="">All four start on the home page, and the main navigation opens every other page. At the end of each one, visitors move on to another page or send an inquiry.</p>
      </div>
      <BharatSanskritiFlow />
    </section>
  )
}
