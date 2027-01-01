import { useEffect, useRef } from 'react'
import { initSpeedlineBrand } from './speedlineBrandMotion'
import { MARK, MARKBOX, LINES, PALETTE, GRIDS, BOARD, IDEAS } from './speedlineBrandData'
import { LINES as WORDS, WEIGHTS, LEVELS, NAME } from './speedlineLufga'
import './speedlineBrand.css'

/* 04 Brand & visual identity. The order is the brief's: wireframes, moodboard, colour, type, grid, logo, and the identity in use. The guideline sheet and the type rows follow the Anomaly Observatory's brand section; the showcase follows the branding page of the original case study (500:11679), which alternates full-width pictures with pairs.
   Everything shown is from her Figma file and is only resized: the wireframe board (431:14869), the moodboard (500:13022), the notebook pages (377:33318, 377:33319), the logo files and the mockups (page 346:9542).
   One mark is used everywhere: the one of the horizontal logo, the dashboard and the mockups.
   Left out on purpose: the stack of boxes with the logo and every phone except the social media mockup and the warehouse one. */
const IMG = '/case-studies/speedline-couriers/img/brand'
const Pic = ({ name, widths, sizes, w, h, alt, ...more }) => <img src={`${IMG}/${name}-${widths.at(-1)}.webp`} srcSet={widths.map((x) => `${IMG}/${name}-${x}.webp ${x}w`).join(', ')} sizes={sizes} width={w} height={h} loading="lazy" decoding="async" alt={alt} {...more} />

/* a line of Lufga, drawn from the font's own outlines; --s is its size in pixels */
const Lufga = ({ g, label = true, ...more }) => <svg className="sl-lf" viewBox={`${g.x} -760 ${g.w} 1000`} {...(label ? { role: 'img', 'aria-label': g.t } : { 'aria-hidden': true })} focusable="false" {...more}><path d={g.d} /></svg>
const Mark = ({ className }) => <svg className={className} viewBox={MARKBOX} aria-hidden="true" focusable="false">{MARK.map(([d, x, y]) => <path key={x} d={d} transform={`translate(${x} ${y})`} />)}</svg>
/* symbol above name, in the proportions of the original file; her choice: the name is set in Lufga everywhere, as in the horizontal logo */
const Stack = ({ tone = 'blue', label }) => (
  <svg className={`sl-stack is-${tone}`} viewBox="0 0 218 206.5" role="img" aria-label={label} focusable="false">
    <svg x="45.5" width="127" height="143" viewBox={MARKBOX}>{MARK.map(([d, x, y]) => <path key={x} d={d} transform={`translate(${x} ${y})`} />)}</svg>
    <path d={NAME.d} transform={`translate(${-NAME.x * 218 / NAME.w} 202) scale(${218 / NAME.w})`} />
  </svg>
)
const Head = ({ k, children, text, ...more }) => <div className="sl-br__head" {...more}><div><p className="sl-key">{k}</p><h3>{children}</h3></div>{text && <p>{text}</p>}</div>

