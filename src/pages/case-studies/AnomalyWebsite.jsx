import Button from '../../components/Button'
import { img, PROTOTYPE } from './anomalyData'
import { ArrowIcon } from './anomalyParts'
import './anomalySystem.css'
import './anomalyShowcase.css'

/* SECTION 09 · Website Design & Showcase. Home at its real size, edge to edge; two supporting pages at three quarters of the grid; the two anomaly pages
   together, edge to edge; one button.
   The screens are 2x exports of the original Figma frames (Home 232:2495, Explore 233:2494, Access 233:2617, Egyptian Pyramid 522:4012,
   Black Hole 522:4162), cut only where a page section ends. There is no "Enter the Observatory" screen in the file, so none is shown. */
const Screen = ({ n, w, h, alt }) => <div className="ao-ws-s"><img src={img(n)} alt={alt} width={w} height={h} loading="lazy" decoding="async" /></div>

export default function AnomalyWebsite() {
  return (
    <section className="ao-sx ao-ws" id="ao-website" aria-labelledby="ao-ws-h">
      <div className="ao-sx-g ao-wk-top">
        <p className="ao-sx-lb"><span>09</span>Website Design &amp; Showcase</p>
        <h2 className="ao-sx-h1" id="ao-ws-h">The digital entry point</h2>
        <p className="ao-sx-p">People find the project here first. They read about the anomalies, register, and download the app for their headset.</p>
      </div>

      {/* ============ the three main pages, in order ============ */}
      <ol>
        <li className="ao-ws-home">
          <div className="ao-sx-g ao-wk-cap"><h3><span>1</span>Home</h3><p>Introduces the Observatory and sends people to the anomalies or to access.</p></div>
          <div data-open=""><Screen n="ws-home" w="2880" h="1800" alt="Home page: Uncover the unknown, with the Observatory floating on the right" /></div>
        </li>
        <li className="ao-sx-g ao-ws-page">
          <Screen n="ws-explore" w="2880" h="1518" alt="Explore Anomalies page: the title beside the central orb, with links to the three anomalies" />
          <div className="ao-wk-cap"><h3><span>2</span>Explore Anomalies</h3><p>All three environments in one place, each with its picture, story and link.</p></div>
        </li>
        <li className="ao-sx-g ao-ws-page">
          <Screen n="ws-access" w="2880" h="1360" alt="Access / Download page: Your journey starts here, with the Observatory on the right" />
          <div className="ao-wk-cap"><h3><span>3</span>Access / Download</h3><p>People register first. The APK for the headset is offered after that.</p></div>
        </li>
      </ol>

      {/* ============ anomaly pages, together ============ */}
      <header className="ao-sx-g ao-sx-hd">
        <h2 className="ao-sx-h2">Individual anomaly pages</h2>
        <p className="ao-sx-p">Both follow one layout: the environment first, then the mystery and a few field notes.</p>
      </header>
      <ul className="ao-ws-pair">
        <li><h3>Egyptian Pyramid</h3><Screen n="ws-pyramid" w="1800" h="1973" alt="The Egyptian Pyramid Mystery page, with the section A monument that still raises questions" /></li>
        <li><h3>Black Hole</h3><Screen n="ws-blackhole" w="1800" h="1973" alt="The Black Hole Anomaly page, with the section Where gravity bends light" /></li>
      </ul>
      <div className="ao-ws-end ao-glass">
        <p>Click through the full website in Figma</p>
        <Button as="a" href={PROTOTYPE} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<ArrowIcon />}>View Prototype</Button>
      </div>
    </section>
  )
}
