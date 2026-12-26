import { img } from './anomalyData'
import './anomalySystem.css'
import './anomalyLanguage.css'

/* SECTION 07 · Design Language. The identity of Section 06 as the built Observatory: form, material, light.
   Every picture is an original 4K render of the project. Material facts come from the final Blender file, the rest from PDF p29. */

/* side, x%, y% on the full 16:9 render, then x%, y% for the square phone crop, title, line */
const HALL = [
  ['l', 40, 11, 40, 11, 'Glass dome', 'Translucent, right over the core'],
  ['l', 22, 50.5, 24.6, 34, 'Light lines', 'Set into the dark pilasters'],
  ['l', 31, 86, 34, 86, 'Platform', 'Two tiers with a lit pink edge'],
  ['r', 83.4, 24, 31, 44, 'Curved vaults', 'Midnight Navy panels between steel ribs'],
  ['r', 71.6, 48, 71.6, 48, 'Orbital rings', 'Banded metal circling the orb'],
  ['r', 57, 63, 54, 63, 'Fractured orb', 'The focal point of the hall'],
]
const PLAN = [
  [84, 31, 'Petals', 'Five curved, layered shells. Each one opens into the hub.'],
  [54, 50, 'Core', 'The orb and its rings sit at the centre of the hub.'],
  [54.5, 84, 'Passage', 'One walkway leads in from the entrance.'],
]
const FORMS = [
  ['lg-orb', 1800, 1411, 'Orb and orbital rings', 'The black shell is cracked open, with light coming from inside.'],
  ['lg-plinth', 1800, 1458, 'Exhibit platforms', 'A round plinth, a sign and a console.'],
  ['lg-rim', 1600, 1073, 'Routes back to the core', 'The view from a wing towards the centre.'],
]
/* the first one is shown large. Name, what the surface does, and where it is in the Observatory */
const MATERIALS = [
  ['glass', 1400, 1125, 'Glass / Translucent', 'Lets a pale light through. The outer frame shows behind it.', 'In the dome over the core'],
  ['stone', 960, 549, 'Rock / Stone', 'Dark slabs with steel lines set between them.', 'On the hub floor'],
  ['metal', 960, 549, 'Metal / Brushed', 'Cool Steel with a fine, visible grain.', 'On arches, frames and posts'],
  ['matte', 960, 549, 'Concrete / Matte', 'Rough panels that take light without shine.', 'On the entrance passage walls'],
  ['led', 960, 549, 'Light / LED', 'Thin glowing lines in pink and white.', 'On platforms, rings and pilasters'],
]

const LIGHT = [
  ['Ambient', 'Subtle pink and violet light picks out edges and details.'],
  ['Pathways', 'Lit lines on the floor guide people through the Observatory.'],
  ['Contrast', 'Dark walls keep the depth, so the core is the brightest thing in view.'],
]

function Notes({ items }) {
  return (
    <ol className="ao-la-notes" data-notes="">
      {items.map(([s, x, y, , , t, d]) => (
        <li key={t} className={`is-${s}`} style={{ '--x': x, '--y': y }}>
          <i aria-hidden="true" />
          <div><h4>{t}</h4><p>{d}</p></div>
        </li>
      ))}
    </ol>
  )
}
const Dots = ({ items }) => items.map(([, x, y, mx, my, t], i) => <b key={t} className="ao-la-dot" aria-hidden="true" style={{ '--x': x, '--y': y, '--mx': mx, '--my': my }}>{i + 1}</b>)

export default function AnomalyLanguage() {
  return (
    <section className="ao-sx ao-la" id="ao-language" aria-labelledby="ao-la-h">
      {/* ============ the hall, annotated ============ */}
      <div className="ao-la-top">
        <div className="ao-sx-g"><p className="ao-sx-lb"><span>07</span> Design Language</p></div>
        <div className="ao-sx-g ao-la-top__tx">
          <h2 className="ao-sx-h1" id="ao-la-h">The same identity, built as a place you can walk into.</h2>
          <p className="ao-sx-p">Form, material, light and interface, all modelled for the Observatory in Blender.</p>
        </div>
      </div>
      <div className="ao-la-scene" data-hall5="">
        <div className="ao-la-scene__p" data-scene-pic=""><img src={img('lg-hall')} width="2880" height="1620" alt="Inside the main hall: a cracked black orb with pink light, metal rings around it, under a round glass dome" loading="lazy" decoding="async" /><Dots items={HALL} /></div>
        <Notes items={HALL} />
      </div>

      {/* ============ architecture ============ */}
      <div className="ao-sx-g ao-sx-hd"><h3 className="ao-sx-h2">A lotus of five petals around one core</h3></div>
      <div className="ao-sx-g ao-la-plan" data-plan="">
        <div className="ao-la-plan__p">
          <img src={img('lg-plan-open')} width="1600" height="1600" alt="Plan of the Observatory with the roof off: five petal-shaped wings around a round hub" loading="lazy" decoding="async" />
          <img src={img('lg-plan-closed')} width="1600" height="1600" alt="" loading="lazy" decoding="async" data-roof="" />
        </div>
        <ol className="ao-la-plan__n">{PLAN.map(([x, y, t, d]) => <li key={t} style={{ '--x': x, '--y': y }}><i aria-hidden="true" /><h4>{t}</h4><p>{d}</p></li>)}</ol>
      </div>
      <div className="ao-la-forms" data-forms="">
        {FORMS.map(([p, w, h, t, d]) => <figure key={p}><div><img src={img(p)} width={w} height={h} alt="" loading="lazy" decoding="async" /></div><figcaption><b>{t}</b><span>{d}</span></figcaption></figure>)}
      </div>

      {/* ============ materials ============ */}
      <div className="ao-sx-g ao-sx-hd"><h3 className="ao-sx-h2">Five finishes</h3><p className="ao-sx-p">Matte, glossy and reflective surfaces sit side by side to give the dark rooms depth.</p></div>
      <div className="ao-la-mat" data-mat="">
        {MATERIALS.map(([k, w, h, t, d, at]) => <figure key={k} className={`is-${k}`}><div><img src={img(`lg-m-${k}`)} width={w} height={h} alt="" loading="lazy" decoding="async" /></div><figcaption><b>{t}</b><span>{d}</span><small>{at}</small></figcaption></figure>)}
      </div>

      {/* ============ light ============ */}
      <div className="ao-la-light" data-light="">
        <div className="ao-la-light__p"><img src={img('lg-corridor')} width="2880" height="1620" alt="" loading="lazy" decoding="async" /><img src={img('lg-corridor')} width="2880" height="1620" data-lit="" alt="The dark entrance passage, with white light lines on the floor leading to the pink core" loading="lazy" decoding="async" /></div>
        <h3 className="ao-sx-h2">Light shows the way in</h3>
        <dl>{LIGHT.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
      </div>
    </section>
  )
}
