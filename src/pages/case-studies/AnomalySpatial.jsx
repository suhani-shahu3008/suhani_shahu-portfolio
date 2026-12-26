import { Fragment } from 'react'
import { img } from './anomalyData'
import { ROUTE, STAND } from './anomalyRoute'
import './anomalySystem.css'
import './anomalySpatial.css'

/* SECTION 05 · Spatial Navigation Flow. Where the visitor is and how one space opens into the next. Source: UEDP-5 PDF, Spatial Navigation Flow
   (Figma 674:10643): the same eight stops, one original render for each. The arrows on the floors are drawn over the renders (anomalyRoute.js).
   Section 04 names the actions; this section names the places. */

const ROWS = [
  ['a', [
    { p: 'sn-1', n: 1, t: 'Outside', d: 'Arrive at the Observatory and head for its entrance.', alt: 'The Observatory floating in space, seen from the front, with its entrance in the middle' },
    { p: 'lg-corridor', w: 2880, h: 1620, n: 2, t: 'Passage', d: 'Enter through the passage, towards the core.', alt: 'The dark entrance passage with the glowing core at its end' },
    { p: 'sn-3', n: 3, t: 'Central hall', d: 'Arrive at the core. The five exhibits sit in the wings around it.', alt: 'The central hall: a cracked black orb on a round platform, circled by metal rings' },
  ]],
  ['b', [
    { p: 'sn-4', n: 4, t: 'Exhibit 03', d: 'Approach an exhibit and select it. This one is Archaeological Mysteries.', alt: 'Exhibit 03, Archaeological Mysteries: a stepped pyramid on a lit platform with a console beside it' },
    { p: 'sn-5', n: 5, t: 'Console', d: 'Read its information board, play the audio guide or enter the environment.', alt: 'The console of exhibit 03: an information board with a short text, an audio guide button and an Enter Environment button' },
  ]],
  ['c', [
    { p: 'sn-6', n: 6, t: 'Egyptian Pyramid', d: 'Enter the exhibit’s own 3D environment. Black Hole and UFO are the other two built in the prototype.', alt: 'The Egyptian Pyramid environment from above: three pyramids and the Sphinx on dark sand, with flying saucers over them' },
    { p: 'sn-7', n: 7, t: 'Return panel', d: 'Explore the plateau, then select the panel to go back.', alt: 'The pyramids and the Sphinx from the ground under a blue night sky, with a large Return to Observatory panel in front' },
    { p: 'sn-8', n: 8, t: 'Central hall', d: 'Return to the core, with the next exhibit in view.', alt: 'The central hall from above, with the core in the middle and two exhibits in the wings behind it' },
  ]],
]

/* same frame as the render under it: slice crops the drawing exactly like object-fit: cover crops the picture */
const Path = ({ r }) => (
  <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g className="ao-sn-go">{ROUTE[r].map((d) => <path key={d} d={d} />)}</g>
    {r === 4 && <path className="ao-sn-at" d={STAND} data-end="" />}
    {r === 5 && <rect className="ao-sn-at" x="890" y="701" width="623" height="162" data-end="" />}
    {r === 7 && <rect className="ao-sn-at" x="552" y="754" width="817" height="219" data-end="" />}
  </svg>
)

export default function AnomalySpatial() {
  return (
    <section className="ao-sx ao-sn" id="ao-spatial" aria-labelledby="ao-sn-h">
      <div className="ao-sx-g"><p className="ao-sx-lb"><span>05</span> Spatial Navigation Flow</p></div>
      <div className="ao-sx-g ao-sn-top">
        <h2 className="ao-sx-h1" id="ao-sn-h">Into the Observatory, out to another world, and back.</h2>
        <p className="ao-sx-p">The pink arrows show which way the visitor moves through each space.</p>
      </div>
      {ROWS.map(([k, stops]) => (
        <Fragment key={k}>
          <ol className={`ao-sn-row is-${k}`} start={stops[0].n} data-row5="">
            {stops.map(({ p, w = 1920, h = 1080, n, t, d, alt }) => (
              <li key={p}>
                <div className="ao-sn-p"><img src={img(p)} width={w} height={h} alt={alt} loading="lazy" decoding="async" /><Path r={n} /></div>
                <div className="ao-sn-c" data-stop=""><i aria-hidden="true"><u /></i><b>{n}</b><h4>{t}</h4><p>{d}</p></div>
              </li>
            ))}
          </ol>
          {k !== 'c' && <div className="ao-sn-turn" aria-hidden="true"><i /><u /></div>}
        </Fragment>
      ))}
    </section>
  )
}
