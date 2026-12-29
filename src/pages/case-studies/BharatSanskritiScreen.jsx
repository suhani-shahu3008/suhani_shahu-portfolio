import { STACK } from './BharatSanskritiMarks'
import './bharatSanskritiScreen.css'

/* 04 · the first screen of the Experiences page over the whole width, taken apart: a straight gold line with a small round end runs from each note to its part.
   Menu, type and buttons are written in html with the measures of the design, so they stay sharp. They are a picture of the website: nothing in them can be clicked. */
const IMG = '/case-studies/bharat-sanskriti-website/img/'
const MENU = [['Masterplan', 427], ['Vision', 533], ['Residences', 605], ['Wellness', 713], ['Experiences', 804]]
const Note = ({ name, at, children }) => <li className={at} data-note=""><b>{name}</b><span>{children}</span></li>

export const BharatSanskritiScreen = () => (
  <div className="wa" data-screen="">
    <div className="wa-pic">
      <picture>
        <source media={STACK} srcSet={IMG + 'web-screen-phone.webp'} width="960" height="1532" />
        <img src={IMG + 'web-screen.webp'} srcSet={`${IMG}web-screen-1440.webp 1440w, ${IMG}web-screen.webp 2560w`} sizes="100vw" width="2560" height="1362" alt="The city at dusk behind the first screen of the Experiences page" loading="lazy" decoding="async" />
      </picture>
    </div>
    <div className="wa-in">
      <div className="ui wa-bar" role="img" aria-label="The menu bar of the website: logo, Masterplan, Vision, Residences, Wellness, Experiences in gold, a search sign and the gold button Inquiry">
        <div className="ui-bar">
          <img src={IMG + 'web-logo.webp'} width="463" height="125" alt="" />
          {MENU.map(([t, x]) => <span key={t} className={t === 'Experiences' ? 'is-on' : undefined} style={{ '--x': x }}>{t}</span>)}
          <svg viewBox="0 0 20 20" fill="none"><path d="M9.17 15.83a6.67 6.67 0 1 0 0-13.33 6.67 6.67 0 0 0 0 13.33ZM17.5 17.5l-3.58-3.58" stroke="#d7b56d" strokeWidth="1.667" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <b className="ui-gold">Inquiry</b>
        </div>
      </div>
      <div className="ui wa-ui" role="img" aria-label="The heading Experience The Future Of Civilization, one sentence below it, then a glass button and a gold button">
        <p className="ui-h">Experience The Future <br />Of Civilization</p>
        <p className="ui-p">A living cultural ecosystem where heritage, technology, spirituality and humanity become immersive experiences.</p>
        <div className="ui-two"><b className="ui-glass">Explore Experiences</b><b className="ui-gold">Discover The Culture</b></div>
      </div>
      <ul className="wa-notes">
        <Note name="Heading" at="is-type is-l">Cormorant Garamond Light at 128 px. One idea per screen.</Note>
        <Note name="Header" at="is-bar is-r">Five pages and the inquiry on brown glass. The open page turns gold.</Note>
        <Note name="Text" at="is-text is-r">Manrope Light at 24 px, one sentence.</Note>
        <Note name="Glass button" at="is-glass is-l">The second step. The picture shows through.</Note>
        <Note name="Gold button" at="is-gold is-r">The main step, on the right and always filled.</Note>
      </ul>
    </div>
  </div>
)
