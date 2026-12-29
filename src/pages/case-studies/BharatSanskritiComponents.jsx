import { Annotated, Note } from './BharatSanskritiMarks'
import './bharatSanskritiComponents.css'

/* 04 · the components of the website, in six numbered parts on one grid.
   Every picture is taken from the live website at two to four times its size: controls stand at about the size a visitor meets them, and "hover" and "focus" are the states the website really has.
   Typography is not repeated here: Section 03 shows it. No picture is used twice, and none of them appears elsewhere on this page. */
const IMG = '/case-studies/bharat-sanskriti-website/img/sys-'
const Shot = ({ name, w, h, alt }) => <img src={`${IMG}${name}.webp`} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
const Figure = ({ cap, spec, className, ...shot }) => (
  <figure className={className}><div className="wsys-pic" data-show=""><Shot {...shot} /></div><figcaption><b>{cap}</b>{spec && <span>{spec}</span>}</figcaption></figure>
)
const Part = ({ no, name, className = '', children }) => (
  <section className={`wsys ${className}`} data-wsys="">
    <header className="wsys-head"><span>{no}</span><h4>{name}</h4></header>
    {children}
  </section>
)

const BUTTONS = [
  ['gold', 'Primary, gold', '58 px high', 'Explore The Civilization', 464, 'a stronger gold glow below it'],
  ['glass', 'Secondary, glass', '58 px high', 'View The Vision', 464, 'a lighter glass'],
  ['inquiry', 'Inquiry', '41 px high', 'Inquiry at the end of the header', 464, 'a stronger gold glow'],
  ['link', 'Text link', '14 px, with arrow', 'Explore More with an arrow', 192, 'a lighter gold'],
]
const COLOURS = [
  ['brown', 'Dark brown', '#34251C', 'Evening sections and footer'],
  ['ivory', 'Warm ivory', '#F5F3EF', 'Page ground and tiles'],
  ['champagne', 'Champagne gold', '#D7B56D', 'Open page and fine borders'],
  ['gold', 'Deep gold', '#BF8C42', 'Icons and links'],
  ['beige', 'Warm beige', '#D8CDBB', 'Soft gradient behind sections'],
  ['glass', 'Glass', 'White, 20%', 'Buttons on pictures'],
]

