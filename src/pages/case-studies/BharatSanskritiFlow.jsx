/* 02 · D. What a visitor does on the website, as a flowchart: start, steps, choices, the way back and the goal. Page names, sections, quoted buttons
   and form fields are the ones on the Figma page "Final Website"; the links were followed on the live site.
   Desktop: every shape has its place on a 1344 x 748 board and the lines under it use the same numbers. Up to 1240px the same markup runs top to bottom.
   data-k is the moment, in drawing order, at which a line or shape appears; see part D of bharatSanskritiOverviewMotion.js. */
const at = (x, y, w, h) => ({ '--x': x, '--y': y, '--w': w, '--h': h })
const TOP = 214, LOW = 566 /* the two centre lines */
const PAGES = [
  ['Vision', 'The Philosophy of the City, Humanity & Social Impact', 121], ['Residences', 'Residential Districts, Residence Collection', 183],
  ['Wellness', 'Ayurveda & Healing, Medical Excellence', 245], ['Experiences', 'Indian Global Village, Heritage Experiences', 307],
]
/* moment, path, extra class, length in moments. Each line stops 8 short of the shape it points at; the open arrowhead brings its own last piece of line */
const LINES = [
  [0.7, 'M104 88V131'], [1.8, `M208 ${TOP}H263`],
  ...PAGES.map(([, , y], i) => [3 + i * 0.16, `M508 ${TOP}H554Q564 ${TOP} 564 ${y < TOP ? TOP - 10 : TOP + 10}V${y < TOP ? y + 10 : y - 10}Q564 ${y} 574 ${y}H631`]),
  ...PAGES.slice(1).map(([, , y], i) => [4.4 + i * 0.12, `M1304 ${y}H1336`]),
  [4.3, `M1304 121H1326Q1336 121 1336 131V${LOW - 10}Q1336 ${LOW} 1326 ${LOW}H1313`, '', 1.2],
  [6.1, `M1096 ${LOW}H1049`],
  [7.4, `M816 ${LOW}H753`, 'is-yes'], [7.9, 'M928 676V694Q928 704 918 704H753', 'is-yes'],
  [9, `M520 ${LOW}H481`, 'is-yes'], [9, 'M520 704H374Q364 704 364 694V649', 'is-yes'],
  [10.3, `M256 ${LOW}H217`, 'is-yes'],
  [11.6, 'M928 456V406Q928 396 918 396H400Q390 396 390 386V339', 'is-loop', 1.6],
]
/* moment, x and y of the tip, direction in degrees (0 points right) */
const HEADS = [
  [1.3, 104, 139, 90], [2.4, 271, TOP, 0], ...PAGES.map(([, , y], i) => [3.6 + i * 0.16, 639, y, 0]), [5.4, 1305, LOW, 180], [6.6, 1041, LOW, 180],
  [7.9, 745, LOW, 180, 'is-yes'], [8.4, 745, 704, 180, 'is-yes'], [9.5, 473, LOW, 180, 'is-yes'], [9.5, 364, 641, -90, 'is-yes'], [10.8, 209, LOW, 180, 'is-yes'], [13.2, 390, 329, -90, 'is-loop'],
]

const Step = ({ n, p, t, a, k, dir, kind = '', box }) => (
  <div className={`bo-n ${kind}`} style={at(...box)} data-k={k} data-dir={dir}>
    {p && <b>{n && <em>{n}</em>} {p}</b>}
    <strong>{t}</strong>
    {a && <span>{a}</span>}
  </div>
)
const Choice = ({ n, p, t, k, dir, box }) => (
  <div className="bo-n is-choice" style={at(...box)} data-k={k} data-dir={dir}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 .6L99.4 50L50 99.4L.6 50Z" vectorEffect="non-scaling-stroke" /></svg>
    <b><em>{n}</em> {p}</b>
    <strong>{t}</strong>
  </div>
)
const Down = ({ yes }) => <i className={`bo-dn${yes ? ' is-yes' : ''}`} aria-hidden="true" />

