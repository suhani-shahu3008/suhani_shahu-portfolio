import { useLayoutEffect, useRef } from 'react'
import { Annotated } from './BharatSanskritiMarks'
import { head, route } from './bharatSanskritiLines'
import { initIdentityMotion } from './bharatSanskritiBrandMotion'
import './bharatSanskritiBrand.css'

/* 03 · Brand identity and visual direction. The provided logo stands on the brand's dark brown; below it the ground is the near-black of the page, except for the typefaces (ivory) and the mockups (their own beige):
     A  the logo (supplied with the brief, not designed here), large, what it is made of, and the wide version the website uses
     B  the palette on a real page of the website: beside it the six colours, each with an arrow to the place where the page uses it
     C  the typefaces: every role with the place it is used and a real line from the Homepage, at the size it has there
     D  a page of the live website: glass, light and corners, each with an arrow to its place on the screen
     E  the project's mockups
   Colours, sizes and glass were measured on the live site; the colour names come from the Figma page "Presentation". */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const FONT = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300&display=swap' /* the weight of the website's headings */

const PARTS = [
  ['Emblem', 'The letters B and S inside a pointed arch, framed by ornamental leaves'],
  ['Wordmark', 'Blackletter, in the same gold as the emblem'],
]
/* from the top of the page down: name, value, where the website uses it, then that place on the screen, where the arrow ends (% across, % down) */
const COLOURS = [
  ['Ivory', '#f5f3ef', 'Page background', 3.4, 1.9],
  ['Champagne gold', '#d7b56d', 'Active links and fine borders', 5.5, 5.6],
  ['Dark brown', '#34251c', 'Headings, glass and footer', 27.2, 26.8],
  ['Cream', '#ebe5dc', 'Every second section', 3.4, 47],
  ['Deep gold', '#bf8c42', 'Icons, links and buttons', 6.8, 88.1],
  ['Warm beige', '#d8cdbb', 'Soft gradients', 3.4, 96.4],
]
/* role, where the website uses it, typeface and size at 1440 px, size, weight, the words; all of them measured on the live Homepage */
const SCALE = [
  ['Primary Heading', 'The first line of the Homepage', 'Cormorant Garamond Light, 128 px', 128, 300, 'Where Consciousness Shapes Civilization'],
  ['Secondary Heading', 'The title of each section on the page', 'Cormorant Garamond Light, 80 px', 80, 300, 'The Healing Ecosystem'],
  ['Body Text', 'The paragraph under a section title', 'Manrope Regular, 20 px', 20, 400, 'The spiritual core of Bharat Sanskriti—a monumental temple at the heart of the civilization, accessible to devotees worldwide through digital darshan, VR experiences, and livestreaming.'],
  ['Navigation / Small Labels', 'The menu in the header, and the names under the icons', 'Manrope Medium, 14 and 12 px', 14, 500, [['Masterplan', 'Vision', 'Residences', 'Wellness', 'Experiences'], ['UAE Aligned Ecosystem', 'ESG Infrastructure', 'Smart City Systems', 'Wellness Ecosystem']]],
]
/* what the screen shows: name, words, then where they stand and the points of the line to the part they name, in % of the screen's width; first the wide screen, then the phone's */
const NOTES = [
  ['Glass', 'Navigation and forms are dark brown glass, so the picture stays visible behind them.', [3.4, 13.7, [[8.8, 14.8], [13.3, 14.8], [13.3, 7.7]]], [8, 42, [[22, 44.6], [35, 44.6], [35, 29]]]],
  ['Pictures', 'Dubai in the evening, lit by warm light from inside the buildings.', [83.6, 10.4, [[82.8, 11.6], [81.9, 11.6], [81.9, 23.6]]], [66, 169, [[64, 171.6], [52.5, 171.6], [52.5, 157]]]],
  ['Shapes', 'Rounded corners on pictures and cards, full pills for buttons.', [80, 43.4, [[79.1, 44.5], [72.5, 44.5], [72.5, 46.4], [65.9, 46.4]]], [8, 152, [[26, 154.6], [38, 154.6], [38, 141.5]]]],
]
/* where the lines of the palette turn, so that no two cross: a share of the way from the colour to the screen */
const TURN = [0.3, 0.68, 0.5, 0.5, 0.5, 0.5]