export function BharatSanskritiComponents() {
  return (
    <div className="wsys-all">
      <div className="bo-row bw-head" data-head="">
        <h3 className="bo-h">A System Behind <em>Every Interaction</em></h3>
        <p className="bo-p">Every element, from navigation to content presentation, follows a consistent visual language designed to make the Bharat Sanskriti experience feel seamless.</p>
      </div>

      <Part no="01" name="Navigation &amp; Header" className="wsys-nav">
        <Annotated data-end="dot" className="wsys-nav__top">
          <div className="wsys-pic" data-part="pic" data-show="">
            <picture><source media="(max-width: 720px)" srcSet={IMG + 'header-phone.webp'} width="1170" height="330" /><Shot name="header" w="2880" h="280" alt="The header on the Homepage: the logo, Masterplan in gold, Vision, Residences, Wellness, Experiences, a search icon and the gold button Inquiry" /></picture>
          </div>
          <Note name="Provided logo" className="is-logo" at={{ way: 'v', to: [9.7, 71] }} stack={{ way: 'v', to: [17.5, 80] }} />
          <Note name="Active page" className="is-open" at={{ way: 'v', to: [37.8, 63] }}>Gold, with a soft glow</Note>
          <Note name="Page links" className="is-links" at={{ way: 'v', to: [64.2, 63] }}>Manrope Medium, 14 px</Note>
          <Note name="Search" className="is-search" at={{ way: 'v', to: [83.3, 63] }} stack={{ way: 'v', to: [70, 72] }} />
          <Note name="Inquiry" className="is-inq" at={{ way: 'v', to: [89.1, 71] }} />
        </Annotated>
        <Figure className="wsys-nav__light" name="header-light" w={2880} h={280} cap="On light sections" spec="The same glass bar, 82 px high, with 80 px to each side" alt="The header on a light section of the Residences page: the bar is a softer brown and Residences is gold" />
      </Part>

      <Part no="02" name="Buttons &amp; Actions" className="wsys-act">
        {BUTTONS.map(([kind, name, spec, alt, h, over]) => (
          <div key={kind} className={`wsys-act__one is-${kind}`}>
            <p className="wsys-meta"><b>{name}</b><span>{spec}</span></p>
            <Figure name={`${kind}-0`} w={900} h={h === 464 ? 348 : 192} cap="Default" alt={`${alt}, at rest`} />
            <Figure name={`${kind}-1`} w={900} h={h === 464 ? 348 : 192} cap="Hover" alt={`${alt} under the pointer: ${over}`} />
          </div>
        ))}
      </Part>

      <Part no="03" name="Cards &amp; Content Blocks" className="wsys-cards">
        <Figure className="is-block" name="block" w={2400} h={1440} cap="Image and text block" alt="Immersive Tourism on the Experiences page: heading, one sentence and six points about AR, VR and holographic guides beside a picture of a visitor with a VR headset in front of the temple" />
        <Figure className="is-residence" name="residence" w={1200} h={1470} cap="Residence card" alt="The card Sky Mansions: a picture of the white villa with its pool in the evening, its name, one line and the link Explore More" />
        <div className="wsys-cards__two">
          <Figure name="experience" w={1200} h={1176} cap="Experience card" alt="The card Experiences & Tourism: a picture of the Immersive Dome at dusk, the name, one sentence about AR/VR tourism, projection domes and museums, and the link Explore More" />
          <Figure name="info" w={1200} h={746} cap="Information block" alt="The block 360° Storytelling Spaces of the Projection Domes: a gold icon, a name and one sentence" />
        </div>
        <Figure className="is-editorial" name="editorial" w={2200} h={1842} cap="Editorial section" alt="The end of the Experiences page: A Civilization Meant To Be Experienced, one sentence and two buttons on a darkened picture" />
      </Part>

      <Part no="04" name="Image &amp; Media Treatment" className="wsys-media">
        <div className="wsys-media__a">
          <Figure name="media-wide" w={2400} h={1278} cap="Section picture" spec="1082 × 576 px" alt="The residential districts from the air at dusk: waterways, villas and the skyline of Dubai" />
          <Figure name="media-side" w={1500} h={1440} cap="Beside a text" spec="600 × 576 px" alt="A residential tower with lit terraces above the city in the evening" />
        </div>
        <div className="wsys-media__b">
          <Figure name="media-card" w={1872} h={1152} cap="With words on it" spec="624 × 384 px" alt="A shopping street in the evening with the words Immersive Shopping Streets on the darker foot of the picture" />
          <Figure name="media-row" w={1215} h={764} cap="In a row of three" spec="405 × 256 px" alt="Tall stone sculptures on both sides of a plaza at night" />
          <Figure name="media-gallery" w={1215} h={764} cap="From the same row" spec="405 × 256 px" alt="A glass gallery with framed paintings and sculptures, the city behind it" />
        </div>
      </Part>

      <Part no="05" name="Forms &amp; Inquiry" className="wsys-form">
        <Annotated data-end="dot" className="wsys-form__in">
          <div className="wsys-form__notes">
            <Note name="Input label" className="is-label" at={{ way: 'h', to: [8.4, 7.4] }}>Always above its field</Note>
            <Note name="Text input" className="is-input" at={{ way: 'h', to: [9.9, 36.2] }}>50 px high</Note>
            <Note name="Selection" className="is-select" at={{ way: 'h', to: [9.9, 60] }}>For the type of residence</Note>
            <Note name="Submit button" className="is-submit" at={{ way: 'h', to: [9.9, 89.3] }}>As wide as the fields</Note>
          </div>
          <div className="wsys-pic wsys-form__pic" data-part="pic" data-show=""><Shot name="form" w="1500" h="1975" alt="The form Request Private Consultation on the Residences page: Full Name, Email, Country / Region, Phone Number, Residence Interest, Message and a gold button" /></div>
          <div className="wsys-form__states">
            <Figure name="field-0" w={1148} h={224} cap="Default" alt="The field Email at rest" />
            <Figure name="field-1" w={1148} h={224} cap="Focus" spec="The border turns gold" alt="The field Email while it is being filled in, with a gold border" />
            <div className="wsys-form__list"><b>Residence Interest</b><ul>{['Waterfront Villas', 'Wellness Residences', 'Sky Residences', 'Garden Homes', 'Smart Living Towers', 'Other'].map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </Annotated>
      </Part>

      <Part no="06" name="Colour &amp; Surfaces" className="wsys-colour">
        <ul>{COLOURS.map(([kind, name, value, where]) => <li key={kind}><div data-show=""><Shot name={`colour-${kind}`} w="810" h="900" alt={`${name} on the website`} /></div><p><b>{name}</b><span>{value}</span><span>{where}</span></p></li>)}</ul>
      </Part>
    </div>
  )
}