export default function BharatSanskritiFlow() {
  return (
    <div className="bo-fc" data-flow="">
      <svg className="bo-ln" viewBox="0 0 1344 748" aria-hidden="true">
        {LINES.map(([k, d, c = '', t]) => <path key={d} className={`ln ${c}`} d={d} pathLength="1" data-k={k} data-t={t} />)}
        {HEADS.map(([k, x, y, r, c = '']) => <path key={`${x} ${y}`} className={`hd ${c}`} d="M-8.5 0H0M-6 -3L0 0L-6 3" transform={`translate(${x} ${y}) rotate(${r})`} data-k={k} />)}
        <circle className="bo-walk" cx="390" cy="332" r="6" data-walk="" />
      </svg>

      <ol>
        <li><Step p="Start" t="Opens the Website" kind="is-end" k={0} dir="down" box={[0, 0, 208, 88]} /><Down /></li>
        <li><Step n="01" p="Home" t="Sees the Masterplan" a="The temple and the ecosystem" k={1.3} dir="down" box={[0, 140, 208, 148]} /><Down /></li>
      </ol>
      <ol className="bo-again" start={3}>
        <li>
          <Choice n="02" p="Navigation" t="Which page next?" k={2.4} dir="right" box={[272, 100, 236, 228]} /><Down />
          <div className="bo-pages">
            <p className="bo-ch" style={at(640, 62, 664, 24)} data-k={3.4} data-dir="right"><span>Page</span><span>Main sections</span></p>
            <ul>{PAGES.map(([page, parts, y], i) => <li key={page} className="bo-n is-pg" style={at(640, y - 25, 664, 50)} data-k={3.7 + i * 0.16} data-dir="right"><strong>{page}</strong><span>{parts}</span></li>)}</ul>
          </div>
          <Down />
        </li>
        <li><Step n="03" p="Explore" t="Reads the Page" a="Scrolls down to the buttons at its end" k={5.4} dir="left" box={[1096, LOW - 74, 208, 148]} /><Down /></li>
        <li><Choice n="04" p="Decision" t="Ready to enquire?" k={6.6} dir="left" box={[816, LOW - 110, 224, 220]} /><p className="bo-t bo-no" style={at(944, 424, 90, 20)} data-k={11.6}>Not yet</p></li>
      </ol>
      <ol start={6}>
        <li>
          <div className="bo-ways">
            <p className="bo-t is-mid" style={at(746, LOW - 26, 70, 20)} data-k={7.6}>Yes</p>
            <Step n="05" p="Inquiry" t="Opens the Inquiry Page" a="Selects “Submit Inquiry”" kind="is-yes" k={7.9} dir="left" box={[520, LOW - 74, 224, 148]} />
            <p className="bo-t is-here" style={at(760, 678, 150, 20)} data-k={8.1}>Or right here</p>
            <Step t="Form on the Page" a="Residences, Wellness, Experiences" kind="is-side" k={8.4} dir="left" box={[520, 665, 224, 78]} />
          </div>
          <Down yes />
        </li>
        <li><Step n="06" p="Request" t="Fills In the Form" a="Contact details, area of interest and a message" kind="is-yes" k={9.5} dir="left" box={[256, LOW - 74, 216, 148]} /><Down yes /></li>
        <li><Step p="Goal" t="Sends the Request" kind="is-end is-goal" k={10.8} dir="left" box={[0, LOW - 44, 208, 88]} /></li>
      </ol>
      <p className="bo-loop" style={at(408, 408, 480, 70)} data-k={12.6}><b>Back to another page</b>“Explore Wellness”, “Explore Experiences” or “Explore Vision” leads on to the next one.</p>
      <ul className="bo-key" style={at(0, 720, 340, 24)} aria-label="Key"><li className="is-end">Start and goal</li><li>Step</li><li className="is-choice">Choice</li></ul>
    </div>
  )
}
