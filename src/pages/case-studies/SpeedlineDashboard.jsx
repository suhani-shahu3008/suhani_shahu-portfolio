import { useEffect, useRef, useState } from 'react'
import Button from '../../components/Button'
import './speedlineDashboard.css'
import { initSpeedlineDashboard, wipe } from './speedlineDashboardMotion'
import { BOXES, DECISIONS, FIGMA, GAPS, MAP, PAIRS, PANEL, REGIONS, REUSE, SCREENS } from './speedlineDashboardData'

const IMG = '/case-studies/speedline-couriers/img/dashboard/', LIB = '/case-studies/speedline-couriers/img/system/v-'
const WIDTHS = [1000, 2000, 2700, 3456]
const at = ([x, y, w, h]) => ({ '--x': x, '--y': y, '--w': w, '--h': h })

const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 17.5L17.5 6.5M8 6.5h9.5V16" /></svg>
/* a complete screen of the Figma file, 1728 by 1117 */
const Screen = ({ s, alt, sizes = '(max-width: 900px) 92vw, 93vw' }) => <img src={`${IMG}s-${s}-2000.webp`} srcSet={WIDTHS.map((w) => `${IMG}s-${s}-${w}.webp ${w}w`).join(', ')} sizes={sizes} width="1728" height="1117" loading="lazy" decoding="async" alt={alt} />
/* a detail of a screen, cut from the same export at four times its size */
const Detail = ({ n, w, size, sizes, alt }) => <img src={`${IMG}${n}-${w[w.length - 1]}.webp`} srcSet={w.map((k) => `${IMG}${n}-${k}.webp ${k}w`).join(', ')} sizes={sizes} width={size[0]} height={size[1]} loading="lazy" decoding="async" alt={alt} />
const Head = ({ name, children }) => <header className="sl-dh"><h3>{name}</h3><p>{children}</p></header>
const Options = ({ legend, name, list, value, set, className = '' }) => (
  <fieldset className={`sl-do ${className}`}><legend>{legend}</legend>
    {list.map((t, i) => <label key={t}><input type="radio" name={name} checked={value === i} onChange={() => set(i)} /><span>{t}</span></label>)}
  </fieldset>
)

/* the main dashboard: choose a part, in the row above or on the screen itself, and the rest steps back */
function Explore() {
  const [r, setR] = useState(0)
  return (
    <div className="sl-ex">
      <div className="sl-ex__nav"><Options legend="Look at one part" name="sl-region" list={REGIONS.map((x) => x[0])} value={r} set={setR} /><p aria-live="polite">{REGIONS[r][2]}</p></div>
      <div className="sl-scr" data-screen="">
        <Screen s="light" alt="SpeedLine Dashboard in light mode: side menu, header, four summary cards, charts for trends, fleet and delays, a live map and the upcoming deliveries" />
        <i className={`sl-spot${r ? ' is-on' : ''}`} style={at(REGIONS[r][1])} aria-hidden="true" />
        {REGIONS.slice(1).map(([t, b], i) => <b key={t} className="sl-part" style={at(b)} onClick={() => setR(r === i + 1 ? 0 : i + 1)} aria-hidden="true" />)}
      </div>
    </div>
  )
}

/* light and dark are two screens of the file in the same place; the dark one is drawn over the light one from the left */
function Modes() {
  const box = useRef(null), [m, setM] = useState(1)
  const change = (i) => { setM(i); wipe(box.current, i) }
  return (
    <div className="sl-dm" data-modes="">
      <Options legend="Mode" name="sl-mode" list={['Light', 'Dark']} value={m} set={change} />
      <div className="sl-scr sl-dm__pic" ref={box} data-wipe="">
        <Screen s="light" alt="" />
        <Screen s="dark" alt="The same Dashboard in dark mode: dark grey page, black cards, white text and slightly lighter blue, green, orange and red" />
      </div>
      <dl className="sl-pairs" data-pairs="">{PAIRS.map(([n, a, b]) => <div key={n}><dt>{n}</dt><dd><i style={{ background: a }} /><i style={{ background: b }} /></dd><dd><span>{a}</span><span>{b}</span></dd></div>)}</dl>
    </div>
  )
}

