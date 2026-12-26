import Button from '../../components/Button'
import { BEHANCE, img } from './anomalyData'
import { ArrowIcon } from './anomalyParts'
import './anomalySystem.css'
import './anomalyShowcase.css'

/* SECTION 10 · Final Visual Showcase: the visuals of the High-fidelity Prototype frame in Figma ("Final Case Study"), from their originals, never cropped.
   Four are other renders from the same file, as asked: the view from above (01_Observatory_CAM_EXT_Aerial), the corridor (01_Directional_Cues), the sea (UFO_MH370_01_Wide_v2, the airliner further in) and the last one (Access_Hero_Planet).
   The order is a visit: around the building, through its door, the hall, the five exhibits, their worlds, and out again. No captions; the last picture carries the link to the full case study in its empty left side.
   The black hole and the pyramids are large here and in Section 08, as Suhani chose. */

/* what each place in the layout needs: files, and its width on a desktop and on a phone */
const FIT = {
  full: [[960, 1920, 3840], '100vw', '100vw'],
  wide: [[960, 1920, 2880], '100vw', '100vw', 2880 / 1360],
  big: [[960, 1920, 2880], '67vw', '100vw'],
  half: [[960, 1920, 2880], '50vw', '100vw'],
  small: [[960, 1920], '33vw', '50vw'],
}
const Pic = ({ n, alt, fit = 'full', ...rest }) => {
  const [files, wide, phone, ratio] = FIT[fit]
  return (
    <figure style={ratio && { aspectRatio: ratio }} {...rest}>
      <img src={img(`gl-${n}-1920`)} srcSet={files.map((w) => `${img(`gl-${n}-${w}`)} ${w}w`).join(', ')} sizes={`(max-width: 767px) ${phone}, ${wide}`} alt={alt} width="1920" height={Math.round(1920 / (ratio || 16 / 9))} loading="lazy" decoding="async" />
    </figure>
  )
}

export default function AnomalyGallery() {
  return (
    <section className="ao-sx ao-fg" id="ao-showcase" aria-labelledby="ao-fg-h">
      <div className="ao-sx-g ao-wk-top">
        <p className="ao-sx-lb"><span>10</span>Final Visual Showcase</p>
        <h2 className="ao-sx-h1" id="ao-fg-h">The Observatory, inside and out.</h2>
      </div>

      <div className="ao-fg-all">
        <Pic n="hero" alt="The Observatory in front of a striped pink planet, with a ring around its white petals" data-open="" />
        <div className="ao-fg-mix">
          <Pic n="upper" fit="big" alt="Close on the entrance wing and a petal, seen from above" />
          <Pic n="front" fit="small" alt="The Observatory from the front, with the orb glowing in its doorway" />
          <Pic n="side" fit="small" alt="The Observatory from the side, in violet cloud" />
        </div>
        <div className="ao-fg-mix is-flip">
          <Pic n="above" fit="big" alt="The whole building from a raised angle, with the planet behind" />
          <Pic n="aerial" fit="small" alt="Straight from above: five petals and the entrance around a round dome, over a starry sky" />
          <Pic n="plan" fit="small" alt="The same view with the roof removed, showing the hall and the five wings" />
        </div>

        <Pic n="door" alt="Facing the entrance: a dark portal between two petals, with the orb far inside" />
        <Pic n="corridor" alt="The entrance corridor, lit lines on the floor leading to the orb in the hall" />
        <div className="ao-fg-mix">
          <Pic n="high" fit="big" alt="The hall from above the orb, with wings opening on every side" />
          <Pic n="orb" fit="small" alt="The orb and its rings above the lit platform" />
          <Pic n="hall" fit="small" alt="The whole hall from the entrance side" />
        </div>
        <div className="ao-fg-mix is-flip">
          <Pic n="time" fit="big" alt="Exhibit 01, Time / Temporal Anomalies: a clock mechanism in pink rings" />
          <Pic n="cosmic" fit="small" alt="Exhibit 02, Space & Cosmic Mysteries: a cracked sphere with rings" />
          <Pic n="archaeology" fit="small" alt="Exhibit 03, Archaeological Mysteries: a stepped pyramid lit from inside" />
        </div>
        <div className="ao-fg-two">
          <Pic n="conspiracy" fit="half" alt="Exhibit 04, Conspiracy & Secretive Claims: a dark tower" />
          <Pic n="unexplained" fit="half" alt="Exhibit 05, Unexplained Events: an airliner above moving sea" />
        </div>

        <Pic n="cosmos" alt="The black hole among planets and distant galaxies" />
        <div className="ao-fg-two">
          <Pic n="hole" fit="half" alt="The black hole from above, its disk spreading in blue and violet" />
          <Pic n="sphinx" fit="half" alt="The Sphinx and three pyramids from the ground, a craft above them" />
        </div>
        <div className="ao-fg-three">
          <Pic n="disk" fit="small" alt="The black hole from the side, its bright disk tilted across the frame" />
          <Pic n="giza" fit="small" alt="The pyramids and the Sphinx from a raised angle, with three craft in the sky" />
          <Pic n="plane" fit="small" alt="An airliner in full view beside the moon, and a craft with its beam over the sea" />
        </div>
        <div className="ao-fg-end">
          <Pic n="planet" fit="wide" alt="The Observatory from the side with the striped planet behind it, and open violet and rose cloud to its left" />
          <div>
            <h2 className="ao-sx-h2">Some Mysteries <span>Deserve a</span> <span>Closer Look</span></h2>
            <p className="ao-sx-p">View the full case study on Behance</p>
            <Button as="a" href={BEHANCE} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<ArrowIcon />}>View on Behance</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