export default function BharatSanskritiIdentity() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (!document.getElementById('bs-fonts-light')) document.head.appendChild(Object.assign(document.createElement('link'), { id: 'bs-fonts-light', rel: 'stylesheet', href: FONT }))
    return initIdentityMotion(root.current)
  }, [])

  return (
    <section className="bi" id="bs-identity" ref={root} aria-labelledby="bs-identity-title">
      {/* ============ A · the logo ============ */}
      <header className="bo-row bi-top">
        <p className="bo-k bi-top__k"><b>03</b> / Brand identity</p>
        <div className="bi-top__say">
          <h2 className="bo-h" id="bs-identity-title" data-rise="">Defining the <em>Visual Language</em></h2>
          <p className="bo-p" data-rise="">A gold logo, a warm and light palette, a classic serif with a modern sans-serif, and glass surfaces. Together they carry the brand through the whole website.</p>
        </div>
        <figure className="bi-logo" data-logo=""><img src={IMG + 'id-logo.webp'} width="1600" height="1608" alt="The Bharat Sanskriti logo in gold: an ornamental emblem with the letters B and S, the name below it and the line Where Every Journey Leads to the Divine" loading="lazy" decoding="async" /></figure>
        <dl className="bi-parts">
          <div className="bi-given" data-rise=""><dt className="bo-k">Provided logo</dt><dd className="bo-p">Provided as part of the original brief, the Bharat Sanskriti logo served as the foundation for the website’s visual direction.</dd></div>
          {PARTS.map(([k, v]) => <div key={k} data-rise=""><dt className="bo-k">{k}</dt><dd className="bo-p">{v}</dd></div>)}
          <div data-rise=""><dt className="bo-k">Wide version</dt><dd className="bo-p"><img src={IMG + 'id-logo-wide.webp'} width="463" height="136" alt="The logo in its wide version, emblem on the left and name on the right" loading="lazy" decoding="async" />For the header and footer of the website</dd></div>
        </dl>
      </header>

      {/* ============ B · the palette ============ */}
      <div className="bi-pal" data-pal="">
        <div className="bo-row bo-turn bi-type">
          <h3 className="bo-h" data-rise="">A warm and <em>light palette</em></h3>
          <p className="bo-p" data-rise="">The brief preferred a light theme and warm colours. On the website, ivory and cream carry the pages, dark brown carries the headings, and gold marks the buttons, links and icons.</p>
        </div>
        <Annotated className="bi-pal__scene">
          <ul className="bi-pal__list">
            {COLOURS.map(([name, hex, use, x, y], i) => <li key={name} data-mark={JSON.stringify({ on: 'page', to: [x, y], mid: TURN[i] })}><i style={{ background: hex }} data-from="" aria-hidden="true" /><b>{name}</b><span>{hex.toUpperCase()}</span><p>{use}</p></li>)}
          </ul>
          <figure className="bi-pal__pic" data-part="page">
            <picture>
              <source media="(max-width: 720px)" srcSet={IMG + 'pal-site-phone.webp'} width="1170" height="2100" />
              <img src={IMG + 'pal-site.webp'} srcSet={`${IMG}pal-site-1440.webp 1440w, ${IMG}pal-site.webp 2880w`} sizes="(max-width: 1100px) 100vw, 73vw" width="2880" height="2300" alt="The Residences page of the website: a dark brown glass navigation with the active link in champagne gold, a dark brown heading on cream, ivory cards with links in deep gold" loading="lazy" decoding="async" />
            </picture>
          </figure>
        </Annotated>
      </div>

      {/* ============ C · the typefaces ============ */}
      <div className="bs-lt">
        <div className="bo-row bo-turn bi-type">
          <h3 className="bo-h" data-rise="">A luxury serif with a <em>modern sans-serif</em></h3>
          <p className="bo-p" data-rise="">Cormorant Garamond Light sets the headings. Manrope sets everything else: paragraphs, navigation, labels and buttons. All the words below are from the Homepage.</p>
        </div>
        <dl className="bi-scale">
          {SCALE.map(([role, where, face, px, weight, line]) => (
            <div key={role} className={`bo-row${face[0] === 'M' ? ' is-sans' : ''}${Array.isArray(line) ? ' is-list' : ''}`} style={{ '--px': px, '--wt': weight }} data-line="">
              <dt><b>{role}</b><span>{where}</span><i>{face}</i></dt>
              <dd>{Array.isArray(line) ? line.map((words) => <p key={words[0]}>{words.map((w) => <span key={w}>{w}</span>)}</p>) : line}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ============ D · glass, light and corners: said first, then shown on the screen ============ */}
      <div className="bi-dark">
        <div className="bo-row bo-turn bi-type">
          <h3 className="bo-h" data-rise="">Dark glass over <em>evening light</em></h3>
          <p className="bo-p" data-rise="">After colour and type come the surfaces. The top of the Residences page shows how glass, pictures and shapes work together.</p>
        </div>
        <div className="bi-look">
          <figure className="bi-glass" data-open="sides"><picture><source media="(max-width: 720px)" srcSet={IMG + 'id-residences-phone.webp'} width="1080" height="2337" /><img src={IMG + 'id-residences-fade.webp'} srcSet={`${IMG}id-residences-fade-1440.webp 1440w, ${IMG}id-residences-fade.webp 2560w`} sizes="100vw" width="2560" height="1600" alt="The top of the Residences page on the live website: a glass navigation bar, the white serif heading Conscious Luxury Living and two pill buttons over a pool terrace at dusk" loading="lazy" decoding="async" /></picture></figure>
          {[['is-wide', 62.5, 2, 0.44, 0.13, 0.42], ['is-phone', 216.4, 3, 1.8, 0.5, 1.6]].map(([kind, tall, at, size, dot, round]) => (
            <svg key={kind} className={`bi-arrows ${kind}`} viewBox={`0 0 100 ${tall}`} aria-hidden="true">
              {NOTES.map((note) => { const way = note[at][2]; return <g key={note[0]} data-arrow={note[0]}><path d={route(way, round)} pathLength="1" /><path d={head(way, size)} /><circle cx={way[0][0]} cy={way[0][1]} r={dot} /></g> })}
            </svg>
          ))}
          {NOTES.map(([k, , w, p]) => <b key={k} className="bi-tag" style={{ '--x': w[0], '--y': w[1], '--px': p[0], '--py': p[1] }} data-tag={k} aria-hidden="true">{k}</b>)}
          <dl className="bi-notes">{NOTES.map(([k, v, w]) => <div key={k} style={{ '--x': w[0], '--y': w[1] }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>

      {/* ============ E · the mockups ============ */}
      <div className="bi-mocks">
        <figure className="is-home" data-open="up">
          <img src={IMG + 'mock-1.webp'} width="2560" height="1478" alt="Mockup of the home page: the website runs out of a laptop screen and down a step like a sheet of paper" loading="lazy" decoding="async" />
          <figcaption><h3 className="bo-h">The identity <em>on the page</em></h3><p className="bo-p">On the home page, gold icons and the evening temple lead into the light sections.</p></figcaption>
        </figure>
        <figure className="is-form">
          <img data-open="left" src={IMG + 'mock-3.webp'} width="2160" height="1620" alt="Mockup of the inquiry page with its glass form, running from a laptop over the edge of a bench" loading="lazy" decoding="async" />
          <figcaption><h3 className="bo-h" data-rise="">Down to <em>the last step</em></h3><p className="bo-p" data-rise="">On the inquiry page, the brown glass becomes the form and a gold button sends it.</p></figcaption>
        </figure>
      </div>
    </section>
  )
}