/* one component of the library and every place where it stands on the screens */
function Reuse() {
  const [n, setN] = useState(0), [name, pic, text, where] = REUSE[n], count = Object.keys(where).length
  return (
    <div className="sl-re">
      <div className="sl-re__lib">
        <p className="sl-re__k">In the library</p>
        <div className={`sl-re__pic is-${pic}`} key={pic}><img src={`${LIB}${pic}.webp`} loading="lazy" decoding="async" alt={`${name}, as it is drawn in the design system`} />{pic === 'header' && <img src={`${LIB}${pic}.webp`} loading="lazy" decoding="async" alt="" />}</div>
        <Options legend="Component" name="sl-reuse" list={REUSE.map((x) => x[0])} value={n} set={setN} />
        <p className="sl-re__tx" aria-live="polite"><b>{name}</b>{text}</p>
      </div>
      <div className="sl-re__on">
        <p className="sl-re__k">On the screens <span>{count === 1 ? 'one screen' : `${count} of 4 screens`}</span></p>
        <ul data-map="">{MAP.map(([t, s]) => (
          <li key={s} className={where[s] ? 'is-used' : ''}>
            <div className="sl-scr"><Screen s={s} alt={`${t}${where[s] ? `, with ${name}` : `, without ${name}`}`} sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 34vw" />{(where[s] || []).map((b) => <i key={`${n}-${b}`} style={at(b)} />)}</div>
            <span aria-hidden="true">{t}</span>
          </li>))}</ul>
      </div>
    </div>
  )
}

