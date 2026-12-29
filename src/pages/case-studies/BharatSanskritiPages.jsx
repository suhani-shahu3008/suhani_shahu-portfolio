import { useEffect, useRef, useState } from 'react'
import Button from '../../components/Button'
import { PAGES } from './bharatSanskritiPagesData'

/* 04, the pages: a walk through the live website, told as the showcases of the Observatory and the Gym are: pictures as wide as the window, then rows of chosen sections of one height, never a page as a long strip.
   Homepage, Vision, Residences, the big pictures of immersive culture with AR and VR after Experiences, Wellness, and the garden at the end. Residences and Experiences open with a picture that grows to the whole width, the name of the page on it. Two windows show a page that moves on inside them with the scroll.
   Every name has a button that opens the whole page: up to 1600 px wide, in slices that load while they come into view; on phones the page as it looks on a phone. */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const PHONE = '(max-width: 720px)'
export function PageView({ page, onClose }) {
  const box = useRef(null), area = useRef(null), [id, name, , , alt, wide, small] = page
  const phone = small && matchMedia(PHONE).matches, [count, last] = phone ? small : wide, w = phone ? 720 : 1600, h = phone ? 4985 : 3000
  useEffect(() => {
    const d = box.current, html = document.documentElement, was = html.style.overflow
    d.showModal(); area.current.focus({ preventScroll: true }); html.style.overflow = 'hidden'
    return () => { html.style.overflow = was; d.close() }
  }, [])
  return (
    <dialog className="pv" ref={box} aria-label={`${name}, the whole page`} onCancel={(e) => { e.preventDefault(); onClose() }}>
      <div className="pv-bar"><p className="bw-name">{name}</p><Button variant="secondary" size="sm" onClick={onClose}>Close</Button></div>
      <div className="pv-area" ref={area} tabIndex={0} role="group" aria-label={`${name}, scroll to read the page`} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
        <div className="pv-page">{Array.from({ length: count }, (_, i) => <img key={i} src={`${IMG}pages/${id}${phone ? '-phone' : ''}-${i}.webp`} width={w} height={i === count - 1 ? last : h} alt={i ? '' : alt} loading={i > 1 ? 'lazy' : 'eager'} decoding="async" />)}</div>
      </div>
    </dialog>
  )
}

/* one picture: a section of the website, or (with a name) a picture of the website on its own, its name on it as on the site. `a` is its share of the row: width / height */
const Shot = ({ file, w, h, small, alt, sizes, className, name, line, phone, onClick, children }) => (
  <figure className={`sh-pic${className ? ` ${className}` : ''}`} style={{ '--a': (w / h).toFixed(4) }} data-shot={file}>
    <div className="sh-win" onClick={onClick} data-cursor={onClick ? '' : undefined}>
      <picture>{phone && <source media={PHONE} srcSet={`${IMG}${file}-phone.webp`} width="780" height="1420" />}<img src={`${IMG}${file}.webp`} srcSet={`${IMG}${file}-${small}.webp ${small}w, ${IMG}${file}.webp ${w}w`} sizes={`(max-width: 720px) 92vw, ${sizes}`} width={w} height={h} alt={alt} loading="lazy" decoding="async" /></picture>
    </div>
    {name && <figcaption><b>{name}</b>{line && <span>{line}</span>}</figcaption>}
    {children}
  </figure>
)