export default function SpeedlineBrand() {
  const root = useRef(null)
  useEffect(() => initSpeedlineBrand(root.current), [])

  return (
    <section className="sl-br" id="sl-brand" aria-labelledby="sl-br-h" ref={root}>
      {/* ---------- the opening ---------- */}
      <p className="sl-label sl-br__label"><span>04</span> Brand &amp; visual identity</p>
      <div className="sl-br__top">
        <h2 id="sl-br-h">One identity, from an app icon <em>to the side of a&nbsp;truck.</em></h2>
        <p>A hexagon mark, a blue-led palette and one typeface, Lufga. The same three parts run through the dashboard, the vehicles, the packaging and the stationery.</p>
      </div>

      {/* ---------- wireframes ---------- */}
      <figure className="sl-wf" data-wf="">
        <Pic name="wire" widths={[1200, 2000, 3400]} sizes="94vw" w="3818" h="2379" alt="The low-fidelity wireframes of the dashboard, eighteen grey desktop screens laid out side by side at an angle" />
      </figure>
      <Head k="Low-fidelity wireframes" text="Navigation stands on the left and search at the top, with tables, charts and maps between them. The final dashboard keeps these positions.">Eighteen desktop screens, planned <em>in grey.</em></Head>

      {/* ---------- moodboard ---------- */}
      <div className="sl-mb">
        <div className="sl-mb__tx">
          <p className="sl-key">Moodboard</p>
          <h3>Ships, trucks, roads and cartons, <em>held together by blue.</em></h3>
          <dl>{BOARD.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <figure data-board=""><Pic name="mood" widths={[640, 1024]} sizes="(max-width: 900px) 92vw, 54vw" w="1024" h="1024" alt="The moodboard: container ships, a blue truck, stacked containers, a motorway sign, a bridge, blue cartons and a route map" /><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /></figure>
      </div>

      {/* ---------- colour ---------- */}
      <div className="sl-pl">
        <Head k="Colour palette" text="Two blues for the brand and neutrals for surfaces and text. Red, orange and green each have a light tint and show the status of a shipment.">Blue leads. Three colours <em>report status.</em></Head>
        <div className="sl-pal" data-pal="">
          {PALETTE.slice(0, 1).map(([name, hex, ink, use]) => <div key={name} className="sl-hex is-lead" style={{ '--c': hex, color: ink }}><p>{name}</p><b>{hex}</b><span>{use}</span></div>)}
          <ul>{PALETTE.slice(1).map(([name, hex, ink, use, [x, y], [mx, my]]) => <li key={name} className={`sl-hex${name === 'Gradient' ? ' is-gr' : name === 'Secondary 3' ? ' is-dark' : ''}`} style={{ '--c': hex.slice(0, 7), color: ink, '--x': x, '--y': y, '--mx': mx, '--my': my }}><p>{name}</p><b>{hex}</b>{use && <span>{use}</span>}</li>)}</ul>
        </div>
      </div>

      {/* ---------- type ---------- */}
      <div className="sl-ty">
        <Head k="Typography" text="Lufga writes the name beside the mark, the line on the vehicles and the text in the dashboard.">One typeface, Lufga, <em>in six weights.</em></Head>
        <div className="sl-ty__line" role="img" aria-label="Smart Logistics. Faster Deliveries.">{WORDS.map((g) => <Lufga key={g.t} g={g} label={false} style={{ width: `${g.w / 80.18}%` }} />)}</div>
        <ul className="sl-ty__w" aria-label="Weights">{WEIGHTS.map((g) => <li key={g.name}><Lufga g={g} label={false} /><p>{g.name}</p></li>)}</ul>
        <div className="sl-ty__h">
          <p className="sl-key"><span>Hierarchy</span><span>Weights</span><span>Size in px</span></p>
          <dl>{LEVELS.map((g) => <div key={g.style} data-row=""><dt>{g.style}</dt><dd><Lufga g={g} style={{ '--s': g.size }} /></dd><dd>{g.weight}</dd><dd>{g.size}</dd></div>)}</dl>
        </div>
      </div>

      {/* ---------- grid ---------- */}
      <div className="sl-gd">
        <Head k="Layout & grid" text="On desktop the navigation takes the first column and the content starts on the second. On mobile the navigation moves to the bottom and the list uses the full width.">The same inbox on <em>twelve columns and on&nbsp;five.</em></Head>
        <div className="sl-gd__two">{GRIDS.map((g) => {
          const col = (g.w - 2 * g.margin - (g.n - 1) * g.gutter) / g.n
          return (
            <figure key={g.id} className={`is-${g.id}`}>
              <div className="sl-gd__s" data-grid="">
                <Pic name={g.id} widths={g.files} sizes={g.sizes} w={g.w} h={g.h} alt={g.alt} />
                <ol aria-hidden="true">{Array.from({ length: g.n }, (_, i) => <li key={i} style={{ left: `${(g.margin + i * (col + g.gutter)) / g.w * 100}%`, width: `${col / g.w * 100}%` }}><span>{i + 1}</span></li>)}</ol>
              </div>
              <figcaption>
                <h4>{g.name}</h4>
                <dl>{[['Frame', g.frame], ['Columns', g.n], ['Gutter', g.gutter], ['Margin', g.margin]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </figcaption>
            </figure>
          )
        })}</div>
      </div>

      {/* ---------- the logo ---------- */}
      <div className="sl-lg" data-logo="">
        <div className="sl-lg__tx">
          <p className="sl-key">Logo</p>
          <h3>Two strokes lock together <em>inside a hexagon.</em></h3>
          <p>I designed the SpeedLine logo. The dashed lines are from the original drawing: two verticals and four diagonals that follow the edges of the hexagon.</p>
        </div>
        <svg className="sl-lg__m" viewBox="280 2188 1358 1500" role="img" aria-label="The SpeedLine mark inside its six construction lines">
          <defs>{MARK.map(([, x, y, w, h], i) => <clipPath key={x} id={`sl-half-${i}`}><rect x={x} y={y} width={w} height={h} data-half="" /></clipPath>)}</defs>
          <g className="is-rule">{LINES.map(([x1, y1, x2, y2]) => <line key={`${x1} ${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} data-rule="" />)}</g>
          <g className="is-dot">{LINES.map(([x1, y1, x2, y2]) => <g key={`${x1} ${y1}`} data-dot=""><circle cx={x1} cy={y1} r="4.5" /><circle cx={x2} cy={y2} r="4.5" /></g>)}</g>
          <g className="is-edge">{MARK.map(([d, x, y]) => <path key={x} d={d} transform={`translate(${x} ${y})`} pathLength="1" data-edge="" />)}</g>
          <g className="is-mark">{MARK.map(([d, x, y], i) => <g key={x} clipPath={`url(#sl-half-${i})`}><path d={d} transform={`translate(${x} ${y})`} /></g>)}</g>
        </svg>
      </div>

      <div className="sl-sk">
        <Head k="Exploration" text="Three ideas were taken further: a truck, a hexagon and the letter S. The hexagon became the logo.">It started with trucks and letters <em>in a notebook.</em></Head>
        <div className="sl-sk__in">
          {[[1, 672, 885, 'A notebook page with sketches of delivery trucks and the letters S and C'], [2, 661, 855, 'A second notebook page with letter marks and the first hexagon']].map(([p, w, h, alt]) => (
            <figure key={p}>
              <Pic name={`sketch-${p}`} widths={[w]} sizes="(max-width: 900px) 46vw, 30vw" w={w} h={h} alt={alt} />
              <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{IDEAS.filter((i) => i.page === p).map(({ n, ring: [cx, cy, rx, ry] }) => <g key={n}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} pathLength="1" data-ring="" /><g data-tag=""><circle cx={cx - rx * 0.72} cy={cy - ry * 0.72} r="19" /><text x={cx - rx * 0.72} y={cy - ry * 0.72 + 7.5}>{n}</text></g></g>)}</svg>
            </figure>
          ))}
          <ol>{IDEAS.map((i) => <li key={i.n} className={i.chosen ? 'is-chosen' : undefined} data-idea=""><p><i>{i.n}</i>{i.name}{i.chosen && <span>Chosen</span>}</p>{i.file ? <img src={`${IMG}/${i.file}.webp`} width={i.w} height={i.h} loading="lazy" decoding="async" alt={`The ${i.name.toLowerCase()} idea as a finished mark`} /> : <Mark />}</li>)}</ol>
        </div>
      </div>

      <div className="sl-sy">
        <Head k="Logo system">One mark, ready <em>for every surface.</em></Head>
        <div className="sl-sy__in">
          <figure className="is-pr" data-cell=""><Stack tone="blue" label="Primary logo: the symbol above the name, in blue on white" /><figcaption><h4>Primary logo</h4><p>Symbol and name together, in the brand blue.</p></figcaption></figure>
          <figure className="is-hz" data-cell=""><img src={`${IMG}/lockup-white.svg`} width="199" height="70" loading="lazy" alt="Horizontal logo in white on SpeedLine blue" /><figcaption><h4>Horizontal, on blue</h4><p>White, as on the containers.</p></figcaption></figure>
          <figure className="is-bk" data-cell=""><Stack tone="white" label="One-colour logo in white on black" /><figcaption><h4>One colour</h4><p>White on black.</p></figcaption></figure>
          <figure className="is-wh" data-cell=""><Stack tone="black" label="One-colour logo in black on white" /><figcaption><h4>One colour</h4><p>Black on white, for embossing, stamps and prints.</p></figcaption></figure>
          <figure className="is-tn" data-cell=""><img src={`${IMG}/lockup-blue.svg`} width="199" height="70" loading="lazy" alt="Horizontal logo in blue on the light blue gradient" /><figcaption><h4>Horizontal, on a light tint</h4><p>Blue, as on the stationery.</p></figcaption></figure>
          <figure className="is-sz" data-cell="">
            <ul>{[200, 100, 50].map((s) => <li key={s} style={{ '--h': `${s}px` }}><Stack tone="blue" label={`The logo at ${s} pixels`} /><span>{s}</span></li>)}<li style={{ '--h': '25px' }}><Mark /><span>25</span></li></ul>
            <figcaption><h4>Minimum size</h4><p>Heights in pixels, shown at actual size. At 25 only the symbol stays.</p></figcaption>
          </figure>
          <figure className="is-zn" data-cell=""><div><Stack tone="blue" label="Primary logo with its exclusive zone" />{['t', 'm', 'n', 'b', 'l', 'r'].map((k) => <i key={k} className={`is-${k}`} aria-hidden="true" data-line="" />)}</div><figcaption><h4>Exclusive zone</h4><p>No text or graphics enter this space.</p></figcaption></figure>
        </div>
      </div>

      {/* ---------- the identity in use ---------- */}
      <div className="sl-us">
        <Head k="The identity in use" text="Mockups of the identity outdoors, on packaging and vehicles, in print and on screens.">From a billboard <em>to a business card.</em></Head>
        <figure className="sl-wide" data-light=""><div><Pic name="billboard" widths={[1000, 1800, 2880]} sizes="(max-width: 700px) 150vw, 100vw" w="4096" h="2296" alt="A SpeedLine billboard on a dark metal wall, with the line Smart Logistics. Faster Deliveries." /></div><figcaption>Banner</figcaption></figure>
        <div className="sl-duo">
          <figure data-open="r"><div><Pic name="tape" widths={[900, 1700]} sizes="(max-width: 700px) 110vw, 58vw" w="4096" h="3072" alt="Packing tape with the blue logo, stretched over concrete blocks" /></div><figcaption>Packing tape</figcaption></figure>
          <figure data-open="l"><div><Pic name="livery" widths={[700, 1300]} sizes="(max-width: 700px) 100vw, 42vw" w="2000" h="2120" alt="The side of a SpeedLine truck with the logo and the line Smart Logistics. Faster Deliveries." /></div><figcaption>Truck livery</figcaption></figure>
        </div>
        <figure className="sl-full" data-open="u"><div><Pic name="stationery" widths={[1000, 1800]} sizes="94vw" w="4000" h="3000" alt="A SpeedLine letterhead, an invitation card, two stacks of business cards and the dashboard on a tablet" /></div><figcaption>Letterhead, invitation card, business cards and the dashboard on a tablet</figcaption></figure>
        <div className="sl-trio">
          <figure className="is-a" data-open="r"><div><Pic name="container" widths={[900, 1700]} sizes="(max-width: 700px) 120vw, 64vw" w="4096" h="2296" alt="A blue shipping container with the white logo" /></div><figcaption>Shipping container</figcaption></figure>
          <figure className="is-b" data-open="r"><div><Pic name="laptop" widths={[900, 1700]} sizes="(max-width: 700px) 110vw, 54vw" w="3000" h="2000" alt="The tracking screen of the dashboard on a laptop, on dark tiles" /></div><figcaption>Dashboard on a laptop</figcaption></figure>
          <figure className="is-c" data-open="u"><div data-drift=""><Pic name="social" widths={[800, 1500]} sizes="(max-width: 700px) 100vw, 56vw" w="2620" h="3072" alt="The SpeedLine profile on a social media app, on a phone standing on dark rock" /></div><figcaption>Social media</figcaption></figure>
        </div>
        <figure className="sl-wide is-last" data-light=""><div><Pic name="warehouse" widths={[1000, 1800, 2880]} sizes="(max-width: 700px) 190vw, 100vw" w="4096" h="2731" alt="Three phones with the SpeedLine mobile app in a warehouse, one of them held in a hand" /></div><figcaption>Mobile app in the warehouse</figcaption></figure>
      </div>
    </section>
  )
}