export default function SpeedlineDashboard() {
  const root = useRef(null)
  useEffect(() => initSpeedlineDashboard(root.current), [])
  return (
    <section className="sl-dd" id="sl-dashboard" ref={root} aria-labelledby="sl-dd-title">
      {/* ---------- the opening: one slice of every screen ---------- */}
      <p className="sl-label sl-dd__label"><span>07</span>Dashboard design</p>
      <div className="sl-dd__top"><h2 id="sl-dd-title">From design foundations <em>to a functional logistics experience.</em></h2>
        <p>The design system became five screens for logistics work. They share one set of components, one type scale and one spacing system, so a route planner finds the same things in the same place.</p></div>
      <ul className="sl-five" data-five="">{SCREENS.map(([t, s], i) => <li key={s}><div><img src={`${IMG}five-${i + 1}-1000.webp`} srcSet={`${IMG}five-${i + 1}-520.webp 520w, ${IMG}five-${i + 1}-1000.webp 1000w`} sizes="(max-width: 600px) 40vw, 19vw" width="330" height="713" alt={`Detail of the ${t} screen`} /></div><span>{t}</span></li>)}</ul>

      {/* ---------- Login ---------- */}
      <div className="sl-d1">
        <Head name="Login">The entry to the system. The illustration takes the left side, the form the right, on one pale blue gradient.</Head>
        <div className="sl-scr" data-screen=""><Screen s="login" sizes="(max-width: 900px) 92vw, 70vw" alt="SpeedLine login screen: a blue logistics illustration with a truck on the left, and a form with PRN number, password and a login button on the right" /></div>
        <dl className="sl-notes"><div><dt>Hierarchy</dt><dd>One heading at 40 pixels, two fields below it and one button.</dd></div><div><dt>Brand</dt><dd>Truck, signs and platforms are in the blue of SpeedLine.</dd></div></dl>
      </div>
      <div className="sl-d1b">
        <figure data-crop=""><div><Detail n="lg-truck" w={[700, 1362]} size={[340.6, 333]} sizes="(max-width: 600px) 92vw, 38vw" alt="The truck of the login illustration on a grey hexagon platform" /></div></figure>
        <figure data-crop=""><div><Detail n="lg-form" w={[900, 1900]} size={[760, 524]} sizes="(max-width: 600px) 92vw, 54vw" alt="The login form: PRN number, password with a link for a forgotten password, and the login button" /></div>
          <figcaption>Both fields are 680 pixels wide and share their left edge with the heading. The button is the only filled blue shape in the form.</figcaption></figure>
      </div>

      {/* ---------- Dashboard ---------- */}
      <div className="sl-d2">
        <Head name="Dashboard">The whole operation on one screen. A route planner sees what is on the way, what is late and what comes next without opening another page.</Head>
        <Explore />
        <div className="sl-d2b">
          <figure data-crop=""><div><Detail n="mn-top" w={[900, 2000]} size={[800, 527]} sizes="(max-width: 600px) 92vw, 54vw" alt="Upper left part of the Dashboard: logo, greeting, side menu, two summary cards and the delivery trends" /></div><figcaption><b>Navigation and first numbers</b>The side menu uses icons only, which leaves the width to the data. A summary card holds a name, a number and its change.</figcaption></figure>
          <figure><div className="sl-solo" data-crop=""><div style={{ '--w': 582 }}><Detail n="cd-next" w={[800, 1700]} size={[582, 399]} sizes="(max-width: 600px) 92vw, 38vw" alt="Upcoming Deliveries: four shipments with customer, city, arrival time and a coloured status tag" /></div></div><figcaption><b>Upcoming deliveries</b>The colour at the end of a row gives the status before the text is read.</figcaption></figure>
          <figure><div className="sl-solo is-two" data-crop="">
            <div style={{ '--w': 400 }}><Detail n="cd-reasons" w={[700, 1400]} size={[400, 399]} sizes="(max-width: 600px) 92vw, 27vw" alt="Delay Reasons, a ring chart with traffic, vehicle issue, weather and other" /></div>
            <div style={{ '--w': 502 }}><Detail n="cd-zones" w={[900, 1800]} size={[502, 399]} sizes="(max-width: 600px) 92vw, 34vw" alt="Top Delayed Zones, a bar chart of five zones" /></div></div><figcaption><b>Delays</b>Two charts for two questions: why a delivery is late, and where.</figcaption></figure>
        </div>
      </div>

      {/* ---------- Dark mode ---------- */}
      <div className="sl-d3">
        <Head name="Dark mode">The same Dashboard with other colours. In the file both screens have 317 layers in the same places; 223 colours take their dark value from the semantic palette.</Head>
        <Modes />
        <p className="sl-d3__end">Blue, green, orange and red move one step lighter on black. The street map keeps its light picture in both modes.</p>
      </div>

      {/* ---------- Shipments ---------- */}
      <div className="sl-d4">
        <div className="sl-scr" data-screen=""><Screen s="ship" sizes="(max-width: 900px) 92vw, 70vw" alt="Shipments screen: a large street map with a red pin on the left, and the details of shipment SHP-1001 on the right" /></div>
        <Head name="Shipments">Place and progress next to each other. The map shows where a delivery is, the panel says how far it is and who brings it.</Head>
        <dl className="sl-notes"><div><dt>Search</dt><dd>In place of the greeting the header shows the page title and a search field for shipments.</dd></div><div><dt>Scroll</dt><dd>The panel goes on below the edge with the route and the timeline of the delivery.</dd></div></dl>
      </div>
      <div className="sl-d4b" data-panel="">
        <div className="sl-d4b__pic" data-crop=""><div><Detail n="sh-panel" w={[800, 1750]} size={[724, 826]} sizes="(max-width: 600px) 92vw, 46vw" alt="The delivery panel: tabs, shipment select, progress bar, driver and vehicle" /></div></div>
        <ol>{PANEL.map(([y, t, x]) => <li key={t} style={{ '--y': y }}><h4>{t}</h4><p>{x}</p></li>)}</ol>
      </div>

      {/* ---------- Vehicle Master ---------- */}
      <div className="sl-d5">
        <Head name="Vehicle Master">The record of the fleet. One row is one vehicle, and every row has the same seven columns.</Head>
        <figure data-crop=""><div><Detail n="fl-strip" w={[1342, 2700, 3456]} size={[1469, 400]} sizes="93vw" alt="Upper part of the vehicle list: status filter, filters, Add Vehicle button, column names and the first two vehicles" /></div></figure>
        <dl className="sl-notes"><div><dt>Filters</dt><dd>Status and filters are outlined, Add Vehicle is filled. The main action is clear before any label is read.</dd></div><div><dt>Columns</dt><dd>Vehicle ID, type, model, capacity, assigned driver, status and actions.</dd></div><div><dt>Actions</dt><dd>View, edit and delete stand in every row. Only delete is red.</dd></div></dl>
        <div className="sl-scr" data-screen=""><Screen s="fleet" alt="Vehicle Master screen: header with search, side menu, and a table of five vehicles with pagination below" /></div>
      </div>

      {/* ---------- decisions ---------- */}
      <div className="sl-dw"><h3>Design decisions</h3><dl data-rows="">{DECISIONS.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></div>

      {/* ---------- how the screens are built ---------- */}
      <div className="sl-dd__top sl-im"><h3>Built from the <em>published library.</em></h3>
        <p>The dashboard was designed with the published Figma Design System library. All 67 components placed on the five screens are instances of it, so colours, type, spacing, variants and states come from one source.</p></div>
      <ol className="sl-wy" data-way="">
        <li><h4>Published Figma Design System Library</h4><p>Uedp-5 Design System, added to the dashboard file.</p><div className="is-name"><b>Status Tag</b><span>Type</span></div></li>
        <li><h4>Reusable Components and Foundations</h4><p>Five types, each with a colour of the palette.</p><div><img src={`${LIB}st.webp`} width="2020" height="130" loading="lazy" decoding="async" alt="Status Tag in its five types" /></div></li>
        <li><h4>Dashboard Screen Implementation</h4><p>The type is chosen where the tag is placed.</p><div><img src={`${IMG}st-row-1000.webp`} width="384" height="82" loading="lazy" decoding="async" alt="A green Status Tag in a row of the vehicle list" /></div></li>
        <li><h4>Consistent Logistics Dashboard Experience</h4><p>One tag on Dashboard, Shipments and Vehicle Master.</p><div className="is-three">{[1, 2, 3].map((i) => <img key={i} src={`${IMG}tg-${i}-360.webp`} width="90" height="92" loading="lazy" decoding="async" alt={['Green tag on the Dashboard', 'Blue tag on Shipments', 'Orange tag on Vehicle Master'][i - 1]} />)}</div></li>
      </ol>
      <Reuse />

      <div className="sl-al">
        <div className="sl-al__tx"><h3>Auto Layout</h3><p>Every screen is a set of Auto Layout frames inside each other: the header above, the side menu and the content next to each other, and rows inside the content.</p>
          <p>The gaps are values of the frame, so spacing and alignment stay the same when a part is changed. In the vehicle list a row fills the width of the table and takes the height of its content.</p>
          <dl><div><dt>Header to content</dt><dd>32</dd></div><div><dt>Between rows</dt><dd>12</dd></div><div><dt>Between cards</dt><dd>16</dd></div></dl></div>
        <div className="sl-al__fig" data-blue="" role="img" aria-label="The frames of the Dashboard without content, with gaps of 32, 12 and 16 pixels between them">
          {BOXES.map(([n, ...b], i) => <span key={i} className="sl-bx" style={at(b)}>{n && <b>{n}</b>}</span>)}
          {GAPS.map(([n, x, y, w, h, d], i) => <i key={i} className={`is-${d}`} style={at([x, y, w, h])}><b>{n}</b></i>)}
        </div>
      </div>

      <div className="sl-co">
        <div className="sl-co__tx"><h3>Constraints</h3><p>Inside Auto Layout the frame places its layers. Where a layer stands freely in its parent, constraints say what it does when the parent changes. Together they keep the structure when content or size is adapted. Not every layer uses the same setting.</p></div>
        <ul data-pins="">
          <li><div className="is-center"><img src={`${IMG}con-bell-320.webp`} width="80" height="80" loading="lazy" decoding="async" alt="Notification icon in the middle of its round button" /></div><h4>Center, center</h4><p>The bell stays in the middle of its button.</p></li>
          <li><div className="is-scale"><img src={`${IMG}con-logo-400.webp`} width="100" height="100" loading="lazy" decoding="async" alt="SpeedLine logo in the header" /></div><h4>Scale</h4><p>The parts of the logo grow together with its frame.</p></li>
          <li><div className="is-left"><img src={`${IMG}con-pin-480.webp`} width="120" height="120" loading="lazy" decoding="async" alt="Red location pin on the map" /></div><h4>Left, top</h4><p>The pin keeps its distance to the left and top edge.</p></li>
        </ul>
      </div>

      {/* ---------- the link ---------- */}
      <div className="sl-dd__go">
        <h3>See how the screens <em>are put together.</em></h3>
        <p>The Figma file holds the five screens with their layers, Auto Layout settings and library components.</p>
        <Button as="a" className="sl-blue" href={FIGMA} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Dashboard Design File</Button>
      </div>
    </section>
  )
}
