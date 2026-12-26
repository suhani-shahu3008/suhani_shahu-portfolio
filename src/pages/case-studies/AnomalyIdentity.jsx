import primaryRaw from './brand/Primary-Vertical.svg?raw'
import { img, brand } from './anomalyData'
import './anomalySystem.css'
import './anomalyIdentity.css'

/* SECTION 06 · Brand Identity. The logo, its versions, the palette, the type, and where they are used.
   Sources: the project's own logo SVGs, their README and the original Logo System sheet (Logo-Preview.svg), PDF p28,
   the website and the 4K renders.
   The logo files are never edited. The opening uses a byte-identical copy so its groups can appear one after another. */

const PRIMARY = { __html: primaryRaw.slice(primaryRaw.indexOf('<svg')) }

/* name, hex, role, text colour on the swatch, then where the render shows it (% across, % down, side its label sits on).
   Each spot was picked by matching the render's pixels to the hex code. */
const COLOURS = [
  ['Void Black', '#08080D', 'Main backgrounds and deep space', '#F5EDF5', 60.4, 29.4, 'r'],
  ['Midnight Navy', '#151522', 'Architectural structures, panels and shadows', '#F5EDF5', 29.7, 60, 'l'],
  ['Dusty Mauve', '#74516F', 'Secondary surfaces and atmospheric depth', '#F5EDF5', 36.6, 40, 'l'],
  ['Baby Pink', '#F3BDDC', 'Illuminated accents, highlights and active elements', '#08080D', 46, 23.7, 'l'],
  ['Soft Starlight', '#F5EDF5', 'Headings, typography and illuminated surfaces', '#08080D', 67.2, 41, 'r'],
  ['Cool Steel', '#9DA7C4', 'Metallic details and secondary visual accents', '#08080D', 83.6, 82.4, 'r'],
]
/* Avenir is used almost everywhere: headings, paragraphs, most interface text. Michroma is used selectively: a few headings, some of them uppercase
   section headings, plus short labels and accents. It is not the default for technical labels. Six Avenir specimens, two of Michroma; its heading is set at the website's smaller step, because Michroma runs very wide. Sizes, line heights
   and words are the Observatory website's own (Website/styles.css: h1, h2, h3, body, small, nav, numeral). The short label is the button on the exhibit consoles. */
const FACES = [
  ['av', 'Primary typeface', 'Avenir', [['Avenir Medium', 'Main headings, section headings, subheadings and most interface text'], ['Avenir Book', 'Body text, paragraphs and supporting content']]],
  ['mi', 'Complementary typeface', 'Michroma', [['Michroma Regular', 'A few selected headings, certain uppercase section headings, short labels and visual accents']]],
]
const SCALE = [
  ['h1', 'Main heading', 'Explore anomalies', 'Avenir Medium', '64 / 72', '40 / 46', '32 / 38'],
  ['h2', 'Section heading', 'Choose where to begin', 'Avenir Medium', '36 / 46', '26 / 34'],
  ['h3', 'Subheading', 'The Egyptian Pyramid Mystery', 'Avenir Medium', '20 / 28'],
  ['body', 'Body text', 'Discover different anomalies, examine their environments, and explore the questions that continue to challenge our understanding.', 'Avenir Book', '16 / 27'],
  ['small', 'Supporting text', 'Ancient monuments beneath an otherworldly night sky.', 'Avenir Book', '14 / 23'],
  ['ui', 'Interface text', 'Home\u2003\u2003Explore Anomalies\u2003\u2003Access / Download', 'Avenir Medium', '14 / 20'],
  ['mh', 'Selected heading', 'Choose your mystery', 'Michroma Regular', '26 / 34'],
  ['go', 'Short label', 'Enter environment', 'Michroma Regular', '12 / 16'],
]

/* Clear space, in the units of Primary-Vertical.svg (900 × 880). The README sets X as the height of the circle at the
   top of the symbol: radius 5.2 and stroke .8, drawn at 1.65, so 11.2 × 1.65 = 18.5. The artwork is 700 × 795 at 100, 34. */
const X = 18.5, L = 100, T = 34, R = 800, B = 829
const CORNERS = [[L - X, T - X], [R, T - X], [L - X, B], [R, B]]
const MARKS = [ /* one measurement per side: two extension lines, the line between them, and where its X sits */
  ['top', `M826 ${T - X}H862M826 ${T}H862M848 ${T - X}V${T}`, 878, T - X / 2],
  ['left', `M${L - X} 8V-28M${L} 8V-28M${L - X} -14H${L}`, L - X / 2, -46],
  ['bottom', `M74 ${B}H38M74 ${B + X}H38M52 ${B}V${B + X}`, 22, B + X / 2],
  ['right', `M${R} 855V891M${R + X} 855V891M${R} 877H${R + X}`, R + X / 2, 909],
]
/* Scale steps printed on the Logo System sheet. The full logo there is 900 units at .36, so its 700 of artwork is 252 px. */
const ICONS = [112, 76, 52, 34]

