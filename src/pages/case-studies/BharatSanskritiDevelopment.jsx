import { useRef, useState } from 'react'
import Button from '../../components/Button'
import { PageView } from './BharatSanskritiPages'
import { PAGES } from './bharatSanskritiPagesData'

/* 04, from the design to the website: each page is one large screen that arrives as her Figma page and becomes the live one while it is scrolled (bharatSanskritiWebsiteMotion.js).
     Residences    the screen grows to the full width; every layer of the design moves to the place it has on the website, and the header comes in
     Experiences   the screen opens from the middle; a gold line passes over each section and leaves the live one behind
   Both sides are captured at 1440 px, two whole sections each. Without motion the live page stands here; the buttons always open both pages in full. */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const LIVE = (id) => PAGES.find((p) => p[0] === id)
/* the Figma pages in full, as in PAGES, with the same slices on phones */
const FIGMA = {
  residences: ['figma-residences', 'Residences, Figma design', 0, 0, 'The Residences page as designed in Figma, from the first screen to the footer', [8, 1369]],
  experiences: ['figma-experiences', 'Experiences, Figma design', 0, 0, 'The Experiences page as designed in Figma, from the first screen to the footer', [11, 2011]],
}

const Pic = ({ file, w, h, alt = '', className }) => (
  <img className={className} src={`${IMG}${file}.webp`} srcSet={`${IMG}${file}-1200.webp 1200w, ${IMG}${file}.webp ${w}w`} sizes="(max-width: 720px) 92vw, 98vw" width={w} height={h} alt={alt} loading="lazy" decoding="async" />
)

export function BharatSanskritiDevelopment() {
  const [open, setOpen] = useState(null), from = useRef(null)
  const show = (page) => (e) => { from.current = e.currentTarget; setOpen(page) }
  const close = () => { setOpen(null); requestAnimationFrame(() => from.current?.focus({ preventScroll: true })) }
  const row = (id, name) => (
    <div className="dv-row" data-row="">
      <div><h4 className="bw-name">{name}</h4><p className="dv-state"><span>Figma design</span><i aria-hidden="true" /><span>Live website</span></p></div>
      <div className="dv-go"><Button variant="secondary" size="sm" onClick={show(FIGMA[id])} aria-label={`View full design: ${name}`}>View full design</Button><Button variant="secondary" size="sm" onClick={show(LIVE(id))} aria-label={`View full page: ${name}`}>View full page</Button></div>
    </div>
  )
  return (
    <>
      <div className="bo-row bw-head" data-head="">
        <h3 className="bo-h">From Design <em>to Development</em></h3>
        <p className="bo-p">I designed the website pages in Figma, translating the approved visual direction into complete page layouts. These designs were then developed into the live Bharat Sanskriti website.</p>
      </div>

      <section className="dv" aria-label="Residences, from the Figma design to the live website">
        {row('residences', 'Residences')}
        <div className="dv-stage" data-morph="">
          <div className="dv-frame">
            <Pic className="dv-design" file="dv-residences-figma" w={2304} h={4951} />
            <Pic className="dv-live" file="dv-residences-live" w={2400} h={4667} alt="Two sections of the live Residences page: Residential Districts with a wide view of the city and seven districts, and the Residence Collection with its cards" />
          </div>
        </div>
      </section>

      <section className="dv" aria-label="Experiences, from the Figma design to the live website">
        {row('experiences', 'Experiences')}
        <div className="dv-stage" data-pass="">
          <div className="dv-frame">
            <div className="dv-sec" data-sec="heritage"><Pic className="dv-live" file="dv-heritage-live" w={2400} h={2063} alt="Heritage Experiences on the live Experiences page: two large pictures, Interactive Museums and Heritage Storytelling, and three tiles" /><div className="dv-over"><Pic file="dv-heritage-figma" w={2400} h={2090} /></div></div>
            <div className="dv-sec" data-sec="tourism"><Pic className="dv-live" file="dv-tourism-live" w={2400} h={2007} alt="Immersive Tourism on the live Experiences page: AR, VR and holographic guides in a list beside the temple at sunset" /><div className="dv-over"><Pic file="dv-tourism-figma" w={2400} h={2027} /></div></div>
          </div>
        </div>
      </section>
      {open && <PageView page={open} onClose={close} />}
    </>
  )
}