export function BharatSanskritiPages() {
  const [open, setOpen] = useState(null), from = useRef(null), root = useRef(null)
  const show = (page) => () => { from.current = root.current.querySelector(`[data-view="${page[0]}"] .btn`); setOpen(page) }
  const close = () => { setOpen(null); requestAnimationFrame(() => from.current?.focus({ preventScroll: true })) }
  const title = (page, line) => (
    <div className="sh-name" data-view={page[0]} data-say="">
      <h4 className="bw-name"><span>0{PAGES.indexOf(page) + 1}</span>{page[1]}{line && <small>{line}</small>}</h4>
      <Button variant="secondary" size="sm" onClick={show(page)} aria-label={`View full page: ${page[1]}`}>View full page</Button>
    </div>
  )
  const [home, vision, residences, experiences, wellness] = PAGES
  return (
    <>
      <div className="bo-row bw-head" data-head="">
        <h3 className="bo-h">The Website <em>Experience</em></h3>
        <p className="bo-p">Explore the digital experience of Bharat Sanskriti, from its central vision to its residences, cultural experiences and connected lifestyle.</p>
      </div>

      <div className="sh" ref={root}>
        <section className="sh-part" aria-label="Homepage">
          {title(home)}
          <Shot className="is-full" file="sc-home" w={2880} h={1620} small={1500} phone onClick={show(home)} sizes="98vw" alt="The Homepage: Where Consciousness Shapes Civilization over the city at night, with the menu bar and two buttons" />
          <div className="sh-row">
            <Shot file="sc-temple" w={1800} h={1298} small={1000} sizes="60vw" alt="Homepage, Shri Venkateshwara Swami Temple: the lit temple under an evening sky beside its text" />
            <Shot file="sc-map" w={1200} h={1569} small={700} sizes="33vw" alt="Homepage, The Living Ecosystem: a round picture of the city from the air with the names of its places" />
          </div>
        </section>

        <section className="sh-part" aria-label="Vision">
          <div className="sh-side">
            {title(vision)}
            <Shot file="sc-vision" w={2000} h={1125} small={1100} phone onClick={show(vision)} sizes="66vw" alt="The Vision page: A Civilization Rooted In Consciousness over the temple and the city at night" />
          </div>
          <div className="sh-row">
            <Shot file="sc-founder" w={1500} h={1275} small={900} sizes="45vw" alt="Vision page, The Vision of a Future Rooted in Humanity: a portrait of the founder beside a quote and two paragraphs" />
            <Shot file="sc-wisdom" w={1700} h={1318} small={900} sizes="49vw" alt="Vision page, Ancient Indian Wisdom Reimagined for the Future World: heading, one sentence and the temple at dusk in front of the skyline" />
          </div>
        </section>

        <section className="sh-part" aria-label="Residences">
          <Shot className="is-open" file="sc-terrace" w={1672} h={941} small={1100} sizes="98vw" alt="A residence at sunset: a glass pavilion, loungers on a wooden terrace and a pool, with the skyline behind">{title(residences, 'Luxury Living Sanctuaries')}</Shot>
          <div className="sh-lead">
            <Shot className="is-page" file="sc-residences-page" w={1500} h={3906} small={800} onClick={show(residences)} sizes="38vw" alt="The Residences page: The Future of Living, Waterfront Villas, Wellness Residences and Sky Residences, each a picture beside its text" />
            <div><Shot file="sc-lifestyle" w={1800} h={1792} small={1000} sizes="54vw" alt="Residences page, Lifestyle Ecosystem: Luxury Cafés, Cultural Plazas, Wellness Environments and Waterfront Promenades, each a picture with its name" /></div>
          </div>
        </section>

        <section className="sh-part" aria-label="Experiences">
          <Shot className="is-open" file="sc-stadium" w={2560} h={1600} small={1400} sizes="98vw" alt="A full stadium at sunset with the towers of the city behind it">{title(experiences, 'Sports & Entertainment')}</Shot>
          <div className="sh-lead is-right">
            <Shot className="is-page" file="sc-experiences-page" w={1500} h={4000} small={800} onClick={show(experiences)} sizes="38vw" alt="The Experiences page from its top: Experience The Future Of Civilization, Immersive Civilization and the Indian Global Village from the air" />
            <div><Shot file="sc-heritage" w={1800} h={1485} small={1000} sizes="54vw" alt="Experiences page, Heritage Experiences: Interactive Museums and Heritage Storytelling with large pictures, and three tiles" /></div>
          </div>
          <div className="sh-row">
            <Shot className="is-photo" file="sc-mall" w={1248} h={768} small={800} sizes="50vw" name="Retail & Lifestyle" alt="A bright mall with a glass roof, trees and shops on three floors" />
            <Shot file="fs-north" w={2000} h={1442} small={1200} sizes="43vw" alt="Experiences page, North India: Punjab, Haryana, Himachal Pradesh, Uttarakhand, Uttar Pradesh and Jammu & Kashmir, each with a picture of its architecture" />
          </div>
        </section>

        <section className="sh-part sh-xr" aria-label="Immersive culture, AR and VR">
          <div className="im-say" data-say=""><h4 className="bw-name">Immersive culture, AR and VR</h4><p>How the website presents holographic guides, projection domes, VR temple journeys and AR storytelling.</p></div>
          <div className="sh-xr__all">
            <Shot className="is-tour is-photo" file="sc-tour" w={1200} h={1800} small={800} sizes="44vw" name="Immersive Tourism" line="VR temple experiences for spiritual journeys" alt="A visitor with a VR headset on a path of lanterns that leads to the lit temple" />
            <Shot className="is-holo is-photo" file="sc-holo" w={1248} h={768} small={800} sizes="54vw" name="Holographic Tourism Guides" line="Stories of history and spirituality in several languages" alt="A visitor in front of a blue hologram of a ship and a palace, with greetings in five languages" />
            <Shot className="is-vr is-photo" file="sc-vr" w={1248} h={768} small={800} sizes="44vw" name="VR Spiritual Experiences" alt="Visitors walking to the lit temple between palms and lanterns at dusk" />
            <Shot className="is-ar is-photo" file="sc-ar" w={1248} h={768} small={800} sizes="44vw" name="AR Cultural Storytelling" alt="A visitor holds up a tablet; over the palace across the water appear glowing panels with heritage stories" />
          </div>
          <div className="sh-row">
            <Shot file="im-digital" w={1400} h={1381} small={900} sizes="47vw" alt="Experiences page, Digital Ecosystem: the Bharat Sanskriti app, AR navigation, event booking, VR access, livestream experiences and smart exploration" />
            <Shot file="im-art" w={1400} h={1390} small={900} sizes="47vw" alt="Experiences page, Art & Installations: floating galleries, monumental sculptures, projection art, interactive exhibitions, performance spaces and creator installations" />
          </div>
        </section>

        <section className="sh-part" aria-label="Wellness">
          {title(wellness)}
          <Shot className="is-full" file="sc-wellness" w={2880} h={1620} small={1500} phone onClick={show(wellness)} sizes="98vw" alt="The Wellness page: The Future Of Holistic Wellness over a dark, calm lobby with plants" />
          <div className="sh-row">
            <Shot className="is-photo" file="sc-shelves" w={1200} h={1600} small={700} sizes="33vw" name="Medical Excellence" alt="A treatment room of the Ayurveda Healing Centre with oils on wooden shelves and folded towels" />
            <Shot file="sc-ayurveda" w={1900} h={1378} small={1000} sizes="60vw" alt="Wellness page, Ayurveda & Healing: heading, one line and the reception of the wellness centre beside a water garden" />
          </div>
          <Shot className="is-open is-last" file="fs-garden" w={2560} h={1800} small={1500} sizes="98vw" name="Healing Landscapes" alt="A garden with lanterns and a pond at sunset, a round glass pavilion for meditation, and the skyline across the water" />
        </section>
      </div>
      {open && <PageView page={open} onClose={close} />}
    </>
  )
}
