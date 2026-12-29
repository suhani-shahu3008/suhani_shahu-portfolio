import { useLayoutEffect, useRef } from 'react'
import { STACK } from './BharatSanskritiMarks'
import { BharatSanskritiComponents } from './BharatSanskritiComponents'
import { BharatSanskritiPages } from './BharatSanskritiPages'
import { BharatSanskritiDevelopment } from './BharatSanskritiDevelopment'
import { BharatSanskritiScreen } from './BharatSanskritiScreen'
import { initWebsiteMotion } from './bharatSanskritiWebsiteMotion'
import './bharatSanskritiBrand.css'
import './bharatSanskritiWebsite.css'

/* 04 · Website design and development, told in the order of the work, on the dark ground of the page:
     intro   the projection domes of the Experiences page grow to the whole width; the heading stands in their night sky, below it what Suhani did
     screen  one whole first screen of the website, its parts named beside it (BharatSanskritiScreen.jsx)
     01 – 06 the components on one grid: header, buttons, cards, media, form, colour (BharatSanskritiComponents.jsx)
     pages   all six live pages, the AR and VR sections and the closing pictures; each page opens in full (BharatSanskritiPages.jsx)
     way     01 the pages in Figma, 02 one section on its way to the browser, 03 the finished website (BharatSanskritiDevelopment.jsx)
   Every picture is a piece of the live website or of her Figma file, taken at two to four times its size. Only those four pages are used.
   The logo was given to her, and the design was then developed into the website: nothing here says that she drew the logo or wrote the code. */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
export const Piece = ({ name, w, h, pw, ph, alt, media = STACK }) => (
  <picture>
    {pw && <source media={media} srcSet={`${IMG}${name}-phone.webp`} width={pw} height={ph} />}
    <img src={`${IMG}${name}.webp`} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
  </picture>
)

const WORK = [
  ['Visual direction', 'One large picture, one idea and one next step on every first screen'],
  ['UI components', 'Header, buttons, cards, information blocks and forms'],
  ['Layouts and pages', 'What each page shows, and in which order'],
  ['Typography and hierarchy', 'A clear path from the heading to the smallest label'],
  ['Figma mockups', 'All pages at full length, before development'],
]

export default function BharatSanskritiWebsite() {
  const root = useRef(null)
  useLayoutEffect(() => initWebsiteMotion(root.current), [])

  return (
    <section className="bw" id="bs-website" ref={root} aria-labelledby="bs-website-title">
      {/* ============ the task ============ */}
      <header className="wn">
        <div className="wn-ground"><div className="wn-win" data-night="">
          <picture>
            <source media="(max-width: 720px)" srcSet={IMG + 'web-domes-phone.webp'} width="1170" height="1549" />
            <img src={IMG + 'web-domes.webp'} srcSet={`${IMG}web-domes-1440.webp 1440w, ${IMG}web-domes.webp 2560w`} sizes="100vw" width="2560" height="1800" alt="Visitors stand around a huge projection dome at night, the skyline of Dubai behind it: the picture of the Projection Domes on the Experiences page" loading="lazy" decoding="async" />
          </picture>
          <div className="bo-row wn-say">
            <p className="bo-k bo-top__k"><b>04</b> / Website design &amp; development</p>
            <h2 className="bo-h" id="bs-website-title">Translating the Vision into <em>a Digital Experience</em></h2>
            <p className="bo-p">The marketing brief and its visual direction were given to me. I translated them into the design of the website, from the first screen of the Homepage to the last button of every page.</p>
          </div>
        </div></div>
        <ul className="wn-work">{WORK.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}</ul>
      </header>

      {/* ============ one whole screen ============ */}
      <BharatSanskritiScreen />

      {/* ============ the components, 01 to 06 ============ */}
      <BharatSanskritiComponents />

      <BharatSanskritiPages />
      <BharatSanskritiDevelopment />
    </section>
  )
}
