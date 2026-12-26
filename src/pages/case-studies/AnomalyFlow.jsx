import './anomalySystem.css'
import './anomalyFlow.css'

/* SECTION 04 · Experience Flow. What the visitor does, in order, as a flowchart. Source: UEDP-5 PDF, Experience Flow (Figma 674:10587) for the
   structure and Concept Development for the wording of the eight steps. No pictures here: the places are Section 05.
   Desktop: every shape has its place on a 1344 x 722 board, and the lines under it use the same numbers. Steps 02, 03, 08 and 07 share the same two
   columns, every step is 148 high, and there are 56 units between a shape and the next one. Up to 1240px the same markup runs top to bottom.
   data-k is the moment (in drawing order) at which a line or shape appears; see anomalyFlowMotion.js. */

const at = (x, y, w, h) => ({ '--x': x, '--y': y, '--w': w, '--h': h })
const TOP = 214, LOW = 560 /* the two centre lines */
const CATS = [
  ['Time / Temporal Anomalies', null, 98], ['Space & Cosmic Mysteries', 'Black Hole', 156], ['Archaeological Mysteries', 'Egyptian Pyramid', TOP],
  ['Conspiracy / Secretive Claims', null, 272], ['Unexplained Events', 'UFO', 330],
]
/* moment, path, extra class. Each line stops 8 short of the shape it points at; the arrowhead covers the rest */
const LINES = [
  [0.7, 'M100 88V131'], [1.8, `M200 ${TOP}H247`], [2.9, `M464 ${TOP}H511`],
  ...CATS.map(([, , y], i) => [4 + i * 0.16, y === TOP ? `M744 ${TOP}H847` : `M744 ${TOP}H790Q800 ${TOP} 800 ${y < TOP ? TOP - 10 : TOP + 10}V${y < TOP ? y + 10 : y - 10}Q800 ${y} 810 ${y}H847`]),
  ...CATS.slice(1).map(([, , y], i) => [5.5 + i * 0.12, `M1304 ${y}H1336`]),
  [5.4, `M1304 98H1326Q1336 98 1336 108V${LOW - 10}Q1336 ${LOW} 1326 ${LOW}H1313`, '', 1.2],
  [7.2, `M1096 ${LOW}H1049`],
  [8.3, 'M932 462V434Q932 424 922 424H745', 'is-pick'], [8.7, `M824 ${LOW}H745`, 'is-pick'], [9.1, 'M932 658V686Q932 696 922 696H745', 'is-pick'],
  [9.9, 'M628 450V477', 'is-pick'], [10.1, 'M628 670V643', 'is-pick'],
  [10.8, `M520 ${LOW}H473`], [12, `M256 ${LOW}H209`],
  [13.2, 'M100 486V402Q100 392 110 392H350Q360 392 360 382V300', 'is-loop', 1.6],
]
/* moment, x and y of the tip, direction in degrees (0 points right) */
const HEADS = [
  [1.3, 100, 139, 90], [2.4, 255, TOP, 0], [3.5, 519, TOP, 0], ...CATS.map(([, , y], i) => [4.6 + i * 0.16, 855, y, 0]), [6.5, 1305, LOW, 180], [7.7, 1041, LOW, 180],
  [8.9, 737, 424, 180, 'is-pick'], [9.3, 737, LOW, 180, 'is-pick'], [9.7, 737, 696, 180, 'is-pick'], [10.4, 628, 485, 90, 'is-pick'], [10.6, 628, 635, -90, 'is-pick'],
  [11.3, 465, LOW, 180], [12.5, 201, LOW, 180], [14.8, 360, 289, -90, 'is-loop'],
]

const Step = ({ n, p, t, a, k, dir, kind = '', box }) => (
  <div className={`ao-ef-n ${kind}`} style={at(...box)} data-k={k} data-dir={dir}>
    <b><em>{n}</em> {p}</b>
    <strong>{t}</strong>
    {a && <span>{a}</span>}
  </div>
)
const Choice = ({ n, p, t, k, dir, box }) => (
  <div className="ao-ef-n is-choice" style={at(...box)} data-k={k} data-dir={dir}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 .6L99.4 50L50 99.4L.6 50Z" vectorEffect="non-scaling-stroke" /></svg>
    {n && <b><em>{n}</em> {p}</b>}
    <strong>{t}</strong>
  </div>
)
const Down = () => <i className="ao-ef-d" aria-hidden="true" />