export default function AnomalyIdentity() {
  return (
    <section className="ao-sx ao-id" id="ao-identity" aria-label="Brand Identity">
      {/* ============ the logo in front of the Observatory ============ */}
      <div className="ao-id-open" data-id-open="">
        <div className="ao-id-open__pic" data-id-pic=""><img src={img('id-hero')} width="2880" height="1360" alt="The Observatory in a pink and violet nebula, with a striped planet behind it" loading="lazy" decoding="async" /></div>
        <div className="ao-sx-g"><h2 className="ao-sx-lb"><span>06</span> Brand Identity</h2></div>
        <div className="ao-id-open__logo" data-id-logo="" dangerouslySetInnerHTML={PRIMARY} />
        <p className="ao-id-open__tag">Uncovering Mysteries Beyond the Surface.</p>
        <p className="ao-id-open__tx">The symbol is a four-point star held between two crescents, inside a thin orbital ring.</p>
      </div>

      {/* ============ logo guidelines ============ */}
      <div className="ao-sx-g ao-sx-hd">
        <h3 className="ao-sx-h2">Logo guidelines</h3>
        <p className="ao-sx-p">The original artwork, the space it needs around it and the smallest sizes it is used at.</p>
      </div>
      <div className="ao-id-gl" data-id-sheet="">
        <figure className="is-pr" data-cell="">
          <h4><span>01</span>Primary Logo</h4>
          <img src={brand('Primary-Vertical')} width="900" height="880" alt="Primary logo: the symbol above the wordmark and tagline" loading="lazy" />
          <figcaption>The default version, for covers, splash screens and posters.</figcaption>
        </figure>
        <figure className="is-hz" data-cell="">
          <h4><span>02</span>Secondary Logo</h4>
          <img src={brand('Horizontal')} width="1170" height="480" alt="Horizontal logo: the symbol to the left of the wordmark" loading="lazy" />
          <figcaption>Horizontal, for headers, letterheads and wide spaces.</figcaption>
        </figure>
        <figure className="is-sy" data-cell="">
          <h4><span>03</span>Symbol / Icon</h4>
          <img src={brand('Symbol-Only')} width="370" height="336" alt="The symbol on its own" loading="lazy" />
          <figcaption>The symbol alone, for avatars and seals.</figcaption>
        </figure>
        <figure className="is-md" data-cell="">
          <h4><span>04</span>Monochromatic Versions</h4>
          <img src={brand('Monochrome-Dark')} width="900" height="880" alt="Single-colour light logo on a dark background" loading="lazy" />
          <figcaption>Light logo, for dark backgrounds.</figcaption>
        </figure>
        <figure className="is-ml" data-cell="">
          <img src={brand('Monochrome-Light')} width="900" height="880" alt="Single-colour dark logo on a light background" loading="lazy" />
          <figcaption>Dark logo, for light backgrounds.</figcaption>
        </figure>
        <figure className="is-cl" data-cell="">
          <h4><span>05</span>Clear Space</h4>
          <div className="ao-id-gl__cl">
            <img src={brand('Primary-Vertical')} width="900" height="880" alt="Primary logo inside its clear-space boundary, with a margin of X on all four sides" loading="lazy" />
            <svg viewBox="0 0 900 880" aria-hidden="true">
              <path className="is-band" fillRule="evenodd" d={`M${L - X} ${T - X}H${R + X}V${B + X}H${L - X}ZM${L} ${T}V${B}H${R}V${T}Z`} data-line="" />
              <rect className="is-out" x={L - X} y={T - X} width={R - L + 2 * X} height={B - T + 2 * X} data-line="" />
              {CORNERS.map(([x, y]) => <rect key={`${x} ${y}`} className="is-x" x={x} y={y} width={X} height={X} data-line="" />)}
              {MARKS.map(([k, d]) => <path key={k} className="is-dim" d={d} data-line="" />)}
            </svg>
            {MARKS.map(([k, , x, y]) => <i key={k} style={{ left: `${x / 9}%`, top: `${y / 8.8}%` }} aria-hidden="true" data-line="">X</i>)}
          </div>
          <figcaption>
            <div className="ao-id-gl__x" aria-hidden="true">
              <svg viewBox="428 55 60 44">
                <image href={brand('Primary-Vertical')} x="0" y="0" width="900" height="880" />
                <path className="is-dim" d="M463 67.85H479M463 86.35H479M473 67.85V86.35" />
              </svg>
              <i>X</i>
            </div>
            <p>X is the height of the small circle at the top of the symbol.</p>
            <p>Leave at least X empty on all four sides. No text, image or edge comes inside this space.</p>
          </figcaption>
        </figure>
        <figure className="is-mn" data-cell="">
          <h4><span>06</span>Minimum Size</h4>
          <div className="ao-id-gl__mn">
            <div className="is-full"><img src={brand('Primary-Vertical')} width="324" height="317" alt="Primary logo at 252 pixels wide" loading="lazy" /></div>
            <span className="ao-id-gl__dim" data-line="">252 px</span>
          </div>
          <ul>{ICONS.map((s) => <li key={s} data-line=""><img src={brand('App-Icon-Dark')} width={s} height={s} alt={`Symbol as an icon at ${s} pixels`} loading="lazy" /><span className="ao-id-gl__dim" style={{ width: s }}>{s}{s === 34 ? ' px' : ''}</span></li>)}</ul>
          <figcaption>The smallest full logo and symbol icon on the original Logo System sheet, at actual size.</figcaption>
        </figure>
      </div>

      {/* ============ colour ============ */}
      <div className="ao-sx-g ao-sx-hd">
        <h3 className="ao-sx-h2">Six colours, and where each one is used</h3>
        <p className="ao-sx-p">Dark tones build the space, pink and starlight light it, and steel picks out the metal details.</p>
      </div>
      <ul className="ao-id-pal" data-pal="">
        {COLOURS.map(([n, h, u, ink]) => <li key={n} style={{ background: h, color: ink }}><h4>{n}</h4><code>{h}</code><p>{u}</p></li>)}
      </ul>
      <div className="ao-id-app" data-app="">
        <img src={img('id-palette')} width="2880" height="1200" alt="The Observatory in space, with a label on one place where each of the six colours appears" loading="lazy" decoding="async" />
        <ul aria-hidden="true">{COLOURS.map(([n, h, , , x, y, side]) => <li key={n} className={`is-${side}`} style={{ '--x': `${x}%`, '--y': `${y}%`, '--c': h }}><span>{n}</span></li>)}</ul>
      </div>

      {/* ============ type ============ */}
      <div className="ao-sx-g ao-sx-hd">
        <h3 className="ao-sx-h2">Avenir leads, Michroma supports</h3>
        <p className="ao-sx-p">Avenir is used almost everywhere: headings, paragraphs and most interface text. Michroma is used selectively, in a few headings and short accents.</p>
      </div>
      <div className="ao-ty-f" data-faces="">
        {FACES.map(([k, role, name, weights]) => (
          <div key={k} className={`is-${k}`}>
            <h4>{role}</h4>
            <p className="ao-ty-f__n">{name}</p>
            <dl>{weights.map(([w, use], i) => <div key={w} className={`is-w${i}`}><dt>{w}</dt><dd>{use}</dd></div>)}</dl>
          </div>
        ))}
      </div>
      <div className="ao-ty-s" data-scale="">
        <h4>Hierarchy<span>Size / line height</span></h4>
        <dl>{SCALE.map(([c, role, text, face, l, m = l, s = m]) => (
          <div key={c} data-row="">
            <dt>{role}</dt>
            <dd className={`ao-ty-s__t is-${c}`}><span>{text}</span></dd>
            <dd className="ao-ty-s__m">{face}<small><i>{l}</i><i>{m}</i><i>{s}</i> px</small></dd>
          </div>
        ))}</dl>
      </div>
      <div className="ao-ty-u" data-type-use="">
        <figure>
          <div className="ao-ty-w">
            <img src={img('ty-web')} width="1920" height="1200" alt="The Observatory floating in a violet nebula, the picture behind the website's opening screen" loading="lazy" decoding="async" />
            <div className="ao-ty-w__b" data-line=""><img src={brand('Symbol-Only')} width="34" height="34" alt="" loading="lazy" /><span>Anomaly<br />Observatory</span></div>
            <div className="ao-ty-w__t">
              <p className="is-tl" data-line="">Immersive XR Observatory</p>
              <p className="is-h1" data-line="">Uncover <span>the unknown.</span></p>
              <p className="is-body" data-line="">Explore cosmic mysteries, ancient secrets, and unexplained phenomena through an immersive VR experience.</p>
              <p className="is-btn" data-line=""><span>Explore anomalies</span></p>
            </div>
          </div>
          <figcaption><b>Website</b>Avenir carries the headline, the text and the button. Michroma appears in the logo and one short label.</figcaption>
        </figure>
        <figure>
          <div><img src={img('ty-vr')} width="1620" height="1080" alt="The Space and Cosmic Mysteries console in VR: title and buttons in Michroma, topics and explanation in Avenir" loading="lazy" decoding="async" /></div>
          <figcaption><b>VR interface</b>Avenir carries the topics and the explanation. Michroma accents the exhibit name and two controls.</figcaption>
        </figure>
      </div>

      {/* ============ in use ============ */}
      <div className="ao-sx-g ao-sx-hd"><h3 className="ao-sx-h2">The identity in use</h3></div>
      <div className="ao-id-use" data-use="">
        <figure><div><img src={img('id-web')} width="1440" height="900" alt="Website home page with the logo in the header and the headline Uncover the unknown" loading="lazy" decoding="async" /></div><figcaption><b>Website</b> Logo in the header, Baby Pink buttons</figcaption></figure>
        <figure><div><img src={img('id-sign')} width="1400" height="890" alt="Exhibit sign reading 03 Archaeological Mysteries on a steel gantry" loading="lazy" decoding="async" /></div><div><img src={img('id-console')} width="1382" height="929" alt="Exhibit console with an audio guide control and an Enter Environment button" loading="lazy" decoding="async" /></div><figcaption><b>VR</b> Exhibit sign and its console</figcaption></figure>
      </div>
    </section>
  )
}