export default function AnomalyFlow() {
  return (
    <section className="ao-sx ao-ef" id="ao-experience" aria-labelledby="ao-ef-h">
      <div className="ao-sx-g"><p className="ao-sx-lb"><span>04</span> Experience Flow</p></div>
      <div className="ao-sx-g ao-ef-top">
        <h2 className="ao-sx-h1" id="ao-ef-h">Eight steps, then back to the hub for another anomaly.</h2>
        <p className="ao-sx-p">Each exhibit offers three ways in: read it, listen to it, or enter its 3D environment. Three of the five environments are built in the prototype.</p>
      </div>

      <div className="ao-ef-s" data-flow="">
        <svg className="ao-ef-l" viewBox="0 0 1344 722" aria-hidden="true">
          {LINES.map(([k, d, c = '', t]) => <path key={d} className={`ln ${c}`} d={d} pathLength="1" data-k={k} data-t={t} />)}
          {HEADS.map(([k, x, y, r, c = '']) => <path key={`${x} ${y}`} className={`hd ${c}`} d="M0 0L-10 -5V5Z" transform={`translate(${x} ${y}) rotate(${r})`} data-k={k} />)}
          <circle className="ao-ef-w" cx="360" cy="290" r="6" data-walk="" />
        </svg>

        <ol className="ao-ef-in">
          <li><Step n="01" p="Intro" t="Splash Screen & Brand Reveal" kind="is-start" k={0} dir="down" box={[0, 0, 200, 88]} /><Down /></li>
          <li><Step n="02" p="Entry" t="Enter the Observatory" a="Selects “Enter Observatory”" k={1.3} dir="down" box={[0, 140, 200, 148]} /><Down /></li>
        </ol>
        <ol className="ao-ef-lp" start={3}>
          <li><Step n="03" p="Discovery" t="Discover the Unknown" a="Looks around the central hub" kind="is-hub" k={2.4} dir="right" box={[256, 140, 208, 148]} /><Down /></li>
          <li>
            <Choice n="04" p="Selection" t="Choose an Anomaly" k={3.5} dir="right" box={[520, 110, 224, 208]} /><Down />
            <div className="ao-ef-c">
              <p className="ao-ef-ch" style={at(856, 40, 448, 22)} data-k={4.4} data-dir="right"><span>Five categories</span><span>3D environment</span></p>
              <ul>{CATS.map(([t, e, y], i) => <li key={t} className={`ao-ef-n is-cat ${e ? 'is-built' : ''}`} style={at(856, y - 24, 448, 48)} data-k={4.7 + i * 0.16} data-dir="right"><strong>{t}</strong><span>{e || 'Concept only'}</span></li>)}</ul>
            </div>
            <Down />
          </li>
          <li>
            <Step n="05" p="Introduction" t="Uncover Its Story" a="Opens the exhibit’s information board" k={6.6} dir="left" box={[1096, 486, 208, 148]} /><Down />
            <Choice t="How to explore it?" k={7.7} dir="left" box={[824, 462, 216, 196]} />
            <div className="ao-ef-o">
              <p className="ao-ef-t" style={at(752, 402, 110, 18)} data-k={8.6}>Read</p>
              <p className="ao-ef-t is-mid" style={at(746, 538, 76, 18)} data-k={9}>Enter</p>
              <p className="ao-ef-t" style={at(752, 674, 110, 18)} data-k={9.4}>Listen</p>
              <div className="ao-ef-n is-pick" style={at(520, 398, 216, 52)} data-k={9} data-dir="left"><strong>Written Explanation</strong></div>
              <div className="ao-ef-n is-pick" style={at(520, 670, 216, 52)} data-k={9.8} data-dir="left"><strong>Audio Narration</strong></div>
            </div>
            <i className="ao-ef-d is-pick" aria-hidden="true" />
          </li>
          <li><Step n="06" p="Transition" t="Enter Its 3D Environment" a="Selects “Enter Environment”" kind="is-pick" k={9.4} dir="left" box={[520, 486, 216, 148]} /><Down /></li>
          <li><Step n="07" p="Immersion" t="Feel the Anomaly Environment" a="Takes in its scale and atmosphere" kind="is-world" k={11.3} dir="left" box={[256, 486, 208, 148]} /><Down /></li>
          <li>
            <Step n="08" p="Return" t="Return to the Observatory" a="Selects “Return to Observatory”" k={12.5} dir="left" box={[0, 486, 200, 148]} />
            <p className="ao-ef-r" style={at(120, 404, 230, 72)} data-k={14}><b>Return loop</b>Back in the hub, the visitor can choose another exhibit.</p>
          </li>
        </ol>
        <ul className="ao-ef-key" style={at(0, 684, 464, 24)} aria-label="Key">
          <li className="is-start">Start</li><li>Step</li><li className="is-choice">Choice</li><li className="is-dash">Concept only</li>
        </ul>
      </div>
    </section>
  )
}
